/* Bundled offline from IcestoneTech/video-studio-core@8b69f1434fee599eeee6e6a0728f4eb5d6abd3bb (@ovs/workbench-ui) */
import { a2 as oa, y as ws, E as Ss, a3 as Qt, k as ft, Q as as, I as ea, a4 as Ms, a5 as Is, a6 as _s, a7 as Ts, j as Sa, a8 as Et, a9 as Pt, aa as Ma, ab as Ia, ac as Es, ad as ss, ae as Fs, af as $s, ag as ns, K as Re, N as _a, ah as Ds, e as Rs, d as Ps, ai as As, J as Os, aj as zs, ak as Ls, al as Bs, am as Na, an as Hs, ao as ra, ap as is, aq as Ws, ar as os, as as rs, at as Us, au as Vs, av as Zs, aw as Gs, ax as Gt, H as Ta, m as Ea } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Ks, e as qs, N as Xs, g as la, a as Fa, r as $a, W as Ys, p as Js, C as Qs, b as ls, d as en, f as tn, h as Kt, i as an, j as sn, k as nn, l as ta, m as aa, n as ds, o as da, M as Da, P as Ra, q as Pa } from "./ovs-engines.js";
const on = Ks();
function sa(t) {
  const s = /* @__PURE__ */ new Set(), n = [];
  for (const o of [...t, ...on])
    s.has(o.id) || (s.add(o.id), n.push(o));
  return n;
}
function Aa(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: qs(t) };
  } catch (s) {
    return s instanceof Xs ? {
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
function Oa() {
  return new Ys();
}
function fi(t) {
  return Js(t);
}
function za(t) {
  const s = t.width ?? 320, n = t.height ?? 180, o = t.decodedFrames?.[t.activeClip?.id ?? ""] ?? la(s, n, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), i = sa(t.luts), l = t.transitionBlend;
  if (l) {
    const d = l.fadeFromBlack ? Fa(s, n, [10, 14, 24, 255]) : (l.fromSeed ? t.decodedFrames?.[l.fromSeed] : void 0) ?? (l.fromSeed && l.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(s, n, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: l.fromSeed
    }) : o), u = l.fadeToBlack ? Fa(s, n, [10, 14, 24, 255]) : (l.toSeed ? t.decodedFrames?.[l.toSeed] : void 0) ?? (l.toSeed && l.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(s, n, {
      frameIndex: t.playhead.value + 8,
      clipSeed: l.toSeed,
      includeChromaPatch: !0
    }) : o), g = t.graph.nodes.find((f) => f.kind === "output"), x = g ? t.graph.edges.find((f) => f.toNodeId === g.id) : void 0;
    if (g && x) {
      const f = {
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
            label: `Transition (${l.presetId})`,
            position: { x: g.position.x - 120, y: g.position.y },
            enabled: !0,
            params: {
              presetId: l.presetId,
              progress: Math.max(0, Math.min(1, l.progress)),
              easing: l.easing ?? "easeInOut",
              smoothness: l.smoothness ?? 0.25,
              strength: l.strength ?? 0.4,
              squaresX: l.squaresX ?? 16,
              squaresY: l.squaresY ?? 10
            }
          }
        ],
        edges: [
          ...t.graph.edges.filter((v) => v.id !== x.id),
          {
            id: "__tr_e_primary",
            fromNodeId: x.fromNodeId,
            fromPort: x.fromPort,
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
            toNodeId: g.id,
            toPort: x.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: f,
        sourceFrame: d,
        secondarySources: { secondary: u },
        luts: i
      }) : $a(
        {
          graph: f,
          sourceFrame: d,
          secondarySources: { secondary: u },
          luts: i
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: o,
    luts: i
  }) : $a(
    {
      graph: t.graph,
      sourceFrame: o,
      luts: i
    },
    t.capability
  );
}
const rn = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let ya = null;
function ja(t, s = {}) {
  const n = s.videoCodec ?? "h264_videotoolbox", o = s.container ?? (n === "prores_ks" ? "mov" : "mp4");
  return {
    container: o,
    videoCodec: n,
    audioCodec: s.audioCodec ?? (n === "prores_ks" ? "pcm_s16le" : "aac"),
    width: s.width ?? t.settings.width,
    height: s.height ?? t.settings.height,
    fps: s.fps ?? t.settings.fps,
    bitrateKbps: s.bitrateKbps ?? 18e3,
    pixelFormat: s.pixelFormat ?? (n === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: s.outputFileName ?? `${t.id}-rev${t.revision}.${o}`
  };
}
function ln(t, s, n) {
  const o = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (v) => v.kind !== "take-candidates"
  ), l = t.tracks.length - i.length, d = i.reduce(
    (v, b) => v + b.clips.length,
    0
  ), u = t.tracks.reduce((v, b) => v + b.clips.length, 0);
  if (s === "otio") {
    const v = La(t, "otio", n);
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
          manifest: v,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: u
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
        { label: "Clips", value: String(u) },
        { label: "Schema", value: `OTIO ${v.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (s === "fcpxml") {
    const v = La(t, "fcpxml", n);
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
          manifest: v,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: d,
            excludedTakeCandidateTracks: l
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
        { label: "Committed Tracks", value: String(i.length) },
        { label: "Committed Clips", value: String(d) },
        {
          label: "Excluded Take Tracks",
          value: String(l)
        }
      ]
    };
  }
  const g = ja(t, n.localRender), x = n.alphaMode ?? "none", f = n.outputDir ?? ".work/renders";
  return {
    format: s,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: g.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: f,
        alphaMode: x,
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
      { label: "Alpha", value: x }
    ]
  };
}
function Yt(t, s, n = {}) {
  const o = n.provider !== void 0 ? n.provider : ya;
  if (!o)
    return ln(t, s, n);
  const i = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const v = o.serializeProjectToOtio(t, {
      schemaVersion: n.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
      includeMarkers: n.otio?.includeMarkers ?? !0,
      prettyPrint: n.otio?.prettyPrint ?? !0
    }), b = o.validateOtioDocument(v.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: v.json,
      validationValid: b.valid,
      validationIssues: b.issues.map((N) => `${N.path}: ${N.message}`),
      warnings: v.warnings,
      metrics: [
        { label: "Tracks", value: String(b.summary.trackCount) },
        { label: "Clips", value: String(b.summary.clipCount) },
        { label: "Gaps", value: String(b.summary.gapCount) },
        { label: "Markers", value: String(b.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const v = o.exportProjectToFcpxml(t, {
      version: n.fcpxml?.version ?? "1.10",
      targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
    }), b = o.validateFcpxmlDocument(
      v.xml,
      t
    );
    return {
      format: s,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: v.xml,
      validationValid: b.valid,
      validationIssues: b.issues.map((N) => `${N.path}: ${N.message}`),
      warnings: v.warnings,
      metrics: [
        { label: "Resources", value: String(v.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            v.summary.committedVideoClips + v.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(v.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(v.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const l = o.createDefaultLocalRenderSpec(
    t,
    n.localRender
  ), d = n.outputDir ?? ".work/renders";
  let u = n.overlayAssets;
  if (!u && n.captureOverlayAssets) {
    const v = n.captureOverlayAssets(t, l, { outputDir: d });
    v && typeof v == "object" && !("then" in v && typeof v.then == "function") && (u = v);
  }
  const g = u !== void 0 && Object.keys(u).length > 0, x = o.planFfmpegRender(t, l, {
    outputDir: d,
    alphaMode: n.alphaMode,
    ...n.mediaPathMap ? { mediaPathMap: n.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: u } : {},
    ...n.overlayFpsMap && Object.keys(n.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: n.overlayFpsMap } : {}
  }), f = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${x.outputPath}`,
    `# Codec: ${x.videoCodec} (${x.pixelFormat}, alpha=${x.alphaMode}) + ${x.audioCodec}`,
    `# Duration: ${x.durationSeconds.toFixed(2)}s @ ${x.fps} fps (${x.width}x${x.height})`,
    "",
    x.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(x.args, null, 2)
  ];
  return {
    format: s,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: l.outputFileName,
    mimeType: "text/plain",
    content: f.join(`
`),
    validationValid: x.args.length > 0 && x.executable === "ffmpeg",
    validationIssues: [],
    warnings: x.warnings,
    metrics: [
      { label: "Codec", value: x.videoCodec },
      { label: "Pixel Format", value: x.pixelFormat },
      { label: "Alpha", value: x.alphaMode },
      { label: "argv Tokens", value: String(x.args.length) }
    ]
  };
}
async function dn(t, s, n = {}) {
  if (s === "local-render" && n.captureOverlayAssets) {
    if (n.signal?.aborted)
      return Yt(t, s, {
        ...n,
        captureOverlayAssets: void 0
      });
    const o = n.provider !== void 0 ? n.provider : ya, i = o ? o.createDefaultLocalRenderSpec(t, n.localRender) : ja(t, n.localRender), l = n.outputDir ?? ".work/renders", u = {
      ...await n.captureOverlayAssets(t, i, {
        outputDir: l,
        ...n.signal ? { signal: n.signal } : {}
      }) ?? {},
      ...n.overlayAssets ?? {}
    };
    return Yt(t, s, {
      ...n,
      overlayAssets: u
    });
  }
  return Yt(t, s, n);
}
function La(t, s, n = {}) {
  const o = n.id ?? `exp_${s}_${t.exportManifests.length + 1}`, i = n.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (s === "otio")
    return oa.parse({
      id: o,
      projectId: t.id,
      projectRevision: t.revision,
      format: "otio",
      otio: {
        schemaVersion: n.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
        includeMarkers: n.otio?.includeMarkers ?? !0,
        prettyPrint: n.otio?.prettyPrint ?? !0
      },
      createdAt: i
    });
  if (s === "fcpxml")
    return oa.parse({
      id: o,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: n.fcpxml?.version ?? "1.10",
        targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: i
    });
  const l = n.provider !== void 0 ? n.provider : ya, d = l ? l.createDefaultLocalRenderSpec(t, n.localRender) : ja(t, n.localRender);
  return oa.parse({
    id: o,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: d,
    createdAt: i
  });
}
const Dt = 0.25, Rt = 8, ca = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function cn(t, s) {
  const n = ea(t), o = ea(s);
  return n.num === o.num && n.den === o.den;
}
function va(t, s) {
  return cn(t.rate, s) ? { value: t.value, rate: s } : as(t, s, "nearest");
}
function vi(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const n = s.clips.find((o) => o.id === t.selectedClipId);
    if (n) return n;
  }
  return null;
}
function wt(t, s) {
  return va(t.sourceRange.duration, s).value;
}
function un(t, s = 15) {
  const n = t.settings.fps, o = Math.max(1, Math.round(n));
  let i = o * s;
  for (const l of t.tracks)
    for (const d of l.clips) {
      const u = d.timelineStart.value + wt(d, n);
      u > i && (i = u);
    }
  return Math.max(o, i);
}
function Ba(t, s) {
  if (s === "in")
    return ca.find((o) => o > t + 1e-6) ?? Rt;
  for (let n = ca.length - 1; n >= 0; n--) {
    const o = ca[n];
    if (o < t - 1e-6)
      return o;
  }
  return Dt;
}
function mn(t) {
  const s = t.settings.fps, n = [];
  for (const o of t.tracks)
    if (o.kind === "audio") {
      for (const i of o.markers)
        if (i.kind === "beat" && i.beat) {
          const l = va(i.time, s);
          l.value >= 0 && n.push({
            id: i.beat.id,
            frame: l.value,
            time: l,
            isDownbeat: i.beat.isDownbeat,
            strength: i.beat.strength,
            barIndex: i.beat.barIndex,
            beatIndex: i.beat.beatIndex,
            trackId: o.id,
            clipId: null
          });
        }
      for (const i of o.clips) {
        if (!i.enabled) continue;
        const l = va(i.sourceRange.duration, s);
        for (const d of i.beatMarkers) {
          if (d.time.value < 0 || ws(d.time, l) > 0) continue;
          const u = Ss(i.timelineStart, d.time, s);
          u.value >= 0 && n.push({
            id: d.id,
            frame: u.value,
            time: u,
            isDownbeat: d.isDownbeat,
            strength: d.strength,
            barIndex: d.barIndex,
            beatIndex: d.beatIndex,
            trackId: o.id,
            clipId: i.id
          });
        }
      }
    }
  return n.sort((o, i) => o.frame !== i.frame ? o.frame - i.frame : o.isDownbeat !== i.isDownbeat ? o.isDownbeat ? -1 : 1 : o.strength !== i.strength ? i.strength - o.strength : o.id.localeCompare(i.id)), n;
}
function pn(t, s, n) {
  const o = Math.max(0, Math.floor(t)), i = Math.max(1, o), l = Math.max(1, Math.round(s)), d = n >= 4 ? 0.5 : n >= 2 ? 1 : n >= 1 ? 2 : n >= 0.5 ? 3 : 5, u = Math.max(1, Math.round(l * d)), g = [4, 5, 3, 2].find(
    (b) => u >= b && u % b === 0
  ), x = g ?? (u >= 4 ? 4 : Math.max(1, u)), f = [];
  let v = -1;
  for (let b = 0; b <= o; b += u) {
    b !== v && (f.push({
      frame: b,
      pct: Math.min(100, b / i * 100),
      label: Qt(ft(b, s)),
      isMajor: !0
    }), v = b);
    for (let N = 1; N < x; N += 1) {
      const _ = g ? b + u / g * N : b + Math.round(u * N / x);
      _ <= v || _ >= b + u || _ > o || (f.push({
        frame: _,
        pct: Math.min(100, _ / i * 100),
        label: "",
        isMajor: !1
      }), v = _);
    }
  }
  return f;
}
function hn(t, s = 48) {
  let n = 2166136261;
  for (let l = 0; l < t.length; l++)
    n ^= t.charCodeAt(l), n = Math.imul(n, 16777619);
  const o = [], i = Math.max(8, s);
  for (let l = 0; l < i; l++) {
    n = Math.imul(n ^ l + 1, 1664525) + 1013904223;
    const d = (n >>> 0) % 1e3 / 1e3, u = 0.5 + 0.5 * Math.sin(l / i * Math.PI * 6), g = 0.2 + (0.45 * d + 0.3 * u);
    o.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return o;
}
function gi(t) {
  return Ms(t);
}
function Ni(t, s) {
  return Is(t, s);
}
const Ha = Object.freeze([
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
]), yi = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), ji = Object.freeze([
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
function Ci(t, s = 120, n = 48e3) {
  const o = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, s)), l = Math.round(o * n), d = new Float32Array(l), u = Math.round(60 / i * n), g = Math.round(0.025 * n);
  for (let x = 0; x < l; x += u) {
    const f = Math.min(l, x + g);
    for (let v = x; v < f; v += 1) {
      const b = 1 - (v - x) / g, N = (v - x) / n;
      d[v] = 0.85 * b * Math.sin(2 * Math.PI * 120 * N);
    }
  }
  return d;
}
const cs = "ovs.workbench.layout.v1", us = 356, _t = 304, bn = 580, ms = 312, Tt = 240, xn = 540, ps = 260, ua = 168, fn = 52, Wt = 8, hs = 42, vn = 360, gn = 260, Nn = 300, bs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function mt(t, s, n) {
  const o = Math.max(s, n), i = Math.round(t);
  return Math.max(s, Math.min(o, i));
}
function xs(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function yn(t, s, n) {
  const o = (s ? Wt : 0) + (n ? Wt : 0), d = (s ? _t : 0) + (n ? Tt : hs) + o, u = Math.min(
    vn,
    Math.max(gn, t - d)
  );
  return t < 480 ? Math.min(u, Math.max(180, Math.floor(t * 0.45))) : u;
}
function ma(t, s, n, o) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, l = Number.isFinite(s) && s > 0 ? s : 900, d = o?.leftHubActive ?? !0, u = o?.rightDrawerOpen ?? !0, g = (d ? Wt : 0) + (u ? Wt : 0), x = yn(
    i,
    d,
    u
  ), f = Math.max(
    180,
    Math.min(bn, Math.floor(i * 0.45))
  ), v = Math.max(
    180,
    Math.min(xn, Math.floor(i * 0.4))
  );
  let b, N, _, T, z, $;
  if (d && u) {
    const K = Math.max(
      0,
      Math.floor(i - g - x)
    ), B = Math.min(_t, f), C = Math.min(Tt, v);
    b = mt(n.leftHubWidth, B, f), N = mt(
      n.rightDrawerWidth,
      C,
      v
    );
    let E = b + N - K;
    if (E > 0) {
      const Q = Math.max(0, N - C), H = Math.min(E, Q);
      N -= H, E -= H;
    }
    if (E > 0) {
      const Q = Math.max(0, b - B), H = Math.min(E, Q);
      b -= H, E -= H;
    }
    if (E > 0) {
      const Q = Math.min(E, Math.max(0, N - 160));
      N -= Q, E -= Q;
    }
    if (E > 0) {
      const Q = Math.min(E, Math.max(0, b - 180));
      b -= Q, E -= Q;
    }
    if (E > 0) {
      const Q = Math.min(E, N);
      N -= Q, E -= Q, b = Math.max(0, b - E);
    }
    const G = Math.max(
      0,
      Math.floor(i - N - g - x)
    ), X = Math.max(
      0,
      Math.floor(i - b - g - x)
    );
    T = Math.max(b, Math.min(f, G)), _ = Math.min(_t, T), $ = Math.max(N, Math.min(v, X)), z = Math.min(Tt, $);
  } else if (d) {
    const K = Math.max(
      0,
      Math.floor(
        i - hs - g - x
      )
    );
    T = Math.max(
      Math.min(_t, K),
      Math.min(f, K)
    ), _ = Math.min(_t, T), b = mt(n.leftHubWidth, _, T), $ = v, z = Math.min(Tt, $), N = mt(n.rightDrawerWidth, z, $);
  } else if (u) {
    const K = Math.max(
      0,
      Math.floor(i - g - x)
    );
    $ = Math.max(
      Math.min(Tt, K),
      Math.min(v, K)
    ), z = Math.min(Tt, $), N = mt(n.rightDrawerWidth, z, $), T = f, _ = Math.min(_t, T), b = mt(n.leftHubWidth, _, T);
  } else
    T = f, _ = Math.min(_t, T), b = mt(n.leftHubWidth, _, T), $ = v, z = Math.min(Tt, $), N = mt(n.rightDrawerWidth, z, $);
  const Y = fn + Wt, D = Math.max(
    0,
    Math.floor(l - Y - ua)
  ), O = Math.min(
    Nn,
    D
  ), F = Math.max(
    ua,
    Math.floor(l - Y - O)
  ), M = Math.min(ua, F), P = mt(
    n.timelineHeight,
    M,
    F
  );
  return {
    leftHubWidth: b,
    rightDrawerWidth: N,
    timelineHeight: P,
    bounds: {
      leftMin: _,
      leftMax: T,
      rightMin: z,
      rightMax: $,
      timelineMin: M,
      timelineMax: F
    }
  };
}
function jn() {
  const t = {
    leftHubWidth: us,
    rightDrawerWidth: ms,
    timelineHeight: ps,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const s = window.localStorage.getItem(cs);
    if (!s) return t;
    const n = JSON.parse(s);
    if (!n || typeof n != "object") return t;
    const o = n, i = typeof o.leftHubWidth == "number" && Number.isFinite(o.leftHubWidth) && o.leftHubWidth > 0 ? Math.round(o.leftHubWidth) : t.leftHubWidth, l = typeof o.rightDrawerWidth == "number" && Number.isFinite(o.rightDrawerWidth) && o.rightDrawerWidth > 0 ? Math.round(o.rightDrawerWidth) : t.rightDrawerWidth, d = typeof o.timelineHeight == "number" && Number.isFinite(o.timelineHeight) && o.timelineHeight > 0 ? Math.round(o.timelineHeight) : t.timelineHeight, u = xs(o.trackDensity) ? o.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: l,
      timelineHeight: d,
      trackDensity: u
    };
  } catch {
    return t;
  }
}
function Cn(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        cs,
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
function Wa() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, s = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: s };
}
function ki(t, s) {
  const n = s?.leftHubActive ?? !0, o = s?.rightDrawerOpen ?? !0, [i, l] = r.useState(
    () => jn()
  ), [d, u] = r.useState(() => Wa()), [g, x] = r.useState("none"), [f, v] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const H = () => {
      const W = t.current?.getBoundingClientRect(), U = Wa(), ue = W && Number.isFinite(W.width) && W.width > 0 ? Math.round(W.width) : U.width, pe = W && Number.isFinite(W.height) && W.height > 0 ? Math.round(W.height) : U.height;
      u(
        (be) => be.width === ue && be.height === pe ? be : { width: ue, height: pe }
      );
    };
    H(), window.addEventListener("resize", H);
    let A = null;
    return typeof ResizeObserver < "u" && t.current && (A = new ResizeObserver((J) => {
      const W = J[0];
      if (!W) return;
      const { width: U, height: ue } = W.contentRect;
      if (U > 0 && ue > 0) {
        const pe = Math.round(U), be = Math.round(ue);
        u(
          (m) => m.width === pe && m.height === be ? m : { width: pe, height: be }
        );
      }
    }), A.observe(t.current)), () => {
      window.removeEventListener("resize", H), A?.disconnect();
    };
  }, [t]);
  const b = r.useMemo(
    () => ma(
      d.width,
      d.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: n, rightDrawerOpen: o }
    ),
    [
      d.width,
      d.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      n,
      o
    ]
  ), { bounds: N, leftHubWidth: _, rightDrawerWidth: T, timelineHeight: z } = b, $ = i.trackDensity, Y = bs[$], D = r.useCallback(
    (H) => {
      l((A) => {
        const J = H(A);
        return Cn(J), J;
      });
    },
    []
  ), O = r.useCallback(
    (H) => {
      Number.isFinite(H) && D((A) => {
        const J = ma(
          d.width,
          d.height,
          {
            leftHubWidth: A.leftHubWidth,
            rightDrawerWidth: A.rightDrawerWidth,
            timelineHeight: A.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: o }
        ), W = mt(
          H,
          J.bounds.leftMin,
          J.bounds.leftMax
        ), U = n && o && A.rightDrawerWidth > J.rightDrawerWidth ? J.rightDrawerWidth : A.rightDrawerWidth;
        return A.leftHubWidth === W && A.rightDrawerWidth === U ? A : { ...A, leftHubWidth: W, rightDrawerWidth: U };
      });
    },
    [d.width, d.height, n, o, D]
  ), F = r.useCallback(() => {
    O(us);
  }, [O]), M = r.useCallback(
    (H) => {
      Number.isFinite(H) && D((A) => {
        const J = ma(
          d.width,
          d.height,
          {
            leftHubWidth: A.leftHubWidth,
            rightDrawerWidth: A.rightDrawerWidth,
            timelineHeight: A.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: o }
        ), W = mt(
          H,
          J.bounds.rightMin,
          J.bounds.rightMax
        ), U = n && o && A.leftHubWidth > J.leftHubWidth ? J.leftHubWidth : A.leftHubWidth;
        return A.rightDrawerWidth === W && A.leftHubWidth === U ? A : { ...A, leftHubWidth: U, rightDrawerWidth: W };
      });
    },
    [d.width, d.height, n, o, D]
  ), P = r.useCallback(() => {
    M(ms);
  }, [M]), K = r.useCallback(
    (H) => {
      if (!Number.isFinite(H)) return;
      const A = mt(
        H,
        N.timelineMin,
        N.timelineMax
      );
      D(
        (J) => J.timelineHeight === A ? J : { ...J, timelineHeight: A }
      );
    },
    [N.timelineMin, N.timelineMax, D]
  ), B = r.useCallback(() => {
    const H = mt(
      ps,
      N.timelineMin,
      N.timelineMax
    );
    D((A) => ({ ...A, timelineHeight: H }));
  }, [N.timelineMin, N.timelineMax, D]), C = r.useCallback(
    (H) => {
      xs(H) && D(
        (A) => A.trackDensity === H ? A : { ...A, trackDensity: H }
      );
    },
    [D]
  ), E = r.useCallback(() => {
    x((H) => H === "preview" ? "none" : "preview");
  }, []), G = r.useCallback(() => {
    x((H) => H === "timeline" ? "none" : "timeline");
  }, []), X = r.useCallback(() => {
    x("none");
  }, []), Q = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${_}px`,
      "--aio-right-drawer-width": `${T}px`,
      "--aio-timeline-height": `${z}px`,
      "--aio-track-row-height": `${Y}px`
    }),
    [_, T, z, Y]
  );
  return {
    leftHubWidth: _,
    rightDrawerWidth: T,
    timelineHeight: z,
    trackDensity: $,
    trackRowHeight: Y,
    bounds: N,
    expandedZone: g,
    isResizing: f,
    layoutStyle: Q,
    setLeftHubWidth: O,
    resetLeftHubWidth: F,
    setRightDrawerWidth: M,
    resetRightDrawerWidth: P,
    setTimelineHeight: K,
    resetTimelineHeight: B,
    setTrackDensity: C,
    toggleExpandPreview: E,
    toggleExpandTimeline: G,
    restoreExpandedZone: X,
    setIsResizing: v
  };
}
const kn = 16;
function wi({
  testId: t,
  orientation: s,
  ariaLabel: n,
  value: o,
  min: i,
  max: l,
  reverseDelta: d = !1,
  stepPx: u = kn,
  title: g,
  onResizeStart: x,
  onResize: f,
  onResizeEnd: v,
  onReset: b
}) {
  const [N, _] = r.useState(!1), T = r.useRef(null), z = r.useRef(null), $ = r.useRef({
    min: i,
    max: l,
    reverseDelta: d,
    orientation: s,
    onResize: f,
    onResizeEnd: v
  });
  $.current = {
    min: i,
    max: l,
    reverseDelta: d,
    orientation: s,
    onResize: f,
    onResizeEnd: v
  };
  const Y = r.useCallback(() => {
    const F = T.current;
    if (F) {
      if (T.current = null, z.current = null, F.cleanup(), F.captureElement && typeof F.captureElement.releasePointerCapture == "function")
        try {
          F.captureElement.releasePointerCapture(F.pointerId);
        } catch {
        }
      _(!1), $.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    Y();
  }, [Y]);
  const D = (F) => {
    if (typeof F.button == "number" && F.button !== 0) return;
    F.preventDefault(), F.stopPropagation(), Y();
    const M = F.currentTarget, P = F.pointerId;
    if (z.current = P, typeof M.setPointerCapture == "function")
      try {
        M.setPointerCapture(P);
      } catch {
      }
    const K = s === "vertical" ? F.clientX : F.clientY, B = o, C = (G) => {
      const X = G;
      if (z.current !== null && typeof X.pointerId == "number" && X.pointerId !== z.current)
        return;
      const Q = $.current, H = Q.orientation === "vertical" ? X.clientX : X.clientY;
      if (!Number.isFinite(H)) return;
      const A = H - K, J = Q.reverseDelta ? -A : A, W = Math.max(
        Q.min,
        Math.min(Math.max(Q.min, Q.max), Math.round(B + J))
      );
      Q.onResize(W);
    }, E = (G) => {
      G.type !== "blur" && z.current !== null && typeof G.pointerId == "number" && G.pointerId !== z.current || Y();
    };
    typeof window < "u" && (window.addEventListener("pointermove", C), window.addEventListener("pointerup", E), window.addEventListener("pointercancel", E), window.addEventListener("blur", E)), T.current = {
      startPos: K,
      startValue: B,
      pointerId: F.pointerId,
      captureElement: M,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", E), window.removeEventListener("pointercancel", E), window.removeEventListener("blur", E));
      }
    }, _(!0), x?.();
  }, O = (F) => {
    let M = 0;
    if (s === "vertical" ? F.key === "ArrowRight" ? M = 1 : F.key === "ArrowLeft" && (M = -1) : F.key === "ArrowDown" ? M = 1 : F.key === "ArrowUp" && (M = -1), M === 0) return;
    F.preventDefault();
    const P = (d ? -M : M) * u, K = Math.max(
      i,
      Math.min(Math.max(i, l), Math.round(o + P))
    );
    f(K);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": s,
      "aria-label": n,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, l),
      "aria-valuenow": Math.round(o),
      tabIndex: 0,
      title: g ?? n,
      "data-testid": t,
      "data-dragging": N ? "true" : "false",
      className: `aio-split-resize-handle ${s === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${N ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: D,
      onKeyDown: O,
      onDoubleClick: (F) => {
        F.preventDefault(), F.stopPropagation(), b();
      }
    }
  );
}
function wn(t, s) {
  const n = s?.liveSyncPhase;
  return n === "sync_error" ? "dot-error" : n === "proposals_pending" || n === "bots_active" ? "dot-active" : n === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Sn(t, s, n, o, i, l) {
  if (l > 0)
    return `Orca Bots · Needs Me ${l}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const d = n?.liveSyncPhase;
  return d === "bots_active" || o > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(o, n?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(o, n?.connectedBotNames.length ?? 0)} live` : d === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : d === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Mn(t, s) {
  const n = s?.status ?? "not_connected", o = s?.branch ? ` · ${s.branch}` : "", i = s?.pendingChangeSummary?.length ?? 0;
  switch (n) {
    case "bound_clean":
      return {
        label: `GitHub${o || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: i > 0 ? `GitHub${o} · ${i}` : `GitHub${o || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function Si({
  projectName: t,
  locale: s,
  carrierMode: n = "desktop-standalone",
  linkedGroupLabel: o = null,
  defaultResponderName: i = null,
  splitCompareOpen: l = !1,
  pluginProposalsOpen: d = !1,
  orcaConnection: u,
  orcaHostProbe: g,
  activeBotCount: x,
  pendingProposalCount: f,
  pendingNeedsMeCount: v = 0,
  githubBinding: b,
  orcaPopoverOpen: N,
  githubPopoverOpen: _,
  systemPopoverOpen: T,
  onRenameProject: z,
  onToggleOrcaPopover: $,
  onToggleGitHubPopover: Y,
  onToggleSplitCompare: D,
  onTogglePluginProposals: O,
  onOpenExportModal: F,
  onToggleLocale: M,
  onToggleSystemPopover: P
}) {
  const [K, B] = r.useState(!1), [C, E] = r.useState(t), G = () => {
    B(!1);
    const J = C.trim();
    J && J !== t ? z(J) : E(t);
  }, X = wn(g, u), Q = Sn(
    s,
    g,
    u,
    x,
    f,
    v
  ), H = Mn(s, b), A = f + v;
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
              value: C,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (J) => E(J.target.value),
              onBlur: G,
              onKeyDown: (J) => {
                J.key === "Enter" && G(), J.key === "Escape" && (E(t), B(!1));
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
                E(t), B(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${X}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  o ?? "Orca 原生协作群",
                  i ? ` · ★ ${i}` : ""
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
              onClick: O,
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${A})` : `Proposals / Needs Me (${A})` })
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${l ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": l,
              onClick: D,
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
              onClick: F,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${T ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": T,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: P,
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
              className: `aio-pill-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": N,
              "aria-haspopup": "dialog",
              onClick: $,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${X}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: Q })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${_ ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": _,
              "aria-haspopup": "dialog",
              onClick: Y,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${H.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: H.label })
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
              onClick: F,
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
              onClick: M,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${T ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": T,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: P,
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
const In = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function _n(t, s, n) {
  const o = n?.x ?? 0.5, i = n?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + o * 80),
      y: Math.round(555 + i * 24)
    };
  const l = In[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(l.x + (o - 0.5) * 90),
    y: Math.round(l.y + (i - 0.5) * 40)
  };
}
function Tn(t, s, n) {
  if (t && typeof t.querySelector == "function") {
    const o = s.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (i) {
      const l = t.getBoundingClientRect(), d = i.getBoundingClientRect();
      if (d.width > 0 && d.height > 0) {
        const u = s.relativeOffset?.x ?? 0.5, g = s.relativeOffset?.y ?? 0.5, x = d.left - l.left + d.width * u, f = d.top - l.top + d.height * g, v = Math.max(24, l.width - 320), b = Math.max(24, l.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(v, x))),
          y: Math.round(Math.max(12, Math.min(b, f)))
        };
      }
    }
  }
  return _n(s.targetAnchor, n, s.relativeOffset);
}
function fs(t, s) {
  const n = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(n))
    return !0;
  const o = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - n <= o;
}
function Mi({
  presence: t,
  containerRef: s,
  hidden: n = !1,
  nowMs: o
}) {
  const [i, l] = r.useState(
    () => o ?? Date.now()
  ), [d, u] = r.useState(0), g = o ?? i;
  r.useEffect(() => {
    if (o !== void 0 || t.length === 0) return;
    l(Date.now());
    const f = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(f);
  }, [o, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const f = () => u((b) => b + 1);
    window.addEventListener("resize", f);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(f) : null;
    return () => {
      window.removeEventListener("resize", f), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [t, n]);
  const x = r.useMemo(
    () => t.filter((f) => fs(f, g)).map((f, v) => ({
      bot: f,
      point: Tn(s?.current, f, v)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, g, s, d]
  );
  return n || x.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: x.map(({ bot: f, point: v }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${v.x}px, ${v.y}px, 0)`,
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
const En = 8, Bt = 0.05, Fn = 184;
function Ua(t) {
  let s = !0, n = !1;
  const o = () => {
    n || (n = !0, t.onEndTransaction?.());
  }, i = (g) => {
    s && t.onMove(g);
  }, l = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", u), t.windowTarget.removeEventListener("pointercancel", d), t.windowTarget.removeEventListener("blur", d), t.windowTarget.removeEventListener("lostpointercapture", d), t.captureTarget?.removeEventListener("lostpointercapture", d);
  }, d = () => {
    if (s) {
      s = !1, l();
      try {
        t.onAbort();
      } finally {
        o();
      }
    }
  }, u = () => {
    if (s) {
      s = !1, l();
      try {
        t.onCommit();
      } catch (g) {
        t.onCommitError?.(g);
      } finally {
        o();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", u), t.windowTarget.addEventListener("pointercancel", d), t.windowTarget.addEventListener("blur", d), t.windowTarget.addEventListener("lostpointercapture", d), t.captureTarget?.addEventListener("lostpointercapture", d), {
    isActive: () => s,
    dispose: () => {
      d();
    }
  };
}
function $n() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (s, n, o) => s === "Enter" ? t ? !1 : (t = !0, n(), !0) : s === "Escape" ? t ? !1 : (t = !0, o(), !0) : !1,
    handleExplicitSave: (s) => t ? !1 : (t = !0, s(), !0),
    handleBlur: (s, n) => t || s ? !1 : (t = !0, n(), !0)
  };
}
function Dn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Rn(t, s) {
  const n = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, o = /* @__PURE__ */ new Map();
  for (const i of t) {
    n[i.kind] += 1;
    const l = n[i.kind];
    if (i.kind === "video") {
      const d = `V${l}`;
      o.set(i.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: s === "zh-CN" ? l === 1 ? "V1 主画面" : `${d} 叠加画面` : `${d} Video`
      });
    } else if (i.kind === "take-candidates") {
      const d = `T${l}`;
      o.set(i.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: s === "zh-CN" ? `${d} 候选镜头` : `${d} Takes`
      });
    } else if (i.kind === "audio") {
      const d = `A${l}`;
      o.set(i.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: s === "zh-CN" ? l === 1 ? "A1 音乐节拍" : `${d} 辅助音频` : `${d} Audio`
      });
    } else {
      const d = `S${l}`;
      o.set(i.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: s === "zh-CN" ? `${d} 字幕轨` : `${d} Captions`
      });
    }
  }
  return o;
}
function Pn(t) {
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
function An(t, s) {
  const n = Math.max(1, wt(t, s)), i = Math.max(0, t.sourceRange.startTime.value) + n;
  if (t.mediaRef.availableRange) {
    const d = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, d);
  }
  const l = t.metadata?.mediaDurationFrames;
  return typeof l == "number" && Number.isFinite(l) && l > 0 ? Math.max(i, Math.round(l)) : i;
}
function On(t, s) {
  const n = t >= 0 ? "+" : "", o = (t / Math.max(1, s)).toFixed(2);
  return `${n}${t}f / ${n}${o}s`;
}
function Va(t) {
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
function Ii({
  onImportMedia: t,
  importingMedia: s,
  locale: n,
  project: o,
  tracks: i,
  playhead: l,
  selectedClipId: d,
  botPresence: u,
  botActions: g,
  canUndo: x = !1,
  canRedo: f = !1,
  lastTimelineError: v = null,
  nowMs: b,
  onSelectClip: N,
  onScrubPlayhead: _,
  onSplitAtPlayhead: T,
  onSplitClipAtFrame: z,
  onMoveClip: $,
  onTrimClip: Y,
  onRippleDeleteClip: D,
  onCloseTrackGaps: O,
  onSnapCutsToBeats: F,
  onToggleTrackSolo: M,
  onToggleTrackMute: P,
  onToggleTrackLock: K,
  onAddVideoTrack: B,
  onAddAudioTrack: C,
  onInsertMediaClip: E,
  onUpsertSubtitleCue: G,
  onUndo: X,
  onRedo: Q,
  onBeginTimelineTransaction: H,
  onEndTimelineTransaction: A,
  trackDensity: J,
  onChangeTrackDensity: W,
  isExpanded: U = !1,
  onToggleExpand: ue
}) {
  const [pe, be] = r.useState("select"), [m, re] = r.useState(!0), [ae, Fe] = r.useState(1), [Xe, Ze] = r.useState("standard"), ge = J ?? Xe, Le = r.useCallback(
    (a) => {
      W ? W(a) : Ze(a);
    },
    [W]
  ), Ne = r.useCallback((a) => {
    if (!Number.isFinite(a)) return 1;
    const h = Math.max(Dt, Math.min(Rt, a)), y = Math.round(h / Bt) * Bt, k = Math.max(Dt, Math.min(Rt, y));
    return Number(k.toFixed(2));
  }, []), [at, Ye] = r.useState(!1), [Te, L] = r.useState(null), [oe, ee] = r.useState(
    null
  ), [me, Se] = r.useState(null), [Ee, je] = r.useState(null), [Ke, xe] = r.useState(null), [it, ot] = r.useState(
    () => b ?? Date.now()
  ), $e = r.useRef(null), Ce = r.useRef(null), Pe = r.useRef(null), Qe = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ue = r.useRef(null), He = r.useRef(null), w = r.useRef(null);
  w.current = me;
  const ne = r.useRef(null);
  ne.current = Ee;
  const se = r.useRef(
    $n()
  ), le = r.useRef(null), fe = r.useRef(null), Ae = b ?? it;
  r.useEffect(() => {
    if (b !== void 0 || u.length === 0) return;
    ot(Date.now());
    const a = setInterval(() => {
      ot(Date.now());
    }, 1e3);
    return () => clearInterval(a);
  }, [b, u]), r.useEffect(() => () => {
    le.current?.dispose(), le.current = null, Ue.current && clearTimeout(Ue.current), He.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(He.current);
  }, []);
  const De = r.useCallback((a) => {
    xe(a), Ue.current && clearTimeout(Ue.current), Ue.current = setTimeout(() => {
      xe(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!v) {
      fe.current = null;
      return;
    }
    v !== fe.current && (fe.current = v, De(v));
  }, [v, De]);
  const te = o.settings.fps, nt = un(o, 15), Me = ae < 1 ? Math.max(nt, Math.round(nt / ae)) : nt, et = r.useMemo(
    () => i.reduce((a, h) => a + h.clips.length, 0),
    [i]
  ) === 0, tt = r.useMemo(
    () => Rn(i, n),
    [i, n]
  ), Je = r.useMemo(() => mn(o), [o]), st = r.useMemo(
    () => Je.filter((a) => a.isDownbeat).map((a) => a.frame),
    [Je]
  ), Ge = r.useMemo(
    () => _s(o),
    [o]
  ), j = r.useMemo(
    () => pn(Me, te, ae),
    [Me, te, ae]
  ), Z = Math.min(
    100,
    Math.max(0, l.value / Math.max(1, Me) * 100)
  );
  Qe.current = { zoom: ae, displayTotalFrames: Me, playheadPct: Z };
  const de = r.useCallback(
    (a, h) => {
      const y = a.getBoundingClientRect(), k = $e.current?.getBoundingClientRect() ?? null, q = a.scrollLeft, ie = a.clientWidth > 0 ? a.clientWidth : y.width, I = k && k.width > 0 ? Math.max(0, k.left - y.left + q) : Fn, ye = k && k.width > 0 ? k.width : a.scrollWidth > I ? a.scrollWidth - I : ie > I ? Math.max(
        1,
        (h > 1 ? ie * h : ie) - I
      ) : 0, Ve = a.scrollWidth > ie ? a.scrollWidth - ie : h > 1 && ie > 0 ? Math.max(0, Math.round(ie * h) - ie) : 0;
      return {
        scrollRect: y,
        rulerRect: k,
        oldScrollLeft: q,
        viewportWidth: ie,
        gutterWidth: I,
        trackWidth: ye,
        maxScrollLeft: Ve
      };
    },
    []
  ), he = r.useCallback(
    (a) => {
      const h = Ce.current;
      if (!h) return;
      const y = Qe.current, k = de(h, y.zoom);
      if (k.trackWidth <= 0) return;
      let q;
      if (typeof a == "number" && Number.isFinite(a))
        q = a;
      else {
        const Ve = k.scrollRect.left + k.gutterWidth - k.oldScrollLeft + y.playheadPct / 100 * k.trackWidth, dt = k.scrollRect.left + k.gutterWidth, vt = k.scrollRect.left + k.viewportWidth;
        Ve >= dt && Ve <= vt ? q = Ve : q = dt + Math.max(0, vt - dt) / 2;
      }
      const ie = q - k.scrollRect.left - k.gutterWidth, ye = (k.oldScrollLeft + ie) / k.trackWidth * Math.max(1, y.displayTotalFrames);
      Pe.current = {
        anchorFrame: ye,
        anchorViewportOffset: ie,
        gutterWidth: k.gutterWidth
      };
    },
    [de]
  ), _e = r.useCallback(
    (a, h) => {
      Pe.current || he(h), Fe((y) => {
        const k = typeof a == "function" ? a(y) : a;
        return Ne(k);
      });
    },
    [he, Ne]
  );
  r.useLayoutEffect(() => {
    const a = Pe.current;
    if (!a) return;
    Pe.current = null;
    const h = Ce.current;
    if (!h) return;
    const y = de(h, ae);
    if (y.trackWidth <= 0) return;
    const q = a.anchorFrame / Math.max(1, Me) * y.trackWidth - a.anchorViewportOffset, ie = Math.max(
      0,
      Math.min(y.maxScrollLeft, Math.round(q))
    );
    h.scrollLeft = ie;
  }, [ae, Me, de]), r.useEffect(() => {
    const a = Ce.current;
    if (!a) return;
    const h = (y) => {
      if (!(y.ctrlKey || y.metaKey)) return;
      y.preventDefault();
      const k = y.deltaY < 0, q = k ? 1.2 : 1 / 1.2;
      _e((ie) => {
        let I = Ne(ie * q);
        return k && I <= ie && ie < Rt ? I = Ne(ie + Bt) : !k && I >= ie && ie > Dt && (I = Ne(ie - Bt)), I;
      }, y.clientX);
    };
    return a.addEventListener("wheel", h, { passive: !1 }), () => {
      a.removeEventListener("wheel", h);
    };
  }, [Ne, _e]);
  const Be = r.useCallback(
    (a) => {
      const h = a && a > 0 ? a : $e.current?.getBoundingClientRect().width || 960, y = Math.max(1, Me / Math.max(1, te));
      return Math.max(10, h / y);
    },
    [Me, te]
  ), Oe = r.useCallback(
    (a) => {
      const h = [];
      for (const y of i)
        for (const k of y.clips) {
          if (a && k.id === a) continue;
          const q = k.timelineStart.value, ie = q + wt(k, te);
          h.push(q, ie);
        }
      return h;
    },
    [i, te]
  ), Ie = r.useCallback(
    (a, h) => Ts({
      rawFrame: a,
      snappingEnabled: m,
      snapTolerancePx: En,
      zoomPxPerSec: Be(h?.laneWidthPx),
      fps: te,
      playheadFrame: h?.excludePlayhead ? -1 : l.value,
      clipEdgeFrames: Oe(h?.excludeClipId),
      downbeatFrames: st
    }),
    [
      m,
      Be,
      te,
      l.value,
      Oe,
      st
    ]
  ), We = r.useCallback(
    (a) => a ? i.find((h) => h.clips.some((y) => y.id === a)) ?? null : null,
    [i]
  ), c = r.useCallback(
    (a) => {
      if (!a || !a.locked) return !1;
      const y = tt.get(a.id)?.shortLabel ?? a.name;
      return De(
        n === "zh-CN" ? `「${y}」轨道已锁定，请先解锁后再编辑` : `Track "${y}" is locked. Unlock it before editing.`
      ), !0;
    },
    [tt, De, n]
  ), R = r.useCallback(() => {
    if (!d) return;
    const a = We(d);
    c(a) || T(d);
  }, [d, We, c, T]), rt = r.useCallback(() => {
    if (!d || !D) return;
    const a = We(d);
    c(a) || (D(d), De(
      n === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    d,
    D,
    We,
    c,
    De,
    n
  ]), St = r.useCallback(() => {
    const a = We(d), h = a && a.kind === "video" ? a : i.find((y) => y.kind === "video") ?? i[0];
    h && (c(h) || O(h.id));
  }, [d, We, i, c, O]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const a = (h) => {
      if (Dn(h.target)) return;
      const y = h.key.toLowerCase();
      if ((h.metaKey || h.ctrlKey) && y === "b") {
        h.preventDefault(), R();
        return;
      }
      if (!(h.metaKey || h.ctrlKey || h.altKey)) {
        if (h.shiftKey && y === "z") {
          h.preventDefault(), Fe(1);
          return;
        }
        if (y === "a" || y === "v") {
          h.preventDefault(), be("select"), L(null);
          return;
        }
        if (y === "b") {
          h.preventDefault(), be("blade");
          return;
        }
        if (y === "n") {
          h.preventDefault(), re((k) => !k);
          return;
        }
        (h.key === "Delete" || h.key === "Backspace") && d && D && (h.preventDefault(), rt());
      }
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [
    R,
    rt,
    d,
    D
  ]);
  const bt = r.useCallback(
    (a, h) => {
      const y = Math.max(1, h.width), k = Math.min(1, Math.max(0, (a - h.left) / y)), q = Math.min(nt, Math.round(k * Me)), ie = Ie(q, {
        excludePlayhead: !0,
        laneWidthPx: y
      });
      ee(ie.guideFrame), _(ft(ie.frame, te));
    },
    [nt, Me, Ie, _, te]
  ), Ft = (a) => {
    if (a.button !== 0) return;
    const h = $e.current;
    if (!h) return;
    a.preventDefault(), le.current?.dispose(), le.current = null;
    let y = null;
    const k = () => {
      He.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(He.current), He.current = null), y = null;
    }, q = () => {
      He.current = null, !(y === null || !$e.current) && (bt(y, $e.current.getBoundingClientRect()), y = null);
    }, ie = Ua({
      windowTarget: window,
      captureTarget: a.currentTarget,
      onBeginTransaction: H,
      onEndTransaction: () => {
        le.current = null, A?.();
      },
      onMove: (I) => {
        y = I.clientX, typeof requestAnimationFrame == "function" ? He.current === null && (He.current = requestAnimationFrame(q)) : q();
      },
      onCommit: () => {
        const I = y;
        k(), I !== null && $e.current && bt(I, $e.current.getBoundingClientRect()), ee(null);
      },
      onAbort: () => {
        k(), ee(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    le.current = ie;
    try {
      const I = h.getBoundingClientRect();
      bt(a.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), ie.dispose();
    }
  }, jt = (a, h, y, k) => {
    if (a.button !== 0 || pe === "blade" && h === "move" || (a.stopPropagation(), c(y))) return;
    le.current?.dispose(), le.current = null;
    const ie = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, ie?.width ?? 960), ye = k.timelineStart.value, Ve = Math.max(1, wt(k, te)), dt = ye + Ve, vt = Math.max(0, k.sourceRange.startTime.value), zt = An(k, te);
    let Nt = 0, ve;
    if (y.kind === "video" || y.kind === "subtitle")
      for (const we of y.clips) {
        if (we.id === k.id) continue;
        const ce = we.timelineStart.value, Mt = ce + wt(we, te);
        Mt <= ye && Mt > Nt && (Nt = Mt), ce >= dt && (ve === void 0 || ce < ve) && (ve = ce);
      }
    N(k.id);
    const qe = {
      kind: h,
      clipId: k.id,
      sourceTrackId: y.id,
      sourceTrackKind: y.kind,
      startClientX: a.clientX,
      origStartFrame: ye,
      origDurationFrames: Ve,
      origSourceInFrame: vt,
      mediaDurationFrames: zt,
      minNeighborStartFrame: Nt,
      maxNeighborEndFrame: ve,
      laneWidthPx: I,
      currentStartFrame: ye,
      currentDurationFrames: Ve,
      targetTrackId: y.id,
      targetTrackKind: y.kind,
      deltaFrames: 0
    };
    Se(qe), w.current = qe;
    const ze = (we) => {
      const ce = w.current;
      if (!ce) return;
      const Mt = we.clientX - ce.startClientX, na = Math.round(Mt / ce.laneWidthPx * Me);
      if (ce.kind === "move") {
        const It = Math.max(0, ce.origStartFrame + na), kt = Ie(It, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        });
        ee(kt.guideFrame);
        let xt = ce.targetTrackId, gt = ce.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const js = document.elementsFromPoint(
            we.clientX,
            we.clientY
          );
          for (const Cs of js) {
            const wa = Cs.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (wa) {
              const ia = i.find((ks) => ks.id === wa);
              ia && (xt = ia.id, gt = ia.kind);
              break;
            }
          }
        }
        const Lt = {
          ...ce,
          currentStartFrame: kt.frame,
          targetTrackId: xt,
          targetTrackKind: gt,
          deltaFrames: kt.frame - ce.origStartFrame
        };
        w.current = Lt, Se(Lt);
      } else if (ce.kind === "trim-in") {
        const It = ce.origStartFrame + na, kt = Ie(It, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        }), xt = Ia({
          edge: "in",
          currentStartFrame: ce.origStartFrame,
          currentEndFrame: ce.origStartFrame + ce.origDurationFrames,
          currentSourceInFrame: ce.origSourceInFrame,
          currentSourceOutFrame: ce.origSourceInFrame + ce.origDurationFrames,
          mediaDurationFrames: ce.mediaDurationFrames,
          requestedFrame: kt.frame,
          fps: te,
          minStartFrame: ce.minNeighborStartFrame
        });
        ee(kt.snapped ? xt.clampedFrame : null);
        const gt = {
          ...ce,
          currentStartFrame: xt.nextStartFrame,
          currentDurationFrames: xt.nextEndFrame - xt.nextStartFrame,
          deltaFrames: xt.nextStartFrame - ce.origStartFrame
        };
        w.current = gt, Se(gt);
      } else {
        const It = ce.origStartFrame + ce.origDurationFrames, kt = It + na, xt = Ie(kt, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        }), gt = Ia({
          edge: "out",
          currentStartFrame: ce.origStartFrame,
          currentEndFrame: It,
          currentSourceInFrame: ce.origSourceInFrame,
          currentSourceOutFrame: ce.origSourceInFrame + ce.origDurationFrames,
          mediaDurationFrames: ce.mediaDurationFrames,
          requestedFrame: xt.frame,
          fps: te,
          maxEndFrame: ce.maxNeighborEndFrame
        });
        ee(xt.snapped ? gt.clampedFrame : null);
        const Lt = {
          ...ce,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextEndFrame - It
        };
        w.current = Lt, Se(Lt);
      }
    }, pt = Ua({
      windowTarget: window,
      captureTarget: a.currentTarget,
      onBeginTransaction: H,
      onEndTransaction: () => {
        le.current = null, A?.();
      },
      onMove: ze,
      onAbort: () => {
        w.current = null, Se(null), ee(null);
      },
      onCommit: () => {
        const we = w.current;
        if (w.current = null, Se(null), ee(null), !!we)
          if (we.kind === "move") {
            const ce = i.find(
              (Mt) => Mt.id === we.targetTrackId
            );
            ce && ce.kind !== we.sourceTrackKind ? De(
              n === "zh-CN" ? `「${Va(we.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${we.sourceTrackKind} clip onto ${ce.kind} track`
            ) : ce && ce.locked ? c(ce) : $ && (we.currentStartFrame !== we.origStartFrame || we.targetTrackId !== we.sourceTrackId) && $(
              we.clipId,
              we.targetTrackId,
              ft(we.currentStartFrame, te)
            );
          } else we.kind === "trim-in" && Y ? we.deltaFrames !== 0 && Y(
            we.clipId,
            "in",
            ft(we.deltaFrames, te)
          ) : we.kind === "trim-out" && Y && we.deltaFrames !== 0 && Y(
            we.clipId,
            "out",
            ft(we.deltaFrames, te)
          );
      },
      onCommitError: (we) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", we), De(
          n === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    le.current = pt;
  }, p = (a, h) => {
    const y = h.timelineStart.value, k = Math.max(1, wt(h, te)), q = y + k, I = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ye;
    if (I && I.width > 0) {
      const vt = Math.min(
        1,
        Math.max(0, (a.clientX - I.left) / I.width)
      );
      ye = Math.round(vt * Me);
    } else
      ye = Math.round(y + k / 2);
    const Ve = Ie(ye, {
      excludeClipId: h.id,
      laneWidthPx: I?.width
    }), dt = Ma(te);
    return k >= dt * 2 ? Math.min(q - dt, Math.max(y + dt, Ve.frame)) : Math.min(q - 1, Math.max(y + 1, Ve.frame));
  }, S = (a, h, y) => {
    if (pe === "blade") {
      if (a.stopPropagation(), c(h)) return;
      const k = y.timelineStart.value, q = Math.max(1, wt(y, te)), ie = k + q, I = Ma(te), ye = Te && Te.clipId === y.id ? Te.frame : p(a, y);
      if (q < I * 2 || ye - k < I || ie - ye < I) {
        De(
          n === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), L(null);
        return;
      }
      z ? z(y.id, ye) : (_(ft(ye, te)), T(y.id)), L(null);
      return;
    }
    N(y.id);
  }, V = (a, h, y) => {
    if (!E) return;
    const k = a.kind === "audio" ? "audio" : "video", q = h ? i.find((I) => I.id === h) : (() => {
      const I = i.filter((Ve) => Ve.kind === k);
      return I.find((Ve) => !Ve.locked) ?? I[0];
    })();
    if (!q) return;
    if (q.kind !== k) {
      De(
        n === "zh-CN" ? `「${a.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Va(q.kind)}」轨道` : `Incompatible track kind for ${a.label}`
      );
      return;
    }
    if (c(q)) return;
    E(q.id, {
      mediaAssetId: a.mediaAssetId,
      label: a.label,
      kind: a.kind,
      atFrame: y ?? l.value,
      durationFrames: Math.min(a.durationFrames, Math.round(te * 4)),
      mode: "insert"
    });
    const ie = tt.get(q.id);
    De(
      n === "zh-CN" ? `已将素材插入到 ${ie?.shortLabel ?? q.name}` : `Inserted media onto ${ie?.shortLabel ?? q.name}`
    );
  }, ke = (a, h) => {
    a.preventDefault();
    const y = a.dataTransfer?.getData("application/x-ovs-media");
    if (y)
      try {
        const k = JSON.parse(y), q = a.currentTarget.getBoundingClientRect(), ie = q.width > 0 ? Math.min(1, Math.max(0, (a.clientX - q.left) / q.width)) : 0, I = Math.round(ie * Me);
        V(k, h.id, I);
      } catch {
      }
  }, lt = r.useCallback(() => {
    const a = ne.current;
    if (!a || !G) {
      ne.current = null, je(null);
      return;
    }
    const h = a.text.trim();
    if (!h) {
      ne.current = null, je(null);
      return;
    }
    const y = Math.max(0, Math.round(a.startFrame)), k = Math.max(y + 1, Math.round(a.endFrame));
    ne.current = null, je(null), G(a.trackId, a.clipId, {
      id: a.cueId,
      range: Sa(
        ft(y, te),
        ft(k - y, te)
      ),
      text: h
    });
  }, [G, te]), $t = r.useCallback(() => {
    ne.current = null, je(null);
  }, []), Ut = (a) => {
    if (c(a) || !G) return;
    const h = a.clips[0];
    if (!h) return;
    const y = Math.max(0, l.value), k = Math.max(12, Math.round(te * 2)), q = `cue_custom_${Date.now().toString(36).slice(-5)}`, ie = {
      id: q,
      range: Sa(
        ft(y, te),
        ft(k, te)
      ),
      text: n === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    G(a.id, h.id, ie), se.current.open();
    const I = {
      trackId: a.id,
      clipId: h.id,
      cueId: q,
      text: ie.text,
      startFrame: y,
      endFrame: y + k
    };
    ne.current = I, je(I);
  }, Vt = u.filter(
    (a) => fs(a, Ae)
  ), Ct = g.slice(-3).reverse(), Zt = Ct.length > 0 ? Ct.map((a) => ({
    id: a.id,
    name: Et[a.role].displayNameZh,
    color: Et[a.role].colorHex,
    text: a.summaryZh
  })) : Vt.map((a) => ({
    id: a.botId,
    name: a.displayNameZh,
    color: a.colorHex,
    text: a.actionBubbleZh
  })), At = (a) => Vt.find((h) => h.targetAnchor === a) ?? null, Ot = (a) => {
    const h = hn(a.id, 36), y = h.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${y} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: h.map((k, q) => {
          const ie = Math.max(2, k * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: q * 4 + 0.5,
              y: (14 - ie) / 2,
              width: 2.5,
              height: ie,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            q
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${pe === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": pe,
      "data-snapping-enabled": m ? "true" : "false",
      "data-track-density": ge,
      style: {
        "--aio-track-row-height": `${bs[ge]}px`
      },
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: n === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Zt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: n === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Zt.map((a) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Ke && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ke
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            t && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-tool-btn",
                "data-testid": "timeline-import-media-btn",
                onClick: t,
                disabled: s,
                children: s ? "导入中…" : "导入素材"
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${pe === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": pe === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    be("select"), L(null);
                  },
                  children: n === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${pe === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": pe === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => be("blade"),
                  children: n === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${m ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": m,
                title: "磁吸对齐开关 (N)",
                onClick: () => re((a) => !a),
                children: n === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: et || !d,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: R,
                children: n === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: et || !d || !D,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: rt,
                children: n === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: et,
                onClick: St,
                children: n === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: et,
                onClick: F,
                children: n === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !x || !X,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => X?.(),
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !f || !Q,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Q?.(),
                children: n === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${at ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": at,
                onClick: () => Ye((a) => !a),
                children: n === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "aio-timecode-readout",
                "data-testid": "timeline-timecode",
                children: Qt(l)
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
                max: nt,
                step: 1,
                value: l.value,
                onChange: (a) => _(ft(Number(a.target.value), te))
              }
            ),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                className: "aio-density-group",
                "data-testid": "timeline-track-height-control",
                role: "group",
                "aria-label": n === "zh-CN" ? "轨道高度密度" : "Track height density",
                children: [
                  { id: "compact", zh: "紧凑", en: "Compact", px: 38 },
                  { id: "standard", zh: "标准", en: "Standard", px: 52 },
                  { id: "wide", zh: "宽轨", en: "Wide", px: 74 }
                ].map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${ge === a.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${a.id}`,
                    "aria-pressed": ge === a.id,
                    title: `${n === "zh-CN" ? a.zh : a.en} (${a.px}px)`,
                    onClick: () => Le(a.id),
                    children: n === "zh-CN" ? a.zh : a.en
                  },
                  a.id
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
                  "aria-label": n === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: n === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: ae <= Dt,
                  onClick: () => _e((a) => Ba(a, "out")),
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
                  min: Dt,
                  max: Rt,
                  step: Bt,
                  value: ae,
                  onChange: (a) => _e(Number(a.target.value))
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": n === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: n === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: ae >= Rt,
                  onClick: () => _e((a) => Ba(a, "in")),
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
                  onClick: () => Fe(1),
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${U ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": U,
                title: U ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ue?.(),
                children: U ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        at && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: n === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ge.map((a) => {
            const h = Pt(a.label), y = (a.durationFrames / Math.max(1, te)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (k) => {
                  k.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(a)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: h }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    y,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${a.mediaAssetId}`,
                      onClick: () => V(a),
                      children: n === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              a.mediaAssetId
            );
          }) })
        ] }),
        et && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: n === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: Ce, children: /* @__PURE__ */ e.jsxs(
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
                      disabled: !B,
                      onClick: () => B?.(),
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
                      disabled: !C,
                      onClick: () => C?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: $e,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": nt,
                    "aria-valuenow": l.value,
                    tabIndex: 0,
                    onPointerDown: Ft,
                    children: [
                      j.map((a) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${a.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${a.pct}%` },
                          children: a.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: a.label })
                        },
                        a.frame
                      )),
                      oe !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, oe / Math.max(1, Me) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Z}%` },
                          title: Qt(l)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((a) => {
                const h = tt.get(a.id), y = h?.anchor ?? `track:${a.id}`, k = h?.shortLabel ?? a.name, q = At(y), ie = me !== null && me.kind === "move" && me.targetTrackId === a.id && me.sourceTrackId !== a.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${a.locked ? "aio-track-locked" : ""} ${ie ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${a.id}`,
                    "data-track-id": a.id,
                    "data-track-kind": a.kind,
                    "data-track-locked": a.locked ? "true" : "false",
                    "data-ovs-target": y,
                    style: q ? {
                      boxShadow: `inset 0 0 0 1.5px ${q.colorHex}`,
                      background: `${q.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: k }),
                          q && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${y}`,
                              style: { background: q.colorHex },
                              children: q.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          a.kind === "subtitle" && G && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Ut(a),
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
                              onClick: () => M?.(a.id),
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
                              onClick: () => K(a.id),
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
                          onDragOver: (I) => I.preventDefault(),
                          onDrop: (I) => ke(I, a),
                          onMouseLeave: () => {
                            Te?.trackId === a.id && L(null);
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
                            Je.filter((I) => I.isDownbeat).map((I) => {
                              const ye = Math.min(
                                100,
                                I.frame / Math.max(1, Me) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ye}%` },
                                  "aria-hidden": "true"
                                },
                                `${a.id}-${I.id}`
                              );
                            }),
                            oe !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, oe / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Te && Te.trackId === a.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Te.frame / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${Z}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            a.kind === "subtitle" ? a.clips.flatMap(
                              (I) => I.subtitleCues.map((ye) => {
                                const Ve = ye.range.startTime.value, dt = Math.max(1, ye.range.duration.value), vt = Ve / Math.max(1, Me) * 100, zt = Math.max(
                                  8,
                                  dt / Math.max(1, Me) * 100
                                ), Nt = Ee !== null && Ee.cueId === ye.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Nt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${ye.id}`,
                                    style: {
                                      left: `${vt}%`,
                                      width: `${zt}%`,
                                      opacity: a.muted ? 0.45 : 1
                                    },
                                    onClick: () => N(I.id),
                                    onDoubleClick: (ve) => {
                                      if (ve.stopPropagation(), c(a)) return;
                                      se.current.open();
                                      const qe = {
                                        trackId: a.id,
                                        clipId: I.id,
                                        cueId: ye.id,
                                        text: ye.text,
                                        startFrame: Ve,
                                        endFrame: Ve + dt
                                      };
                                      ne.current = qe, je(qe);
                                    },
                                    children: Nt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (ve) => ve.stopPropagation(),
                                        onPointerDown: (ve) => ve.stopPropagation(),
                                        onBlur: (ve) => {
                                          const qe = ve.relatedTarget, ze = !!(qe && ve.currentTarget.contains(qe));
                                          se.current.handleBlur(
                                            ze,
                                            lt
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
                                              value: Ee.text,
                                              onChange: (ve) => {
                                                const qe = ve.target.value;
                                                je((ze) => {
                                                  const pt = ze ? { ...ze, text: qe } : null;
                                                  return ne.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (ve) => {
                                                (ve.key === "Enter" || ve.key === "Escape") && (ve.preventDefault(), se.current.handleKeyDown(
                                                  ve.key,
                                                  lt,
                                                  $t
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
                                              value: Ee.startFrame,
                                              onChange: (ve) => {
                                                const qe = Number(ve.target.value);
                                                je((ze) => {
                                                  const pt = ze ? { ...ze, startFrame: qe } : null;
                                                  return ne.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (ve) => {
                                                (ve.key === "Enter" || ve.key === "Escape") && (ve.preventDefault(), se.current.handleKeyDown(
                                                  ve.key,
                                                  lt,
                                                  $t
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
                                              value: Ee.endFrame,
                                              onChange: (ve) => {
                                                const qe = Number(ve.target.value);
                                                je((ze) => {
                                                  const pt = ze ? { ...ze, endFrame: qe } : null;
                                                  return ne.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (ve) => {
                                                (ve.key === "Enter" || ve.key === "Escape") && (ve.preventDefault(), se.current.handleKeyDown(
                                                  ve.key,
                                                  lt,
                                                  $t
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
                                                se.current.handleExplicitSave(
                                                  lt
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
                                        children: ye.text
                                      }
                                    )
                                  },
                                  ye.id
                                );
                              })
                            ) : a.clips.map((I) => {
                              const ye = me?.clipId === I.id, Ve = ye ? me.currentStartFrame : I.timelineStart.value, dt = ye ? me.currentDurationFrames : Math.max(1, wt(I, te)), vt = Ve / Math.max(1, Me) * 100, zt = Math.max(
                                4,
                                dt / Math.max(1, Me) * 100
                              ), Nt = I.id === d, ve = `clip:${I.id}`, qe = At(ve);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Nt,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Ve,
                                  "data-clip-duration-frames": dt,
                                  "data-ovs-target": ve,
                                  className: `timeline-clip ${Pn(a.kind)} ${Nt ? "clip-selected" : ""} ${ye ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${vt}%`,
                                    width: `${zt}%`,
                                    opacity: a.muted ? 0.45 : 1,
                                    ...qe ? {
                                      borderColor: qe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${qe.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ze) => jt(ze, "move", a, I),
                                  onMouseMove: (ze) => {
                                    if (pe !== "blade" || a.locked) return;
                                    const pt = p(ze, I);
                                    L({
                                      trackId: a.id,
                                      clipId: I.id,
                                      frame: pt
                                    });
                                  },
                                  onClick: (ze) => S(ze, a, I),
                                  onKeyDown: (ze) => {
                                    (ze.key === "Enter" || ze.key === " ") && (ze.preventDefault(), N(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ze) => jt(ze, "trim-in", a, I)
                                      }
                                    ),
                                    I.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${I.id}`,
                                        title: `入场转场 · ${I.transitionIn.presetId} (${I.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          I.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: I.name }),
                                      I.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${I.id}`,
                                          title: `公式与架构动效 · ${I.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      I.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${I.id}`,
                                          title: `3D 动效 · ${I.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!I.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${I.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      qe && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: qe.colorHex },
                                          children: qe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    a.kind === "audio" && Ot(I),
                                    I.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${I.id}`,
                                        title: `出场转场 · ${I.transitionOut.presetId} (${I.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          I.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ye && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: On(me.deltaFrames, te)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ze) => jt(ze, "trim-out", a, I)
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
const zn = {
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
function Ln(t, s) {
  return s ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function vs({
  locale: t,
  card: s,
  activePlan: n,
  conflictSession: o,
  autoApprovePolicy: i,
  conflictAuditLog: l,
  rolledBackAuditIds: d = [],
  activeCompareCandidateId: u,
  onSelectOption: g,
  onFreeformReply: x,
  onToggleSplitComparePatch: f,
  onToggleAutoApprovePolicy: v,
  onRollbackConflictAudit: b
}) {
  const [N, _] = r.useState(""), [T, z] = r.useState({}), $ = zn[s.triggerKind], Y = i ?? Es, D = [...s.options].sort((C, E) => C.recommended && !E.recommended ? -1 : !C.recommended && E.recommended ? 1 : 0), O = n ? Math.round(
    n.steps.reduce((C, E) => {
      const G = T[E.stepId], X = G?.enabledByUser ?? E.enabledByUser, Q = !!G?.downgradeToLocal;
      return !X || Q || E.routeTier !== "external_paid_hero" ? C : C + E.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, F = (C) => {
    C.preventDefault();
    const E = N.trim();
    E && (x(s, E), _(""));
  }, M = o?.candidates[0] ?? null, P = Pt(s.pausedNodeId), K = new Set(d), B = (l ?? []).filter(
    (C) => !K.has(C.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${$.toneClass}`,
      "data-testid": `needs-me-card-${s.triggerKind}`,
      "data-decision-id": s.decisionId,
      "data-paused-node": s.pausedNodeId,
      "data-orca-needs-you-sync": s.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": $.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? $.badgeZh : $.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${P}` : `Paused: ${P}` })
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
                    (O ?? n.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  n.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: n.steps.map((C) => {
                const E = T[C.stepId], G = E?.enabledByUser ?? C.enabledByUser, X = !!E?.downgradeToLocal, Q = Ln(C, X);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${G ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${C.stepId}`,
                    "data-route-tier": X ? "local_zero_cost" : C.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: G,
                            onChange: (H) => z((A) => ({
                              ...A,
                              [C.stepId]: {
                                ...A[C.stepId],
                                enabledByUser: H.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: C.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${Q.cls}`, children: Q.label }),
                        C.routeTier === "external_paid_hero" && !X && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${C.stepId}`,
                            onClick: () => z((H) => ({
                              ...H,
                              [C.stepId]: {
                                ...H[C.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  C.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: o.failingQcItemsZh.map((C) => /* @__PURE__ */ e.jsx("li", { children: C }, C)) })
              ] }),
              M && o.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    M.score.weightedTotal,
                    " 分"
                  ] }),
                  f && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${u === M.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => f(
                        M.candidateId,
                        M.patchPayload
                      ),
                      children: u === M.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: M.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: M.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: M.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: M.score.narrativeIntegrityScore
                  }
                ].map((C) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: C.label }),
                    /* @__PURE__ */ e.jsx("span", { children: C.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${C.val}%` }
                    }
                  ) })
                ] }, C.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: o.candidates.map((C, E) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${C.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      E + 1,
                      " ",
                      C.origin === "hybrid_merged" ? "融合最优" : C.authorBotIds.map((G) => Pt(G)).join(" + "),
                      " · ",
                      C.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      C.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                C.candidateId
              )) }),
              v && /* @__PURE__ */ e.jsx(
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
                        checked: Y.mode === "authorized_bot_auto",
                        onChange: (C) => v(C.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      Y.mode === "authorized_bot_auto" ? `开启 · >=${Y.minOutcomeScore}分且领先+${Y.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              B.length > 0 && b && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: B.slice(-2).map((C, E) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  E + 1,
                  " · ",
                  C.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${C.auditId}`,
                    onClick: () => b(C.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, C.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: s.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: D.map((C) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${C.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${C.optionId}`,
            "data-action-type": C.actionType,
            onClick: () => g(s, C, T),
            children: C.labelZh
          },
          C.optionId
        )) }),
        s.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: F, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${s.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: N,
              onChange: (C) => _(C.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Bn = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], Hn = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Wn(t) {
  return Et[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Za(t) {
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function Un(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function _i({
  locale: t,
  demoBusy: s,
  demoStatusMessage: n,
  pendingPatches: o,
  takeProposals: i,
  activeComparePatchId: l,
  activeCompareCandidateId: d = null,
  guardrailMessage: u,
  permissionMode: g = "ask_before_generating",
  budgetGuard: x = ns,
  costLedger: f = [],
  activeExecutionPlan: v = null,
  pendingNeedsMeCards: b = [],
  conflictSessions: N = [],
  autoApprovePolicy: _,
  conflictAuditLog: T = [],
  rolledBackAuditIds: z = [],
  initialCostLedgerOpen: $ = !1,
  roomTitle: Y = null,
  roomMode: D = "local_builtin_studio",
  orcaConnected: O = !1,
  discoveredBots: F,
  defaultResponderBotId: M = "director-bot",
  roomMessages: P = [],
  harnessManifest: K,
  continueInOrcaNote: B = null,
  queuedFollowUps: C = [],
  initialTeamMenuOpen: E = !1,
  initialMoreMenuOpen: G = !1,
  initialMembersPopoverOpen: X = !1,
  onSetDefaultResponderBotId: Q,
  onOpenManageBotsDrawer: H,
  onOpenImportOrcaGroupWizard: A,
  onOpenCreateTeamTemplateWizard: J,
  onContinueInOrca: W,
  onSendRoomMessage: U,
  onInterruptTurn: ue,
  onQueueFollowUp: pe,
  onRunFourBotDemo: be,
  onSendInstruction: m,
  onAcceptPatch: re,
  onRetryPatch: ae,
  onRejectPatch: Fe,
  onToggleComparePatch: Xe,
  onPromoteTakeProposal: Ze,
  onChangePermissionMode: ge,
  onUpdateBudgetCap: Le,
  onSelectNeedsMeOption: Ne,
  onFreeformNeedsMeReply: at,
  onToggleSplitCompareCandidate: Ye,
  onToggleAutoApprovePolicy: Te,
  onRollbackConflictAudit: L,
  shotRoutingPreview: oe = null,
  onOpenModelSettings: ee
}) {
  const [me, Se] = r.useState(""), [Ee, je] = r.useState(E), [Ke, xe] = r.useState(G), [it, ot] = r.useState(
    X
  ), [$e, Ce] = r.useState($), [Pe, Qe] = r.useState([]), [Ue, He] = r.useState(!1), [w, ne] = r.useState(""), [se, le] = r.useState(!1), [fe, Ae] = r.useState(!1), [De, te] = r.useState(!1), [nt, Me] = r.useState({}), ht = r.useRef(null), et = r.useRef(null), tt = r.useRef(null), Je = r.useRef(null), st = ss(f), Ge = F && F.length > 0 ? F : Fs(M), j = D === "orca_linked_group" ? Ge.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : Ge.filter((a) => a.origin === "builtin_local_perspective"), Z = j.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, de = Z > 0 ? "orca_linked_group" : "local_builtin_studio", he = j.find((a) => a.botId === M) ?? j[0] ?? null, _e = K ?? $s({
    roomMode: de,
    orcaConnected: O,
    linkedBotCount: Z
  }), Be = [...P].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), Oe = () => {
    je(!1), xe(!1), ot(!1);
  }, Ie = () => {
    He(!1), te(!1), le(!1), Ae(!1), Ce(!1);
  }, We = Ee || Ke || it || Ue || De || se || fe || $e;
  r.useEffect(() => {
    if (!We) return;
    const a = (y) => {
      y.key === "Escape" && (Oe(), Ie());
    }, h = (y) => {
      const k = y.target;
      if (k instanceof Node) {
        if (!ht.current?.contains(k)) {
          Oe(), Ie();
          return;
        }
        et.current?.contains(k) || Oe(), tt.current?.contains(k) || Ie();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", h), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", h);
    };
  }, [We]);
  const c = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, R = (a) => {
    Se(a), a.startsWith("/") ? (le(!0), te(!1), Ae(!1), Ce(!1)) : le(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (te(!0), Ae(!1), Ce(!1)) : te(!1);
  }, rt = (a) => {
    const h = a.trim().replace(/^["']|["']$/g, "");
    if (!h) return;
    const y = h.split(/[/\\]/).pop() ?? h, k = {
      attachmentId: `att_${Date.now()}_${Pe.length + 1}`,
      kind: Za(y),
      filePath: h,
      displayName: y
    };
    Qe(
      (q) => q.some((ie) => ie.filePath === h) ? q : [...q, k]
    ), ne(""), He(!1);
  }, St = (a) => {
    a.preventDefault();
    const h = Array.from(a.dataTransfer?.files ?? []);
    if (h.length === 0) return;
    const y = h.map((k, q) => ({
      attachmentId: `att_drop_${Date.now()}_${q}`,
      kind: Za(k.name),
      filePath: k.path || `/dropped/${k.name}`,
      displayName: k.name,
      ...k.type ? { mimeType: k.type } : {},
      ...Number.isFinite(k.size) ? { sizeBytes: k.size } : {}
    }));
    Qe((k) => [...k, ...y]);
  }, bt = (a = !1) => {
    const h = me.trim();
    if (!(!h && Pe.length === 0)) {
      if (a && pe) {
        pe(h), Se(""), Je.current && (Je.current.style.height = "auto");
        return;
      }
      U ? U({
        content: h,
        ...Pe.length > 0 ? { attachments: Pe } : {}
      }) : m(h), Se(""), Qe([]), Ie(), Je.current && (Je.current.style.height = "auto");
    }
  }, Ft = (a) => {
    a.preventDefault(), bt(!1);
  }, jt = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), bt(!!Be));
  }, p = (a) => {
    const h = a.displayName.replace(/\s+/g, ""), y = me.replace(
      /(?:^|\s)@[^\s"]*$/,
      (k) => k.startsWith(" ") ? ` @${h} ` : `@${h} `
    );
    Se(
      y === me ? `${me}@${h} ` : y
    ), te(!1);
  }, S = (a) => {
    Me((h) => ({
      ...h,
      [a]: !h[a]
    }));
  }, V = () => {
    ge?.(g === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, ke = he ? he.displayName : "分镜导演", lt = _e.mcpServers[0], $t = Y?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ut = de === "orca_linked_group" ? `${Z} 位真实 Bot 已连接 · 默认负责人：${ke}` : `本地协作模式 · 默认负责人：${ke}（连接 Orca 后可切换真实团队）`, Vt = new Set(z), Ct = [...T].reverse().find((a) => !Vt.has(a.auditId)), Zt = o.length > 0 || i.length > 0, At = P.length > 0 || b.length > 0 || !!(oe && oe.length > 0) || !!(Ct && L), Ot = `$${st.toFixed(2)}/$${Un(
    x.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: ht,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": de,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: et,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${de === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": de === "orca_linked_group" ? "green" : "muted",
                    title: Ut,
                    "aria-label": Ut
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: $t, children: $t }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": it,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${ke}）`,
                    onClick: () => {
                      const a = !it;
                      Oe(), ot(a);
                    },
                    children: [
                      j.length,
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
                    className: `ovs-header-icon-btn ${Ee ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Ee,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Ee;
                      Oe(), je(a);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Ke ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Ke,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Ke;
                      Oe(), xe(a);
                    },
                    children: "···"
                  }
                )
              ] }),
              it && /* @__PURE__ */ e.jsxs(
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
                        ke,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: de === "orca_linked_group" ? `${Z} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    j.map((a) => {
                      const h = a.botId === he?.botId, y = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, k = y ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${h ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${a.botId}`,
                          "data-origin": a.origin,
                          "data-link-state": a.linkState,
                          "data-default-lead": String(h),
                          "data-online-dot": y ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${k}`,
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
                                className: `ovs-crown-btn ${h ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${a.botId}`,
                                title: h ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${a.displayName}）`,
                                "aria-label": `设 ${a.displayName} 为默认负责人`,
                                "aria-pressed": h,
                                onClick: () => {
                                  Q?.(a.botId), ot(!1);
                                },
                                children: h ? "★ 默认" : "☆ 设为默认"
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
              Ee && /* @__PURE__ */ e.jsxs(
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
                          je(!1), A?.();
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
                          je(!1), J?.();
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
                          je(!1), H?.();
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
                          je(!1), W?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    lt && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${lt.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: lt.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Ke && /* @__PURE__ */ e.jsxs(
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
                          xe(!1), be("brand-15s-flagship");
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
                          xe(!1), be("tech-unboxing-15s");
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
                          xe(!1), be("mood-color-demo");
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
                          xe(!1), Ie(), Ce((a) => !a);
                        },
                        children: [
                          "费用账本（",
                          Ot,
                          "）"
                        ]
                      }
                    ),
                    ee && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          xe(!1), ee();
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
              u && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: u
                }
              ),
              !At && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Bn.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      U ? U({ content: a }) : m(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              P.map((a) => {
                const h = a.turnTrace, y = !!nt[a.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${a.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${a.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: a.senderName }),
                        h && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${h.state}`,
                            "data-testid": `turn-state-pill-${a.messageId}`,
                            children: Hn[h.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: a.content }),
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((k) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        k.displayName
                      ] }, k.attachmentId)) }),
                      h?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${a.messageId}`,
                          children: [
                            "💭 ",
                            h.thinkingSummary
                          ]
                        }
                      ),
                      h && h.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${a.messageId}`,
                            "aria-expanded": y,
                            onClick: () => S(a.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                h.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: y ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        y && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${a.messageId}`,
                            children: h.toolCalls.map((k) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: k.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(k.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                k.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                k.outputSummary
                              ] })
                            ] }, k.callId))
                          }
                        )
                      ] }),
                      h?.artifactLinks && h.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: h.artifactLinks.map((k) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            k.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            k.labelZh
                          ] }, k.artifactId))
                        }
                      ),
                      h && (h.state === "working" || h.state === "thinking" || h.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${a.messageId}`,
                          onClick: () => ue?.(a.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  a.messageId
                );
              }),
              oe && oe.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        oe.reduce((a, h) => a + h.estimatedCostUsd, 0).toFixed(2),
                        oe.some((a) => a.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: oe.map((a, h) => {
                      const y = a.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${h + 1}`,
                          "data-channel": a.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              h + 1,
                              " 镜 ·",
                              " ",
                              a.shotSemanticClass === "title_typography" ? "标题字卡" : a.shotSemanticClass === "infographic_motion" ? "数据动效" : a.shotSemanticClass === "brand_endcard" ? "品牌落版" : a.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: y ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: y ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((k) => Pt(k)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
                const h = a.conflictId ? N.find(
                  (k) => k.conflictId === a.conflictId
                ) ?? null : null, y = (a.planId && v?.planId === a.planId, v);
                return /* @__PURE__ */ e.jsx(
                  vs,
                  {
                    locale: t,
                    card: a,
                    activePlan: y,
                    conflictSession: h,
                    autoApprovePolicy: _,
                    conflictAuditLog: T,
                    rolledBackAuditIds: z,
                    activeCompareCandidateId: d,
                    onSelectOption: (k, q, ie) => Ne?.(k, q, ie),
                    onFreeformReply: (k, q) => at?.(k, q),
                    onToggleSplitComparePatch: Ye,
                    onToggleAutoApprovePolicy: Te,
                    onRollbackConflictAudit: L
                  },
                  a.decisionId
                );
              }) }),
              Ct && L && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Ct.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Ct.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => L(Ct.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              At && Zt && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: o.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  o.map((a) => {
                    const h = Wn(a.authorBotId), y = l === a.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${a.patchId}`,
                        style: { borderLeftColor: h.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${h.colorHex}26`,
                                  color: h.colorHex,
                                  borderColor: `${h.colorHex}66`
                                },
                                children: h.displayNameZh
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
                                onClick: () => re(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${y ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => Xe(a.patchId),
                                children: y ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${a.patchId}`,
                                onClick: () => ae(a.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${a.patchId}`,
                                onClick: () => Fe(a.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      a.patchId
                    );
                  }),
                  i.slice(0, 3).map((a) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${a.takeId}`,
                      style: {
                        borderLeftColor: Et["director-bot"].colorHex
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
                              children: Et["director-bot"].displayNameZh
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
                            onClick: () => Ze(a.clipId, a.takeId),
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
            ref: tt,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: Ft,
            onDragOver: (a) => a.preventDefault(),
            onDrop: St,
            children: [
              $e && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        x.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        Ot
                      ] })
                    ] }),
                    Le && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((a) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${x.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => Le(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      ee && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: ee,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    f.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: f.slice(-6).map((a) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Pt(a.stepId),
                        " ·",
                        " ",
                        Pt(a.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (a.actualCostUsd ?? a.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, a.entryId)) })
                  ]
                }
              ),
              Ue && /* @__PURE__ */ e.jsxs(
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
                        value: w,
                        onChange: (a) => ne(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => rt(w),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              De && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: j.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${a.botId}`,
                      onClick: () => p(a),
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
              se && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: _e.slashCommands.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${a.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${a.command.slice(1)}`,
                      disabled: !a.available,
                      onClick: () => {
                        Se(`${a.command} `), le(!1);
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
              fe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: _e.installedSkills.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${a.skillId}`,
                      onClick: () => {
                        Se(a.triggerPromptZh), Ae(!1);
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
                Pe.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Pe.map((a) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => Qe(
                                (h) => h.filter(
                                  (y) => y.attachmentId !== a.attachmentId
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
                C.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      C.length,
                      "）：",
                      C[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: Je,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${ke}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: me,
                    onChange: (a) => {
                      R(a.target.value), c(a.target);
                    },
                    onKeyDown: jt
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
                            className: `ovs-composer-icon-btn ${Ue ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const a = !Ue;
                              Ie(), He(a);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${De ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const a = !De;
                              Ie(), te(a);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${se ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !se;
                              Ie(), le(a);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${fe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const a = !fe;
                              Ie(), Ae(a);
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
                            className: `ovs-composer-pill-btn ${g === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": g,
                            "aria-pressed": g === "generate_without_asking",
                            title: g === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: V,
                            children: g === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${$e ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": $e,
                            title: `点击展开费用账本（单次上限 $${x.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !$e;
                              Ie(), Ce(a);
                            },
                            children: Ot
                          }
                        ),
                        Be ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ue?.(Be.messageId),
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
                              onClick: () => bt(!0),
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
function Jt(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:)/i.test(t.mediaRef.uri));
}
function Ga(t, s, n, o, i, l, d, u) {
  const g = Jt(t) ? t.mediaRef.uri : void 0, x = t?.mediaRef.kind === "image", f = g ? d?.[g] : void 0, [v, b] = r.useState(), N = f ?? (v?.uri === g ? v?.url : void 0), [_, T] = r.useState(), z = r.useRef(null), $ = t ? Re(t.sourceRange.startTime) + Math.min(Math.max(0, Re(t.sourceRange.duration) - 1e-3), Math.max(0, s)) : 0, Y = r.useRef({ sourceTime: $, playing: n, muted: o });
  return Y.current = { sourceTime: $, playing: n, muted: o }, r.useEffect(() => {
    if (!g || f || !u) return;
    let D = !0;
    return u(g).then((O) => {
      D && b({ uri: g, url: O });
    }).catch(() => {
    }), () => {
      D = !1;
    };
  }, [g, f, u]), r.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const D = document.createElement("canvas");
    D.width = i, D.height = l;
    const O = D.getContext("2d", { willReadFrequently: !0 });
    if (!O) return;
    const F = (C, E, G) => {
      if (!E || !G) return;
      const X = Math.min(i / E, l / G);
      O.fillStyle = "#000", O.fillRect(0, 0, i, l), O.drawImage(C, (i - E * X) / 2, (l - G * X) / 2, E * X, G * X), T({ url: N, frame: O.getImageData(0, 0, i, l) });
    };
    if (x) {
      const C = new Image();
      return C.crossOrigin = "anonymous", C.onload = () => F(C, C.naturalWidth, C.naturalHeight), C.src = N, () => {
        C.onload = null, C.removeAttribute("src");
      };
    }
    const M = document.createElement("video");
    z.current = M, M.playsInline = !0, M.crossOrigin = "anonymous", M.preload = "auto";
    let P;
    const K = () => {
      !M.seeking && M.readyState >= 2 && F(M, M.videoWidth, M.videoHeight);
    }, B = () => {
      z.current === M && (K(), P = M.requestVideoFrameCallback(B));
    };
    return M.onloadedmetadata = () => Ka(M, Y.current, !0), M.onloadeddata = K, M.onseeked = K, M.requestVideoFrameCallback ? P = M.requestVideoFrameCallback(B) : M.ontimeupdate = K, M.src = N, () => {
      z.current = null, P !== void 0 && M.cancelVideoFrameCallback(P), M.pause(), M.onloadedmetadata = M.onloadeddata = M.onseeked = M.ontimeupdate = null, M.removeAttribute("src"), M.load();
    };
  }, [N, x, i, l]), r.useEffect(() => {
    z.current && Ka(z.current, Y.current);
  }, [N, t?.id, $, n, o]), _?.url === N ? _?.frame : void 0;
}
function Ka(t, { sourceTime: s, playing: n, muted: o }, i = !1) {
  if (t.muted = o, n || t.pause(), !t.readyState) return;
  const l = Math.min(s, Math.max(0, t.duration - 1e-3));
  Number.isFinite(l) && Math.abs(t.currentTime - l) > (n && !i ? 0.15 : 2e-3) && (t.currentTime = l), n && t.paused && t.play().catch(() => {
  });
}
const Ca = 0.25, ka = 4, pa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], qa = [0.5, 1, 1.5, 2, 3], ct = 480, ut = 270;
function Xa(t) {
  if (!Number.isFinite(t)) return 1;
  const s = Math.max(Ca, Math.min(ka, t));
  return Math.round(s * 100) / 100;
}
function Ya(t, s) {
  if (s === "in")
    return pa.find((o) => o > t + 1e-4) ?? ka;
  for (let n = pa.length - 1; n >= 0; n -= 1) {
    const o = pa[n];
    if (o < t - 1e-4)
      return o;
  }
  return Ca;
}
function Vn(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function ha(t, s) {
  const n = ea(t.rate), o = ea(s);
  return n.num === o.num && n.den === o.den ? t.value : as(t, s, "nearest").value;
}
function Zn(t, s, n) {
  const o = Number.isFinite(n) && n > 0 ? n : 24, i = Math.max(0, ha(s, o)), l = t.filter((x) => x.kind === "subtitle");
  if (l.length === 0) return [];
  const d = l.some((x) => x.solo), u = l.filter(
    (x) => !x.muted && (!d || x.solo)
  ), g = [];
  for (const x of u)
    for (const f of x.clips)
      if (f.enabled)
        for (const v of f.subtitleCues) {
          if (!v.text || v.text.trim().length === 0) continue;
          const b = Math.max(0, ha(v.range.startTime, o)), N = Math.max(1, ha(v.range.duration, o)), _ = b + N;
          b <= i && i < _ && g.push(v);
        }
  return g;
}
function Gn(t, s, n) {
  const o = Math.max(0, Re(n));
  let i = null;
  for (const N of t.tracks)
    if (!(N.kind !== "video" || N.muted)) {
      for (const _ of N.clips) {
        if (!_.enabled) continue;
        const T = Re(_.timelineStart), z = T + Math.max(0.04, Re(_.sourceRange.duration));
        if (o >= T - 1e-4 && o <= z + 1e-4) {
          if (_.transitionIn || _.transitionOut) {
            i = _;
            break;
          }
          i || (i = _);
        }
      }
      if (i && (i.transitionIn || i.transitionOut))
        break;
    }
  if (i || (i = s), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const l = Re(i.timelineStart), d = Math.max(0.04, Re(i.sourceRange.duration)), u = l + d;
  if (o < l - 1e-4 || o > u + 1e-4)
    return null;
  const g = t.tracks.find(
    (N) => N.clips.some((_) => _.id === i.id)
  ), x = g ? [...g.clips].sort(
    (N, _) => Re(N.timelineStart) - Re(_.timelineStart)
  ) : [], f = x.findIndex((N) => N.id === i.id), v = f > 0 ? x[f - 1] ?? null : null, b = f >= 0 && f < x.length - 1 ? x[f + 1] ?? null : null;
  if (i.transitionIn) {
    const N = i.transitionIn, _ = Math.max(0.04, Math.min(N.durationSec, d * 0.5)), T = o - l;
    if (T >= -1e-4 && T <= _ + 1e-4) {
      const z = Math.max(0.02, Math.min(0.98, T / _)), $ = _a(N.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: N,
        progress: z,
        displayNameZh: $.displayNameZh,
        displayNameEn: $.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: z,
          easing: N.easing,
          smoothness: N.params?.smoothness,
          strength: N.params?.strength,
          squaresX: N.params?.squaresX,
          squaresY: N.params?.squaresY,
          fromSeed: v?.id,
          toSeed: i.id,
          fadeFromBlack: v === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const N = i.transitionOut, _ = Math.max(0.04, Math.min(N.durationSec, d * 0.5)), T = u - _;
    if (o >= T - 1e-4 && o <= u + 1e-4) {
      const z = Math.max(0.02, Math.min(0.98, (o - T) / _)), $ = _a(N.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: N,
        progress: z,
        displayNameZh: $.displayNameZh,
        displayNameEn: $.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: z,
          easing: N.easing,
          smoothness: N.params?.smoothness,
          strength: N.params?.strength,
          squaresX: N.params?.squaresX,
          squaresY: N.params?.squaresY,
          fromSeed: i.id,
          toSeed: b?.id,
          fadeToBlack: b === null
        }
      };
    }
  }
  return null;
}
function Ja(t) {
  const s = t?.metadata?.commercialMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const n = s, o = Qs.safeParse(n.templateId);
  if (!o.success) return null;
  const i = ls(o.data), l = en.safeParse({
    ...i.defaultParams,
    ...typeof n.params == "object" && n.params !== null ? n.params : {}
  });
  return {
    templateId: o.data,
    nameZh: i.nameZh,
    nameEn: i.nameEn,
    params: l.success ? l.data : i.defaultParams
  };
}
function Kn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  let l = null, d = null;
  for (const x of t.tracks)
    if (!(x.kind !== "video" || x.muted)) {
      for (const f of x.clips) {
        if (!f.enabled) continue;
        const v = Re(f.timelineStart), b = Math.max(0.04, Re(f.sourceRange.duration)), N = v + b;
        if (i >= v - 1e-4 && i <= N + 1e-4) {
          const _ = Ja(f);
          if (_) {
            l = f, d = _;
            break;
          }
        }
      }
      if (l && d)
        break;
    }
  if (l && d) {
    const x = Re(l.timelineStart), f = Math.max(0, i - x), v = Math.min(d.params.durationSec, f);
    return {
      ...d,
      clipId: l.id,
      mode: o ? "playback" : "scrub",
      localTimeSec: v
    };
  }
  if (o)
    return null;
  const u = Ja(s);
  if (!s || !u)
    return null;
  const g = Math.min(
    u.params.durationSec,
    Math.max(0.35, u.params.durationSec * 0.35)
  );
  return {
    ...u,
    clipId: s.id,
    mode: "audition",
    localTimeSec: g
  };
}
function Qa(t) {
  const s = t?.metadata?.programmaticMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const n = s, o = Rs.safeParse(n.templateId);
  if (!o.success) return null;
  const i = ds(o.data), l = Ps.safeParse({
    ...i.defaultParams,
    ...typeof n.params == "object" && n.params !== null ? n.params : {}
  });
  return {
    templateId: o.data,
    titleZh: i.title,
    titleEn: i.titleEn,
    params: l.success ? l.data : i.defaultParams
  };
}
function qn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled || !u.mathExplainer) continue;
        const g = Re(u.timelineStart), x = Math.max(0.04, Re(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + x + 1e-4) {
          const f = aa(u.mathExplainer.templateId);
          return {
            clipId: u.id,
            scene: u.mathExplainer,
            titleZh: f.title,
            titleEn: f.titleEn,
            mode: o ? "playback" : "scrub",
            localTimeSec: Math.min(
              u.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (o || !s?.mathExplainer) return null;
  const l = aa(s.mathExplainer.templateId);
  return {
    clipId: s.id,
    scene: s.mathExplainer,
    titleZh: l.title,
    titleEn: l.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      s.mathExplainer.durationSec,
      Math.max(0.45, s.mathExplainer.durationSec * 0.45)
    )
  };
}
function Xn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled || !u.motion3D) continue;
        const g = Re(u.timelineStart), x = Math.max(0.04, Re(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + x + 1e-4) {
          const f = ta(u.motion3D.presetId);
          return {
            clipId: u.id,
            scene: u.motion3D,
            titleZh: f.title,
            titleEn: f.titleEn,
            mode: o ? "playback" : "scrub",
            localTimeSec: Math.min(u.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (o || !s?.motion3D) return null;
  const l = ta(s.motion3D.presetId);
  return {
    clipId: s.id,
    scene: s.motion3D,
    titleZh: l.title,
    titleEn: l.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      s.motion3D.durationSec,
      Math.max(0.4, s.motion3D.durationSec * 0.4)
    )
  };
}
function Yn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled) continue;
        const g = Re(u.timelineStart), x = Math.max(0.04, Re(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + x + 1e-4) {
          const f = Qa(u);
          if (f)
            return {
              clipId: u.id,
              ...f,
              mode: o ? "playback" : "scrub",
              localTimeSec: Math.min(f.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (o) return null;
  const l = Qa(s);
  return !s || !l ? null : {
    clipId: s.id,
    ...l,
    mode: "audition",
    localTimeSec: Math.min(
      l.params.durationSec,
      Math.max(0.45, l.params.durationSec * 0.45)
    )
  };
}
function Ti({
  locale: t,
  project: s,
  activeClip: n,
  activeGraph: o,
  playbackUrls: i,
  resolveMediaPlaybackUrl: l,
  luts: d,
  playhead: u,
  isPlaying: g,
  canUndo: x,
  canRedo: f,
  cursorsHidden: v,
  splitCompareOpen: b,
  splitPositionPct: N,
  comparePatch: _,
  isExpanded: T = !1,
  onToggleExpand: z,
  onTogglePlay: $,
  onUndo: Y,
  onRedo: D,
  onToggleCursorsHidden: O,
  onToggleSplitCompare: F,
  onChangeSplitPosition: M
}) {
  const [P, K] = r.useState("16:9"), [B, C] = r.useState(!1), [E, G] = r.useState("fit"), [X, Q] = r.useState(1), [H, A] = r.useState({
    x: 0,
    y: 0
  }), [J, W] = r.useState(!1), [U, ue] = r.useState({ width: 0, height: 0 }), pe = r.useRef(null), be = r.useRef(null), m = r.useRef(null), re = r.useRef(null), ae = r.useRef(null), Fe = r.useRef(null), Xe = r.useRef(null), Ze = r.useRef(null), ge = r.useRef(null), Le = r.useRef(null), [Ne, at] = r.useState(!1);
  r.useEffect(() => {
    const j = pe.current;
    if (!j) return;
    (() => {
      const he = j.getBoundingClientRect();
      if (he.width > 0 && he.height > 0) {
        const _e = Math.floor(he.width), Be = Math.floor(he.height);
        ue(
          (Oe) => Oe.width === _e && Oe.height === Be ? Oe : { width: _e, height: Be }
        );
      }
    })();
    let de = null;
    return typeof ResizeObserver < "u" && (de = new ResizeObserver((he) => {
      const _e = he[0];
      if (!_e) return;
      const Be = Math.floor(_e.contentRect.width), Oe = Math.floor(_e.contentRect.height);
      Be > 0 && Oe > 0 && ue(
        (Ie) => Ie.width === Be && Ie.height === Oe ? Ie : { width: Be, height: Oe }
      );
    }), de.observe(j)), () => {
      de?.disconnect();
    };
  }, []);
  const Ye = r.useMemo(() => {
    if (U.width <= 0 || U.height <= 0) return null;
    const j = Vn(P), Z = Math.max(1, U.width - 4), de = Math.max(1, U.height - 4), he = Math.max(1, Math.floor(Math.min(Z, de * j))), _e = Math.max(1, Math.floor(he / j));
    return { width: he, height: _e };
  }, [U.width, U.height, P]), Te = E === "fit" ? 1 : X, L = E === "custom" && X > 1, oe = r.useMemo(() => {
    if (!L) return { maxX: 0, maxY: 0 };
    const j = Ye?.width ?? ct, Z = Ye?.height ?? ut, de = U.width > 0 ? U.width : j, he = U.height > 0 ? U.height : Z;
    return {
      maxX: Math.max(0, Math.round((j * X - de) / 2)),
      maxY: Math.max(0, Math.round((Z * X - he) / 2))
    };
  }, [L, Ye, U.width, U.height, X]), ee = r.useCallback(
    (j, Z) => ({
      x: Math.max(-oe.maxX, Math.min(oe.maxX, Math.round(j))),
      y: Math.max(-oe.maxY, Math.min(oe.maxY, Math.round(Z)))
    }),
    [oe.maxX, oe.maxY]
  ), me = r.useMemo(
    () => L ? ee(H.x, H.y) : { x: 0, y: 0 },
    [L, ee, H.x, H.y]
  ), Se = r.useCallback(() => {
    G("fit"), Q(1), A({ x: 0, y: 0 });
  }, []), Ee = r.useCallback((j) => {
    const Z = Xa(j);
    G("custom"), Q(Z), Z <= 1 && A({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const j = pe.current;
    if (!j) return;
    const Z = (de) => {
      if (!(de.ctrlKey || de.metaKey)) return;
      de.preventDefault();
      const he = de.deltaY < 0 ? 1.2 : 1 / 1.2;
      G("custom"), Q((_e) => {
        const Be = Xa(_e * he);
        return Be <= 1 && A({ x: 0, y: 0 }), Be;
      });
    };
    return j.addEventListener("wheel", Z, { passive: !1 }), () => {
      j.removeEventListener("wheel", Z);
    };
  }, []), r.useEffect(() => () => {
    Ze.current?.(), Ze.current = null;
  }, []);
  const je = r.useMemo(() => sa(d), [d]), Ke = r.useMemo(
    () => Zn(
      s.tracks,
      u,
      s.settings.fps
    ),
    [s.tracks, u, s.settings.fps]
  ), xe = r.useMemo(
    () => Gn(s, n, u),
    [s, n, u]
  ), it = Re(u), ot = (j) => j ? s.tracks.flatMap((Z) => Z.clips).find((Z) => Z.id === j && Z.enabled) : void 0, $e = s.tracks.filter((j) => j.kind === "video" && !j.muted).flatMap((j) => j.clips).find((j) => {
    const Z = it - Re(j.timelineStart);
    return j.enabled && Z >= 0 && Z < Re(j.sourceRange.duration);
  }), Ce = !g && Jt(n) ? n : Jt($e) || g && Jt(n) ? $e : n, Pe = xe?.edge === "in" ? ot(xe.blendOptions.fromSeed) : ot(xe?.blendOptions.toSeed), Qe = Ga(
    Ce,
    Ce ? it - Re(Ce.timelineStart) : 0,
    g,
    !1,
    ct,
    ut,
    i,
    l
  ), Ue = xe?.transition.durationSec ?? 0, He = Pe ? Re(Pe.sourceRange.duration) : 0, w = (xe?.edge === "in" ? He - Ue : 0) + Ue * (xe?.progress ?? 0), ne = Ga(
    Pe?.id !== Ce?.id ? Pe : null,
    w,
    !1,
    !0,
    ct,
    ut,
    i,
    l
  ), se = r.useMemo(
    () => Kn(
      s,
      n,
      u,
      g
    ),
    [s, n, u, g]
  ), le = r.useMemo(
    () => Xn(s, n, u, g),
    [s, n, u, g]
  ), fe = r.useMemo(
    () => qn(
      s,
      n,
      u,
      g
    ),
    [s, n, u, g]
  ), Ae = r.useMemo(
    () => Yn(
      s,
      n,
      u,
      g
    ),
    [s, n, u, g]
  ), De = r.useMemo(() => {
    if (!b || !o)
      return null;
    const j = _ ?? {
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
      const Z = Ds(s, {
        ...j,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: Z.nodeGraphs.find((he) => he.id === o.id) ?? Z.nodeGraphs[0] ?? o,
        luts: sa(Z.luts),
        label: j.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: je,
        label: j.summaryZh ?? "Bot 新方案"
      };
    }
  }, [b, o, _, s, je]);
  r.useEffect(() => {
    let j = !1;
    const Z = Oa(), de = Oa();
    return Fe.current = Z, Xe.current = de, Promise.all([
      Z.initialize(m.current),
      de.initialize(ae.current)
    ]).then(() => {
      j || at(!0);
    }), () => {
      j = !0, Z.dispose(), de.dispose(), Fe.current = null, Xe.current = null;
    };
  }, []), r.useEffect(() => {
    const j = s.nodeGraphs.find((he) => he.id === Ce?.nodeGraphId) ?? o;
    if (!Ne || !j || !Aa(j)?.ok) return;
    const de = {
      ...Ce && Qe ? { [Ce.id]: Qe } : {},
      ...Pe && ne ? { [Pe.id]: ne } : {}
    };
    za({
      graph: j,
      luts: je,
      activeClip: Ce ?? null,
      playhead: u,
      width: ct,
      height: ut,
      renderer: Fe.current ?? void 0,
      transitionBlend: xe?.blendOptions ?? null,
      decodedFrames: de
    }), b && De && ae.current && (Xe.current?.attachFallbackCanvas(ae.current), Aa(De.graph)?.ok && za({
      graph: De.graph,
      luts: De.luts,
      activeClip: Ce ?? null,
      playhead: u,
      width: ct,
      height: ut,
      renderer: Xe.current ?? void 0,
      transitionBlend: xe?.blendOptions ?? null,
      decodedFrames: de
    }));
  }, [
    Ne,
    o,
    je,
    Ce,
    s.nodeGraphs,
    Qe,
    Pe,
    ne,
    u,
    b,
    De,
    xe
  ]), r.useEffect(() => {
    const j = re.current;
    if (!j) return;
    const Z = j.getContext("2d");
    if (!Z) return;
    if (fe) {
      const he = tn({
        scene: fe.scene,
        timeSec: fe.localTimeSec,
        width: ct,
        height: ut
      });
      Kt(Z, he);
      return;
    }
    if (le) {
      const he = an({
        scene: le.scene,
        timeSec: le.localTimeSec,
        width: ct,
        height: ut
      });
      Kt(Z, he);
      return;
    }
    if (Ae) {
      const he = sn({
        templateId: Ae.templateId,
        timeSec: Ae.localTimeSec,
        params: Ae.params,
        width: ct,
        height: ut
      });
      Kt(Z, he);
      return;
    }
    if (!se) {
      Z.clearRect(0, 0, ct, ut);
      return;
    }
    const de = nn({
      templateId: se.templateId,
      timeSec: se.localTimeSec,
      params: se.params,
      width: ct,
      height: ut
    });
    Kt(Z, de);
  }, [fe, le, Ae, se]);
  const te = (j) => {
    const Z = be.current;
    if (!Z) return;
    const de = Z.getBoundingClientRect();
    if (de.width <= 0) return;
    const he = Math.round(
      Math.max(0, Math.min(100, (j - de.left) / de.width * 100))
    );
    M(he);
  }, nt = (j) => {
    if (j.stopPropagation(), j.preventDefault(), Le.current = j.pointerId, C(!0), typeof j.currentTarget.setPointerCapture == "function")
      try {
        j.currentTarget.setPointerCapture(j.pointerId);
      } catch {
      }
    te(j.clientX);
  }, Me = (j) => {
    B && (Le.current !== null && typeof j.pointerId == "number" && j.pointerId !== Le.current || (j.stopPropagation(), te(j.clientX)));
  }, ht = (j) => {
    if (B && !(Le.current !== null && typeof j.pointerId == "number" && j.pointerId !== Le.current) && (j.stopPropagation(), Le.current = null, C(!1), typeof j.currentTarget.releasePointerCapture == "function"))
      try {
        j.currentTarget.releasePointerCapture(j.pointerId);
      } catch {
      }
  }, et = (j) => {
    if (!L || typeof j.button == "number" && j.button !== 0 || j.target instanceof Element && j.target.closest('[data-testid="split-compare-divider"]'))
      return;
    j.preventDefault(), Ze.current?.(), Ze.current = null;
    const Z = j.currentTarget, de = j.pointerId;
    if (ge.current = de, typeof Z.setPointerCapture == "function")
      try {
        Z.setPointerCapture(de);
      } catch {
      }
    const he = j.clientX, _e = j.clientY, Be = me.x, Oe = me.y, Ie = (R) => {
      const rt = R;
      if (ge.current !== null && typeof rt.pointerId == "number" && rt.pointerId !== ge.current || !Number.isFinite(rt.clientX) || !Number.isFinite(rt.clientY))
        return;
      const St = rt.clientX - he, bt = rt.clientY - _e;
      A(ee(Be + St, Oe + bt));
    }, We = () => {
      if (ge.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ie), window.removeEventListener("pointerup", c), window.removeEventListener("pointercancel", c), window.removeEventListener("blur", c)), typeof Z.releasePointerCapture == "function")
        try {
          Z.releasePointerCapture(de);
        } catch {
        }
    }, c = (R) => {
      R.type !== "blur" && ge.current !== null && typeof R.pointerId == "number" && R.pointerId !== ge.current || (Ze.current = null, We(), W(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ie), window.addEventListener("pointerup", c), window.addEventListener("pointercancel", c), window.addEventListener("blur", c)), Ze.current = We, W(!0);
  }, tt = Math.max(0, Math.min(100, N)), Je = E === "custom" && qa.some((j) => Math.abs(j - X) < 1e-4), st = E === "fit" ? "fit" : String(X), Ge = {
    ...Ye ? {
      width: `${Ye.width}px`,
      height: `${Ye.height}px`
    } : {},
    ...E === "custom" ? {
      transform: `translate3d(${me.x}px, ${me.y}px, 0) scale(${Te})`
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
                  disabled: E === "custom" && X <= Ca,
                  onClick: () => Ee(Ya(Te, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: st,
                  onChange: (j) => {
                    const Z = j.target.value;
                    Z === "fit" ? Se() : Ee(Number(Z));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    E === "custom" && !Je && /* @__PURE__ */ e.jsxs("option", { value: String(X), children: [
                      Math.round(X * 100),
                      "%"
                    ] }),
                    qa.map((j) => /* @__PURE__ */ e.jsxs("option", { value: String(j), children: [
                      Math.round(j * 100),
                      "%"
                    ] }, j))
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
                  disabled: E === "custom" && X >= ka,
                  onClick: () => Ee(Ya(Te, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${E === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Se,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${b ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": b,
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
                "aria-pressed": !v,
                onClick: O,
                children: v ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${T ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": T,
                title: T ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => z?.(),
                children: T ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: pe,
              className: `aio-viewport-stage-box ${L ? "aio-viewport-pannable" : ""} ${J ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: be,
                  className: `aio-viewport-frame aio-aspect-${P.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": E,
                  "data-preview-zoom-scale": Te.toFixed(2),
                  "data-preview-pan-x": String(me.x),
                  "data-preview-pan-y": String(me.y),
                  style: Ge,
                  onPointerDown: et,
                  onDoubleClick: (j) => {
                    j.target instanceof Element && j.target.closest('[data-testid="split-compare-divider"]') || Se();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: m,
                        width: ct,
                        height: ut,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-decoded-media": Qe ? "true" : void 0,
                        "data-active-transition-preset": xe?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: re,
                        width: ct,
                        height: ut,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": se?.templateId ?? "",
                        "data-motion-window-mode": se?.mode ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    xe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${xe.displayNameZh} ${Math.round(xe.progress * 100)}%` : `Transition · ${xe.displayNameEn} ${Math.round(xe.progress * 100)}%`
                      }
                    ),
                    !xe && fe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${fe.titleZh}` : `Math Motion · ${fe.titleEn}`
                      }
                    ),
                    !xe && !fe && le && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${le.titleZh}` : `3D · ${le.titleEn}`
                      }
                    ),
                    !xe && !fe && !le && Ae && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Ae.titleZh}` : `Motion Canvas · ${Ae.titleEn}`
                      }
                    ),
                    !xe && !fe && !le && !Ae && se && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${se.nameZh}` : `Motion · ${se.nameEn}`
                      }
                    ),
                    Ke.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: Ke.map((j) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${j.id}`,
                            children: j.text
                          },
                          j.id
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
                              style: { clipPath: `inset(0 0 0 ${tt}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: ae,
                                  width: ct,
                                  height: ut,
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
                              "aria-valuenow": tt,
                              tabIndex: 0,
                              style: { left: `${tt}%` },
                              onMouseDown: (j) => j.stopPropagation(),
                              onDoubleClick: (j) => j.stopPropagation(),
                              onPointerDown: nt,
                              onPointerMove: Me,
                              onPointerUp: ht,
                              onPointerCancel: ht,
                              onKeyDown: (j) => {
                                j.key === "ArrowLeft" ? (j.preventDefault(), M(Math.max(0, tt - 5))) : j.key === "ArrowRight" && (j.preventDefault(), M(Math.min(100, tt + 5)));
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
          b && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: tt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (j) => M(Number(j.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              tt,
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
                disabled: !x,
                title: "撤销 (Cmd+Z)",
                onClick: Y,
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
                onClick: $,
                children: g ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Qt(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((j) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${P === j ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${j}`,
              onClick: () => K(j),
              children: j
            },
            j
          )) })
        ] })
      ]
    }
  );
}
function Ei({
  generationCard: t,
  locale: s,
  open: n,
  project: o,
  activeClip: i,
  activeGraph: l,
  luts: d,
  onToggleOpen: u,
  onUpdateColorGrade: g,
  onUpdateLut3d: x,
  onUpdateAudioMix: f,
  onSnapCutsToBeats: v,
  onApplyMotionTemplate: b,
  onSetClipTransition: N,
  onApplyCommercialMotion: _,
  onClearCommercialMotion: T,
  onApplyMotion3D: z,
  onClearMotion3D: $,
  onApplyProgrammaticMotion: Y,
  onClearProgrammaticMotion: D,
  manimProbe: O = null,
  onApplyMathExplainer: F,
  onClearMathExplainer: M,
  onUpdateSubtitleCue: P
}) {
  const [K, B] = r.useState(
    Ha[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [C, E] = r.useState("in"), [G, X] = r.useState("circleopen"), [Q, H] = r.useState(0.6), [A, J] = r.useState("kinetic_title"), [W, U] = r.useState(
    da[0].defaultParams.title
  ), [ue, pe] = r.useState(
    da[0].defaultParams.subtitle
  ), [be, m] = r.useState(320), [re, ae] = r.useState("#38BDF8"), Fe = Da[0], [Xe, Ze] = r.useState(Fe.id), [ge, Le] = r.useState(
    Fe.defaultScene.headline
  ), [Ne, at] = r.useState(
    Fe.defaultScene.subtitle
  ), [Ye, Te] = r.useState(
    Fe.defaultScene.accentColor
  ), [L, oe] = r.useState(
    Fe.defaultScene.cameraOrbitDeg
  ), [ee, me] = r.useState(
    Fe.defaultPostprocessing
  ), Se = Ra[0], [Ee, je] = r.useState(Se.id), [Ke, xe] = r.useState(
    Se.defaultParams.title
  ), [it, ot] = r.useState(
    Se.defaultParams.subtitle
  ), [$e, Ce] = r.useState(Se.defaultParams.bpm), [Pe, Qe] = r.useState(
    Se.defaultParams.accentColor
  ), Ue = Pa[0], [He, w] = r.useState(Ue.id), [ne, se] = r.useState(
    Ue.defaultScene.title
  ), [le, fe] = r.useState(
    Ue.defaultScene.subtitle
  ), [Ae, De] = r.useState(
    Ue.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [te, nt] = r.useState(
    Ue.defaultScene.accentColor
  ), Me = (c) => {
    w(c);
    const R = aa(c);
    se(R.defaultScene.title), fe(R.defaultScene.subtitle), De(
      R.defaultScene.equations[0] ?? R.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), nt(R.defaultScene.accentColor);
  }, ht = (c) => {
    Ze(c);
    const R = ta(c);
    Le(R.defaultScene.headline), at(R.defaultScene.subtitle), Te(R.defaultScene.accentColor), oe(R.defaultScene.cameraOrbitDeg), me(R.defaultPostprocessing);
  }, et = (c) => {
    je(c);
    const R = ds(c);
    xe(R.defaultParams.title), ot(R.defaultParams.subtitle), Ce(R.defaultParams.bpm), Qe(R.defaultParams.accentColor);
  }, tt = (c) => {
    J(c);
    const R = ls(c);
    U(R.defaultParams.title), pe(R.defaultParams.subtitle), m(R.defaultParams.kpiValue), ae(R.defaultParams.accentColor);
  }, Je = l?.nodes.find((c) => c.kind === "color_grade"), st = l?.nodes.find((c) => c.kind === "lut_3d"), Ge = Je && Je.kind === "color_grade" ? Je.params : As, j = sa(d), Z = o.audioMixSpec, de = Z && Z.targetLufs <= -15 ? -16 : -14, he = Z?.ducking.enabled ?? !0, _e = Z?.ducking.attenuationDb ?? -8, Be = o.tracks.find((c) => c.kind === "subtitle"), Oe = Be?.clips[0] ?? null, Ie = Oe?.subtitleCues[0] ?? null, We = (c) => {
    !l || !Je || Je.kind !== "color_grade" || g(l.id, Je.id, {
      ...Ge,
      ...c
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
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: s === "zh-CN" ? "Pro 检查器（Bots 托管中）" : "Pro Inspector (Bots)" })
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: s === "zh-CN" ? "默认由 4 位 Bot 全权代管参数，你也可以随时在此手动微调。" : "Managed by Bots by default — adjust any parameter manually below." }),
              t,
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: s === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Ge.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Ge.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (c) => We({ exposure: Number(c.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Ge.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Ge.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (c) => We({ contrast: Number(c.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Ge.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Ge.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (c) => We({ saturation: Number(c.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Ge.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Ge.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (c) => We({ temperature: Number(c.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Ge.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Ge.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (c) => {
                        const R = Number(c.target.value);
                        We({ lift: [R, R, R] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Ge.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Ge.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (c) => {
                        const R = Number(c.target.value);
                        We({ gamma: [R, R, R] });
                      }
                    }
                  )
                ] }),
                st && st.kind === "lut_3d" && l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: st.params.lutId ?? "__none__",
                        onChange: (c) => x(
                          l.id,
                          st.id,
                          c.target.value === "__none__" ? null : c.target.value,
                          st.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          j.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.id, children: c.title }, c.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      s === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(st.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: st.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (c) => x(
                          l.id,
                          st.id,
                          st.params.lutId,
                          Number(c.target.value)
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
                      className: `btn btn-secondary btn-compact ${de === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-14, he, _e),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${de === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-16, he, _e),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: he,
                      onChange: (c) => f(
                        de,
                        c.target.checked,
                        _e
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    _e,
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
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "aio-pro-group",
                  "data-testid": "pro-drawer-motion-transitions",
                  children: [
                    /* @__PURE__ */ e.jsx("h4", { children: s === "zh-CN" ? "动效与转场" : "Motion & Transitions" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${C === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => E("in"),
                            children: s === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${C === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => E("out"),
                            children: s === "zh-CN" ? "出场转场" : "Transition Out"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "转场预设（14 种）" : "Transition Preset (14)" }),
                        /* @__PURE__ */ e.jsx(
                          "select",
                          {
                            className: "aio-text-input",
                            "data-testid": "pro-transition-preset-select",
                            value: G,
                            onChange: (c) => X(
                              c.target.value
                            ),
                            children: Os.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.presetId, children: s === "zh-CN" ? `${c.displayNameZh} (${c.presetId})` : c.displayNameEn }, c.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          s === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          Q.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: Q,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (c) => H(Number(c.target.value))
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
                              i && N?.(i.id, C, {
                                id: `tr_${i.id}_${C}`,
                                presetId: G,
                                durationSec: Q,
                                easing: "easeInOut"
                              });
                            },
                            children: s === "zh-CN" ? "应用转场" : "Apply"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-transition-clear-btn",
                            disabled: !i || !(C === "in" ? i.transitionIn : i.transitionOut),
                            onClick: () => {
                              i && N?.(i.id, C, null);
                            },
                            children: s === "zh-CN" ? "清除转场" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: s === "zh-CN" ? "商业动效模板库（8 套）" : "Commercial Motion Templates (8)" }),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-pro-motion-gallery",
                          "data-testid": "pro-motion-template-gallery",
                          children: da.map((c) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${A === c.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${c.id}`,
                              onClick: () => tt(c.id),
                              children: s === "zh-CN" ? c.nameZh : c.nameEn
                            },
                            c.id
                          ))
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "主标题 / 文案" : "Headline" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-title",
                            value: W,
                            onChange: (c) => U(c.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "副标题 / 说明" : "Subtitle" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-subtitle",
                            value: ue,
                            onChange: (c) => pe(c.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "KPI 数值" : "KPI Value" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "number",
                              className: "aio-text-input",
                              "data-testid": "pro-motion-param-kpi",
                              min: 0,
                              max: 1e6,
                              value: be,
                              onChange: (c) => m(Math.max(0, Number(c.target.value) || 0))
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "78px" }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "强调色" : "Accent" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "color",
                              className: "aio-color-input",
                              "data-testid": "pro-motion-param-accent",
                              value: re,
                              onChange: (c) => ae(c.target.value)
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
                              i && _?.(i.id, A, {
                                title: W.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ue,
                                kpiValue: be,
                                accentColor: re
                              });
                            },
                            children: s === "zh-CN" ? "应用商业动效" : "Apply Motion"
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
                              i && T?.(i.id);
                            },
                            children: s === "zh-CN" ? "移除动效" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-3d-motion",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: s === "zh-CN" ? "3D 动效与后处理（4 套）" : "3D Motion & Postprocessing (4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Da.map((c) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Xe === c.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${c.id}`,
                              onClick: () => ht(c.id),
                              children: s === "zh-CN" ? c.title : c.titleEn
                            },
                            c.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: ge,
                                onChange: (c) => Le(c.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "3D 副标题" : "3D Subtitle" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-3d-subtitle",
                                  value: Ne,
                                  onChange: (c) => at(c.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "光色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-3d-accent",
                                  value: Ye,
                                  onChange: (c) => Te(c.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              s === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              L,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: L,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (c) => oe(Number(c.target.value))
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-pp-grid", "data-testid": "pro-3d-postprocessing-controls", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-bloom-toggle",
                                  checked: ee.bloom.enabled,
                                  onChange: (c) => me((R) => ({
                                    ...R,
                                    bloom: { ...R.bloom, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                ee.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ee.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: ee.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (c) => me((R) => ({
                                  ...R,
                                  bloom: { ...R.bloom, intensity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: ee.glitch.enabled,
                                  onChange: (c) => me((R) => ({
                                    ...R,
                                    glitch: { ...R.glitch, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(ee.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            ee.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ee.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (c) => me((R) => ({
                                  ...R,
                                  glitch: { ...R.glitch, intensity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: ee.noise.enabled,
                                  onChange: (c) => me((R) => ({
                                    ...R,
                                    noise: { ...R.noise, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(ee.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            ee.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: ee.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (c) => me((R) => ({
                                  ...R,
                                  noise: { ...R.noise, opacity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: ee.depthOfField.enabled,
                                  onChange: (c) => me((R) => ({
                                    ...R,
                                    depthOfField: {
                                      ...R.depthOfField,
                                      enabled: c.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                ee.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            ee.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: ee.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (c) => me((R) => ({
                                  ...R,
                                  depthOfField: {
                                    ...R.depthOfField,
                                    bokehScale: Number(c.target.value)
                                  }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-vignette-toggle",
                                  checked: ee.vignette.enabled,
                                  onChange: (c) => me((R) => ({
                                    ...R,
                                    vignette: { ...R.vignette, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(ee.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            ee.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ee.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (c) => me((R) => ({
                                  ...R,
                                  vignette: { ...R.vignette, darkness: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: ee.godRays.enabled,
                                  onChange: (c) => me((R) => ({
                                    ...R,
                                    godRays: { ...R.godRays, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                ee.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ee.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: ee.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (c) => me((R) => ({
                                  ...R,
                                  godRays: { ...R.godRays, exposure: Number(c.target.value) }
                                }))
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "pro-3d-apply-btn",
                                disabled: !i,
                                onClick: () => {
                                  if (!i) return;
                                  const c = ta(Xe);
                                  z?.(i.id, {
                                    ...c.defaultScene,
                                    presetId: Xe,
                                    headline: ge.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ne,
                                    accentColor: Ye,
                                    cameraOrbitDeg: L,
                                    postprocessing: ee
                                  });
                                },
                                children: s === "zh-CN" ? "应用 3D 动效" : "Apply 3D Motion"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-3d-clear-btn",
                                disabled: !i || !i.motion3D,
                                onClick: () => {
                                  i && $?.(i.id);
                                },
                                children: s === "zh-CN" ? "移除 3D" : "Clear 3D"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-programmatic-motion",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: s === "zh-CN" ? "编程动效 (Motion Canvas · 4 套)" : "Programmatic Motion (Motion Canvas · 4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ra.map((c) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ee === c.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${c.id}`,
                              onClick: () => et(c.id),
                              children: s === "zh-CN" ? c.title : c.titleEn
                            },
                            c.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: Ke,
                                onChange: (c) => xe(c.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "节拍 BPM" : "Beat BPM" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "number",
                                  className: "aio-text-input",
                                  "data-testid": "pro-programmatic-bpm",
                                  min: 40,
                                  max: 240,
                                  value: $e,
                                  onChange: (c) => Ce(Math.max(40, Math.min(240, Number(c.target.value) || 120)))
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-programmatic-accent",
                                  value: Pe,
                                  onChange: (c) => Qe(c.target.value)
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
                                "data-testid": "pro-programmatic-apply-btn",
                                disabled: !i,
                                onClick: () => {
                                  i && Y?.(i.id, Ee, {
                                    title: Ke.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: it,
                                    bpm: $e,
                                    accentColor: Pe
                                  });
                                },
                                children: s === "zh-CN" ? "应用编程动效" : "Apply Programmatic"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-programmatic-clear-btn",
                                disabled: !i || !i.metadata?.programmaticMotion,
                                onClick: () => {
                                  i && D?.(i.id);
                                },
                                children: s === "zh-CN" ? "移除" : "Clear"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-math-explainer",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: s === "zh-CN" ? "公式与架构动效（4 套）" : "Formula & Architecture Motion (4)" }),
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: `aio-manim-readiness-badge ${O?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": O?.healthy ? "true" : "false",
                              title: O?.healthy ? `Manim ${O.version ?? ""} (${O.binaryPath ?? "manim"})` : O?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: O?.healthy ? s === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : s === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Pa.map((c) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${He === c.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${c.id}`,
                              onClick: () => Me(c.id),
                              children: s === "zh-CN" ? c.title : c.titleEn
                            },
                            c.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: ne,
                                onChange: (c) => se(c.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "核心公式 / 节点说明" : "Equation / Note" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-math-explainer-equation",
                                  value: Ae,
                                  onChange: (c) => De(c.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-math-explainer-accent",
                                  value: te,
                                  onChange: (c) => nt(c.target.value)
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
                                "data-testid": "pro-math-explainer-apply-btn",
                                disabled: !i,
                                onClick: () => {
                                  if (!i) return;
                                  const c = aa(He), R = Ae.trim(), rt = R ? [R, ...c.defaultScene.equations.slice(1)] : [...c.defaultScene.equations];
                                  F?.(i.id, {
                                    ...c.defaultScene,
                                    templateId: He,
                                    title: ne.trim() || c.defaultScene.title,
                                    subtitle: le,
                                    equations: rt,
                                    accentColor: te,
                                    preferManim: !0
                                  });
                                },
                                children: s === "zh-CN" ? "应用公式/架构动效" : "Apply Formula Motion"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-math-explainer-clear-btn",
                                disabled: !i || !i.mathExplainer,
                                onClick: () => {
                                  i && M?.(i.id);
                                },
                                children: s === "zh-CN" ? "移除" : "Clear"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          className: "aio-text-input",
                          "data-testid": "pro-ae-template-select",
                          value: K,
                          onChange: (c) => B(c.target.value),
                          children: Ha.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.id, children: c.name }, c.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !i,
                          onClick: () => {
                            i && b(i.id, K);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Be && Oe && Ie && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Ie.text,
                          onChange: (c) => P(Be.id, Oe.id, {
                            ...Ie,
                            text: c.target.value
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
const Jn = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Fi({
  open: t,
  locale: s,
  projectName: n,
  orcaHostProbe: o,
  orcaConnection: i,
  botPresence: l,
  boundProjectPath: d,
  probing: u,
  onClose: g,
  onRecheckHost: x,
  onOpenOrcaApp: f,
  onBindAndWatchProject: v,
  onCopyText: b
}) {
  const [N, _] = r.useState(null), [T, z] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const $ = o?.status ?? "not_installed", Y = o?.installPluginCommand ?? zs, D = d ?? i?.boundProjectPath ?? null, O = i?.liveSyncPhase ?? (D ? "watching" : "unbound"), F = async () => {
    const P = await b(Y);
    _(
      P ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${Y}`
    );
  }, M = async () => {
    let P = D;
    P || (P = await v());
    const K = P ?? "/Users/creator/Projects/brand-promo.ovs.json", B = Ls({
      projectFilePath: K,
      projectName: n,
      userIntentZh: T.trim() || "请四位 Bot 协同优化当前视频工程"
    }), C = await b(B);
    _(
      C ? `已复制多 Bot 协作指令（已嵌入工程路径：${K}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": $,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: Y }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void F(),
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
              disabled: u,
              onClick: x,
              children: u ? "检测中…" : "安装好后重新检测"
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
                disabled: u,
                onClick: x,
                children: u ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: Y }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void F(),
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
              disabled: u,
              onClick: x,
              children: u ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        $ === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: Jn[O] ?? O })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (P) => {
              const K = Et[P], B = l.find((C) => C.role === P);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: B ? B.status === "waiting_approval" ? "待采纳" : B.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, P);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: D ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: T,
                onChange: (P) => z(P.target.value)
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
                  v().then((P) => {
                    P && _(`已绑定并开启 Live Sync：${P}`);
                  });
                },
                children: D ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void M(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        N && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: N })
      ]
    }
  );
}
const Qn = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, gs = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function ei(t, s) {
  const n = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", o = `${s ?? ""} ${n}`.replace(/`/g, "").trim(), i = o.toUpperCase(), l = o.toLowerCase();
  if (i.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (i.includes("UNTRUSTED_REPO_PATH") || i.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (i.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (i.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (i.includes("AUTH_REQUIRED") || l.includes("not logged into any github hosts") || l.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (i.includes("REMOTE_CONFLICT") || l.includes("non-fast-forward") || l.includes("fetch first") || l.includes("updates were rejected") || l.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (i.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (i.includes("INVALID_BRANCH_NAME"))
    return l.includes("directly from") || l.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (i.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (i.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (i.includes("ETIMEDOUT") || i.includes("ECONNREFUSED") || l.includes("timed out") || l.includes("timeout") || l.includes("could not resolve host") || l.includes("failed to connect") || l.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (i.includes("GH_COMMAND_FAILED") || i.includes("GIT_COMMAND_FAILED"))
    return l.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const d = n.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !d || gs.test(d) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : d;
}
function Ht(t, s) {
  const n = s.repoSlug.trim(), o = s.commitMessage.trim(), i = s.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...o ? { commitMessage: o } : {},
        ...n ? { repoFullName: n } : {}
      };
    case "connect_repo":
      return {
        ...n ? { repoFullName: n } : {},
        ...o ? { commitMessage: o } : {}
      };
    case "commit_version":
      return {
        ...o ? { commitMessage: o } : {}
      };
    case "create_variant_branch":
      return {
        branchName: i || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: o || "剪辑方案评审 PR"
      };
  }
}
function $i({
  open: t,
  locale: s,
  githubBinding: n,
  boundProjectPath: o,
  busy: i,
  statusMessage: l,
  onClose: d,
  onBindProject: u,
  onRunAction: g
}) {
  const [x, f] = r.useState(n?.repoFullName ?? ""), [v, b] = r.useState("variant/warm-cut"), [N, _] = r.useState("保存 15s 品牌大片剪辑版本"), T = r.useRef(n?.repoFullName);
  if (r.useEffect(() => {
    const F = n?.repoFullName;
    F && F !== T.current && (T.current = F, f((M) => M.trim().length === 0 ? F : M));
  }, [n?.repoFullName]), !t) return null;
  const z = n?.status ?? "not_connected", $ = n?.pendingChangeSummary ?? [], Y = {
    repoSlug: x,
    commitMessage: N,
    branchName: v
  }, D = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, O = l ? gs.test(l) ? ei(l) : l.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": z,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Qn[z] ?? z })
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
        z === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                u && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: i,
                    onClick: () => void u(),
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
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: n?.repoFullName ?? "未关联" })
          ] }),
          D && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: D })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: n?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              $.length,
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
                value: x,
                onChange: (F) => f(F.target.value)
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
                value: N,
                onChange: (F) => _(F.target.value)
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
                value: v,
                onChange: (F) => b(F.target.value)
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
              disabled: i,
              onClick: () => g(
                "init_backup",
                Ht("init_backup", Y)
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
              disabled: i,
              onClick: () => g(
                "connect_repo",
                Ht("connect_repo", Y)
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
              disabled: i,
              onClick: () => g(
                "commit_version",
                Ht("commit_version", Y)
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
              disabled: i,
              onClick: () => g(
                "create_variant_branch",
                Ht("create_variant_branch", Y)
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
              disabled: i,
              onClick: () => g(
                "open_review_pr",
                Ht("open_review_pr", Y)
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
function Di({
  open: t,
  locale: s,
  revision: n,
  invariantsValid: o,
  boundProjectPath: i,
  diagnostics: l,
  statusNote: d,
  onClose: u,
  onOpenProjectFile: g,
  onSaveProjectFile: x,
  onOpenModelSettings: f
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
              onClick: u,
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
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: x,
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
                u(), f();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: i ?? "未保存到磁盘" })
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
            /* @__PURE__ */ e.jsx("span", { children: o ? "正常" : "需要修复" })
          ] }),
          l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: l.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: l.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                l.platform,
                " / ",
                l.arch
              ] })
            ] })
          ] })
        ] }),
        d && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: d })
      ]
    }
  ) : null;
}
const ti = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ba = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Ri({
  project: t,
  open: s,
  initialFormat: n = "otio",
  manifests: o = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: l,
  captureOverlayAssets: d,
  provider: u,
  onClose: g,
  onPlanExport: x,
  hostAdapter: f
}) {
  const [v, b] = r.useState(n), [N, _] = r.useState(!0), [T, z] = r.useState(!0), [$, Y] = r.useState(
    "relative"
  ), [D, O] = r.useState("h264_videotoolbox"), [F, M] = r.useState(!1), [P, K] = r.useState("mp4"), [B, C] = r.useState(null), [E, G] = r.useState(!1), [X, Q] = r.useState(!1), [H, A] = r.useState(""), [J, W] = r.useState(), U = r.useRef(), ue = v === "local-render", pe = !!f?.runLocalFfmpegExport, be = ue ? f?.runLocalFfmpegExport : void 0, m = D === "prores_ks" ? "mov" : P, re = r.useMemo(() => ({
    videoCodec: D,
    container: m,
    audioCodec: D === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${m}`
  }), [m, t.revision, D]), ae = D === "prores_ks" && F, Fe = r.useMemo(
    () => Yt(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: T, mediaPathMode: $ },
      localRender: re,
      alphaMode: ae ? "straight" : "none",
      outputDir: i,
      overlayAssets: l,
      provider: u
    }),
    [
      t,
      v,
      N,
      T,
      $,
      re,
      ae,
      i,
      l,
      u
    ]
  ), [Xe, Ze] = r.useState(
    null
  ), [ge, Le] = r.useState(!1);
  r.useEffect(() => {
    if (!s || be || v !== "local-render" || !d || l) {
      Ze(null), Le(!1);
      return;
    }
    let L = !1;
    const oe = typeof AbortController < "u" ? new AbortController() : null;
    return Ze(null), Le(!0), dn(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: T, mediaPathMode: $ },
      localRender: re,
      alphaMode: ae ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: d,
      ...oe ? { signal: oe.signal } : {},
      provider: u
    }).then((ee) => {
      L || oe?.signal.aborted || Ze(ee);
    }).catch(() => {
      L || oe?.signal.aborted || Ze(null);
    }).finally(() => {
      L || oe?.signal.aborted || Le(!1);
    }), () => {
      L = !0, oe?.abort();
    };
  }, [
    s,
    t,
    v,
    N,
    T,
    $,
    re,
    be,
    ae,
    i,
    l,
    d,
    u
  ]);
  const Ne = Xe ?? Fe;
  r.useEffect(() => f?.onLocalFfmpegExportProgress?.(({ jobId: L, percent: oe }) => {
    U.current?.id === L && Number.isFinite(oe) && C((ee) => ee === null ? null : Math.max(ee, Math.min(oe, 100)));
  }), [f]);
  const at = async () => {
    if (!(!x || X)) {
      Q(!0), A("");
      try {
        ue ? (await x(v, {
          localRender: re,
          alphaMode: ae ? "straight" : "none",
          outputDir: i,
          overlayAssets: l
        }), A("已生成离线导出方案。")) : await x(v);
      } catch {
        A("无法保存导出方案，请重试。");
      } finally {
        Q(!1);
      }
    }
  }, Ye = () => {
    U.current && (G(!0), U.current.abort.abort(), f?.cancelLocalFfmpegExport?.(U.current.id).catch(() => {
    }));
  }, Te = async () => {
    if (!be || U.current) return;
    const L = crypto.randomUUID(), oe = new AbortController();
    U.current = { id: L, abort: oe }, C(0), W(void 0);
    try {
      const ee = {
        ...re,
        container: m,
        videoCodec: D,
        outputFileName: re.outputFileName,
        audioCodec: re.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, me = l ?? await d?.(t, ee, { outputDir: i, signal: oe.signal });
      oe.signal.throwIfAborted(), W(await be({
        jobId: L,
        project: t,
        spec: ee,
        overlayAssets: me,
        alphaMode: ae ? "straight" : "none"
      }));
    } catch (ee) {
      W(oe.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ee instanceof Error ? ee.message : "导出失败。" });
    } finally {
      U.current = void 0, C(null), G(!1);
    }
  };
  return s ? /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "export-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "导出",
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
                      "导出 — ",
                      t.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      t.settings.width,
                      " × ",
                      t.settings.height,
                      " ·",
                      " ",
                      t.settings.fps,
                      " 帧/秒 · 版本 ",
                      t.revision,
                      " ·",
                      " ",
                      o.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    ge && /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "badge badge-tech",
                        "data-testid": "export-preview-loading",
                        "aria-live": "polite",
                        children: "正在准备叠加素材…"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${Ne.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: Ne.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    g && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: g,
                        disabled: B !== null,
                        "aria-label": "关闭导出窗口",
                        children: "关闭"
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
                "aria-label": "导出格式",
                style: { display: "flex", gap: 8, flexWrap: "wrap" },
                children: rn.map((L) => {
                  const oe = L.format === v;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": oe,
                      className: `btn ${oe ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        b(L.format), A("");
                      },
                      disabled: B !== null || X,
                      children: L.format === "local-render" ? "MP4 / MOV" : L.label
                    },
                    L.format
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
                  v === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: N,
                        onChange: (L) => _(L.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  v === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          onChange: (L) => z(L.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ba,
                          value: $,
                          onChange: (L) => Y(
                            L.target.value === "absolute" ? "absolute" : "relative"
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
                  ue && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ba,
                          value: m,
                          disabled: D === "prores_ks" || B !== null,
                          onChange: (L) => K(L.target.value === "mov" ? "mov" : "mp4"),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "mp4", children: "MP4" }),
                            /* @__PURE__ */ e.jsx("option", { value: "mov", children: "MOV" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "视频编码：",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          style: ba,
                          value: D,
                          disabled: B !== null,
                          onChange: (L) => O(
                            L.target.value
                          ),
                          children: ti.map((L) => /* @__PURE__ */ e.jsx("option", { value: L.value, children: L.label }, L.value))
                        }
                      )
                    ] }),
                    D === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: F,
                          disabled: B !== null,
                          onChange: (L) => M(L.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !ue && Ne.metrics.map((L) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                L.label,
                ": ",
                L.value
              ] }, L.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                Ne.fileName
              ] })
            ] }),
            (ue ? !pe : Ne.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: ue ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : Ne.warnings.map((L, oe) => /* @__PURE__ */ e.jsx("div", { children: L }, oe))
              }
            ),
            Ne.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: ue ? "导出参数无效，请检查项目和所选格式。" : Ne.validationIssues.map((L, oe) => /* @__PURE__ */ e.jsx("div", { children: L }, oe))
              }
            ),
            !ue && /* @__PURE__ */ e.jsx(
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
                children: Ne.content
              }
            ),
            be && B !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: B, max: 100 }),
              " ",
              B,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: E, onClick: Ye, children: E ? "正在取消…" : "取消导出" })
            ] }),
            be && J && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: J.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: J.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (J.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                J.durationSeconds.toFixed(2),
                " 秒 · ",
                J.width,
                " × ",
                J.height
              ] }),
              f?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                f?.revealExportedFile?.(J.outputPath).catch((L) => {
                  W({ ok: !1, code: "REVEAL_FAILED", message: L instanceof Error ? L.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : J.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: H ? /* @__PURE__ */ e.jsx("span", { role: "status", children: H }) : ue ? pe ? "桌面端视频导出" : "离线导出方案" : `${Ne.title} (${Ne.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: be ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Ne.validationValid || B !== null,
                      onClick: () => void Te(),
                      children: [
                        "导出 ",
                        m.toUpperCase()
                      ]
                    }
                  ) : x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Ne.validationValid || X || ge,
                      onClick: () => void at(),
                      children: ue ? "生成离线导出方案" : `生成 ${v.toUpperCase()} 导出方案`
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
const ga = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, es = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Ns(t, s) {
  const n = s && Object.hasOwn(es, s) ? es[s] : void 0;
  return t === void 0 || t > 100 || !n ? "报价未知" : `$${t}/${n}`;
}
const ai = [void 0, "video", "image", "audio", "3d"], qt = { limit: 5, includePricing: !0 }, si = Object.entries(Bs).map(([t, s]) => `$${s.toFixed(2)}/s ${t}`).join(" · ");
function ys({ endpointId: t }) {
  const s = Na(t);
  return s ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: si }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      s !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Hs,
        "s 长镜头"
      ] }),
      (s === "reference-to-video" || s === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function ni(t, s) {
  const n = s.endpointId;
  if (t.enabledModelIds.includes(n))
    return {
      enabledModelIds: t.enabledModelIds.filter((l) => l !== n),
      customFalEndpoints: t.customFalEndpoints.filter((l) => l.modelId !== n)
    };
  const o = is.some((l) => l.modelId === n) || t.customFalEndpoints.some((l) => l.modelId === n), i = {
    modelId: n,
    displayName: s.displayName,
    modality: s.modality,
    category: s.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: s.category === "image-to-video",
    ...s.unitPriceUsd !== void 0 ? { unitPriceUsd: s.unitPriceUsd } : {},
    pricingUnit: s.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Ws(s.unitPriceUsd, s.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: s.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, n],
    customFalEndpoints: o ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function ii({ search: t, modelPool: s, updateModelPool: n }) {
  const [o, i] = r.useState(""), [l, d] = r.useState(qt), [u, g] = r.useState(() => ({
    result: ra(qt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: x } = u, [f, v] = r.useState(!1);
  return r.useEffect(() => {
    let b = !0;
    const N = t ?? ra;
    return v(!0), Promise.resolve().then(() => N(l)).catch(() => ra(l)).then((_) => {
      b && (g((T) => {
        const z = !!l.cursor && T.result.source === _.source, $ = new Set(z ? T.visitedCursors : []);
        l.cursor && $.add(l.cursor);
        const Y = new Map(z ? T.result.models.map((O) => [O.endpointId, O]) : []);
        for (const O of _.models.slice(0, l.limit ?? 10)) Y.set(O.endpointId, O);
        const D = _.hasMore && _.nextCursor && !$.has(_.nextCursor) ? _.nextCursor : null;
        return {
          result: { ..._, models: [...Y.values()], nextCursor: D, hasMore: D !== null },
          visitedCursors: $
        };
      }), v(!1));
    }), () => {
      b = !1;
    };
  }, [l, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (b) => {
      b.preventDefault(), d({ ...qt, q: o.trim(), modality: l.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: ai.map((b) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${l.modality === b ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": l.modality === b,
          onClick: () => d({ ...qt, q: o.trim(), modality: b }),
          children: b ? ga[b] : "全部"
        },
        b ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: o,
          onChange: (b) => i(b.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: f ? "正在搜索…" : x.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      x.models.map((b) => {
        const N = s.enabledModelIds.includes(b.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${b.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: b.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: b.endpointId, children: b.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ga[b.modality] }),
            b.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: b.licenseType }),
            !Na(b.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ns(b.unitPriceUsd, b.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(ys, { endpointId: b.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => n(ni(s, b)),
              children: N ? "移出" : "加入并启用"
            }
          )
        ] }) }, b.endpointId);
      }),
      !f && x.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    x.hasMore && x.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: f,
        onClick: () => d({ ...l, cursor: x.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
const oi = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], xa = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, fa = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function ri(t) {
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
function Pi({
  open: t,
  locale: s,
  modelPoolConfig: n = rs,
  budgetGuard: o = ns,
  costLedger: i = [],
  cycleSpentUsd: l,
  currentRunSpentUsd: d = 0,
  initialVaultRecords: u,
  initialEncryptionAvailable: g = !1,
  onClose: x,
  onUpdateModelPool: f,
  onUpdateBudgetGuard: v,
  onListVaultSecrets: b,
  onSearchFalModels: N,
  onUpsertVaultSecret: _,
  onDeleteVaultSecret: T,
  onVerifyVaultSecret: z
}) {
  const [$, Y] = r.useState("fal"), [D, O] = r.useState(u ?? []), [F, M] = r.useState(
    g
  ), [P, K] = r.useState(""), [B, C] = r.useState(!1), [E, G] = r.useState(null), X = !!(b && _), Q = X && F, [H, A] = r.useState(!1), [J, W] = r.useState(""), [U, ue] = r.useState(""), [pe, be] = r.useState(
    "video"
  ), [m, re] = r.useState("0.28"), [ae, Fe] = r.useState(
    null
  ), [Xe, Ze] = r.useState(
    o.runCostCapUsd.toFixed(2)
  ), [ge, Le] = r.useState(
    o.projectCostCapUsd.toFixed(2)
  ), [Ne, at] = r.useState(
    o.cycleCostCapUsd.toFixed(2)
  ), [Ye, Te] = r.useState(
    o.cyclePeriod
  ), [L, oe] = r.useState(null);
  r.useEffect(() => {
    Ze(o.runCostCapUsd.toFixed(2)), Le(o.projectCostCapUsd.toFixed(2)), at(o.cycleCostCapUsd.toFixed(2)), Te(o.cyclePeriod);
  }, [
    o.runCostCapUsd,
    o.projectCostCapUsd,
    o.cycleCostCapUsd,
    o.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !b) return;
    let w = !0;
    return b().then((ne) => {
      w && (M(ne.encryptionAvailable), O(ne.records));
    }).catch(() => {
    }), () => {
      w = !1;
    };
  }, [t, b]);
  const ee = r.useMemo(
    () => os(
      n.customFalEndpoints,
      is
    ),
    [n.customFalEndpoints]
  ), me = r.useMemo(
    () => ss(i),
    [i]
  ), Se = Math.max(l ?? 0, me), Ee = r.useMemo(
    () => Us({
      budgetGuard: o,
      runSpentUsd: d,
      projectSpentUsd: me,
      cycleSpentUsd: Se
    }),
    [o, d, me, Se]
  );
  if (!t) return null;
  const je = D.find((w) => w.providerId === $) ?? null, Ke = async () => {
    if (!b) return;
    const w = await b();
    M(w.encryptionAvailable), O(w.records);
  }, xe = async () => {
    if (!Q || !_) return;
    const w = P.trim();
    if (!w) {
      G("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    C(!0), G(null);
    try {
      const ne = await _({
        providerId: $,
        rawApiKey: w
      });
      K(""), G(ne.messageZh), ne.ok && ne.record ? O((se) => [
        ...se.filter((le) => le.providerId !== ne.record.providerId),
        ne.record
      ]) : await Ke();
    } finally {
      C(!1);
    }
  }, it = async () => {
    if (!z) {
      G("当前预览环境未连接连通性测试通道。");
      return;
    }
    C(!0), G(null);
    try {
      const w = await z($);
      G(w.messageZh), w.record ? O((ne) => [
        ...ne.filter((se) => se.providerId !== w.record.providerId),
        w.record
      ]) : await Ke();
    } finally {
      C(!1);
    }
  }, ot = async () => {
    if (T) {
      C(!0), G(null);
      try {
        await T($), O(
          (w) => w.filter((ne) => ne.providerId !== $)
        ), K(""), G(`已清除 ${$} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        C(!1);
      }
    }
  }, $e = (w) => {
    const se = n.enabledModelIds.includes(w) ? n.enabledModelIds.filter((le) => le !== w) : [...n.enabledModelIds, w];
    f({ enabledModelIds: se });
  }, Ce = () => {
    Fe(null);
    const w = J.trim().toLowerCase();
    if (!Vs(w)) {
      Fe(
        `端点 ID 格式需为 ${fa}。`
      );
      return;
    }
    const ne = Number(m);
    if (!Number.isFinite(ne) || ne < 0 || ne > 100) {
      Fe("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const se = Zs.parse({
      modelId: w,
      displayName: U.trim() || `自定义 · ${w}`,
      modality: pe,
      isCustomEndpoint: !0,
      supportsImageToVideo: pe === "video",
      estimatedUnitCostUsd: ne,
      typicalLatencySec: pe === "video" ? 30 : 6,
      strengthTags: pe === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), le = [
      ...n.customFalEndpoints.filter(
        (Ae) => Ae.modelId !== se.modelId
      ),
      se
    ], fe = n.enabledModelIds.includes(se.modelId) ? n.enabledModelIds : [...n.enabledModelIds, se.modelId];
    f({
      customFalEndpoints: le,
      enabledModelIds: fe
    }), W(""), ue(""), A(!1);
  }, Pe = (w) => {
    f(w === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : w === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Qe = () => {
    const w = Number(Xe), ne = Number(ge), se = Number(Ne), le = Gs.safeParse({
      ...o,
      runCostCapUsd: w,
      projectCostCapUsd: ne,
      cycleCostCapUsd: se,
      cyclePeriod: Ye,
      autoFallbackToAskOnCap: !0
    });
    if (!le.success) {
      oe({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    v(le.data), oe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${le.data.runCostCapUsd.toFixed(2)} / 工程 $${le.data.projectCostCapUsd.toFixed(2)} / ${xa[le.data.cyclePeriod]} $${le.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ue = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", He = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ee.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ee.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${xa[Ee.cyclePeriod]}）`,
      usage: Ee.cycle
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
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: x,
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
                  /* @__PURE__ */ e.jsx("h4", { children: "1. 加密 API 密钥" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `ovs-vault-hw-badge ${Q ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: X ? F ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                X && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: oi.map((w) => {
                    const ne = D.find((se) => se.providerId === w.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": $ === w.id,
                        "data-testid": `vault-provider-tab-${w.id}`,
                        className: `ovs-provider-tab ${$ === w.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          Y(w.id), K(""), G(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: w.labelZh }),
                          ne && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      w.id
                    );
                  }) }),
                  je ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${je.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: je.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: je.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const w = ri(
                            je.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${w.tone}`,
                              "data-testid": "vault-verify-status",
                              children: w.text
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
                        value: P,
                        disabled: !Q || B,
                        onChange: (w) => K(w.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !Q || B,
                        onClick: () => void xe(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !z || B,
                        onClick: () => void it(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !T || B || !je,
                        onClick: () => void ot(),
                        children: "清除"
                      }
                    )
                  ] }),
                  E && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: E
                    }
                  )
                ] })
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
                        onChange: (w) => f({
                          preferMotionGraphicForGraphics: w.target.checked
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
                      ].map((w) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${w.id}`,
                          className: `ovs-mode-pill ${Ue === w.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Pe(w.id),
                          children: w.label
                        },
                        w.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: ee.map((w) => {
                  const ne = Na(w.modelId), se = n.enabledModelIds.includes(
                    w.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${se ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${w.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: se,
                            onChange: () => $e(w.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: w.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              ga[w.modality],
                              w.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: w.modelId,
                                children: w.modelId
                              }
                            ),
                            !ne && /* @__PURE__ */ e.jsxs("span", { children: [
                              Ns(
                                w.unitPriceUsd ?? w.estimatedUnitCostUsd ?? void 0,
                                w.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              w.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(ys, { endpointId: w.modelId })
                        ] })
                      ]
                    },
                    w.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${fa}`,
                      onClick: () => {
                        A((w) => !w), Fe(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    n.enabledModelIds.length,
                    " 个云端模型（Agent 严禁越权调用未勾选模型）"
                  ] })
                ] }),
                H && /* @__PURE__ */ e.jsxs(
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
                          "aria-label": "自定义模型端点",
                          placeholder: fa,
                          value: J,
                          onChange: (w) => W(w.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: U,
                          onChange: (w) => ue(w.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: pe,
                          onChange: (w) => be(w.target.value),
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
                          value: m,
                          onChange: (w) => re(w.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ce,
                          children: "确认添加"
                        }
                      ),
                      ae && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: ae })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            ii,
            {
              search: N,
              modelPool: n,
              updateModelPool: f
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
                      children: ["daily", "weekly", "monthly"].map((w) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${w}`,
                          className: `ovs-mode-pill ${Ye === w ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Te(w),
                          children: xa[w]
                        },
                        w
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
                        value: Xe,
                        onChange: (w) => Ze(w.target.value)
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
                        value: ge,
                        onChange: (w) => Le(w.target.value)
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
                        value: Ne,
                        onChange: (w) => at(w.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Qe,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                L && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: L.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: L.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: He.map(({ key: w, labelZh: ne, usage: se }) => {
                  const le = Math.min(100, Math.round(se.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${w}`,
                      "data-tone": se.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: ne }),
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
                            style: { width: `${le}%` }
                          }
                        ) })
                      ]
                    },
                    w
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
function Ai({
  open: t,
  locale: s,
  discoveredBots: n,
  defaultResponderBotId: o,
  probeDurationMs: i,
  refreshing: l = !1,
  statusMessage: d = null,
  statusTone: u = "info",
  handoffPromptText: g = null,
  autoExpandPrompt: x = !1,
  onClose: f,
  onRefresh: v,
  onAuthorizeBot: b,
  onSetDefaultLead: N,
  onProposeNewBot: _,
  onCopyPrompt: T
}) {
  const [z, $] = r.useState(!1), [Y, D] = r.useState(!1), [O, F] = r.useState(x), [M, P] = r.useState(x);
  x && !M ? (P(!0), F(!0)) : !x && M && P(!1);
  const [K, B] = r.useState("idle"), [C, E] = r.useState("VideoDirectorBot"), [G, X] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    B("idle");
  }, [g]), !t) return null;
  const Q = Array.isArray(n) ? n : [], H = Q.filter((m) => m.origin === "orca_real_bot"), A = H.filter(
    (m) => m.linkState === "linked_ready" || m.linkState === "needs_mcp_setup"
  ), J = H.filter(
    (m) => m.linkState === "capable_unbound"
  ), W = H.filter(
    (m) => m.linkState === "unrelated_hidden"
  ), U = Q.filter(
    (m) => m.origin === "builtin_local_perspective"
  ), ue = (m) => {
    m.preventDefault();
    const re = C.trim(), ae = G.trim();
    !re || !ae || (B("idle"), _(re, ae));
  }, pe = async () => {
    if (!g || !T) return;
    let m = !1;
    try {
      m = !!await T(g);
    } catch {
      m = !1;
    }
    m ? B("copied") : (B("failed"), F(!0));
  }, be = (m) => {
    const re = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${m.botId}`,
        children: re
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
            i !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(i),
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
                disabled: l,
                onClick: v,
                children: l ? "刷新中…" : "刷新发现"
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
        d && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${u}`,
            role: u === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": u,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: d }),
              g && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": O,
                    onClick: () => F((m) => !m),
                    children: O ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                O && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: g
                    }
                  ),
                  T && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: K === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": K,
                      onClick: () => {
                        pe();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: A.length })
                ] }),
                A.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: U.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: A.map((m) => {
                  const re = m.botId === o, ae = m.linkState === "linked_ready" && !m.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${m.botId}`,
                      "data-link-state": m.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ae ? "dot-ok" : m.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                              be(m),
                              re && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              m.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              m.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          m.linkState === "linked_ready" && !re && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${m.botId}`,
                              onClick: () => N(m.botId),
                              children: "设为默认"
                            }
                          ),
                          m.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${m.botId}`,
                              onClick: () => b(m.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${m.botId}`,
                              onClick: () => b(m.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    m.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: J.length })
                ] }),
                J.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: J.map((m) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${m.botId}`,
                    "data-link-state": m.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                            be(m),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: m.signals.hasVideoStudioMcp ? "视频工具已就绪" : m.signals.installedOvsSkills.length > 0 ? `含 ${m.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${m.botId}`,
                          onClick: () => b(
                            m.botId,
                            "bind",
                            !m.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  m.botId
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
                    "aria-expanded": z,
                    onClick: () => $((m) => !m),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        W.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: z ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                z && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: W.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : W.map((m) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${m.botId}`,
                        "data-link-state": m.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                                be(m),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${m.botId}`,
                              onClick: () => b(m.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      m.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: Y ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: ue,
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
                    onChange: (m) => E(m.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: G,
                    onChange: (m) => X(m.target.value)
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
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const li = Object.freeze([]), ts = Object.freeze({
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
function di(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function ci(t) {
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
function yt(t, s, n) {
  if (s.length === 0) return "";
  if (n && s.includes(n))
    return n;
  const o = new Set(s), i = t.filter((l) => o.has(l.botId));
  return i.find((l) => l.hasVideoStudioMcp)?.botId ?? i[0]?.botId ?? s[0] ?? "";
}
function Xt(t) {
  return t.filter((s) => !s.isRemoteHost && di(s)).map((s) => s.botId);
}
function Oi({
  open: t,
  initialTab: s = "import-group",
  locale: n,
  provisioningMode: o,
  existingGroups: i,
  discoveredBots: l = li,
  loadingGroups: d = !1,
  busy: u = !1,
  provisioningResult: g = null,
  statusMessage: x = null,
  statusTone: f = "info",
  errorMessage: v = null,
  autoExpandPrompt: b = !1,
  onClose: N,
  onRefreshGroups: _,
  onImportGroup: T,
  onProvisionTemplate: z,
  onRefreshTemplateStatus: $,
  onCopyGuidedSetup: Y
}) {
  const D = r.useMemo(
    () => i.filter((p) => p.groupKind !== "custom_bots"),
    [i]
  ), O = r.useMemo(() => {
    const p = /* @__PURE__ */ new Map();
    for (const S of l)
      S.origin === "orca_real_bot" && !p.has(S.botId) && p.set(S.botId, ci(S));
    for (const S of i)
      for (const V of S.members)
        p.has(V.botId) || p.set(V.botId, V);
    return Array.from(p.values());
  }, [l, i]), F = D.length > 0, M = D.find((p) => p.isVideoStudioCapable !== !1) ?? D[0] ?? null, [P, K] = r.useState(s), [B, C] = r.useState(
    () => F ? "orca-group" : "custom-bots"
  ), [E, G] = r.useState(!1), [X, Q] = r.useState("all"), [H, A] = r.useState(
    () => M?.groupId ?? ""
  ), [J, W] = r.useState(
    () => F && M ? M.members.map((p) => p.botId) : Xt(O)
  ), [U, ue] = r.useState(() => {
    const p = F && M ? M.members.map((V) => V.botId) : Xt(O), S = F && M ? M.members : O;
    return yt(S, p, "");
  }), [pe, be] = r.useState(!0), [m, re] = r.useState(!1), [ae, Fe] = r.useState(""), [Xe, Ze] = r.useState("ai-ad-4bot-crew"), ge = r.useMemo(
    () => Gt.find(
      (p) => p.templateId === Xe
    ) ?? Gt[0],
    [Xe]
  ), [Le, Ne] = r.useState(
    ge.defaultGroupName
  ), [at, Ye] = r.useState(""), [Te, L] = r.useState(
    () => ge.members.map((p) => p.roleKey)
  ), [oe, ee] = r.useState(
    () => Object.fromEntries(
      ge.members.map((p) => [p.roleKey, p.defaultName])
    )
  ), [me, Se] = r.useState(
    () => ge.members.find((p) => p.isDefaultLead)?.roleKey ?? ge.members[0].roleKey
  ), [Ee, je] = r.useState(!1), [Ke, xe] = r.useState(b), [it, ot] = r.useState(b);
  b && !it ? (ot(!0), xe(!0)) : !b && it && ot(!1);
  const [$e, Ce] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (K(s), G(!1));
  }, [t, s]);
  const Pe = r.useMemo(() => {
    const p = D.map((V) => `${V.groupId}:${V.members.map((ke) => ke.botId).join(",")}`).join("|"), S = O.map((V) => V.botId).join(",");
    return `${p}::${S}`;
  }, [D, O]);
  r.useEffect(() => {
    if (!E) {
      const p = D.length > 0 ? "orca-group" : "custom-bots";
      if (C(p), p === "orca-group") {
        const S = D.find((V) => V.groupId === H) ?? D.find((V) => V.isVideoStudioCapable !== !1) ?? D[0];
        if (S) {
          A(S.groupId);
          const V = S.members.map((ke) => ke.botId);
          W(V), ue(
            (ke) => yt(S.members, V, ke)
          );
        }
      } else {
        const S = Xt(O);
        W(S), ue(
          (V) => yt(O, S, V)
        );
      }
    }
  }, [Pe, E]);
  const Qe = (p) => {
    const S = Gt.find(
      (V) => V.templateId === p
    );
    S && (Ze(S.templateId), Ne(S.defaultGroupName), L(S.members.map((V) => V.roleKey)), ee(
      Object.fromEntries(S.members.map((V) => [V.roleKey, V.defaultName]))
    ), Se(
      S.members.find((V) => V.isDefaultLead)?.roleKey ?? S.members[0].roleKey
    ), Ce("idle"));
  }, Ue = (p) => {
    L((S) => {
      if (S.includes(p)) {
        if (S.length <= 1) return S;
        const V = S.filter((ke) => ke !== p);
        return me === p && V[0] && Se(V[0]), V;
      }
      return [...S, p];
    });
  };
  if (!t) return null;
  const He = D.filter(
    (p) => p.isVideoStudioCapable !== !1
  ), w = D.filter(
    (p) => p.isVideoStudioCapable === !1
  ), ne = ae.trim().toLowerCase(), se = ne ? w.map((p) => ({
    ...p,
    members: p.members.filter(
      (S) => S.displayName.toLowerCase().includes(ne) || S.specialtySummary.toLowerCase().includes(ne)
    )
  })).filter(
    (p) => p.name.toLowerCase().includes(ne) || p.members.length > 0
  ) : w, le = He.length > 0 ? m ? [...He, ...se] : He : m ? se : [], fe = le.find((p) => p.groupId === H) ?? le[0] ?? null, Ae = (p) => {
    if (G(!0), C(p), p === "custom-bots") {
      const S = Xt(O);
      W(S), ue(yt(O, S, ""));
    } else if (fe) {
      const S = fe.members.map((V) => V.botId);
      W(S), ue(yt(fe.members, S, ""));
    }
  }, De = (p) => {
    A(p.groupId);
    const S = p.members.map((V) => V.botId);
    W(S), ue(yt(p.members, S, ""));
  }, te = B === "orca-group" ? fe?.members ?? [] : O, nt = B === "custom-bots" && X === "local" ? O.filter((p) => !p.isRemoteHost) : te, Me = new Set(J), ht = te.filter(
    (p) => Me.has(p.botId)
  ), et = ht.length, tt = te.length, Je = te.some((p) => !p.isRemoteHost), st = te.some((p) => p.isRemoteHost === !0), Ge = Je && st, j = (p) => {
    W((S) => {
      const V = S.includes(p), ke = V ? S.filter((lt) => lt !== p) : [...S, p];
      return V && U === p ? ue(yt(te, ke, "")) : !V && !U && ue(p), ke;
    });
  }, Z = (p) => {
    W((S) => S.includes(p) ? S : [...S, p]), ue(p);
  }, de = () => {
    const p = nt.map((S) => S.botId);
    W((S) => {
      const V = Array.from(/* @__PURE__ */ new Set([...S, ...p]));
      return ue(
        (ke) => yt(te, V, ke)
      ), V;
    });
  }, he = () => {
    W([]), ue("");
  }, _e = () => {
    const p = te.filter((S) => !S.isRemoteHost).map((S) => S.botId);
    W(p), ue(
      (S) => yt(te, p, S)
    );
  }, Be = () => {
    if (et === 0) return;
    const p = ht.map((V) => V.botId), S = U && p.includes(U) ? U : p[0] ?? null;
    if (B === "orca-group" && fe) {
      T({
        groupId: fe.groupId,
        groupName: fe.name,
        memberBotIds: p,
        defaultResponderBotId: S,
        attachMissingMcp: pe
      });
      return;
    }
    T({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: p,
      defaultResponderBotId: S,
      attachMissingMcp: pe
    });
  }, Oe = () => {
    const p = {};
    for (const V of Te) {
      const ke = (oe[V] ?? "").trim();
      ke && (p[V] = ke);
    }
    const S = at.trim();
    Ce("idle"), z({
      templateId: ge.templateId,
      groupName: Le.trim() || ge.defaultGroupName,
      selectedRoleKeys: [...Te],
      memberNameOverrides: p,
      defaultLeadRoleKey: me,
      ...S ? { worktreeSelector: S } : {},
      attachMissingMcp: !0
    });
  }, Ie = () => {
    const p = ge.members.filter((S) => Te.includes(S.roleKey)).map((S) => ({
      roleKey: S.roleKey,
      requestedName: (oe[S.roleKey] ?? S.defaultName).trim(),
      isDefaultLead: S.roleKey === me
    }));
    $({
      templateId: ge.templateId,
      groupName: Le.trim() || ge.defaultGroupName,
      memberRequests: p,
      attachMissingMcp: !0
    });
  }, We = g?.botPromptText ?? g?.guidedGroupSetupPayload?.starterPromptZh ?? null, c = async () => {
    if (!We || !Y) return;
    let p = !1;
    try {
      p = !!await Y(We);
    } catch {
      p = !1;
    }
    p ? Ce("copied") : (Ce("failed"), xe(!0));
  }, R = g?.memberStatuses ?? [], rt = R.filter(
    (p) => p.state === "ready_linked"
  ).length, St = R.length, bt = D.length === 0 && O.length === 0, Ft = u ? "正在接入本工程…" : B === "orca-group" && fe ? `导入「${fe.name}」（${et} 位成员）` : `接入已选 ${et} 位 Bot`, jt = (p) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: p }),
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
                onClick: de,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: he,
                children: "清空"
              }
            ),
            Ge && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: _e,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            et,
            " / ",
            tt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: nt.map((S) => {
          const V = Me.has(S.botId), ke = V && S.botId === U, lt = S.hostLabel ?? (S.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${V ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${S.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${S.botId}`,
                      "aria-label": `选择 ${S.displayName}`,
                      checked: V,
                      onChange: () => j(S.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${S.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${S.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${S.botId}`,
                          children: lt
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${S.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: S.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ke ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${S.botId}`,
                    "aria-pressed": ke,
                    onClick: () => Z(S.botId),
                    children: ke ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            S.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: pe,
              onChange: (S) => be(S.target.checked)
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
      "data-provisioning-mode": o,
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
              onClick: N,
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
              "aria-selected": P === "import-group",
              className: `ovs-wizard-tab-btn ${P === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": P === "create-template",
              className: `ovs-wizard-tab-btn ${P === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => K("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        x && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": f,
            children: x
          }
        ),
        v && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: v
          }
        ),
        P === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${B === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": B === "orca-group",
                          onClick: () => Ae("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${B === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": B === "custom-bots",
                          onClick: () => Ae("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  B === "orca-group" && w.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    m && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ae,
                        onChange: (p) => Fe(p.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": m,
                        onClick: () => re((p) => !p),
                        children: m ? "收起其他项目群组" : `展开其他项目群组 (${w.length})`
                      }
                    )
                  ] }),
                  B === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${X === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": X === "local",
                            onClick: () => Q("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${X === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": X === "all",
                            onClick: () => Q("all"),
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
                      disabled: d,
                      onClick: _,
                      children: d ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              bt ? /* @__PURE__ */ e.jsxs(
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
              ) : B === "orca-group" ? le.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => Ae("custom-bots"),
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
                    children: le.map((p) => {
                      const S = fe?.groupId === p.groupId, V = p.hostLabel ?? (p.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${S ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${p.groupId}`,
                          "aria-pressed": S,
                          onClick: () => De(p),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: p.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${p.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${p.groupId}`,
                                    children: V
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  p.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: p.members.map((ke) => ke.displayName).join(" · ") })
                          ]
                        },
                        p.groupId
                      );
                    })
                  }
                ),
                fe && jt(`成员勾选：${fe.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: u || !fe || et === 0,
                    onClick: Be,
                    children: Ft
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                jt("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: u || et === 0,
                    onClick: Be,
                    children: Ft
                  }
                ) })
              ] })
            ]
          }
        ),
        P === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Gt.map((p) => {
                    const S = p.templateId === ge.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${S ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${p.templateId}`,
                        "aria-pressed": S,
                        onClick: () => Qe(p.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: p.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              p.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: p.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: p.members.map((V) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: V.isDefaultLead ? `★ ${V.defaultName}` : V.defaultName }, V.roleKey)) })
                        ]
                      },
                      p.templateId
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
                  "aria-expanded": Ee,
                  onClick: () => je((p) => !p),
                  children: Ee ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              Ee && /* @__PURE__ */ e.jsxs(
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
                            value: Le,
                            onChange: (p) => Ne(p.target.value),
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
                            value: at,
                            onChange: (p) => Ye(p.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ge.members.map((p) => {
                      const S = Te.includes(p.roleKey), V = p.roleKey === me;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${S ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${p.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${p.roleKey}`,
                                checked: S,
                                onChange: () => Ue(p.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${p.roleKey}`,
                                    disabled: !S,
                                    value: oe[p.roleKey] ?? p.defaultName,
                                    onChange: (ke) => ee((lt) => ({
                                      ...lt,
                                      [p.roleKey]: ke.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !S,
                                    className: `ovs-crown-btn ${V ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${p.roleKey}`,
                                    onClick: () => Se(p.roleKey),
                                    children: V ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: p.purposeOneLine })
                            ] })
                          ] })
                        },
                        p.roleKey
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
                    disabled: u || Te.length === 0,
                    onClick: Oe,
                    children: u ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: u,
                    onClick: Ie,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              R.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            rt,
                            " / ",
                            St
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: R.map((p) => {
                      const S = ts[p.state] ?? ts.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${p.roleKey}`,
                          "data-approval-state": p.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: p.isDefaultLead ? `★ ${p.displayName}` : p.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${S.cls}`, children: S.label })
                          ]
                        },
                        p.roleKey
                      );
                    }) })
                  ]
                }
              ),
              We && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Ke,
                    onClick: () => xe((p) => !p),
                    children: Ke ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Ke && /* @__PURE__ */ e.jsxs(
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
                          children: We
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: $e === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": $e,
                          onClick: () => {
                            c();
                          },
                          children: $e === "copied" ? "已重新复制 ✓" : $e === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function ui(t) {
  return Et[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function zi({
  open: t,
  locale: s,
  pendingPatches: n,
  pendingNeedsMeCards: o,
  activeExecutionPlan: i,
  conflictSessions: l,
  autoApprovePolicy: d,
  conflictAuditLog: u,
  rolledBackAuditIds: g,
  activeComparePatchId: x,
  activeCompareCandidateId: f,
  onClose: v,
  onAcceptPatch: b,
  onRejectPatch: N,
  onToggleComparePatch: _,
  onSelectNeedsMeOption: T,
  onFreeformNeedsMeReply: z,
  onToggleSplitCompareCandidate: $,
  onToggleAutoApprovePolicy: Y,
  onRollbackConflictAudit: D
}) {
  if (!t) return null;
  const O = new Set(g), F = [...u].reverse().find((M) => !O.has(M.auditId));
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
              onClick: v,
              children: "×"
            }
          )
        ] }),
        o.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: o.map((M) => {
              const P = M.conflictId ? l.find((K) => K.conflictId === M.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                vs,
                {
                  locale: s,
                  card: M,
                  activePlan: i,
                  conflictSession: P,
                  autoApprovePolicy: d,
                  conflictAuditLog: u,
                  rolledBackAuditIds: g,
                  activeCompareCandidateId: f,
                  onSelectOption: T,
                  onFreeformReply: z,
                  onToggleSplitComparePatch: $,
                  onToggleAutoApprovePolicy: Y,
                  onRollbackConflictAudit: D
                },
                M.decisionId
              );
            })
          }
        ),
        F && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                F.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => D(F.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((M) => {
          const P = ui(M.authorBotId), K = x === M.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${M.patchId}`,
              style: { borderLeftColor: P.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${P.colorHex}26`,
                        color: P.colorHex,
                        borderColor: `${P.colorHex}66`
                      },
                      children: P.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: M.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${M.patchId}`,
                      onClick: () => b(M.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                      onClick: () => _(M.patchId),
                      children: K ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => N(M.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            M.patchId
          );
        }) })
      ]
    }
  );
}
const mi = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Li({ project: t, clip: s, queueAvailable: n, ready: o, quote: i, run: l, adopt: d, audition: u, openSettings: g }) {
  const [x, f] = r.useState(!1), [v, b] = r.useState([]), [N, _] = r.useState(""), [T, z] = r.useState(5), [$, Y] = r.useState("480p"), [D, O] = r.useState("16:9"), [F, M] = r.useState(!1), [P, K] = r.useState({}), [B, C] = r.useState(), [E, G] = r.useState(!1), [X, Q] = r.useState(), H = t.modelPoolConfig ?? rs, A = r.useMemo(() => os(H.customFalEndpoints).filter((m) => m.modality === "video" && H.enabledModelIds.includes(m.modelId)), [H]), J = s?.id ?? "new-shot", W = r.useMemo(() => {
    const m = v.filter((ae) => A.some((Fe) => Fe.modelId === ae)), re = (ae) => P[ae]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: J,
      prompt: N.trim(),
      endpointIds: (m.length ? m : A.slice(0, 1).map((ae) => ae.modelId)).slice(0, x ? 3 : 1),
      dispatchMode: x ? "multi_model" : "single",
      durationSec: T,
      resolution: $,
      aspectRatio: D,
      audio: F,
      startImageUrl: P.startImageUrl?.trim() || void 0,
      endImageUrl: P.endImageUrl?.trim() || void 0,
      videoUrl: P.videoUrl?.trim() || void 0,
      referenceImageUrls: re("referenceImageUrls"),
      referenceVideoUrls: re("referenceVideoUrls"),
      referenceAudioUrls: re("referenceAudioUrls")
    };
  }, [N, A, v, x, J, t.id, T, $, D, F, P]);
  r.useEffect(() => {
    if (!n || !o || !i || !W.prompt || !W.endpointIds.length || !W.durationSec || W.durationSec < 2 || W.durationSec > 45) return;
    let m = !0;
    const re = setTimeout(() => {
      i(W).then((ae) => {
        m && C({ request: W, quote: ae });
      }).catch(() => {
        m && C({ request: W, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      m = !1, clearTimeout(re);
    };
  }, [n, o, i, W, t.costLedger, t.budgetGuard]);
  const U = B?.request === W ? B.quote : void 0, ue = U?.ok ? U.reservedCostUsd : U?.estimatedCostUsd, pe = t.tracks.filter((m) => m.kind === "take-candidates").flatMap((m) => m.clips.flatMap((re) => re.takes.filter((ae) => ae.mediaRef.metadata?.gatewayProviderId === "fal").map((ae) => ({ carrier: re, take: ae })))), be = async () => {
    if (!(E || !U?.ok)) {
      G(!0), Q(void 0);
      try {
        Q(await l({ ...W, confirmedMaxCostUsd: U.reservedCostUsd }));
      } catch {
        Q({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        G(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    n ? o ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: E, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: x, onChange: (m) => f(m.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: x,
            value: x ? [...W.endpointIds] : W.endpointIds[0] ?? "",
            onChange: (m) => b(Array.from(m.target.selectedOptions, (re) => re.value).slice(0, 3)),
            children: [
              !A.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              A.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.modelId, children: m.displayName }, m.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面描述",
        /* @__PURE__ */ e.jsx("textarea", { value: N, maxLength: 4e3, onChange: (m) => _(m.target.value) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: T, onChange: (m) => z(Number(m.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: $, onChange: (m) => Y(Ta.parse(m.target.value)), children: Ta.options.map((m) => /* @__PURE__ */ e.jsx("option", { children: m }, m)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: D, onChange: (m) => O(Ea.parse(m.target.value)), children: Ea.options.map((m) => /* @__PURE__ */ e.jsx("option", { children: m }, m)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: F, onChange: (m) => M(m.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        mi.map(([m, re]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          re,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: P[m] ?? "",
              placeholder: m.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ae) => K({ ...P, [m]: ae.target.value })
            }
          )
        ] }, m))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        ue !== void 0 && `预占 $${ue.toFixed(2)} · `,
        U?.ok ? "预算充足" : U?.messageZh ?? "填写生成参数后显示预算与费用。",
        U?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void be(), disabled: !U?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头直出仅在桌面端可用。当前处于离线演示模式，不会发起外部请求或产生费用。" }),
    (E || X) && /* @__PURE__ */ e.jsx("p", { role: "status", children: E ? "正在生成并下载候选镜头…" : X?.messageZh }),
    X?.lanes?.filter((m) => !m.ok).map((m) => /* @__PURE__ */ e.jsxs("small", { children: [
      m.endpointId,
      "：",
      m.errorMessage ?? "生成失败"
    ] }, m.endpointId)),
    pe.map(({ carrier: m, take: re }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: re.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => u(m.id, re.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => d(re.id), children: "采用到主轨 V1" })
    ] }, re.id))
  ] });
}
export {
  Si as A,
  on as B,
  ji as D,
  Ri as E,
  Li as F,
  $i as G,
  yi as I,
  Mi as M,
  Fi as O,
  zi as P,
  Di as S,
  Oi as T,
  Ha as W,
  gi as a,
  Yt as b,
  La as c,
  un as d,
  Ni as e,
  vi as f,
  _i as g,
  wi as h,
  fs as i,
  Ti as j,
  Ei as k,
  Ii as l,
  Pi as m,
  Ai as n,
  ei as o,
  fi as p,
  Gn as q,
  za as r,
  Ci as s,
  Ja as t,
  ki as u
};
