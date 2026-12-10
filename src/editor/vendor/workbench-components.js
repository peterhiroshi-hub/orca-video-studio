/* Bundled offline from IcestoneTech/video-studio-core@9ffa4b44d67285631907da0514ff478a30cdda64 (@ovs/workbench-ui) */
import { a2 as oa, y as ws, E as Ss, a3 as Qt, k as ft, Q as as, I as ea, a4 as Ms, a5 as Is, a6 as _s, a7 as Es, j as Sa, a8 as Ft, a9 as Pt, aa as Ma, ab as Ia, ac as Ts, ad as ss, ae as Fs, af as $s, ag as ns, K as Re, N as _a, ah as Ds, e as Rs, d as Ps, ai as As, J as Os, aj as zs, ak as Ls, al as Bs, am as Na, an as Hs, ao as ra, ap as is, aq as Ws, ar as Us, as as Vs, at as os, au as rs, av as Zs, aw as Gs, ax as Ks, ay as qs, az as Gt, H as Ea, m as Ta } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Xs, e as Ys, N as Js, g as la, a as Fa, r as $a, W as Qs, p as en, C as tn, b as ls, d as an, f as sn, h as Kt, i as nn, j as on, k as rn, l as ta, m as aa, n as ds, o as da, M as Da, P as Ra, q as Pa } from "./ovs-engines.js";
const ln = Xs();
function sa(t) {
  const s = /* @__PURE__ */ new Set(), n = [];
  for (const o of [...t, ...ln])
    s.has(o.id) || (s.add(o.id), n.push(o));
  return n;
}
function Aa(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Ys(t) };
  } catch (s) {
    return s instanceof Js ? {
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
  return new Qs();
}
function yi(t) {
  return en(t);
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
    }) : o), h = l.fadeToBlack ? Fa(s, n, [10, 14, 24, 255]) : (l.toSeed ? t.decodedFrames?.[l.toSeed] : void 0) ?? (l.toSeed && l.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(s, n, {
      frameIndex: t.playhead.value + 8,
      clipSeed: l.toSeed,
      includeChromaPatch: !0
    }) : o), g = t.graph.nodes.find((x) => x.kind === "output"), c = g ? t.graph.edges.find((x) => x.toNodeId === g.id) : void 0;
    if (g && c) {
      const x = {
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
          ...t.graph.edges.filter((v) => v.id !== c.id),
          {
            id: "__tr_e_primary",
            fromNodeId: c.fromNodeId,
            fromPort: c.fromPort,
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
            toPort: c.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: x,
        sourceFrame: d,
        secondarySources: { secondary: h },
        luts: i
      }) : $a(
        {
          graph: x,
          sourceFrame: d,
          secondarySources: { secondary: h },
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
const dn = [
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
function cn(t, s, n) {
  const o = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (v) => v.kind !== "take-candidates"
  ), l = t.tracks.length - i.length, d = i.reduce(
    (v, f) => v + f.clips.length,
    0
  ), h = t.tracks.reduce((v, f) => v + f.clips.length, 0);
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
            clips: h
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
        { label: "Clips", value: String(h) },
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
  const g = ja(t, n.localRender), c = n.alphaMode ?? "none", x = n.outputDir ?? ".work/renders";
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
        outputDir: x,
        alphaMode: c,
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
      { label: "Alpha", value: c }
    ]
  };
}
function Yt(t, s, n = {}) {
  const o = n.provider !== void 0 ? n.provider : ya;
  if (!o)
    return cn(t, s, n);
  const i = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const v = o.serializeProjectToOtio(t, {
      schemaVersion: n.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
      includeMarkers: n.otio?.includeMarkers ?? !0,
      prettyPrint: n.otio?.prettyPrint ?? !0
    }), f = o.validateOtioDocument(v.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: v.json,
      validationValid: f.valid,
      validationIssues: f.issues.map((N) => `${N.path}: ${N.message}`),
      warnings: v.warnings,
      metrics: [
        { label: "Tracks", value: String(f.summary.trackCount) },
        { label: "Clips", value: String(f.summary.clipCount) },
        { label: "Gaps", value: String(f.summary.gapCount) },
        { label: "Markers", value: String(f.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const v = o.exportProjectToFcpxml(t, {
      version: n.fcpxml?.version ?? "1.10",
      targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
    }), f = o.validateFcpxmlDocument(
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
      validationValid: f.valid,
      validationIssues: f.issues.map((N) => `${N.path}: ${N.message}`),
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
  let h = n.overlayAssets;
  if (!h && n.captureOverlayAssets) {
    const v = n.captureOverlayAssets(t, l, { outputDir: d });
    v && typeof v == "object" && !("then" in v && typeof v.then == "function") && (h = v);
  }
  const g = h !== void 0 && Object.keys(h).length > 0, c = o.planFfmpegRender(t, l, {
    outputDir: d,
    alphaMode: n.alphaMode,
    ...n.mediaPathMap ? { mediaPathMap: n.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: h } : {},
    ...n.overlayFpsMap && Object.keys(n.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: n.overlayFpsMap } : {}
  }), x = [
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
    fileName: l.outputFileName,
    mimeType: "text/plain",
    content: x.join(`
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
async function un(t, s, n = {}) {
  if (s === "local-render" && n.captureOverlayAssets) {
    if (n.signal?.aborted)
      return Yt(t, s, {
        ...n,
        captureOverlayAssets: void 0
      });
    const o = n.provider !== void 0 ? n.provider : ya, i = o ? o.createDefaultLocalRenderSpec(t, n.localRender) : ja(t, n.localRender), l = n.outputDir ?? ".work/renders", h = {
      ...await n.captureOverlayAssets(t, i, {
        outputDir: l,
        ...n.signal ? { signal: n.signal } : {}
      }) ?? {},
      ...n.overlayAssets ?? {}
    };
    return Yt(t, s, {
      ...n,
      overlayAssets: h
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
function mn(t, s) {
  const n = ea(t), o = ea(s);
  return n.num === o.num && n.den === o.den;
}
function va(t, s) {
  return mn(t.rate, s) ? { value: t.value, rate: s } : as(t, s, "nearest");
}
function ji(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const n = s.clips.find((o) => o.id === t.selectedClipId);
    if (n) return n;
  }
  return null;
}
function Mt(t, s) {
  return va(t.sourceRange.duration, s).value;
}
function pn(t, s = 15) {
  const n = t.settings.fps, o = Math.max(1, Math.round(n));
  let i = o * s;
  for (const l of t.tracks)
    for (const d of l.clips) {
      const h = d.timelineStart.value + Mt(d, n);
      h > i && (i = h);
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
function hn(t) {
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
          const h = Ss(i.timelineStart, d.time, s);
          h.value >= 0 && n.push({
            id: d.id,
            frame: h.value,
            time: h,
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
function bn(t, s, n) {
  const o = Math.max(0, Math.floor(t)), i = Math.max(1, o), l = Math.max(1, Math.round(s)), d = n >= 4 ? 0.5 : n >= 2 ? 1 : n >= 1 ? 2 : n >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(l * d)), g = [4, 5, 3, 2].find(
    (f) => h >= f && h % f === 0
  ), c = g ?? (h >= 4 ? 4 : Math.max(1, h)), x = [];
  let v = -1;
  for (let f = 0; f <= o; f += h) {
    f !== v && (x.push({
      frame: f,
      pct: Math.min(100, f / i * 100),
      label: Qt(ft(f, s)),
      isMajor: !0
    }), v = f);
    for (let N = 1; N < c; N += 1) {
      const _ = g ? f + h / g * N : f + Math.round(h * N / c);
      _ <= v || _ >= f + h || _ > o || (x.push({
        frame: _,
        pct: Math.min(100, _ / i * 100),
        label: "",
        isMajor: !1
      }), v = _);
    }
  }
  return x;
}
function xn(t, s = 48) {
  let n = 2166136261;
  for (let l = 0; l < t.length; l++)
    n ^= t.charCodeAt(l), n = Math.imul(n, 16777619);
  const o = [], i = Math.max(8, s);
  for (let l = 0; l < i; l++) {
    n = Math.imul(n ^ l + 1, 1664525) + 1013904223;
    const d = (n >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(l / i * Math.PI * 6), g = 0.2 + (0.45 * d + 0.3 * h);
    o.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return o;
}
function Ci(t) {
  return Ms(t);
}
function ki(t, s) {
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
]), wi = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Si = Object.freeze([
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
function Mi(t, s = 120, n = 48e3) {
  const o = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, s)), l = Math.round(o * n), d = new Float32Array(l), h = Math.round(60 / i * n), g = Math.round(0.025 * n);
  for (let c = 0; c < l; c += h) {
    const x = Math.min(l, c + g);
    for (let v = c; v < x; v += 1) {
      const f = 1 - (v - c) / g, N = (v - c) / n;
      d[v] = 0.85 * f * Math.sin(2 * Math.PI * 120 * N);
    }
  }
  return d;
}
const cs = "ovs.workbench.layout.v1", us = 356, Et = 304, fn = 580, ms = 312, Tt = 240, vn = 540, ps = 260, ua = 168, gn = 52, Wt = 8, hs = 42, Nn = 360, yn = 260, jn = 300, bs = {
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
function Cn(t, s, n) {
  const o = (s ? Wt : 0) + (n ? Wt : 0), d = (s ? Et : 0) + (n ? Tt : hs) + o, h = Math.min(
    Nn,
    Math.max(yn, t - d)
  );
  return t < 480 ? Math.min(h, Math.max(180, Math.floor(t * 0.45))) : h;
}
function ma(t, s, n, o) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, l = Number.isFinite(s) && s > 0 ? s : 900, d = o?.leftHubActive ?? !0, h = o?.rightDrawerOpen ?? !0, g = (d ? Wt : 0) + (h ? Wt : 0), c = Cn(
    i,
    d,
    h
  ), x = Math.max(
    180,
    Math.min(fn, Math.floor(i * 0.45))
  ), v = Math.max(
    180,
    Math.min(vn, Math.floor(i * 0.4))
  );
  let f, N, _, R, z, P;
  if (d && h) {
    const q = Math.max(
      0,
      Math.floor(i - g - c)
    ), W = Math.min(Et, x), S = Math.min(Tt, v);
    f = mt(n.leftHubWidth, W, x), N = mt(
      n.rightDrawerWidth,
      S,
      v
    );
    let F = f + N - q;
    if (F > 0) {
      const O = Math.max(0, N - S), B = Math.min(F, O);
      N -= B, F -= B;
    }
    if (F > 0) {
      const O = Math.max(0, f - W), B = Math.min(F, O);
      f -= B, F -= B;
    }
    if (F > 0) {
      const O = Math.min(F, Math.max(0, N - 160));
      N -= O, F -= O;
    }
    if (F > 0) {
      const O = Math.min(F, Math.max(0, f - 180));
      f -= O, F -= O;
    }
    if (F > 0) {
      const O = Math.min(F, N);
      N -= O, F -= O, f = Math.max(0, f - F);
    }
    const U = Math.max(
      0,
      Math.floor(i - N - g - c)
    ), ie = Math.max(
      0,
      Math.floor(i - f - g - c)
    );
    R = Math.max(f, Math.min(x, U)), _ = Math.min(Et, R), P = Math.max(N, Math.min(v, ie)), z = Math.min(Tt, P);
  } else if (d) {
    const q = Math.max(
      0,
      Math.floor(
        i - hs - g - c
      )
    );
    R = Math.max(
      Math.min(Et, q),
      Math.min(x, q)
    ), _ = Math.min(Et, R), f = mt(n.leftHubWidth, _, R), P = v, z = Math.min(Tt, P), N = mt(n.rightDrawerWidth, z, P);
  } else if (h) {
    const q = Math.max(
      0,
      Math.floor(i - g - c)
    );
    P = Math.max(
      Math.min(Tt, q),
      Math.min(v, q)
    ), z = Math.min(Tt, P), N = mt(n.rightDrawerWidth, z, P), R = x, _ = Math.min(Et, R), f = mt(n.leftHubWidth, _, R);
  } else
    R = x, _ = Math.min(Et, R), f = mt(n.leftHubWidth, _, R), P = v, z = Math.min(Tt, P), N = mt(n.rightDrawerWidth, z, P);
  const X = gn + Wt, E = Math.max(
    0,
    Math.floor(l - X - ua)
  ), L = Math.min(
    jn,
    E
  ), T = Math.max(
    ua,
    Math.floor(l - X - L)
  ), $ = Math.min(ua, T), M = mt(
    n.timelineHeight,
    $,
    T
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: N,
    timelineHeight: M,
    bounds: {
      leftMin: _,
      leftMax: R,
      rightMin: z,
      rightMax: P,
      timelineMin: $,
      timelineMax: T
    }
  };
}
function kn() {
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
    const o = n, i = typeof o.leftHubWidth == "number" && Number.isFinite(o.leftHubWidth) && o.leftHubWidth > 0 ? Math.round(o.leftHubWidth) : t.leftHubWidth, l = typeof o.rightDrawerWidth == "number" && Number.isFinite(o.rightDrawerWidth) && o.rightDrawerWidth > 0 ? Math.round(o.rightDrawerWidth) : t.rightDrawerWidth, d = typeof o.timelineHeight == "number" && Number.isFinite(o.timelineHeight) && o.timelineHeight > 0 ? Math.round(o.timelineHeight) : t.timelineHeight, h = xs(o.trackDensity) ? o.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: l,
      timelineHeight: d,
      trackDensity: h
    };
  } catch {
    return t;
  }
}
function wn(t) {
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
function Ii(t, s) {
  const n = s?.leftHubActive ?? !0, o = s?.rightDrawerOpen ?? !0, [i, l] = r.useState(
    () => kn()
  ), [d, h] = r.useState(() => Wa()), [g, c] = r.useState("none"), [x, v] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const B = () => {
      const V = t.current?.getBoundingClientRect(), ae = Wa(), se = V && Number.isFinite(V.width) && V.width > 0 ? Math.round(V.width) : ae.width, be = V && Number.isFinite(V.height) && V.height > 0 ? Math.round(V.height) : ae.height;
      h(
        (pe) => pe.width === se && pe.height === be ? pe : { width: se, height: be }
      );
    };
    B(), window.addEventListener("resize", B);
    let A = null;
    return typeof ResizeObserver < "u" && t.current && (A = new ResizeObserver((Y) => {
      const V = Y[0];
      if (!V) return;
      const { width: ae, height: se } = V.contentRect;
      if (ae > 0 && se > 0) {
        const be = Math.round(ae), pe = Math.round(se);
        h(
          (m) => m.width === be && m.height === pe ? m : { width: be, height: pe }
        );
      }
    }), A.observe(t.current)), () => {
      window.removeEventListener("resize", B), A?.disconnect();
    };
  }, [t]);
  const f = r.useMemo(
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
  ), { bounds: N, leftHubWidth: _, rightDrawerWidth: R, timelineHeight: z } = f, P = i.trackDensity, X = bs[P], E = r.useCallback(
    (B) => {
      l((A) => {
        const Y = B(A);
        return wn(Y), Y;
      });
    },
    []
  ), L = r.useCallback(
    (B) => {
      Number.isFinite(B) && E((A) => {
        const Y = ma(
          d.width,
          d.height,
          {
            leftHubWidth: A.leftHubWidth,
            rightDrawerWidth: A.rightDrawerWidth,
            timelineHeight: A.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: o }
        ), V = mt(
          B,
          Y.bounds.leftMin,
          Y.bounds.leftMax
        ), ae = n && o && A.rightDrawerWidth > Y.rightDrawerWidth ? Y.rightDrawerWidth : A.rightDrawerWidth;
        return A.leftHubWidth === V && A.rightDrawerWidth === ae ? A : { ...A, leftHubWidth: V, rightDrawerWidth: ae };
      });
    },
    [d.width, d.height, n, o, E]
  ), T = r.useCallback(() => {
    L(us);
  }, [L]), $ = r.useCallback(
    (B) => {
      Number.isFinite(B) && E((A) => {
        const Y = ma(
          d.width,
          d.height,
          {
            leftHubWidth: A.leftHubWidth,
            rightDrawerWidth: A.rightDrawerWidth,
            timelineHeight: A.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: o }
        ), V = mt(
          B,
          Y.bounds.rightMin,
          Y.bounds.rightMax
        ), ae = n && o && A.leftHubWidth > Y.leftHubWidth ? Y.leftHubWidth : A.leftHubWidth;
        return A.rightDrawerWidth === V && A.leftHubWidth === ae ? A : { ...A, leftHubWidth: ae, rightDrawerWidth: V };
      });
    },
    [d.width, d.height, n, o, E]
  ), M = r.useCallback(() => {
    $(ms);
  }, [$]), q = r.useCallback(
    (B) => {
      if (!Number.isFinite(B)) return;
      const A = mt(
        B,
        N.timelineMin,
        N.timelineMax
      );
      E(
        (Y) => Y.timelineHeight === A ? Y : { ...Y, timelineHeight: A }
      );
    },
    [N.timelineMin, N.timelineMax, E]
  ), W = r.useCallback(() => {
    const B = mt(
      ps,
      N.timelineMin,
      N.timelineMax
    );
    E((A) => ({ ...A, timelineHeight: B }));
  }, [N.timelineMin, N.timelineMax, E]), S = r.useCallback(
    (B) => {
      xs(B) && E(
        (A) => A.trackDensity === B ? A : { ...A, trackDensity: B }
      );
    },
    [E]
  ), F = r.useCallback(() => {
    c((B) => B === "preview" ? "none" : "preview");
  }, []), U = r.useCallback(() => {
    c((B) => B === "timeline" ? "none" : "timeline");
  }, []), ie = r.useCallback(() => {
    c("none");
  }, []), O = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${_}px`,
      "--aio-right-drawer-width": `${R}px`,
      "--aio-timeline-height": `${z}px`,
      "--aio-track-row-height": `${X}px`
    }),
    [_, R, z, X]
  );
  return {
    leftHubWidth: _,
    rightDrawerWidth: R,
    timelineHeight: z,
    trackDensity: P,
    trackRowHeight: X,
    bounds: N,
    expandedZone: g,
    isResizing: x,
    layoutStyle: O,
    setLeftHubWidth: L,
    resetLeftHubWidth: T,
    setRightDrawerWidth: $,
    resetRightDrawerWidth: M,
    setTimelineHeight: q,
    resetTimelineHeight: W,
    setTrackDensity: S,
    toggleExpandPreview: F,
    toggleExpandTimeline: U,
    restoreExpandedZone: ie,
    setIsResizing: v
  };
}
const Sn = 16;
function _i({
  testId: t,
  orientation: s,
  ariaLabel: n,
  value: o,
  min: i,
  max: l,
  reverseDelta: d = !1,
  stepPx: h = Sn,
  title: g,
  onResizeStart: c,
  onResize: x,
  onResizeEnd: v,
  onReset: f
}) {
  const [N, _] = r.useState(!1), R = r.useRef(null), z = r.useRef(null), P = r.useRef({
    min: i,
    max: l,
    reverseDelta: d,
    orientation: s,
    onResize: x,
    onResizeEnd: v
  });
  P.current = {
    min: i,
    max: l,
    reverseDelta: d,
    orientation: s,
    onResize: x,
    onResizeEnd: v
  };
  const X = r.useCallback(() => {
    const T = R.current;
    if (T) {
      if (R.current = null, z.current = null, T.cleanup(), T.captureElement && typeof T.captureElement.releasePointerCapture == "function")
        try {
          T.captureElement.releasePointerCapture(T.pointerId);
        } catch {
        }
      _(!1), P.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    X();
  }, [X]);
  const E = (T) => {
    if (typeof T.button == "number" && T.button !== 0) return;
    T.preventDefault(), T.stopPropagation(), X();
    const $ = T.currentTarget, M = T.pointerId;
    if (z.current = M, typeof $.setPointerCapture == "function")
      try {
        $.setPointerCapture(M);
      } catch {
      }
    const q = s === "vertical" ? T.clientX : T.clientY, W = o, S = (U) => {
      const ie = U;
      if (z.current !== null && typeof ie.pointerId == "number" && ie.pointerId !== z.current)
        return;
      const O = P.current, B = O.orientation === "vertical" ? ie.clientX : ie.clientY;
      if (!Number.isFinite(B)) return;
      const A = B - q, Y = O.reverseDelta ? -A : A, V = Math.max(
        O.min,
        Math.min(Math.max(O.min, O.max), Math.round(W + Y))
      );
      O.onResize(V);
    }, F = (U) => {
      U.type !== "blur" && z.current !== null && typeof U.pointerId == "number" && U.pointerId !== z.current || X();
    };
    typeof window < "u" && (window.addEventListener("pointermove", S), window.addEventListener("pointerup", F), window.addEventListener("pointercancel", F), window.addEventListener("blur", F)), R.current = {
      startPos: q,
      startValue: W,
      pointerId: T.pointerId,
      captureElement: $,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", F), window.removeEventListener("pointercancel", F), window.removeEventListener("blur", F));
      }
    }, _(!0), c?.();
  }, L = (T) => {
    let $ = 0;
    if (s === "vertical" ? T.key === "ArrowRight" ? $ = 1 : T.key === "ArrowLeft" && ($ = -1) : T.key === "ArrowDown" ? $ = 1 : T.key === "ArrowUp" && ($ = -1), $ === 0) return;
    T.preventDefault();
    const M = (d ? -$ : $) * h, q = Math.max(
      i,
      Math.min(Math.max(i, l), Math.round(o + M))
    );
    x(q);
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
      onPointerDown: E,
      onKeyDown: L,
      onDoubleClick: (T) => {
        T.preventDefault(), T.stopPropagation(), f();
      }
    }
  );
}
function Mn(t, s) {
  const n = s?.liveSyncPhase;
  return n === "sync_error" ? "dot-error" : n === "proposals_pending" || n === "bots_active" ? "dot-active" : n === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function In(t, s, n, o, i, l) {
  if (l > 0)
    return `Orca Bots · Needs Me ${l}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const d = n?.liveSyncPhase;
  return d === "bots_active" || o > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(o, n?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(o, n?.connectedBotNames.length ?? 0)} live` : d === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : d === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function _n(t, s) {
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
function Ei({
  projectName: t,
  locale: s,
  carrierMode: n = "desktop-standalone",
  linkedGroupLabel: o = null,
  defaultResponderName: i = null,
  splitCompareOpen: l = !1,
  pluginProposalsOpen: d = !1,
  orcaConnection: h,
  orcaHostProbe: g,
  activeBotCount: c,
  pendingProposalCount: x,
  pendingNeedsMeCount: v = 0,
  githubBinding: f,
  orcaPopoverOpen: N,
  githubPopoverOpen: _,
  systemPopoverOpen: R,
  onRenameProject: z,
  onToggleOrcaPopover: P,
  onToggleGitHubPopover: X,
  onToggleSplitCompare: E,
  onTogglePluginProposals: L,
  onOpenExportModal: T,
  onToggleLocale: $,
  onToggleSystemPopover: M
}) {
  const [q, W] = r.useState(!1), [S, F] = r.useState(t), U = () => {
    W(!1);
    const Y = S.trim();
    Y && Y !== t ? z(Y) : F(t);
  }, ie = Mn(g, h), O = In(
    s,
    g,
    h,
    c,
    x,
    v
  ), B = _n(s, f), A = x + v;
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
              value: S,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (Y) => F(Y.target.value),
              onBlur: U,
              onKeyDown: (Y) => {
                Y.key === "Enter" && U(), Y.key === "Escape" && (F(t), W(!1));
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
                F(t), W(!0);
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
              onClick: L,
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
              onClick: E,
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
              onClick: T,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${R ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": R,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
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
              className: `aio-pill-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": N,
              "aria-haspopup": "dialog",
              onClick: P,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ie}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: O })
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
              onClick: X,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${B.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: B.label })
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
              onClick: $,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${R ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": R,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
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
const En = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Tn(t, s, n) {
  const o = n?.x ?? 0.5, i = n?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + o * 80),
      y: Math.round(555 + i * 24)
    };
  const l = En[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(l.x + (o - 0.5) * 90),
    y: Math.round(l.y + (i - 0.5) * 40)
  };
}
function Fn(t, s, n) {
  if (t && typeof t.querySelector == "function") {
    const o = s.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (i) {
      const l = t.getBoundingClientRect(), d = i.getBoundingClientRect();
      if (d.width > 0 && d.height > 0) {
        const h = s.relativeOffset?.x ?? 0.5, g = s.relativeOffset?.y ?? 0.5, c = d.left - l.left + d.width * h, x = d.top - l.top + d.height * g, v = Math.max(24, l.width - 320), f = Math.max(24, l.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(v, c))),
          y: Math.round(Math.max(12, Math.min(f, x)))
        };
      }
    }
  }
  return Tn(s.targetAnchor, n, s.relativeOffset);
}
function fs(t, s) {
  const n = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(n))
    return !0;
  const o = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - n <= o;
}
function Ti({
  presence: t,
  containerRef: s,
  hidden: n = !1,
  nowMs: o
}) {
  const [i, l] = r.useState(
    () => o ?? Date.now()
  ), [d, h] = r.useState(0), g = o ?? i;
  r.useEffect(() => {
    if (o !== void 0 || t.length === 0) return;
    l(Date.now());
    const x = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(x);
  }, [o, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const x = () => h((f) => f + 1);
    window.addEventListener("resize", x);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(x) : null;
    return () => {
      window.removeEventListener("resize", x), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [t, n]);
  const c = r.useMemo(
    () => t.filter((x) => fs(x, g)).map((x, v) => ({
      bot: x,
      point: Fn(s?.current, x, v)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, g, s, d]
  );
  return n || c.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: c.map(({ bot: x, point: v }) => /* @__PURE__ */ e.jsxs(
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
const $n = 8, Bt = 0.05, Dn = 184;
function Ua(t) {
  let s = !0, n = !1;
  const o = () => {
    n || (n = !0, t.onEndTransaction?.());
  }, i = (g) => {
    s && t.onMove(g);
  }, l = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", h), t.windowTarget.removeEventListener("pointercancel", d), t.windowTarget.removeEventListener("blur", d), t.windowTarget.removeEventListener("lostpointercapture", d), t.captureTarget?.removeEventListener("lostpointercapture", d);
  }, d = () => {
    if (s) {
      s = !1, l();
      try {
        t.onAbort();
      } finally {
        o();
      }
    }
  }, h = () => {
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
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", h), t.windowTarget.addEventListener("pointercancel", d), t.windowTarget.addEventListener("blur", d), t.windowTarget.addEventListener("lostpointercapture", d), t.captureTarget?.addEventListener("lostpointercapture", d), {
    isActive: () => s,
    dispose: () => {
      d();
    }
  };
}
function Rn() {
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
function Pn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function An(t, s) {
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
function On(t) {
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
function zn(t, s) {
  const n = Math.max(1, Mt(t, s)), i = Math.max(0, t.sourceRange.startTime.value) + n;
  if (t.mediaRef.availableRange) {
    const d = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, d);
  }
  const l = t.metadata?.mediaDurationFrames;
  return typeof l == "number" && Number.isFinite(l) && l > 0 ? Math.max(i, Math.round(l)) : i;
}
function Ln(t, s) {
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
function Fi({
  onImportMedia: t,
  importingMedia: s,
  locale: n,
  project: o,
  tracks: i,
  playhead: l,
  selectedClipId: d,
  botPresence: h,
  botActions: g,
  canUndo: c = !1,
  canRedo: x = !1,
  lastTimelineError: v = null,
  nowMs: f,
  onSelectClip: N,
  onScrubPlayhead: _,
  onSplitAtPlayhead: R,
  onSplitClipAtFrame: z,
  onMoveClip: P,
  onTrimClip: X,
  onRippleDeleteClip: E,
  onCloseTrackGaps: L,
  onSnapCutsToBeats: T,
  onToggleTrackSolo: $,
  onToggleTrackMute: M,
  onToggleTrackLock: q,
  onAddVideoTrack: W,
  onAddAudioTrack: S,
  onInsertMediaClip: F,
  onUpsertSubtitleCue: U,
  onUndo: ie,
  onRedo: O,
  onBeginTimelineTransaction: B,
  onEndTimelineTransaction: A,
  trackDensity: Y,
  onChangeTrackDensity: V,
  isExpanded: ae = !1,
  onToggleExpand: se
}) {
  const [be, pe] = r.useState("select"), [m, le] = r.useState(!0), [ne, Le] = r.useState(1), [Qe, Ke] = r.useState("standard"), ve = Y ?? Qe, Be = r.useCallback(
    (a) => {
      V ? V(a) : Ke(a);
    },
    [V]
  ), xe = r.useCallback((a) => {
    if (!Number.isFinite(a)) return 1;
    const b = Math.max(Dt, Math.min(Rt, a)), j = Math.round(b / Bt) * Bt, C = Math.max(Dt, Math.min(Rt, j));
    return Number(C.toFixed(2));
  }, []), [et, nt] = r.useState(!1), [Se, H] = r.useState(null), [re, K] = r.useState(
    null
  ), [ue, Ce] = r.useState(null), [Te, Fe] = r.useState(null), [He, $e] = r.useState(null), [ge, st] = r.useState(
    () => f ?? Date.now()
  ), De = r.useRef(null), Ve = r.useRef(null), Ie = r.useRef(null), qe = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), We = r.useRef(null), Ue = r.useRef(null), Ze = r.useRef(null);
  Ze.current = ue;
  const Pe = r.useRef(null);
  Pe.current = Te;
  const k = r.useRef(
    Rn()
  ), ee = r.useRef(null), te = r.useRef(null), he = f ?? ge;
  r.useEffect(() => {
    if (f !== void 0 || h.length === 0) return;
    st(Date.now());
    const a = setInterval(() => {
      st(Date.now());
    }, 1e3);
    return () => clearInterval(a);
  }, [f, h]), r.useEffect(() => () => {
    ee.current?.dispose(), ee.current = null, We.current && clearTimeout(We.current), Ue.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ue.current);
  }, []);
  const ye = r.useCallback((a) => {
    $e(a), We.current && clearTimeout(We.current), We.current = setTimeout(() => {
      $e(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!v) {
      te.current = null;
      return;
    }
    v !== te.current && (te.current = v, ye(v));
  }, [v, ye]);
  const J = o.settings.fps, tt = pn(o, 15), Me = ne < 1 ? Math.max(tt, Math.round(tt / ne)) : tt, Je = r.useMemo(
    () => i.reduce((a, b) => a + b.clips.length, 0),
    [i]
  ) === 0, dt = r.useMemo(
    () => An(i, n),
    [i, n]
  ), Ae = r.useMemo(() => hn(o), [o]), at = r.useMemo(
    () => Ae.filter((a) => a.isDownbeat).map((a) => a.frame),
    [Ae]
  ), Xe = r.useMemo(
    () => _s(o),
    [o]
  ), lt = r.useMemo(
    () => bn(Me, J, ne),
    [Me, J, ne]
  ), y = Math.min(
    100,
    Math.max(0, l.value / Math.max(1, Me) * 100)
  );
  qe.current = { zoom: ne, displayTotalFrames: Me, playheadPct: y };
  const G = r.useCallback(
    (a, b) => {
      const j = a.getBoundingClientRect(), C = De.current?.getBoundingClientRect() ?? null, Q = a.scrollLeft, oe = a.clientWidth > 0 ? a.clientWidth : j.width, I = C && C.width > 0 ? Math.max(0, C.left - j.left + Q) : Dn, Ne = C && C.width > 0 ? C.width : a.scrollWidth > I ? a.scrollWidth - I : oe > I ? Math.max(
        1,
        (b > 1 ? oe * b : oe) - I
      ) : 0, Ge = a.scrollWidth > oe ? a.scrollWidth - oe : b > 1 && oe > 0 ? Math.max(0, Math.round(oe * b) - oe) : 0;
      return {
        scrollRect: j,
        rulerRect: C,
        oldScrollLeft: Q,
        viewportWidth: oe,
        gutterWidth: I,
        trackWidth: Ne,
        maxScrollLeft: Ge
      };
    },
    []
  ), me = r.useCallback(
    (a) => {
      const b = Ve.current;
      if (!b) return;
      const j = qe.current, C = G(b, j.zoom);
      if (C.trackWidth <= 0) return;
      let Q;
      if (typeof a == "number" && Number.isFinite(a))
        Q = a;
      else {
        const Ge = C.scrollRect.left + C.gutterWidth - C.oldScrollLeft + j.playheadPct / 100 * C.trackWidth, rt = C.scrollRect.left + C.gutterWidth, gt = C.scrollRect.left + C.viewportWidth;
        Ge >= rt && Ge <= gt ? Q = Ge : Q = rt + Math.max(0, gt - rt) / 2;
      }
      const oe = Q - C.scrollRect.left - C.gutterWidth, Ne = (C.oldScrollLeft + oe) / C.trackWidth * Math.max(1, j.displayTotalFrames);
      Ie.current = {
        anchorFrame: Ne,
        anchorViewportOffset: oe,
        gutterWidth: C.gutterWidth
      };
    },
    [G]
  ), ce = r.useCallback(
    (a, b) => {
      Ie.current || me(b), Le((j) => {
        const C = typeof a == "function" ? a(j) : a;
        return xe(C);
      });
    },
    [me, xe]
  );
  r.useLayoutEffect(() => {
    const a = Ie.current;
    if (!a) return;
    Ie.current = null;
    const b = Ve.current;
    if (!b) return;
    const j = G(b, ne);
    if (j.trackWidth <= 0) return;
    const Q = a.anchorFrame / Math.max(1, Me) * j.trackWidth - a.anchorViewportOffset, oe = Math.max(
      0,
      Math.min(j.maxScrollLeft, Math.round(Q))
    );
    b.scrollLeft = oe;
  }, [ne, Me, G]), r.useEffect(() => {
    const a = Ve.current;
    if (!a) return;
    const b = (j) => {
      if (!(j.ctrlKey || j.metaKey)) return;
      j.preventDefault();
      const C = j.deltaY < 0, Q = C ? 1.2 : 1 / 1.2;
      ce((oe) => {
        let I = xe(oe * Q);
        return C && I <= oe && oe < Rt ? I = xe(oe + Bt) : !C && I >= oe && oe > Dt && (I = xe(oe - Bt)), I;
      }, j.clientX);
    };
    return a.addEventListener("wheel", b, { passive: !1 }), () => {
      a.removeEventListener("wheel", b);
    };
  }, [xe, ce]);
  const Oe = r.useCallback(
    (a) => {
      const b = a && a > 0 ? a : De.current?.getBoundingClientRect().width || 960, j = Math.max(1, Me / Math.max(1, J));
      return Math.max(10, b / j);
    },
    [Me, J]
  ), _e = r.useCallback(
    (a) => {
      const b = [];
      for (const j of i)
        for (const C of j.clips) {
          if (a && C.id === a) continue;
          const Q = C.timelineStart.value, oe = Q + Mt(C, J);
          b.push(Q, oe);
        }
      return b;
    },
    [i, J]
  ), je = r.useCallback(
    (a, b) => Es({
      rawFrame: a,
      snappingEnabled: m,
      snapTolerancePx: $n,
      zoomPxPerSec: Oe(b?.laneWidthPx),
      fps: J,
      playheadFrame: b?.excludePlayhead ? -1 : l.value,
      clipEdgeFrames: _e(b?.excludeClipId),
      downbeatFrames: at
    }),
    [
      m,
      Oe,
      J,
      l.value,
      _e,
      at
    ]
  ), Ee = r.useCallback(
    (a) => a ? i.find((b) => b.clips.some((j) => j.id === a)) ?? null : null,
    [i]
  ), u = r.useCallback(
    (a) => {
      if (!a || !a.locked) return !1;
      const j = dt.get(a.id)?.shortLabel ?? a.name;
      return ye(
        n === "zh-CN" ? `「${j}」轨道已锁定，请先解锁后再编辑` : `Track "${j}" is locked. Unlock it before editing.`
      ), !0;
    },
    [dt, ye, n]
  ), D = r.useCallback(() => {
    if (!d) return;
    const a = Ee(d);
    u(a) || R(d);
  }, [d, Ee, u, R]), it = r.useCallback(() => {
    if (!d || !E) return;
    const a = Ee(d);
    u(a) || (E(d), ye(
      n === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    d,
    E,
    Ee,
    u,
    ye,
    n
  ]), pt = r.useCallback(() => {
    const a = Ee(d), b = a && a.kind === "video" ? a : i.find((j) => j.kind === "video") ?? i[0];
    b && (u(b) || L(b.id));
  }, [d, Ee, i, u, L]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const a = (b) => {
      if (Pn(b.target)) return;
      const j = b.key.toLowerCase();
      if ((b.metaKey || b.ctrlKey) && j === "b") {
        b.preventDefault(), D();
        return;
      }
      if (!(b.metaKey || b.ctrlKey || b.altKey)) {
        if (b.shiftKey && j === "z") {
          b.preventDefault(), Le(1);
          return;
        }
        if (j === "a" || j === "v") {
          b.preventDefault(), pe("select"), H(null);
          return;
        }
        if (j === "b") {
          b.preventDefault(), pe("blade");
          return;
        }
        if (j === "n") {
          b.preventDefault(), le((C) => !C);
          return;
        }
        (b.key === "Delete" || b.key === "Backspace") && d && E && (b.preventDefault(), it());
      }
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [
    D,
    it,
    d,
    E
  ]);
  const bt = r.useCallback(
    (a, b) => {
      const j = Math.max(1, b.width), C = Math.min(1, Math.max(0, (a - b.left) / j)), Q = Math.min(tt, Math.round(C * Me)), oe = je(Q, {
        excludePlayhead: !0,
        laneWidthPx: j
      });
      K(oe.guideFrame), _(ft(oe.frame, J));
    },
    [tt, Me, je, _, J]
  ), Ct = (a) => {
    if (a.button !== 0) return;
    const b = De.current;
    if (!b) return;
    a.preventDefault(), ee.current?.dispose(), ee.current = null;
    let j = null;
    const C = () => {
      Ue.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ue.current), Ue.current = null), j = null;
    }, Q = () => {
      Ue.current = null, !(j === null || !De.current) && (bt(j, De.current.getBoundingClientRect()), j = null);
    }, oe = Ua({
      windowTarget: window,
      captureTarget: a.currentTarget,
      onBeginTransaction: B,
      onEndTransaction: () => {
        ee.current = null, A?.();
      },
      onMove: (I) => {
        j = I.clientX, typeof requestAnimationFrame == "function" ? Ue.current === null && (Ue.current = requestAnimationFrame(Q)) : Q();
      },
      onCommit: () => {
        const I = j;
        C(), I !== null && De.current && bt(I, De.current.getBoundingClientRect()), K(null);
      },
      onAbort: () => {
        C(), K(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    ee.current = oe;
    try {
      const I = b.getBoundingClientRect();
      bt(a.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), oe.dispose();
    }
  }, kt = (a, b, j, C) => {
    if (a.button !== 0 || be === "blade" && b === "move" || (a.stopPropagation(), u(j))) return;
    ee.current?.dispose(), ee.current = null;
    const oe = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, oe?.width ?? 960), Ne = C.timelineStart.value, Ge = Math.max(1, Mt(C, J)), rt = Ne + Ge, gt = Math.max(0, C.sourceRange.startTime.value), zt = zn(C, J);
    let yt = 0, fe;
    if (j.kind === "video" || j.kind === "subtitle")
      for (const we of j.clips) {
        if (we.id === C.id) continue;
        const de = we.timelineStart.value, It = de + Mt(we, J);
        It <= Ne && It > yt && (yt = It), de >= rt && (fe === void 0 || de < fe) && (fe = de);
      }
    N(C.id);
    const Ye = {
      kind: b,
      clipId: C.id,
      sourceTrackId: j.id,
      sourceTrackKind: j.kind,
      startClientX: a.clientX,
      origStartFrame: Ne,
      origDurationFrames: Ge,
      origSourceInFrame: gt,
      mediaDurationFrames: zt,
      minNeighborStartFrame: yt,
      maxNeighborEndFrame: fe,
      laneWidthPx: I,
      currentStartFrame: Ne,
      currentDurationFrames: Ge,
      targetTrackId: j.id,
      targetTrackKind: j.kind,
      deltaFrames: 0
    };
    Ce(Ye), Ze.current = Ye;
    const ze = (we) => {
      const de = Ze.current;
      if (!de) return;
      const It = we.clientX - de.startClientX, na = Math.round(It / de.laneWidthPx * Me);
      if (de.kind === "move") {
        const _t = Math.max(0, de.origStartFrame + na), St = je(_t, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        });
        K(St.guideFrame);
        let xt = de.targetTrackId, Nt = de.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const js = document.elementsFromPoint(
            we.clientX,
            we.clientY
          );
          for (const Cs of js) {
            const wa = Cs.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (wa) {
              const ia = i.find((ks) => ks.id === wa);
              ia && (xt = ia.id, Nt = ia.kind);
              break;
            }
          }
        }
        const Lt = {
          ...de,
          currentStartFrame: St.frame,
          targetTrackId: xt,
          targetTrackKind: Nt,
          deltaFrames: St.frame - de.origStartFrame
        };
        Ze.current = Lt, Ce(Lt);
      } else if (de.kind === "trim-in") {
        const _t = de.origStartFrame + na, St = je(_t, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        }), xt = Ia({
          edge: "in",
          currentStartFrame: de.origStartFrame,
          currentEndFrame: de.origStartFrame + de.origDurationFrames,
          currentSourceInFrame: de.origSourceInFrame,
          currentSourceOutFrame: de.origSourceInFrame + de.origDurationFrames,
          mediaDurationFrames: de.mediaDurationFrames,
          requestedFrame: St.frame,
          fps: J,
          minStartFrame: de.minNeighborStartFrame
        });
        K(St.snapped ? xt.clampedFrame : null);
        const Nt = {
          ...de,
          currentStartFrame: xt.nextStartFrame,
          currentDurationFrames: xt.nextEndFrame - xt.nextStartFrame,
          deltaFrames: xt.nextStartFrame - de.origStartFrame
        };
        Ze.current = Nt, Ce(Nt);
      } else {
        const _t = de.origStartFrame + de.origDurationFrames, St = _t + na, xt = je(St, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        }), Nt = Ia({
          edge: "out",
          currentStartFrame: de.origStartFrame,
          currentEndFrame: _t,
          currentSourceInFrame: de.origSourceInFrame,
          currentSourceOutFrame: de.origSourceInFrame + de.origDurationFrames,
          mediaDurationFrames: de.mediaDurationFrames,
          requestedFrame: xt.frame,
          fps: J,
          maxEndFrame: de.maxNeighborEndFrame
        });
        K(xt.snapped ? Nt.clampedFrame : null);
        const Lt = {
          ...de,
          currentDurationFrames: Nt.nextEndFrame - Nt.nextStartFrame,
          deltaFrames: Nt.nextEndFrame - _t
        };
        Ze.current = Lt, Ce(Lt);
      }
    }, ht = Ua({
      windowTarget: window,
      captureTarget: a.currentTarget,
      onBeginTransaction: B,
      onEndTransaction: () => {
        ee.current = null, A?.();
      },
      onMove: ze,
      onAbort: () => {
        Ze.current = null, Ce(null), K(null);
      },
      onCommit: () => {
        const we = Ze.current;
        if (Ze.current = null, Ce(null), K(null), !!we)
          if (we.kind === "move") {
            const de = i.find(
              (It) => It.id === we.targetTrackId
            );
            de && de.kind !== we.sourceTrackKind ? ye(
              n === "zh-CN" ? `「${Va(we.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${we.sourceTrackKind} clip onto ${de.kind} track`
            ) : de && de.locked ? u(de) : P && (we.currentStartFrame !== we.origStartFrame || we.targetTrackId !== we.sourceTrackId) && P(
              we.clipId,
              we.targetTrackId,
              ft(we.currentStartFrame, J)
            );
          } else we.kind === "trim-in" && X ? we.deltaFrames !== 0 && X(
            we.clipId,
            "in",
            ft(we.deltaFrames, J)
          ) : we.kind === "trim-out" && X && we.deltaFrames !== 0 && X(
            we.clipId,
            "out",
            ft(we.deltaFrames, J)
          );
      },
      onCommitError: (we) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", we), ye(
          n === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ee.current = ht;
  }, p = (a, b) => {
    const j = b.timelineStart.value, C = Math.max(1, Mt(b, J)), Q = j + C, I = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let Ne;
    if (I && I.width > 0) {
      const gt = Math.min(
        1,
        Math.max(0, (a.clientX - I.left) / I.width)
      );
      Ne = Math.round(gt * Me);
    } else
      Ne = Math.round(j + C / 2);
    const Ge = je(Ne, {
      excludeClipId: b.id,
      laneWidthPx: I?.width
    }), rt = Ma(J);
    return C >= rt * 2 ? Math.min(Q - rt, Math.max(j + rt, Ge.frame)) : Math.min(Q - 1, Math.max(j + 1, Ge.frame));
  }, w = (a, b, j) => {
    if (be === "blade") {
      if (a.stopPropagation(), u(b)) return;
      const C = j.timelineStart.value, Q = Math.max(1, Mt(j, J)), oe = C + Q, I = Ma(J), Ne = Se && Se.clipId === j.id ? Se.frame : p(a, j);
      if (Q < I * 2 || Ne - C < I || oe - Ne < I) {
        ye(
          n === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), H(null);
        return;
      }
      z ? z(j.id, Ne) : (_(ft(Ne, J)), R(j.id)), H(null);
      return;
    }
    N(j.id);
  }, Z = (a, b, j) => {
    if (!F) return;
    const C = a.kind === "audio" ? "audio" : "video", Q = b ? i.find((I) => I.id === b) : (() => {
      const I = i.filter((Ge) => Ge.kind === C);
      return I.find((Ge) => !Ge.locked) ?? I[0];
    })();
    if (!Q) return;
    if (Q.kind !== C) {
      ye(
        n === "zh-CN" ? `「${a.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Va(Q.kind)}」轨道` : `Incompatible track kind for ${a.label}`
      );
      return;
    }
    if (u(Q)) return;
    F(Q.id, {
      mediaAssetId: a.mediaAssetId,
      label: a.label,
      kind: a.kind,
      atFrame: j ?? l.value,
      durationFrames: Math.min(a.durationFrames, Math.round(J * 4)),
      mode: "insert"
    });
    const oe = dt.get(Q.id);
    ye(
      n === "zh-CN" ? `已将素材插入到 ${oe?.shortLabel ?? Q.name}` : `Inserted media onto ${oe?.shortLabel ?? Q.name}`
    );
  }, ke = (a, b) => {
    a.preventDefault();
    const j = a.dataTransfer?.getData("application/x-ovs-media");
    if (j)
      try {
        const C = JSON.parse(j), Q = a.currentTarget.getBoundingClientRect(), oe = Q.width > 0 ? Math.min(1, Math.max(0, (a.clientX - Q.left) / Q.width)) : 0, I = Math.round(oe * Me);
        Z(C, b.id, I);
      } catch {
      }
  }, ot = r.useCallback(() => {
    const a = Pe.current;
    if (!a || !U) {
      Pe.current = null, Fe(null);
      return;
    }
    const b = a.text.trim();
    if (!b) {
      Pe.current = null, Fe(null);
      return;
    }
    const j = Math.max(0, Math.round(a.startFrame)), C = Math.max(j + 1, Math.round(a.endFrame));
    Pe.current = null, Fe(null), U(a.trackId, a.clipId, {
      id: a.cueId,
      range: Sa(
        ft(j, J),
        ft(C - j, J)
      ),
      text: b
    });
  }, [U, J]), $t = r.useCallback(() => {
    Pe.current = null, Fe(null);
  }, []), Ut = (a) => {
    if (u(a) || !U) return;
    const b = a.clips[0];
    if (!b) return;
    const j = Math.max(0, l.value), C = Math.max(12, Math.round(J * 2)), Q = `cue_custom_${Date.now().toString(36).slice(-5)}`, oe = {
      id: Q,
      range: Sa(
        ft(j, J),
        ft(C, J)
      ),
      text: n === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    U(a.id, b.id, oe), k.current.open();
    const I = {
      trackId: a.id,
      clipId: b.id,
      cueId: Q,
      text: oe.text,
      startFrame: j,
      endFrame: j + C
    };
    Pe.current = I, Fe(I);
  }, Vt = h.filter(
    (a) => fs(a, he)
  ), wt = g.slice(-3).reverse(), Zt = wt.length > 0 ? wt.map((a) => ({
    id: a.id,
    name: Ft[a.role].displayNameZh,
    color: Ft[a.role].colorHex,
    text: a.summaryZh
  })) : Vt.map((a) => ({
    id: a.botId,
    name: a.displayNameZh,
    color: a.colorHex,
    text: a.actionBubbleZh
  })), At = (a) => Vt.find((b) => b.targetAnchor === a) ?? null, Ot = (a) => {
    const b = xn(a.id, 36), j = b.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${j} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: b.map((C, Q) => {
          const oe = Math.max(2, C * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: Q * 4 + 0.5,
              y: (14 - oe) / 2,
              width: 2.5,
              height: oe,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Q
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${be === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": be,
      "data-snapping-enabled": m ? "true" : "false",
      "data-track-density": ve,
      style: {
        "--aio-track-row-height": `${bs[ve]}px`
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
                  className: `aio-tool-btn ${be === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": be === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    pe("select"), H(null);
                  },
                  children: n === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${be === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": be === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => pe("blade"),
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
                onClick: () => le((a) => !a),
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
                disabled: Je || !d,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: D,
                children: n === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Je || !d || !E,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: it,
                children: n === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Je,
                onClick: pt,
                children: n === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Je,
                onClick: T,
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
                disabled: !c || !ie,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => ie?.(),
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !x || !O,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => O?.(),
                children: n === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${et ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": et,
                onClick: () => nt((a) => !a),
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
                max: tt,
                step: 1,
                value: l.value,
                onChange: (a) => _(ft(Number(a.target.value), J))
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
                    className: `aio-density-btn ${ve === a.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${a.id}`,
                    "aria-pressed": ve === a.id,
                    title: `${n === "zh-CN" ? a.zh : a.en} (${a.px}px)`,
                    onClick: () => Be(a.id),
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
                  disabled: ne <= Dt,
                  onClick: () => ce((a) => Ba(a, "out")),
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
                  value: ne,
                  onChange: (a) => ce(Number(a.target.value))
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
                  disabled: ne >= Rt,
                  onClick: () => ce((a) => Ba(a, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(ne * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Le(1),
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ae ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ae,
                title: ae ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => se?.(),
                children: ae ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        et && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: n === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Xe.map((a) => {
            const b = Pt(a.label), j = (a.durationFrames / Math.max(1, J)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (C) => {
                  C.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(a)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: b }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    j,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${a.mediaAssetId}`,
                      onClick: () => Z(a),
                      children: n === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              a.mediaAssetId
            );
          }) })
        ] }),
        Je && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: n === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: Ve, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: ne > 1 ? `${Math.round(ne * 100)}%` : "100%" },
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
                      disabled: !W,
                      onClick: () => W?.(),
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
                      disabled: !S,
                      onClick: () => S?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: De,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": tt,
                    "aria-valuenow": l.value,
                    tabIndex: 0,
                    onPointerDown: Ct,
                    children: [
                      lt.map((a) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${a.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${a.pct}%` },
                          children: a.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: a.label })
                        },
                        a.frame
                      )),
                      re !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, re / Math.max(1, Me) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${y}%` },
                          title: Qt(l)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((a) => {
                const b = dt.get(a.id), j = b?.anchor ?? `track:${a.id}`, C = b?.shortLabel ?? a.name, Q = At(j), oe = ue !== null && ue.kind === "move" && ue.targetTrackId === a.id && ue.sourceTrackId !== a.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${a.locked ? "aio-track-locked" : ""} ${oe ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${a.id}`,
                    "data-track-id": a.id,
                    "data-track-kind": a.kind,
                    "data-track-locked": a.locked ? "true" : "false",
                    "data-ovs-target": j,
                    style: Q ? {
                      boxShadow: `inset 0 0 0 1.5px ${Q.colorHex}`,
                      background: `${Q.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: C }),
                          Q && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${j}`,
                              style: { background: Q.colorHex },
                              children: Q.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          a.kind === "subtitle" && U && /* @__PURE__ */ e.jsx(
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
                              onClick: () => $?.(a.id),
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
                              onClick: () => M(a.id),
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
                              onClick: () => q(a.id),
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
                            Se?.trackId === a.id && H(null);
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
                            Ae.filter((I) => I.isDownbeat).map((I) => {
                              const Ne = Math.min(
                                100,
                                I.frame / Math.max(1, Me) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${Ne}%` },
                                  "aria-hidden": "true"
                                },
                                `${a.id}-${I.id}`
                              );
                            }),
                            re !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, re / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Se && Se.trackId === a.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Se.frame / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${y}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            a.kind === "subtitle" ? a.clips.flatMap(
                              (I) => I.subtitleCues.map((Ne) => {
                                const Ge = Ne.range.startTime.value, rt = Math.max(1, Ne.range.duration.value), gt = Ge / Math.max(1, Me) * 100, zt = Math.max(
                                  8,
                                  rt / Math.max(1, Me) * 100
                                ), yt = Te !== null && Te.cueId === Ne.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${yt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${Ne.id}`,
                                    style: {
                                      left: `${gt}%`,
                                      width: `${zt}%`,
                                      opacity: a.muted ? 0.45 : 1
                                    },
                                    onClick: () => N(I.id),
                                    onDoubleClick: (fe) => {
                                      if (fe.stopPropagation(), u(a)) return;
                                      k.current.open();
                                      const Ye = {
                                        trackId: a.id,
                                        clipId: I.id,
                                        cueId: Ne.id,
                                        text: Ne.text,
                                        startFrame: Ge,
                                        endFrame: Ge + rt
                                      };
                                      Pe.current = Ye, Fe(Ye);
                                    },
                                    children: yt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (fe) => fe.stopPropagation(),
                                        onPointerDown: (fe) => fe.stopPropagation(),
                                        onBlur: (fe) => {
                                          const Ye = fe.relatedTarget, ze = !!(Ye && fe.currentTarget.contains(Ye));
                                          k.current.handleBlur(
                                            ze,
                                            ot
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
                                              onChange: (fe) => {
                                                const Ye = fe.target.value;
                                                Fe((ze) => {
                                                  const ht = ze ? { ...ze, text: Ye } : null;
                                                  return Pe.current = ht, ht;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), k.current.handleKeyDown(
                                                  fe.key,
                                                  ot,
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
                                              value: Te.startFrame,
                                              onChange: (fe) => {
                                                const Ye = Number(fe.target.value);
                                                Fe((ze) => {
                                                  const ht = ze ? { ...ze, startFrame: Ye } : null;
                                                  return Pe.current = ht, ht;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), k.current.handleKeyDown(
                                                  fe.key,
                                                  ot,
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
                                              value: Te.endFrame,
                                              onChange: (fe) => {
                                                const Ye = Number(fe.target.value);
                                                Fe((ze) => {
                                                  const ht = ze ? { ...ze, endFrame: Ye } : null;
                                                  return Pe.current = ht, ht;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), k.current.handleKeyDown(
                                                  fe.key,
                                                  ot,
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
                                                k.current.handleExplicitSave(
                                                  ot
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
                                        children: Ne.text
                                      }
                                    )
                                  },
                                  Ne.id
                                );
                              })
                            ) : a.clips.map((I) => {
                              const Ne = ue?.clipId === I.id, Ge = Ne ? ue.currentStartFrame : I.timelineStart.value, rt = Ne ? ue.currentDurationFrames : Math.max(1, Mt(I, J)), gt = Ge / Math.max(1, Me) * 100, zt = Math.max(
                                4,
                                rt / Math.max(1, Me) * 100
                              ), yt = I.id === d, fe = `clip:${I.id}`, Ye = At(fe);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": yt,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Ge,
                                  "data-clip-duration-frames": rt,
                                  "data-ovs-target": fe,
                                  className: `timeline-clip ${On(a.kind)} ${yt ? "clip-selected" : ""} ${Ne ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${gt}%`,
                                    width: `${zt}%`,
                                    opacity: a.muted ? 0.45 : 1,
                                    ...Ye ? {
                                      borderColor: Ye.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ye.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ze) => kt(ze, "move", a, I),
                                  onMouseMove: (ze) => {
                                    if (be !== "blade" || a.locked) return;
                                    const ht = p(ze, I);
                                    H({
                                      trackId: a.id,
                                      clipId: I.id,
                                      frame: ht
                                    });
                                  },
                                  onClick: (ze) => w(ze, a, I),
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
                                        onPointerDown: (ze) => kt(ze, "trim-in", a, I)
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
                                      Ye && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Ye.colorHex },
                                          children: Ye.displayNameZh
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
                                    Ne && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Ln(ue.deltaFrames, J)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ze) => kt(ze, "trim-out", a, I)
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
const Bn = {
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
function Hn(t, s) {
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
  activeCompareCandidateId: h,
  onSelectOption: g,
  onFreeformReply: c,
  onToggleSplitComparePatch: x,
  onToggleAutoApprovePolicy: v,
  onRollbackConflictAudit: f
}) {
  const [N, _] = r.useState(""), [R, z] = r.useState({}), P = Bn[s.triggerKind], X = i ?? Ts, E = [...s.options].sort((S, F) => S.recommended && !F.recommended ? -1 : !S.recommended && F.recommended ? 1 : 0), L = n ? Math.round(
    n.steps.reduce((S, F) => {
      const U = R[F.stepId], ie = U?.enabledByUser ?? F.enabledByUser, O = !!U?.downgradeToLocal;
      return !ie || O || F.routeTier !== "external_paid_hero" ? S : S + F.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, T = (S) => {
    S.preventDefault();
    const F = N.trim();
    F && (c(s, F), _(""));
  }, $ = o?.candidates[0] ?? null, M = Pt(s.pausedNodeId), q = new Set(d), W = (l ?? []).filter(
    (S) => !q.has(S.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${P.toneClass}`,
      "data-testid": `needs-me-card-${s.triggerKind}`,
      "data-decision-id": s.decisionId,
      "data-paused-node": s.pausedNodeId,
      "data-orca-needs-you-sync": s.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": P.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? P.badgeZh : P.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${M}` : `Paused: ${M}` })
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
                    (L ?? n.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  n.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: n.steps.map((S) => {
                const F = R[S.stepId], U = F?.enabledByUser ?? S.enabledByUser, ie = !!F?.downgradeToLocal, O = Hn(S, ie);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${U ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${S.stepId}`,
                    "data-route-tier": ie ? "local_zero_cost" : S.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: U,
                            onChange: (B) => z((A) => ({
                              ...A,
                              [S.stepId]: {
                                ...A[S.stepId],
                                enabledByUser: B.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: S.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${O.cls}`, children: O.label }),
                        S.routeTier === "external_paid_hero" && !ie && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${S.stepId}`,
                            onClick: () => z((B) => ({
                              ...B,
                              [S.stepId]: {
                                ...B[S.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  S.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: o.failingQcItemsZh.map((S) => /* @__PURE__ */ e.jsx("li", { children: S }, S)) })
              ] }),
              $ && o.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    $.score.weightedTotal,
                    " 分"
                  ] }),
                  x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === $.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => x(
                        $.candidateId,
                        $.patchPayload
                      ),
                      children: h === $.candidateId ? "退出分屏对比" : "分屏对比"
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
                ].map((S) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: S.label }),
                    /* @__PURE__ */ e.jsx("span", { children: S.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${S.val}%` }
                    }
                  ) })
                ] }, S.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: o.candidates.map((S, F) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${S.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      F + 1,
                      " ",
                      S.origin === "hybrid_merged" ? "融合最优" : S.authorBotIds.map((U) => Pt(U)).join(" + "),
                      " · ",
                      S.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      S.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                S.candidateId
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
                        checked: X.mode === "authorized_bot_auto",
                        onChange: (S) => v(S.target.checked)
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
              W.length > 0 && f && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: W.slice(-2).map((S, F) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  F + 1,
                  " · ",
                  S.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${S.auditId}`,
                    onClick: () => f(S.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, S.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: s.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: E.map((S) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${S.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${S.optionId}`,
            "data-action-type": S.actionType,
            onClick: () => g(s, S, R),
            children: S.labelZh
          },
          S.optionId
        )) }),
        s.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: T, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${s.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: N,
              onChange: (S) => _(S.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Wn = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], Un = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Vn(t) {
  return Ft[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Za(t) {
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function Zn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function $i({
  locale: t,
  demoBusy: s,
  demoStatusMessage: n,
  pendingPatches: o,
  takeProposals: i,
  activeComparePatchId: l,
  activeCompareCandidateId: d = null,
  guardrailMessage: h,
  permissionMode: g = "ask_before_generating",
  budgetGuard: c = ns,
  costLedger: x = [],
  activeExecutionPlan: v = null,
  pendingNeedsMeCards: f = [],
  conflictSessions: N = [],
  autoApprovePolicy: _,
  conflictAuditLog: R = [],
  rolledBackAuditIds: z = [],
  initialCostLedgerOpen: P = !1,
  roomTitle: X = null,
  roomMode: E = "local_builtin_studio",
  orcaConnected: L = !1,
  discoveredBots: T,
  defaultResponderBotId: $ = "director-bot",
  roomMessages: M = [],
  harnessManifest: q,
  continueInOrcaNote: W = null,
  queuedFollowUps: S = [],
  initialTeamMenuOpen: F = !1,
  initialMoreMenuOpen: U = !1,
  initialMembersPopoverOpen: ie = !1,
  onSetDefaultResponderBotId: O,
  onOpenManageBotsDrawer: B,
  onOpenImportOrcaGroupWizard: A,
  onOpenCreateTeamTemplateWizard: Y,
  onContinueInOrca: V,
  onSendRoomMessage: ae,
  onInterruptTurn: se,
  onQueueFollowUp: be,
  onRunFourBotDemo: pe,
  onSendInstruction: m,
  onAcceptPatch: le,
  onRetryPatch: ne,
  onRejectPatch: Le,
  onToggleComparePatch: Qe,
  onPromoteTakeProposal: Ke,
  onChangePermissionMode: ve,
  onUpdateBudgetCap: Be,
  onSelectNeedsMeOption: xe,
  onFreeformNeedsMeReply: et,
  onToggleSplitCompareCandidate: nt,
  onToggleAutoApprovePolicy: Se,
  onRollbackConflictAudit: H,
  shotRoutingPreview: re = null,
  onOpenModelSettings: K
}) {
  const [ue, Ce] = r.useState(""), [Te, Fe] = r.useState(F), [He, $e] = r.useState(U), [ge, st] = r.useState(
    ie
  ), [De, Ve] = r.useState(P), [Ie, qe] = r.useState([]), [We, Ue] = r.useState(!1), [Ze, Pe] = r.useState(""), [k, ee] = r.useState(!1), [te, he] = r.useState(!1), [ye, J] = r.useState(!1), [tt, Me] = r.useState({}), vt = r.useRef(null), Je = r.useRef(null), dt = r.useRef(null), Ae = r.useRef(null), at = ss(x), Xe = T && T.length > 0 ? T : Fs($), lt = E === "orca_linked_group" ? Xe.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : Xe.filter((a) => a.origin === "builtin_local_perspective"), y = lt.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, G = y > 0 ? "orca_linked_group" : "local_builtin_studio", me = lt.find((a) => a.botId === $) ?? lt[0] ?? null, ce = q ?? $s({
    roomMode: G,
    orcaConnected: L,
    linkedBotCount: y
  }), Oe = [...M].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), _e = () => {
    Fe(!1), $e(!1), st(!1);
  }, je = () => {
    Ue(!1), J(!1), ee(!1), he(!1), Ve(!1);
  }, Ee = Te || He || ge || We || ye || k || te || De;
  r.useEffect(() => {
    if (!Ee) return;
    const a = (j) => {
      j.key === "Escape" && (_e(), je());
    }, b = (j) => {
      const C = j.target;
      if (C instanceof Node) {
        if (!vt.current?.contains(C)) {
          _e(), je();
          return;
        }
        Je.current?.contains(C) || _e(), dt.current?.contains(C) || je();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", b), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", b);
    };
  }, [Ee]);
  const u = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, D = (a) => {
    Ce(a), a.startsWith("/") ? (ee(!0), J(!1), he(!1), Ve(!1)) : ee(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (J(!0), he(!1), Ve(!1)) : J(!1);
  }, it = (a) => {
    const b = a.trim().replace(/^["']|["']$/g, "");
    if (!b) return;
    const j = b.split(/[/\\]/).pop() ?? b, C = {
      attachmentId: `att_${Date.now()}_${Ie.length + 1}`,
      kind: Za(j),
      filePath: b,
      displayName: j
    };
    qe(
      (Q) => Q.some((oe) => oe.filePath === b) ? Q : [...Q, C]
    ), Pe(""), Ue(!1);
  }, pt = (a) => {
    a.preventDefault();
    const b = Array.from(a.dataTransfer?.files ?? []);
    if (b.length === 0) return;
    const j = b.map((C, Q) => ({
      attachmentId: `att_drop_${Date.now()}_${Q}`,
      kind: Za(C.name),
      filePath: C.path || `/dropped/${C.name}`,
      displayName: C.name,
      ...C.type ? { mimeType: C.type } : {},
      ...Number.isFinite(C.size) ? { sizeBytes: C.size } : {}
    }));
    qe((C) => [...C, ...j]);
  }, bt = (a = !1) => {
    const b = ue.trim();
    if (!(!b && Ie.length === 0)) {
      if (a && be) {
        be(b), Ce(""), Ae.current && (Ae.current.style.height = "auto");
        return;
      }
      ae ? ae({
        content: b,
        ...Ie.length > 0 ? { attachments: Ie } : {}
      }) : m(b), Ce(""), qe([]), je(), Ae.current && (Ae.current.style.height = "auto");
    }
  }, Ct = (a) => {
    a.preventDefault(), bt(!1);
  }, kt = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), bt(!!Oe));
  }, p = (a) => {
    const b = a.displayName.replace(/\s+/g, ""), j = ue.replace(
      /(?:^|\s)@[^\s"]*$/,
      (C) => C.startsWith(" ") ? ` @${b} ` : `@${b} `
    );
    Ce(
      j === ue ? `${ue}@${b} ` : j
    ), J(!1);
  }, w = (a) => {
    Me((b) => ({
      ...b,
      [a]: !b[a]
    }));
  }, Z = () => {
    ve?.(g === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, ke = me ? me.displayName : "分镜导演", ot = ce.mcpServers[0], $t = X?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ut = G === "orca_linked_group" ? `${y} 位真实 Bot 已连接 · 默认负责人：${ke}` : `本地协作模式 · 默认负责人：${ke}（连接 Orca 后可切换真实团队）`, Vt = new Set(z), wt = [...R].reverse().find((a) => !Vt.has(a.auditId)), Zt = o.length > 0 || i.length > 0, At = M.length > 0 || f.length > 0 || !!(re && re.length > 0) || !!(wt && H), Ot = `$${at.toFixed(2)}/$${Zn(
    c.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: vt,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": G,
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
                    className: `aio-status-dot ${G === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": G === "orca_linked_group" ? "green" : "muted",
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
                    "aria-expanded": ge,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${ke}）`,
                    onClick: () => {
                      const a = !ge;
                      _e(), st(a);
                    },
                    children: [
                      lt.length,
                      " 人"
                    ]
                  }
                ),
                f.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      f.length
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
                      _e(), Fe(a);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${He ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": He,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !He;
                      _e(), $e(a);
                    },
                    children: "···"
                  }
                )
              ] }),
              ge && /* @__PURE__ */ e.jsxs(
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
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: G === "orca_linked_group" ? `${y} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    lt.map((a) => {
                      const b = a.botId === me?.botId, j = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, C = j ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${b ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${a.botId}`,
                          "data-origin": a.origin,
                          "data-link-state": a.linkState,
                          "data-default-lead": String(b),
                          "data-online-dot": j ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${C}`,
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
                                className: `ovs-crown-btn ${b ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${a.botId}`,
                                title: b ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${a.displayName}）`,
                                "aria-label": `设 ${a.displayName} 为默认负责人`,
                                "aria-pressed": b,
                                onClick: () => {
                                  O?.(a.botId), st(!1);
                                },
                                children: b ? "★ 默认" : "☆ 设为默认"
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
                          Fe(!1), A?.();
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
                          Fe(!1), Y?.();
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
                          Fe(!1), B?.();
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
                          Fe(!1), V?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    ot && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ot.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: ot.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              He && /* @__PURE__ */ e.jsxs(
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
                          $e(!1), pe("brand-15s-flagship");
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
                          $e(!1), pe("tech-unboxing-15s");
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
                          $e(!1), pe("mood-color-demo");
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
                          $e(!1), je(), Ve((a) => !a);
                        },
                        children: [
                          "费用账本（",
                          Ot,
                          "）"
                        ]
                      }
                    ),
                    K && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          $e(!1), K();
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
            onClick: _e,
            children: [
              W && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: W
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
              h && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: h
                }
              ),
              !At && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Wn.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ae ? ae({ content: a }) : m(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              M.map((a) => {
                const b = a.turnTrace, j = !!tt[a.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${a.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${a.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: a.senderName }),
                        b && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${b.state}`,
                            "data-testid": `turn-state-pill-${a.messageId}`,
                            children: Un[b.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: a.content }),
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((C) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        C.displayName
                      ] }, C.attachmentId)) }),
                      b?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${a.messageId}`,
                          children: [
                            "💭 ",
                            b.thinkingSummary
                          ]
                        }
                      ),
                      b && b.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${a.messageId}`,
                            "aria-expanded": j,
                            onClick: () => w(a.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                b.toolCalls.length,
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
                            "data-testid": `turn-tool-calls-drawer-${a.messageId}`,
                            children: b.toolCalls.map((C) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: C.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(C.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                C.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                C.outputSummary
                              ] })
                            ] }, C.callId))
                          }
                        )
                      ] }),
                      b?.artifactLinks && b.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: b.artifactLinks.map((C) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            C.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            C.labelZh
                          ] }, C.artifactId))
                        }
                      ),
                      b && (b.state === "working" || b.state === "thinking" || b.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${a.messageId}`,
                          onClick: () => se?.(a.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  a.messageId
                );
              }),
              re && re.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        re.reduce((a, b) => a + b.estimatedCostUsd, 0).toFixed(2),
                        re.some((a) => a.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: re.map((a, b) => {
                      const j = a.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${b + 1}`,
                          "data-channel": a.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              b + 1,
                              " 镜 ·",
                              " ",
                              a.shotSemanticClass === "title_typography" ? "标题字卡" : a.shotSemanticClass === "infographic_motion" ? "数据动效" : a.shotSemanticClass === "brand_endcard" ? "品牌落版" : a.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: j ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: j ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((C) => Pt(C)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
              f.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: f.map((a) => {
                const b = a.conflictId ? N.find(
                  (C) => C.conflictId === a.conflictId
                ) ?? null : null, j = (a.planId && v?.planId === a.planId, v);
                return /* @__PURE__ */ e.jsx(
                  vs,
                  {
                    locale: t,
                    card: a,
                    activePlan: j,
                    conflictSession: b,
                    autoApprovePolicy: _,
                    conflictAuditLog: R,
                    rolledBackAuditIds: z,
                    activeCompareCandidateId: d,
                    onSelectOption: (C, Q, oe) => xe?.(C, Q, oe),
                    onFreeformReply: (C, Q) => et?.(C, Q),
                    onToggleSplitComparePatch: nt,
                    onToggleAutoApprovePolicy: Se,
                    onRollbackConflictAudit: H
                  },
                  a.decisionId
                );
              }) }),
              wt && H && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      wt.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      wt.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => H(wt.auditId),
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
                    const b = Vn(a.authorBotId), j = l === a.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${a.patchId}`,
                        style: { borderLeftColor: b.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${b.colorHex}26`,
                                  color: b.colorHex,
                                  borderColor: `${b.colorHex}66`
                                },
                                children: b.displayNameZh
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
                                onClick: () => le(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${j ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => Qe(a.patchId),
                                children: j ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${a.patchId}`,
                                onClick: () => ne(a.patchId),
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
                  i.slice(0, 3).map((a) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${a.takeId}`,
                      style: {
                        borderLeftColor: Ft["director-bot"].colorHex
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
                              children: Ft["director-bot"].displayNameZh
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
                            onClick: () => Ke(a.clipId, a.takeId),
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
            ref: dt,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: Ct,
            onDragOver: (a) => a.preventDefault(),
            onDrop: pt,
            children: [
              De && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        c.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        Ot
                      ] })
                    ] }),
                    Be && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((a) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${c.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => Be(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      K && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: K,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    x.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: x.slice(-6).map((a) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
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
              We && /* @__PURE__ */ e.jsxs(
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
                        value: Ze,
                        onChange: (a) => Pe(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => it(Ze),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              ye && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: lt.map((a) => /* @__PURE__ */ e.jsxs(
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
              k && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: ce.slashCommands.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${a.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${a.command.slice(1)}`,
                      disabled: !a.available,
                      onClick: () => {
                        Ce(`${a.command} `), ee(!1);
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
              te && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: ce.installedSkills.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${a.skillId}`,
                      onClick: () => {
                        Ce(a.triggerPromptZh), he(!1);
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
                Ie.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Ie.map((a) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => qe(
                                (b) => b.filter(
                                  (j) => j.attachmentId !== a.attachmentId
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
                S.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      S.length,
                      "）：",
                      S[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: Ae,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${ke}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ue,
                    onChange: (a) => {
                      D(a.target.value), u(a.target);
                    },
                    onKeyDown: kt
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
                            className: `ovs-composer-icon-btn ${We ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const a = !We;
                              je(), Ue(a);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${ye ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const a = !ye;
                              je(), J(a);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${k ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !k;
                              je(), ee(a);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${te ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const a = !te;
                              je(), he(a);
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
                            onClick: Z,
                            children: g === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${De ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": De,
                            title: `点击展开费用账本（单次上限 $${c.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !De;
                              je(), Ve(a);
                            },
                            children: Ot
                          }
                        ),
                        Oe ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => se?.(Oe.messageId),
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
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function Ga(t, s, n, o, i, l, d, h, g) {
  const c = Jt(t) ? t.mediaRef.uri : void 0, x = t?.mediaRef.kind === "image", v = c ? d?.[c] : void 0, [f, N] = r.useState(), _ = v ?? (f?.uri === c && f?.projectFilePath === g ? f?.url : void 0), [R, z] = r.useState(), P = r.useRef(null), X = t ? Re(t.sourceRange.startTime) + Math.min(Math.max(0, Re(t.sourceRange.duration) - 1e-3), Math.max(0, s)) : 0, E = r.useRef({ sourceTime: X, playing: n, muted: o });
  return E.current = { sourceTime: X, playing: n, muted: o }, r.useEffect(() => {
    if (!c || v || !h) return;
    let L = !0;
    return h(c).then((T) => {
      L && N({ uri: c, url: T, projectFilePath: g });
    }).catch(() => {
    }), () => {
      L = !1;
    };
  }, [c, v, h, g]), r.useEffect(() => {
    if (!_ || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(_)) return;
    const L = document.createElement("canvas");
    L.width = i, L.height = l;
    const T = L.getContext("2d", { willReadFrequently: !0 });
    if (!T) return;
    const $ = (F, U, ie) => {
      if (!U || !ie) return;
      const O = Math.min(i / U, l / ie);
      T.fillStyle = "#000", T.fillRect(0, 0, i, l), T.drawImage(F, (i - U * O) / 2, (l - ie * O) / 2, U * O, ie * O), z({ url: _, frame: T.getImageData(0, 0, i, l) });
    };
    if (x) {
      const F = new Image();
      return F.crossOrigin = "anonymous", F.onload = () => $(F, F.naturalWidth, F.naturalHeight), F.src = _, () => {
        F.onload = null, F.removeAttribute("src");
      };
    }
    const M = document.createElement("video");
    P.current = M, M.playsInline = !0, M.crossOrigin = "anonymous", M.preload = "auto";
    let q;
    const W = () => {
      !M.seeking && M.readyState >= 2 && $(M, M.videoWidth, M.videoHeight);
    }, S = () => {
      P.current === M && (W(), q = M.requestVideoFrameCallback(S));
    };
    return M.onloadedmetadata = () => Ka(M, E.current, !0), M.onloadeddata = W, M.onseeked = W, M.requestVideoFrameCallback ? q = M.requestVideoFrameCallback(S) : M.ontimeupdate = W, M.src = _, () => {
      P.current = null, q !== void 0 && M.cancelVideoFrameCallback(q), M.pause(), M.onloadedmetadata = M.onloadeddata = M.onseeked = M.ontimeupdate = null, M.removeAttribute("src"), M.load();
    };
  }, [_, x, i, l]), r.useEffect(() => {
    P.current && Ka(P.current, E.current);
  }, [_, t?.id, X, n, o]), R?.url === _ ? R?.frame : void 0;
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
function Gn(t) {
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
function Kn(t, s, n) {
  const o = Number.isFinite(n) && n > 0 ? n : 24, i = Math.max(0, ha(s, o)), l = t.filter((c) => c.kind === "subtitle");
  if (l.length === 0) return [];
  const d = l.some((c) => c.solo), h = l.filter(
    (c) => !c.muted && (!d || c.solo)
  ), g = [];
  for (const c of h)
    for (const x of c.clips)
      if (x.enabled)
        for (const v of x.subtitleCues) {
          if (!v.text || v.text.trim().length === 0) continue;
          const f = Math.max(0, ha(v.range.startTime, o)), N = Math.max(1, ha(v.range.duration, o)), _ = f + N;
          f <= i && i < _ && g.push(v);
        }
  return g;
}
function qn(t, s, n) {
  const o = Math.max(0, Re(n));
  let i = null;
  for (const N of t.tracks)
    if (!(N.kind !== "video" || N.muted)) {
      for (const _ of N.clips) {
        if (!_.enabled) continue;
        const R = Re(_.timelineStart), z = R + Math.max(0.04, Re(_.sourceRange.duration));
        if (o >= R - 1e-4 && o <= z + 1e-4) {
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
  const l = Re(i.timelineStart), d = Math.max(0.04, Re(i.sourceRange.duration)), h = l + d;
  if (o < l - 1e-4 || o > h + 1e-4)
    return null;
  const g = t.tracks.find(
    (N) => N.clips.some((_) => _.id === i.id)
  ), c = g ? [...g.clips].sort(
    (N, _) => Re(N.timelineStart) - Re(_.timelineStart)
  ) : [], x = c.findIndex((N) => N.id === i.id), v = x > 0 ? c[x - 1] ?? null : null, f = x >= 0 && x < c.length - 1 ? c[x + 1] ?? null : null;
  if (i.transitionIn) {
    const N = i.transitionIn, _ = Math.max(0.04, Math.min(N.durationSec, d * 0.5)), R = o - l;
    if (R >= -1e-4 && R <= _ + 1e-4) {
      const z = Math.max(0.02, Math.min(0.98, R / _)), P = _a(N.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: N,
        progress: z,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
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
    const N = i.transitionOut, _ = Math.max(0.04, Math.min(N.durationSec, d * 0.5)), R = h - _;
    if (o >= R - 1e-4 && o <= h + 1e-4) {
      const z = Math.max(0.02, Math.min(0.98, (o - R) / _)), P = _a(N.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: N,
        progress: z,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: z,
          easing: N.easing,
          smoothness: N.params?.smoothness,
          strength: N.params?.strength,
          squaresX: N.params?.squaresX,
          squaresY: N.params?.squaresY,
          fromSeed: i.id,
          toSeed: f?.id,
          fadeToBlack: f === null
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
  const n = s, o = tn.safeParse(n.templateId);
  if (!o.success) return null;
  const i = ls(o.data), l = an.safeParse({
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
function Xn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  let l = null, d = null;
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted)) {
      for (const x of c.clips) {
        if (!x.enabled) continue;
        const v = Re(x.timelineStart), f = Math.max(0.04, Re(x.sourceRange.duration)), N = v + f;
        if (i >= v - 1e-4 && i <= N + 1e-4) {
          const _ = Ja(x);
          if (_) {
            l = x, d = _;
            break;
          }
        }
      }
      if (l && d)
        break;
    }
  if (l && d) {
    const c = Re(l.timelineStart), x = Math.max(0, i - c), v = Math.min(d.params.durationSec, x);
    return {
      ...d,
      clipId: l.id,
      mode: o ? "playback" : "scrub",
      localTimeSec: v
    };
  }
  if (o)
    return null;
  const h = Ja(s);
  if (!s || !h)
    return null;
  const g = Math.min(
    h.params.durationSec,
    Math.max(0.35, h.params.durationSec * 0.35)
  );
  return {
    ...h,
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
function Yn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const h of d.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const g = Re(h.timelineStart), c = Math.max(0.04, Re(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + c + 1e-4) {
          const x = aa(h.mathExplainer.templateId);
          return {
            clipId: h.id,
            scene: h.mathExplainer,
            titleZh: x.title,
            titleEn: x.titleEn,
            mode: o ? "playback" : "scrub",
            localTimeSec: Math.min(
              h.mathExplainer.durationSec,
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
function Jn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const h of d.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const g = Re(h.timelineStart), c = Math.max(0.04, Re(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + c + 1e-4) {
          const x = ta(h.motion3D.presetId);
          return {
            clipId: h.id,
            scene: h.motion3D,
            titleZh: x.title,
            titleEn: x.titleEn,
            mode: o ? "playback" : "scrub",
            localTimeSec: Math.min(h.motion3D.durationSec, Math.max(0, i - g))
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
function Qn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const h of d.clips) {
        if (!h.enabled) continue;
        const g = Re(h.timelineStart), c = Math.max(0.04, Re(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + c + 1e-4) {
          const x = Qa(h);
          if (x)
            return {
              clipId: h.id,
              ...x,
              mode: o ? "playback" : "scrub",
              localTimeSec: Math.min(x.params.durationSec, Math.max(0, i - g))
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
function Di({
  locale: t,
  project: s,
  activeClip: n,
  activeGraph: o,
  playbackUrls: i,
  resolveMediaPlaybackUrl: l,
  projectFilePath: d,
  luts: h,
  playhead: g,
  isPlaying: c,
  canUndo: x,
  canRedo: v,
  cursorsHidden: f,
  splitCompareOpen: N,
  splitPositionPct: _,
  comparePatch: R,
  isExpanded: z = !1,
  onToggleExpand: P,
  onTogglePlay: X,
  onUndo: E,
  onRedo: L,
  onToggleCursorsHidden: T,
  onToggleSplitCompare: $,
  onChangeSplitPosition: M
}) {
  const [q, W] = r.useState("16:9"), [S, F] = r.useState(!1), [U, ie] = r.useState("fit"), [O, B] = r.useState(1), [A, Y] = r.useState({
    x: 0,
    y: 0
  }), [V, ae] = r.useState(!1), [se, be] = r.useState({ width: 0, height: 0 }), pe = r.useRef(null), m = r.useRef(null), le = r.useRef(null), ne = r.useRef(null), Le = r.useRef(null), Qe = r.useRef(null), Ke = r.useRef(null), ve = r.useRef(null), Be = r.useRef(null), xe = r.useRef(null), [et, nt] = r.useState(!1);
  r.useEffect(() => {
    const y = pe.current;
    if (!y) return;
    (() => {
      const ce = y.getBoundingClientRect();
      if (ce.width > 0 && ce.height > 0) {
        const Oe = Math.floor(ce.width), _e = Math.floor(ce.height);
        be(
          (je) => je.width === Oe && je.height === _e ? je : { width: Oe, height: _e }
        );
      }
    })();
    let me = null;
    return typeof ResizeObserver < "u" && (me = new ResizeObserver((ce) => {
      const Oe = ce[0];
      if (!Oe) return;
      const _e = Math.floor(Oe.contentRect.width), je = Math.floor(Oe.contentRect.height);
      _e > 0 && je > 0 && be(
        (Ee) => Ee.width === _e && Ee.height === je ? Ee : { width: _e, height: je }
      );
    }), me.observe(y)), () => {
      me?.disconnect();
    };
  }, []);
  const Se = r.useMemo(() => {
    if (se.width <= 0 || se.height <= 0) return null;
    const y = Gn(q), G = Math.max(1, se.width - 4), me = Math.max(1, se.height - 4), ce = Math.max(1, Math.floor(Math.min(G, me * y))), Oe = Math.max(1, Math.floor(ce / y));
    return { width: ce, height: Oe };
  }, [se.width, se.height, q]), H = U === "fit" ? 1 : O, re = U === "custom" && O > 1, K = r.useMemo(() => {
    if (!re) return { maxX: 0, maxY: 0 };
    const y = Se?.width ?? ct, G = Se?.height ?? ut, me = se.width > 0 ? se.width : y, ce = se.height > 0 ? se.height : G;
    return {
      maxX: Math.max(0, Math.round((y * O - me) / 2)),
      maxY: Math.max(0, Math.round((G * O - ce) / 2))
    };
  }, [re, Se, se.width, se.height, O]), ue = r.useCallback(
    (y, G) => ({
      x: Math.max(-K.maxX, Math.min(K.maxX, Math.round(y))),
      y: Math.max(-K.maxY, Math.min(K.maxY, Math.round(G)))
    }),
    [K.maxX, K.maxY]
  ), Ce = r.useMemo(
    () => re ? ue(A.x, A.y) : { x: 0, y: 0 },
    [re, ue, A.x, A.y]
  ), Te = r.useCallback(() => {
    ie("fit"), B(1), Y({ x: 0, y: 0 });
  }, []), Fe = r.useCallback((y) => {
    const G = Xa(y);
    ie("custom"), B(G), G <= 1 && Y({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const y = pe.current;
    if (!y) return;
    const G = (me) => {
      if (!(me.ctrlKey || me.metaKey)) return;
      me.preventDefault();
      const ce = me.deltaY < 0 ? 1.2 : 1 / 1.2;
      ie("custom"), B((Oe) => {
        const _e = Xa(Oe * ce);
        return _e <= 1 && Y({ x: 0, y: 0 }), _e;
      });
    };
    return y.addEventListener("wheel", G, { passive: !1 }), () => {
      y.removeEventListener("wheel", G);
    };
  }, []), r.useEffect(() => () => {
    ve.current?.(), ve.current = null;
  }, []);
  const He = r.useMemo(() => sa(h), [h]), $e = r.useMemo(
    () => Kn(
      s.tracks,
      g,
      s.settings.fps
    ),
    [s.tracks, g, s.settings.fps]
  ), ge = r.useMemo(
    () => qn(s, n, g),
    [s, n, g]
  ), st = Re(g), De = (y) => y ? s.tracks.flatMap((G) => G.clips).find((G) => G.id === y && G.enabled) : void 0, Ve = s.tracks.filter((y) => y.kind === "video" && !y.muted).flatMap((y) => y.clips).find((y) => {
    const G = st - Re(y.timelineStart);
    return y.enabled && G >= 0 && G < Re(y.sourceRange.duration);
  }), Ie = !c && Jt(n) ? n : Jt(Ve) || c && Jt(n) ? Ve : n, qe = ge?.edge === "in" ? De(ge.blendOptions.fromSeed) : De(ge?.blendOptions.toSeed), We = Ga(
    Ie,
    Ie ? st - Re(Ie.timelineStart) : 0,
    c,
    !1,
    ct,
    ut,
    i,
    l,
    d
  ), Ue = ge?.transition.durationSec ?? 0, Ze = qe ? Re(qe.sourceRange.duration) : 0, Pe = (ge?.edge === "in" ? Ze - Ue : 0) + Ue * (ge?.progress ?? 0), k = Ga(
    qe?.id !== Ie?.id ? qe : null,
    Pe,
    !1,
    !0,
    ct,
    ut,
    i,
    l,
    d
  ), ee = r.useMemo(
    () => Xn(
      s,
      n,
      g,
      c
    ),
    [s, n, g, c]
  ), te = r.useMemo(
    () => Jn(s, n, g, c),
    [s, n, g, c]
  ), he = r.useMemo(
    () => Yn(
      s,
      n,
      g,
      c
    ),
    [s, n, g, c]
  ), ye = r.useMemo(
    () => Qn(
      s,
      n,
      g,
      c
    ),
    [s, n, g, c]
  ), J = r.useMemo(() => {
    if (!N || !o)
      return null;
    const y = R ?? {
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
      const G = Ds(s, {
        ...y,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: G.nodeGraphs.find((ce) => ce.id === o.id) ?? G.nodeGraphs[0] ?? o,
        luts: sa(G.luts),
        label: y.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: He,
        label: y.summaryZh ?? "Bot 新方案"
      };
    }
  }, [N, o, R, s, He]);
  r.useEffect(() => {
    let y = !1;
    const G = Oa(), me = Oa();
    return Qe.current = G, Ke.current = me, Promise.all([
      G.initialize(le.current),
      me.initialize(Le.current)
    ]).then(() => {
      y || nt(!0);
    }), () => {
      y = !0, G.dispose(), me.dispose(), Qe.current = null, Ke.current = null;
    };
  }, []), r.useEffect(() => {
    const y = s.nodeGraphs.find((ce) => ce.id === Ie?.nodeGraphId) ?? o;
    if (!et || !y || !Aa(y)?.ok) return;
    const me = {
      ...Ie && We ? { [Ie.id]: We } : {},
      ...qe && k ? { [qe.id]: k } : {}
    };
    za({
      graph: y,
      luts: He,
      activeClip: Ie ?? null,
      playhead: g,
      width: ct,
      height: ut,
      renderer: Qe.current ?? void 0,
      transitionBlend: ge?.blendOptions ?? null,
      decodedFrames: me
    }), N && J && Le.current && (Ke.current?.attachFallbackCanvas(Le.current), Aa(J.graph)?.ok && za({
      graph: J.graph,
      luts: J.luts,
      activeClip: Ie ?? null,
      playhead: g,
      width: ct,
      height: ut,
      renderer: Ke.current ?? void 0,
      transitionBlend: ge?.blendOptions ?? null,
      decodedFrames: me
    }));
  }, [
    et,
    o,
    He,
    Ie,
    s.nodeGraphs,
    We,
    qe,
    k,
    g,
    N,
    J,
    ge
  ]), r.useEffect(() => {
    const y = ne.current;
    if (!y) return;
    const G = y.getContext("2d");
    if (!G) return;
    if (he) {
      const ce = sn({
        scene: he.scene,
        timeSec: he.localTimeSec,
        width: ct,
        height: ut
      });
      Kt(G, ce);
      return;
    }
    if (te) {
      const ce = nn({
        scene: te.scene,
        timeSec: te.localTimeSec,
        width: ct,
        height: ut
      });
      Kt(G, ce);
      return;
    }
    if (ye) {
      const ce = on({
        templateId: ye.templateId,
        timeSec: ye.localTimeSec,
        params: ye.params,
        width: ct,
        height: ut
      });
      Kt(G, ce);
      return;
    }
    if (!ee) {
      G.clearRect(0, 0, ct, ut);
      return;
    }
    const me = rn({
      templateId: ee.templateId,
      timeSec: ee.localTimeSec,
      params: ee.params,
      width: ct,
      height: ut
    });
    Kt(G, me);
  }, [he, te, ye, ee]);
  const tt = (y) => {
    const G = m.current;
    if (!G) return;
    const me = G.getBoundingClientRect();
    if (me.width <= 0) return;
    const ce = Math.round(
      Math.max(0, Math.min(100, (y - me.left) / me.width * 100))
    );
    M(ce);
  }, Me = (y) => {
    if (y.stopPropagation(), y.preventDefault(), xe.current = y.pointerId, F(!0), typeof y.currentTarget.setPointerCapture == "function")
      try {
        y.currentTarget.setPointerCapture(y.pointerId);
      } catch {
      }
    tt(y.clientX);
  }, vt = (y) => {
    S && (xe.current !== null && typeof y.pointerId == "number" && y.pointerId !== xe.current || (y.stopPropagation(), tt(y.clientX)));
  }, Je = (y) => {
    if (S && !(xe.current !== null && typeof y.pointerId == "number" && y.pointerId !== xe.current) && (y.stopPropagation(), xe.current = null, F(!1), typeof y.currentTarget.releasePointerCapture == "function"))
      try {
        y.currentTarget.releasePointerCapture(y.pointerId);
      } catch {
      }
  }, dt = (y) => {
    if (!re || typeof y.button == "number" && y.button !== 0 || y.target instanceof Element && y.target.closest('[data-testid="split-compare-divider"]'))
      return;
    y.preventDefault(), ve.current?.(), ve.current = null;
    const G = y.currentTarget, me = y.pointerId;
    if (Be.current = me, typeof G.setPointerCapture == "function")
      try {
        G.setPointerCapture(me);
      } catch {
      }
    const ce = y.clientX, Oe = y.clientY, _e = Ce.x, je = Ce.y, Ee = (it) => {
      const pt = it;
      if (Be.current !== null && typeof pt.pointerId == "number" && pt.pointerId !== Be.current || !Number.isFinite(pt.clientX) || !Number.isFinite(pt.clientY))
        return;
      const bt = pt.clientX - ce, Ct = pt.clientY - Oe;
      Y(ue(_e + bt, je + Ct));
    }, u = () => {
      if (Be.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ee), window.removeEventListener("pointerup", D), window.removeEventListener("pointercancel", D), window.removeEventListener("blur", D)), typeof G.releasePointerCapture == "function")
        try {
          G.releasePointerCapture(me);
        } catch {
        }
    }, D = (it) => {
      it.type !== "blur" && Be.current !== null && typeof it.pointerId == "number" && it.pointerId !== Be.current || (ve.current = null, u(), ae(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ee), window.addEventListener("pointerup", D), window.addEventListener("pointercancel", D), window.addEventListener("blur", D)), ve.current = u, ae(!0);
  }, Ae = Math.max(0, Math.min(100, _)), at = U === "custom" && qa.some((y) => Math.abs(y - O) < 1e-4), Xe = U === "fit" ? "fit" : String(O), lt = {
    ...Se ? {
      width: `${Se.width}px`,
      height: `${Se.height}px`
    } : {},
    ...U === "custom" ? {
      transform: `translate3d(${Ce.x}px, ${Ce.y}px, 0) scale(${H})`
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
                  disabled: U === "custom" && O <= Ca,
                  onClick: () => Fe(Ya(H, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Xe,
                  onChange: (y) => {
                    const G = y.target.value;
                    G === "fit" ? Te() : Fe(Number(G));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    U === "custom" && !at && /* @__PURE__ */ e.jsxs("option", { value: String(O), children: [
                      Math.round(O * 100),
                      "%"
                    ] }),
                    qa.map((y) => /* @__PURE__ */ e.jsxs("option", { value: String(y), children: [
                      Math.round(y * 100),
                      "%"
                    ] }, y))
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
                  disabled: U === "custom" && O >= ka,
                  onClick: () => Fe(Ya(H, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${U === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Te,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${N ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": N,
                onClick: $,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !f,
                onClick: T,
                children: f ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${z ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": z,
                title: z ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => P?.(),
                children: z ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: pe,
              className: `aio-viewport-stage-box ${re ? "aio-viewport-pannable" : ""} ${V ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: m,
                  className: `aio-viewport-frame aio-aspect-${q.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": U,
                  "data-preview-zoom-scale": H.toFixed(2),
                  "data-preview-pan-x": String(Ce.x),
                  "data-preview-pan-y": String(Ce.y),
                  style: lt,
                  onPointerDown: dt,
                  onDoubleClick: (y) => {
                    y.target instanceof Element && y.target.closest('[data-testid="split-compare-divider"]') || Te();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: le,
                        width: ct,
                        height: ut,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-decoded-media": We ? "true" : void 0,
                        "data-active-transition-preset": ge?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ne,
                        width: ct,
                        height: ut,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": ee?.templateId ?? "",
                        "data-motion-window-mode": ee?.mode ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    ge && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${ge.displayNameZh} ${Math.round(ge.progress * 100)}%` : `Transition · ${ge.displayNameEn} ${Math.round(ge.progress * 100)}%`
                      }
                    ),
                    !ge && he && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${he.titleZh}` : `Math Motion · ${he.titleEn}`
                      }
                    ),
                    !ge && !he && te && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${te.titleZh}` : `3D · ${te.titleEn}`
                      }
                    ),
                    !ge && !he && !te && ye && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${ye.titleZh}` : `Motion Canvas · ${ye.titleEn}`
                      }
                    ),
                    !ge && !he && !te && !ye && ee && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${ee.nameZh}` : `Motion · ${ee.nameEn}`
                      }
                    ),
                    $e.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: $e.map((y) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${y.id}`,
                            children: y.text
                          },
                          y.id
                        ))
                      }
                    ),
                    N && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Ae}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: Le,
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
                              "aria-valuenow": Ae,
                              tabIndex: 0,
                              style: { left: `${Ae}%` },
                              onMouseDown: (y) => y.stopPropagation(),
                              onDoubleClick: (y) => y.stopPropagation(),
                              onPointerDown: Me,
                              onPointerMove: vt,
                              onPointerUp: Je,
                              onPointerCancel: Je,
                              onKeyDown: (y) => {
                                y.key === "ArrowLeft" ? (y.preventDefault(), M(Math.max(0, Ae - 5))) : y.key === "ArrowRight" && (y.preventDefault(), M(Math.min(100, Ae + 5)));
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
          N && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Ae,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (y) => M(Number(y.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Ae,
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
                disabled: !v,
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
                onClick: X,
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Qt(g) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((y) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${q === y ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${y}`,
              onClick: () => W(y),
              children: y
            },
            y
          )) })
        ] })
      ]
    }
  );
}
function Ri({
  generationCard: t,
  locale: s,
  open: n,
  project: o,
  activeClip: i,
  activeGraph: l,
  luts: d,
  onToggleOpen: h,
  onUpdateColorGrade: g,
  onUpdateLut3d: c,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: v,
  onApplyMotionTemplate: f,
  onSetClipTransition: N,
  onApplyCommercialMotion: _,
  onClearCommercialMotion: R,
  onApplyMotion3D: z,
  onClearMotion3D: P,
  onApplyProgrammaticMotion: X,
  onClearProgrammaticMotion: E,
  manimProbe: L = null,
  onApplyMathExplainer: T,
  onClearMathExplainer: $,
  onUpdateSubtitleCue: M
}) {
  const [q, W] = r.useState(
    Ha[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [S, F] = r.useState("in"), [U, ie] = r.useState("circleopen"), [O, B] = r.useState(0.6), [A, Y] = r.useState("kinetic_title"), [V, ae] = r.useState(
    da[0].defaultParams.title
  ), [se, be] = r.useState(
    da[0].defaultParams.subtitle
  ), [pe, m] = r.useState(320), [le, ne] = r.useState("#38BDF8"), Le = Da[0], [Qe, Ke] = r.useState(Le.id), [ve, Be] = r.useState(
    Le.defaultScene.headline
  ), [xe, et] = r.useState(
    Le.defaultScene.subtitle
  ), [nt, Se] = r.useState(
    Le.defaultScene.accentColor
  ), [H, re] = r.useState(
    Le.defaultScene.cameraOrbitDeg
  ), [K, ue] = r.useState(
    Le.defaultPostprocessing
  ), Ce = Ra[0], [Te, Fe] = r.useState(Ce.id), [He, $e] = r.useState(
    Ce.defaultParams.title
  ), [ge, st] = r.useState(
    Ce.defaultParams.subtitle
  ), [De, Ve] = r.useState(Ce.defaultParams.bpm), [Ie, qe] = r.useState(
    Ce.defaultParams.accentColor
  ), We = Pa[0], [Ue, Ze] = r.useState(We.id), [Pe, k] = r.useState(
    We.defaultScene.title
  ), [ee, te] = r.useState(
    We.defaultScene.subtitle
  ), [he, ye] = r.useState(
    We.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [J, tt] = r.useState(
    We.defaultScene.accentColor
  ), Me = (u) => {
    Ze(u);
    const D = aa(u);
    k(D.defaultScene.title), te(D.defaultScene.subtitle), ye(
      D.defaultScene.equations[0] ?? D.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), tt(D.defaultScene.accentColor);
  }, vt = (u) => {
    Ke(u);
    const D = ta(u);
    Be(D.defaultScene.headline), et(D.defaultScene.subtitle), Se(D.defaultScene.accentColor), re(D.defaultScene.cameraOrbitDeg), ue(D.defaultPostprocessing);
  }, Je = (u) => {
    Fe(u);
    const D = ds(u);
    $e(D.defaultParams.title), st(D.defaultParams.subtitle), Ve(D.defaultParams.bpm), qe(D.defaultParams.accentColor);
  }, dt = (u) => {
    Y(u);
    const D = ls(u);
    ae(D.defaultParams.title), be(D.defaultParams.subtitle), m(D.defaultParams.kpiValue), ne(D.defaultParams.accentColor);
  }, Ae = l?.nodes.find((u) => u.kind === "color_grade"), at = l?.nodes.find((u) => u.kind === "lut_3d"), Xe = Ae && Ae.kind === "color_grade" ? Ae.params : As, lt = sa(d), y = o.audioMixSpec, G = y && y.targetLufs <= -15 ? -16 : -14, me = y?.ducking.enabled ?? !0, ce = y?.ducking.attenuationDb ?? -8, Oe = o.tracks.find((u) => u.kind === "subtitle"), _e = Oe?.clips[0] ?? null, je = _e?.subtitleCues[0] ?? null, Ee = (u) => {
    !l || !Ae || Ae.kind !== "color_grade" || g(l.id, Ae.id, {
      ...Xe,
      ...u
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
            onClick: h,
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
                    Xe.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Xe.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (u) => Ee({ exposure: Number(u.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Xe.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Xe.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (u) => Ee({ contrast: Number(u.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Xe.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Xe.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (u) => Ee({ saturation: Number(u.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Xe.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Xe.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (u) => Ee({ temperature: Number(u.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Xe.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Xe.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (u) => {
                        const D = Number(u.target.value);
                        Ee({ lift: [D, D, D] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Xe.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Xe.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (u) => {
                        const D = Number(u.target.value);
                        Ee({ gamma: [D, D, D] });
                      }
                    }
                  )
                ] }),
                at && at.kind === "lut_3d" && l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: at.params.lutId ?? "__none__",
                        onChange: (u) => c(
                          l.id,
                          at.id,
                          u.target.value === "__none__" ? null : u.target.value,
                          at.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          lt.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.id, children: u.title }, u.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      s === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(at.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: at.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (u) => c(
                          l.id,
                          at.id,
                          at.params.lutId,
                          Number(u.target.value)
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
                      className: `btn btn-secondary btn-compact ${G === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-14, me, ce),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${G === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, me, ce),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: me,
                      onChange: (u) => x(
                        G,
                        u.target.checked,
                        ce
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    ce,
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
                            className: `btn btn-secondary btn-compact ${S === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => F("in"),
                            children: s === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${S === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => F("out"),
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
                            value: U,
                            onChange: (u) => ie(
                              u.target.value
                            ),
                            children: Os.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.presetId, children: s === "zh-CN" ? `${u.displayNameZh} (${u.presetId})` : u.displayNameEn }, u.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          s === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          O.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: O,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (u) => B(Number(u.target.value))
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
                              i && N?.(i.id, S, {
                                id: `tr_${i.id}_${S}`,
                                presetId: U,
                                durationSec: O,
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
                            disabled: !i || !(S === "in" ? i.transitionIn : i.transitionOut),
                            onClick: () => {
                              i && N?.(i.id, S, null);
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
                          children: da.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${A === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${u.id}`,
                              onClick: () => dt(u.id),
                              children: s === "zh-CN" ? u.nameZh : u.nameEn
                            },
                            u.id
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
                            value: V,
                            onChange: (u) => ae(u.target.value)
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
                            value: se,
                            onChange: (u) => be(u.target.value)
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
                              value: pe,
                              onChange: (u) => m(Math.max(0, Number(u.target.value) || 0))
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
                              value: le,
                              onChange: (u) => ne(u.target.value)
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
                                title: V.trim() || "ORCA VIDEO STUDIO",
                                subtitle: se,
                                kpiValue: pe,
                                accentColor: le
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
                              i && R?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Da.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Qe === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${u.id}`,
                              onClick: () => vt(u.id),
                              children: s === "zh-CN" ? u.title : u.titleEn
                            },
                            u.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: ve,
                                onChange: (u) => Be(u.target.value)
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
                                  value: xe,
                                  onChange: (u) => et(u.target.value)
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
                                  value: nt,
                                  onChange: (u) => Se(u.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              s === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              H,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: H,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (u) => re(Number(u.target.value))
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
                                  checked: K.bloom.enabled,
                                  onChange: (u) => ue((D) => ({
                                    ...D,
                                    bloom: { ...D.bloom, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                K.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            K.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: K.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (u) => ue((D) => ({
                                  ...D,
                                  bloom: { ...D.bloom, intensity: Number(u.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: K.glitch.enabled,
                                  onChange: (u) => ue((D) => ({
                                    ...D,
                                    glitch: { ...D.glitch, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(K.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            K.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: K.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (u) => ue((D) => ({
                                  ...D,
                                  glitch: { ...D.glitch, intensity: Number(u.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: K.noise.enabled,
                                  onChange: (u) => ue((D) => ({
                                    ...D,
                                    noise: { ...D.noise, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(K.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            K.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: K.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (u) => ue((D) => ({
                                  ...D,
                                  noise: { ...D.noise, opacity: Number(u.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: K.depthOfField.enabled,
                                  onChange: (u) => ue((D) => ({
                                    ...D,
                                    depthOfField: {
                                      ...D.depthOfField,
                                      enabled: u.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                K.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            K.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: K.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (u) => ue((D) => ({
                                  ...D,
                                  depthOfField: {
                                    ...D.depthOfField,
                                    bokehScale: Number(u.target.value)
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
                                  checked: K.vignette.enabled,
                                  onChange: (u) => ue((D) => ({
                                    ...D,
                                    vignette: { ...D.vignette, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(K.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            K.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: K.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (u) => ue((D) => ({
                                  ...D,
                                  vignette: { ...D.vignette, darkness: Number(u.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: K.godRays.enabled,
                                  onChange: (u) => ue((D) => ({
                                    ...D,
                                    godRays: { ...D.godRays, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                K.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            K.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: K.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (u) => ue((D) => ({
                                  ...D,
                                  godRays: { ...D.godRays, exposure: Number(u.target.value) }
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
                                  const u = ta(Qe);
                                  z?.(i.id, {
                                    ...u.defaultScene,
                                    presetId: Qe,
                                    headline: ve.trim() || "ORCA STUDIO 3D",
                                    subtitle: xe,
                                    accentColor: nt,
                                    cameraOrbitDeg: H,
                                    postprocessing: K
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
                                  i && P?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ra.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Te === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${u.id}`,
                              onClick: () => Je(u.id),
                              children: s === "zh-CN" ? u.title : u.titleEn
                            },
                            u.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: He,
                                onChange: (u) => $e(u.target.value)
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
                                  value: De,
                                  onChange: (u) => Ve(Math.max(40, Math.min(240, Number(u.target.value) || 120)))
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
                                  value: Ie,
                                  onChange: (u) => qe(u.target.value)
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
                                  i && X?.(i.id, Te, {
                                    title: He.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: ge,
                                    bpm: De,
                                    accentColor: Ie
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
                                  i && E?.(i.id);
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
                              className: `aio-manim-readiness-badge ${L?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": L?.healthy ? "true" : "false",
                              title: L?.healthy ? `Manim ${L.version ?? ""} (${L.binaryPath ?? "manim"})` : L?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: L?.healthy ? s === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : s === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Pa.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ue === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${u.id}`,
                              onClick: () => Me(u.id),
                              children: s === "zh-CN" ? u.title : u.titleEn
                            },
                            u.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: Pe,
                                onChange: (u) => k(u.target.value)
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
                                  value: he,
                                  onChange: (u) => ye(u.target.value)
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
                                  value: J,
                                  onChange: (u) => tt(u.target.value)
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
                                  const u = aa(Ue), D = he.trim(), it = D ? [D, ...u.defaultScene.equations.slice(1)] : [...u.defaultScene.equations];
                                  T?.(i.id, {
                                    ...u.defaultScene,
                                    templateId: Ue,
                                    title: Pe.trim() || u.defaultScene.title,
                                    subtitle: ee,
                                    equations: it,
                                    accentColor: J,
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
                                  i && $?.(i.id);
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
                          value: q,
                          onChange: (u) => W(u.target.value),
                          children: Ha.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.id, children: u.name }, u.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !i,
                          onClick: () => {
                            i && f(i.id, q);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Oe && _e && je && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: je.text,
                          onChange: (u) => M(Oe.id, _e.id, {
                            ...je,
                            text: u.target.value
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
const ei = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Pi({
  open: t,
  locale: s,
  projectName: n,
  orcaHostProbe: o,
  orcaConnection: i,
  botPresence: l,
  boundProjectPath: d,
  probing: h,
  onClose: g,
  onRecheckHost: c,
  onOpenOrcaApp: x,
  onBindAndWatchProject: v,
  onCopyText: f
}) {
  const [N, _] = r.useState(null), [R, z] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const P = o?.status ?? "not_installed", X = o?.installPluginCommand ?? zs, E = d ?? i?.boundProjectPath ?? null, L = i?.liveSyncPhase ?? (E ? "watching" : "unbound"), T = async () => {
    const M = await f(X);
    _(
      M ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${X}`
    );
  }, $ = async () => {
    let M = E;
    M || (M = await v());
    const q = M ?? "/Users/creator/Projects/brand-promo.ovs.json", W = Ls({
      projectFilePath: q,
      projectName: n,
      userIntentZh: R.trim() || "请四位 Bot 协同优化当前视频工程"
    }), S = await f(W);
    _(
      S ? `已复制多 Bot 协作指令（已嵌入工程路径：${q}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": P,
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
              disabled: h,
              onClick: c,
              children: h ? "检测中…" : "安装好后重新检测"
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
                disabled: h,
                onClick: c,
                children: h ? "检测中…" : "重新检测"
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
              disabled: h,
              onClick: c,
              children: h ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        P === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: ei[L] ?? L })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (M) => {
              const q = Ft[M], W = l.find((S) => S.role === M);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: W ? W.status === "waiting_approval" ? "待采纳" : W.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, M);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: E ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: R,
                onChange: (M) => z(M.target.value)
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
                  v().then((M) => {
                    M && _(`已绑定并开启 Live Sync：${M}`);
                  });
                },
                children: E ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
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
        N && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: N })
      ]
    }
  );
}
const ti = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, gs = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function ai(t, s) {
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
function Ai({
  open: t,
  locale: s,
  githubBinding: n,
  boundProjectPath: o,
  busy: i,
  statusMessage: l,
  onClose: d,
  onBindProject: h,
  onRunAction: g
}) {
  const [c, x] = r.useState(n?.repoFullName ?? ""), [v, f] = r.useState("variant/warm-cut"), [N, _] = r.useState("保存 15s 品牌大片剪辑版本"), R = r.useRef(n?.repoFullName);
  if (r.useEffect(() => {
    const T = n?.repoFullName;
    T && T !== R.current && (R.current = T, x(($) => $.trim().length === 0 ? T : $));
  }, [n?.repoFullName]), !t) return null;
  const z = n?.status ?? "not_connected", P = n?.pendingChangeSummary ?? [], X = {
    repoSlug: c,
    commitMessage: N,
    branchName: v
  }, E = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, L = l ? gs.test(l) ? ai(l) : l.replace(/`/g, "") : null;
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: ti[z] ?? z })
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
                h && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: i,
                    onClick: () => void h(),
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
          E && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: E })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: n?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              P.length,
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
                value: c,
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
                value: N,
                onChange: (T) => _(T.target.value)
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
                onChange: (T) => f(T.target.value)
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
                Ht("init_backup", X)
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
                Ht("connect_repo", X)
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
                Ht("commit_version", X)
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
                Ht("create_variant_branch", X)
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
                Ht("open_review_pr", X)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        L && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: L
          }
        )
      ]
    }
  );
}
function Oi({
  open: t,
  locale: s,
  revision: n,
  invariantsValid: o,
  boundProjectPath: i,
  diagnostics: l,
  statusNote: d,
  onClose: h,
  onOpenProjectFile: g,
  onSaveProjectFile: c,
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
              onClick: h,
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
          c && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: c,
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
                h(), x();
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
const si = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ba = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function zi({
  project: t,
  open: s,
  initialFormat: n = "otio",
  manifests: o = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: l,
  captureOverlayAssets: d,
  provider: h,
  onClose: g,
  onPlanExport: c,
  hostAdapter: x
}) {
  const [v, f] = r.useState(n), [N, _] = r.useState(!0), [R, z] = r.useState(!0), [P, X] = r.useState(
    "relative"
  ), [E, L] = r.useState("h264_videotoolbox"), [T, $] = r.useState(!1), [M, q] = r.useState("mp4"), [W, S] = r.useState(null), [F, U] = r.useState(!1), [ie, O] = r.useState(!1), [B, A] = r.useState(""), [Y, V] = r.useState(), ae = r.useRef(), se = v === "local-render", be = !!x?.runLocalFfmpegExport, pe = se ? x?.runLocalFfmpegExport : void 0, m = E === "prores_ks" ? "mov" : M, le = r.useMemo(() => ({
    videoCodec: E,
    container: m,
    audioCodec: E === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${m}`
  }), [m, t.revision, E]), ne = E === "prores_ks" && T, Le = r.useMemo(
    () => Yt(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: R, mediaPathMode: P },
      localRender: le,
      alphaMode: ne ? "straight" : "none",
      outputDir: i,
      overlayAssets: l,
      provider: h
    }),
    [
      t,
      v,
      N,
      R,
      P,
      le,
      ne,
      i,
      l,
      h
    ]
  ), [Qe, Ke] = r.useState(
    null
  ), [ve, Be] = r.useState(!1);
  r.useEffect(() => {
    if (!s || pe || v !== "local-render" || !d || l) {
      Ke(null), Be(!1);
      return;
    }
    let H = !1;
    const re = typeof AbortController < "u" ? new AbortController() : null;
    return Ke(null), Be(!0), un(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: R, mediaPathMode: P },
      localRender: le,
      alphaMode: ne ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: d,
      ...re ? { signal: re.signal } : {},
      provider: h
    }).then((K) => {
      H || re?.signal.aborted || Ke(K);
    }).catch(() => {
      H || re?.signal.aborted || Ke(null);
    }).finally(() => {
      H || re?.signal.aborted || Be(!1);
    }), () => {
      H = !0, re?.abort();
    };
  }, [
    s,
    t,
    v,
    N,
    R,
    P,
    le,
    pe,
    ne,
    i,
    l,
    d,
    h
  ]);
  const xe = Qe ?? Le;
  r.useEffect(() => x?.onLocalFfmpegExportProgress?.(({ jobId: H, percent: re }) => {
    ae.current?.id === H && Number.isFinite(re) && S((K) => K === null ? null : Math.max(K, Math.min(re, 100)));
  }), [x]);
  const et = async () => {
    if (!(!c || ie)) {
      O(!0), A("");
      try {
        se ? (await c(v, {
          localRender: le,
          alphaMode: ne ? "straight" : "none",
          outputDir: i,
          overlayAssets: l
        }), A("已生成离线导出方案。")) : await c(v);
      } catch {
        A("无法保存导出方案，请重试。");
      } finally {
        O(!1);
      }
    }
  }, nt = () => {
    ae.current && (U(!0), ae.current.abort.abort(), x?.cancelLocalFfmpegExport?.(ae.current.id).catch(() => {
    }));
  }, Se = async () => {
    if (!pe || ae.current) return;
    const H = crypto.randomUUID(), re = new AbortController();
    ae.current = { id: H, abort: re }, S(0), V(void 0);
    try {
      const K = {
        ...le,
        container: m,
        videoCodec: E,
        outputFileName: le.outputFileName,
        audioCodec: le.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ue = l ?? await d?.(t, K, { outputDir: i, signal: re.signal });
      re.signal.throwIfAborted(), V(await pe({
        jobId: H,
        project: t,
        spec: K,
        overlayAssets: ue,
        alphaMode: ne ? "straight" : "none"
      }));
    } catch (K) {
      V(re.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: K instanceof Error ? K.message : "导出失败。" });
    } finally {
      ae.current = void 0, S(null), U(!1);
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
                    ve && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${xe.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: xe.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    g && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: g,
                        disabled: W !== null,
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
                children: dn.map((H) => {
                  const re = H.format === v;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": re,
                      className: `btn ${re ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        f(H.format), A("");
                      },
                      disabled: W !== null || ie,
                      children: H.format === "local-render" ? "MP4 / MOV" : H.label
                    },
                    H.format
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
                        onChange: (H) => _(H.target.checked)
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
                          checked: R,
                          onChange: (H) => z(H.target.checked)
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
                          value: P,
                          onChange: (H) => X(
                            H.target.value === "absolute" ? "absolute" : "relative"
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
                  se && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ba,
                          value: m,
                          disabled: E === "prores_ks" || W !== null,
                          onChange: (H) => q(H.target.value === "mov" ? "mov" : "mp4"),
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
                          value: E,
                          disabled: W !== null,
                          onChange: (H) => L(
                            H.target.value
                          ),
                          children: si.map((H) => /* @__PURE__ */ e.jsx("option", { value: H.value, children: H.label }, H.value))
                        }
                      )
                    ] }),
                    E === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          disabled: W !== null,
                          onChange: (H) => $(H.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !se && xe.metrics.map((H) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                H.label,
                ": ",
                H.value
              ] }, H.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                xe.fileName
              ] })
            ] }),
            (se ? !be : xe.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: se ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : xe.warnings.map((H, re) => /* @__PURE__ */ e.jsx("div", { children: H }, re))
              }
            ),
            xe.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: se ? "导出参数无效，请检查项目和所选格式。" : xe.validationIssues.map((H, re) => /* @__PURE__ */ e.jsx("div", { children: H }, re))
              }
            ),
            !se && /* @__PURE__ */ e.jsx(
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
                children: xe.content
              }
            ),
            pe && W !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: W, max: 100 }),
              " ",
              W,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: F, onClick: nt, children: F ? "正在取消…" : "取消导出" })
            ] }),
            pe && Y && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: Y.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: Y.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (Y.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                Y.durationSeconds.toFixed(2),
                " 秒 · ",
                Y.width,
                " × ",
                Y.height
              ] }),
              x?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                x?.revealExportedFile?.(Y.outputPath).catch((H) => {
                  V({ ok: !1, code: "REVEAL_FAILED", message: H instanceof Error ? H.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : Y.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: B ? /* @__PURE__ */ e.jsx("span", { role: "status", children: B }) : se ? be ? "桌面端视频导出" : "离线导出方案" : `${xe.title} (${xe.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: pe ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !xe.validationValid || W !== null,
                      onClick: () => void Se(),
                      children: [
                        "导出 ",
                        m.toUpperCase()
                      ]
                    }
                  ) : c && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !xe.validationValid || ie || ve,
                      onClick: () => void et(),
                      children: se ? "生成离线导出方案" : `生成 ${v.toUpperCase()} 导出方案`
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
const ni = [void 0, "video", "image", "audio", "3d"], qt = { limit: 5, includePricing: !0 }, ii = Object.entries(Bs).map(([t, s]) => `$${s.toFixed(2)}/s ${t}`).join(" · ");
function ys({ endpointId: t }) {
  const s = Na(t);
  return s ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: ii }),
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
function oi(t, s) {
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
function ri({ search: t, modelPool: s, updateModelPool: n }) {
  const [o, i] = r.useState(""), [l, d] = r.useState(qt), [h, g] = r.useState(() => ({
    result: ra(qt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: c } = h, [x, v] = r.useState(!1);
  return r.useEffect(() => {
    let f = !0;
    const N = t ?? ra;
    return v(!0), Promise.resolve().then(() => N(l)).catch(() => ra(l)).then((_) => {
      f && (g((R) => {
        const z = !!l.cursor && R.result.source === _.source, P = new Set(z ? R.visitedCursors : []);
        l.cursor && P.add(l.cursor);
        const X = new Map(z ? R.result.models.map((L) => [L.endpointId, L]) : []);
        for (const L of _.models.slice(0, l.limit ?? 10)) X.set(L.endpointId, L);
        const E = _.hasMore && _.nextCursor && !P.has(_.nextCursor) ? _.nextCursor : null;
        return {
          result: { ..._, models: [...X.values()], nextCursor: E, hasMore: E !== null },
          visitedCursors: P
        };
      }), v(!1));
    }), () => {
      f = !1;
    };
  }, [l, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (f) => {
      f.preventDefault(), d({ ...qt, q: o.trim(), modality: l.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: ni.map((f) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${l.modality === f ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": l.modality === f,
          onClick: () => d({ ...qt, q: o.trim(), modality: f }),
          children: f ? ga[f] : "全部"
        },
        f ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: o,
          onChange: (f) => i(f.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: x ? "正在搜索…" : c.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      c.models.map((f) => {
        const N = s.enabledModelIds.includes(f.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${f.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: f.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: f.endpointId, children: f.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ga[f.modality] }),
            f.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: f.licenseType }),
            !Na(f.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ns(f.unitPriceUsd, f.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(ys, { endpointId: f.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => n(oi(s, f)),
              children: N ? "移出" : "加入并启用"
            }
          )
        ] }) }, f.endpointId);
      }),
      !x && c.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    c.hasMore && c.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: x,
        onClick: () => d({ ...l, cursor: c.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function li(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function di({ probe: t, copyText: s }) {
  const [n, o] = r.useState(0), [i, l] = r.useState(), [d, h] = r.useState();
  r.useEffect(() => {
    if (!t) return;
    let c = !0;
    return l(void 0), Promise.resolve().then(() => t()).then(
      (x) => {
        c && l(x.engines);
      },
      () => {
        c && l(null);
      }
    ), () => {
      c = !1;
    };
  }, [t, n]), r.useEffect(() => {
    if (!d) return;
    const c = setTimeout(() => h(void 0), 2e3);
    return () => clearTimeout(c);
  }, [d]);
  const g = async (c) => {
    let x = !1;
    try {
      s ? x = await s(c) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(c), x = !0);
    } catch {
    }
    h({ copied: x });
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section ovs-external-engines", "data-testid": "settings-section-external-engines", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "4. 外部代码视频引擎（全局共享 Skill · 可选外挂）" }),
      t && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary btn-compact",
          "data-testid": "external-engines-reprobe-btn",
          disabled: i === void 0,
          onClick: () => o((c) => c + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !t && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    t && i === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Us.map((c) => {
      const x = t ? i?.find(({ engineId: v }) => v === c.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: c.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: c.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${x?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: x ? li(x) : i === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: c.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: c.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${c.engineId}`,
              "aria-label": `复制 ${c.displayName} 安装命令`,
              onClick: () => void g(c.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, c.engineId);
    }),
    !i?.some(({ ready: c }) => c) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Vs }),
    d && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${d.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: d.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const ci = [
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
function ui(t) {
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
function Li({
  open: t,
  locale: s,
  modelPoolConfig: n = rs,
  budgetGuard: o = ns,
  costLedger: i = [],
  cycleSpentUsd: l,
  currentRunSpentUsd: d = 0,
  initialVaultRecords: h,
  initialEncryptionAvailable: g = !1,
  onClose: c,
  onUpdateModelPool: x,
  onUpdateBudgetGuard: v,
  onListVaultSecrets: f,
  onSearchFalModels: N,
  onProbeExternalCodeVideoEngines: _,
  onCopyText: R,
  onUpsertVaultSecret: z,
  onDeleteVaultSecret: P,
  onVerifyVaultSecret: X
}) {
  const [E, L] = r.useState("fal"), [T, $] = r.useState(h ?? []), [M, q] = r.useState(
    g
  ), [W, S] = r.useState(""), [F, U] = r.useState(!1), [ie, O] = r.useState(null), B = !!(f && z), A = B && M, [Y, V] = r.useState(!1), [ae, se] = r.useState(""), [be, pe] = r.useState(""), [m, le] = r.useState(
    "video"
  ), [ne, Le] = r.useState("0.28"), [Qe, Ke] = r.useState(
    null
  ), [ve, Be] = r.useState(
    o.runCostCapUsd.toFixed(2)
  ), [xe, et] = r.useState(
    o.projectCostCapUsd.toFixed(2)
  ), [nt, Se] = r.useState(
    o.cycleCostCapUsd.toFixed(2)
  ), [H, re] = r.useState(
    o.cyclePeriod
  ), [K, ue] = r.useState(null);
  r.useEffect(() => {
    Be(o.runCostCapUsd.toFixed(2)), et(o.projectCostCapUsd.toFixed(2)), Se(o.cycleCostCapUsd.toFixed(2)), re(o.cyclePeriod);
  }, [
    o.runCostCapUsd,
    o.projectCostCapUsd,
    o.cycleCostCapUsd,
    o.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !f) return;
    let k = !0;
    return f().then((ee) => {
      k && (q(ee.encryptionAvailable), $(ee.records));
    }).catch(() => {
    }), () => {
      k = !1;
    };
  }, [t, f]);
  const Ce = r.useMemo(
    () => os(
      n.customFalEndpoints,
      is
    ),
    [n.customFalEndpoints]
  ), Te = r.useMemo(
    () => ss(i),
    [i]
  ), Fe = Math.max(l ?? 0, Te), He = r.useMemo(
    () => Zs({
      budgetGuard: o,
      runSpentUsd: d,
      projectSpentUsd: Te,
      cycleSpentUsd: Fe
    }),
    [o, d, Te, Fe]
  );
  if (!t) return null;
  const $e = T.find((k) => k.providerId === E) ?? null, ge = async () => {
    if (!f) return;
    const k = await f();
    q(k.encryptionAvailable), $(k.records);
  }, st = async () => {
    if (!A || !z) return;
    const k = W.trim();
    if (!k) {
      O("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    U(!0), O(null);
    try {
      const ee = await z({
        providerId: E,
        rawApiKey: k
      });
      S(""), O(ee.messageZh), ee.ok && ee.record ? $((te) => [
        ...te.filter((he) => he.providerId !== ee.record.providerId),
        ee.record
      ]) : await ge();
    } finally {
      U(!1);
    }
  }, De = async () => {
    if (!X) {
      O("当前预览环境未连接连通性测试通道。");
      return;
    }
    U(!0), O(null);
    try {
      const k = await X(E);
      O(k.messageZh), k.record ? $((ee) => [
        ...ee.filter((te) => te.providerId !== k.record.providerId),
        k.record
      ]) : await ge();
    } finally {
      U(!1);
    }
  }, Ve = async () => {
    if (P) {
      U(!0), O(null);
      try {
        await P(E), $(
          (k) => k.filter((ee) => ee.providerId !== E)
        ), S(""), O(`已清除 ${E} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        U(!1);
      }
    }
  }, Ie = (k) => {
    const te = n.enabledModelIds.includes(k) ? n.enabledModelIds.filter((he) => he !== k) : [...n.enabledModelIds, k];
    x({ enabledModelIds: te });
  }, qe = () => {
    Ke(null);
    const k = ae.trim().toLowerCase();
    if (!Gs(k)) {
      Ke(
        `端点 ID 格式需为 ${fa}。`
      );
      return;
    }
    const ee = Number(ne);
    if (!Number.isFinite(ee) || ee < 0 || ee > 100) {
      Ke("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const te = Ks.parse({
      modelId: k,
      displayName: be.trim() || `自定义 · ${k}`,
      modality: m,
      isCustomEndpoint: !0,
      supportsImageToVideo: m === "video",
      estimatedUnitCostUsd: ee,
      typicalLatencySec: m === "video" ? 30 : 6,
      strengthTags: m === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), he = [
      ...n.customFalEndpoints.filter(
        (J) => J.modelId !== te.modelId
      ),
      te
    ], ye = n.enabledModelIds.includes(te.modelId) ? n.enabledModelIds : [...n.enabledModelIds, te.modelId];
    x({
      customFalEndpoints: he,
      enabledModelIds: ye
    }), se(""), pe(""), V(!1);
  }, We = (k) => {
    x(k === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : k === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ue = () => {
    const k = Number(ve), ee = Number(xe), te = Number(nt), he = qs.safeParse({
      ...o,
      runCostCapUsd: k,
      projectCostCapUsd: ee,
      cycleCostCapUsd: te,
      cyclePeriod: H,
      autoFallbackToAskOnCap: !0
    });
    if (!he.success) {
      ue({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    v(he.data), ue({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${he.data.runCostCapUsd.toFixed(2)} / 工程 $${he.data.projectCostCapUsd.toFixed(2)} / ${xa[he.data.cyclePeriod]} $${he.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ze = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Pe = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: He.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: He.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${xa[He.cyclePeriod]}）`,
      usage: He.cycle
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
              onClick: c,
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
                      className: `ovs-vault-hw-badge ${A ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: B ? M ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                B && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ci.map((k) => {
                    const ee = T.find((te) => te.providerId === k.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": E === k.id,
                        "data-testid": `vault-provider-tab-${k.id}`,
                        className: `ovs-provider-tab ${E === k.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          L(k.id), S(""), O(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: k.labelZh }),
                          ee && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      k.id
                    );
                  }) }),
                  $e ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${$e.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: $e.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: $e.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const k = ui(
                            $e.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${k.tone}`,
                              "data-testid": "vault-verify-status",
                              children: k.text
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
                        value: W,
                        disabled: !A || F,
                        onChange: (k) => S(k.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !A || F,
                        onClick: () => void st(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !X || F,
                        onClick: () => void De(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !P || F || !$e,
                        onClick: () => void Ve(),
                        children: "清除"
                      }
                    )
                  ] }),
                  ie && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: ie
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
                        onChange: (k) => x({
                          preferMotionGraphicForGraphics: k.target.checked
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
                      ].map((k) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${k.id}`,
                          className: `ovs-mode-pill ${Ze === k.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => We(k.id),
                          children: k.label
                        },
                        k.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ce.map((k) => {
                  const ee = Na(k.modelId), te = n.enabledModelIds.includes(
                    k.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${te ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${k.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: te,
                            onChange: () => Ie(k.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: k.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              ga[k.modality],
                              k.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: k.modelId,
                                children: k.modelId
                              }
                            ),
                            !ee && /* @__PURE__ */ e.jsxs("span", { children: [
                              Ns(
                                k.unitPriceUsd ?? k.estimatedUnitCostUsd ?? void 0,
                                k.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              k.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(ys, { endpointId: k.modelId })
                        ] })
                      ]
                    },
                    k.modelId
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
                        V((k) => !k), Ke(null);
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
                Y && /* @__PURE__ */ e.jsxs(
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
                          value: ae,
                          onChange: (k) => se(k.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: be,
                          onChange: (k) => pe(k.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: m,
                          onChange: (k) => le(k.target.value),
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
                          value: ne,
                          onChange: (k) => Le(k.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: qe,
                          children: "确认添加"
                        }
                      ),
                      Qe && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: Qe })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            ri,
            {
              search: N,
              modelPool: n,
              updateModelPool: x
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
                      children: ["daily", "weekly", "monthly"].map((k) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${k}`,
                          className: `ovs-mode-pill ${H === k ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => re(k),
                          children: xa[k]
                        },
                        k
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
                        value: ve,
                        onChange: (k) => Be(k.target.value)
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
                        value: xe,
                        onChange: (k) => et(k.target.value)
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
                        value: nt,
                        onChange: (k) => Se(k.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ue,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                K && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: K.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: K.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Pe.map(({ key: k, labelZh: ee, usage: te }) => {
                  const he = Math.min(100, Math.round(te.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${k}`,
                      "data-tone": te.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: ee }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            te.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            te.capUsd.toFixed(2),
                            " · 剩余 $",
                            te.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${te.tone}`,
                            style: { width: `${he}%` }
                          }
                        ) })
                      ]
                    },
                    k
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(di, { probe: _, copyText: R })
        ] })
      ] })
    }
  );
}
function Bi({
  open: t,
  locale: s,
  discoveredBots: n,
  defaultResponderBotId: o,
  probeDurationMs: i,
  refreshing: l = !1,
  statusMessage: d = null,
  statusTone: h = "info",
  handoffPromptText: g = null,
  autoExpandPrompt: c = !1,
  onClose: x,
  onRefresh: v,
  onAuthorizeBot: f,
  onSetDefaultLead: N,
  onProposeNewBot: _,
  onCopyPrompt: R
}) {
  const [z, P] = r.useState(!1), [X, E] = r.useState(!1), [L, T] = r.useState(c), [$, M] = r.useState(c);
  c && !$ ? (M(!0), T(!0)) : !c && $ && M(!1);
  const [q, W] = r.useState("idle"), [S, F] = r.useState("VideoDirectorBot"), [U, ie] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    W("idle");
  }, [g]), !t) return null;
  const O = Array.isArray(n) ? n : [], B = O.filter((m) => m.origin === "orca_real_bot"), A = B.filter(
    (m) => m.linkState === "linked_ready" || m.linkState === "needs_mcp_setup"
  ), Y = B.filter(
    (m) => m.linkState === "capable_unbound"
  ), V = B.filter(
    (m) => m.linkState === "unrelated_hidden"
  ), ae = O.filter(
    (m) => m.origin === "builtin_local_perspective"
  ), se = (m) => {
    m.preventDefault();
    const le = S.trim(), ne = U.trim();
    !le || !ne || (W("idle"), _(le, ne));
  }, be = async () => {
    if (!g || !R) return;
    let m = !1;
    try {
      m = !!await R(g);
    } catch {
      m = !1;
    }
    m ? W("copied") : (W("failed"), T(!0));
  }, pe = (m) => {
    const le = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${m.botId}`,
        children: le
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
                onClick: x,
                children: "×"
              }
            )
          ] })
        ] }),
        d && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${h}`,
            role: h === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": h,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: d }),
              g && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": L,
                    onClick: () => T((m) => !m),
                    children: L ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                L && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: g
                    }
                  ),
                  R && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: q === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": q,
                      onClick: () => {
                        be();
                      },
                      children: q === "copied" ? "已重新复制 ✓" : q === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                A.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ae.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: A.map((m) => {
                  const le = m.botId === o, ne = m.linkState === "linked_ready" && !m.paused;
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
                              className: `aio-status-dot ${ne ? "dot-ok" : m.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                              pe(m),
                              le && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              m.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              m.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          m.linkState === "linked_ready" && !le && /* @__PURE__ */ e.jsx(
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
                              onClick: () => f(m.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${m.botId}`,
                              onClick: () => f(m.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: Y.length })
                ] }),
                Y.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Y.map((m) => /* @__PURE__ */ e.jsxs(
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
                            pe(m),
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
                          onClick: () => f(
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
                    onClick: () => P((m) => !m),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        V.length,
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
                    children: V.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : V.map((m) => /* @__PURE__ */ e.jsxs(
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
                                pe(m),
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
                              onClick: () => f(m.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: X ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: se,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: S,
                    onChange: (m) => F(m.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: U,
                    onChange: (m) => ie(m.target.value)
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
                    onClick: () => E(!1),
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
            onClick: () => E(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const mi = Object.freeze([]), ts = Object.freeze({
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
function pi(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function hi(t) {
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
function jt(t, s, n) {
  if (s.length === 0) return "";
  if (n && s.includes(n))
    return n;
  const o = new Set(s), i = t.filter((l) => o.has(l.botId));
  return i.find((l) => l.hasVideoStudioMcp)?.botId ?? i[0]?.botId ?? s[0] ?? "";
}
function Xt(t) {
  return t.filter((s) => !s.isRemoteHost && pi(s)).map((s) => s.botId);
}
function Hi({
  open: t,
  initialTab: s = "import-group",
  locale: n,
  provisioningMode: o,
  existingGroups: i,
  discoveredBots: l = mi,
  loadingGroups: d = !1,
  busy: h = !1,
  provisioningResult: g = null,
  statusMessage: c = null,
  statusTone: x = "info",
  errorMessage: v = null,
  autoExpandPrompt: f = !1,
  onClose: N,
  onRefreshGroups: _,
  onImportGroup: R,
  onProvisionTemplate: z,
  onRefreshTemplateStatus: P,
  onCopyGuidedSetup: X
}) {
  const E = r.useMemo(
    () => i.filter((p) => p.groupKind !== "custom_bots"),
    [i]
  ), L = r.useMemo(() => {
    const p = /* @__PURE__ */ new Map();
    for (const w of l)
      w.origin === "orca_real_bot" && !p.has(w.botId) && p.set(w.botId, hi(w));
    for (const w of i)
      for (const Z of w.members)
        p.has(Z.botId) || p.set(Z.botId, Z);
    return Array.from(p.values());
  }, [l, i]), T = E.length > 0, $ = E.find((p) => p.isVideoStudioCapable !== !1) ?? E[0] ?? null, [M, q] = r.useState(s), [W, S] = r.useState(
    () => T ? "orca-group" : "custom-bots"
  ), [F, U] = r.useState(!1), [ie, O] = r.useState("all"), [B, A] = r.useState(
    () => $?.groupId ?? ""
  ), [Y, V] = r.useState(
    () => T && $ ? $.members.map((p) => p.botId) : Xt(L)
  ), [ae, se] = r.useState(() => {
    const p = T && $ ? $.members.map((Z) => Z.botId) : Xt(L), w = T && $ ? $.members : L;
    return jt(w, p, "");
  }), [be, pe] = r.useState(!0), [m, le] = r.useState(!1), [ne, Le] = r.useState(""), [Qe, Ke] = r.useState("ai-ad-4bot-crew"), ve = r.useMemo(
    () => Gt.find(
      (p) => p.templateId === Qe
    ) ?? Gt[0],
    [Qe]
  ), [Be, xe] = r.useState(
    ve.defaultGroupName
  ), [et, nt] = r.useState(""), [Se, H] = r.useState(
    () => ve.members.map((p) => p.roleKey)
  ), [re, K] = r.useState(
    () => Object.fromEntries(
      ve.members.map((p) => [p.roleKey, p.defaultName])
    )
  ), [ue, Ce] = r.useState(
    () => ve.members.find((p) => p.isDefaultLead)?.roleKey ?? ve.members[0].roleKey
  ), [Te, Fe] = r.useState(!1), [He, $e] = r.useState(f), [ge, st] = r.useState(f);
  f && !ge ? (st(!0), $e(!0)) : !f && ge && st(!1);
  const [De, Ve] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (q(s), U(!1));
  }, [t, s]);
  const Ie = r.useMemo(() => {
    const p = E.map((Z) => `${Z.groupId}:${Z.members.map((ke) => ke.botId).join(",")}`).join("|"), w = L.map((Z) => Z.botId).join(",");
    return `${p}::${w}`;
  }, [E, L]);
  r.useEffect(() => {
    if (!F) {
      const p = E.length > 0 ? "orca-group" : "custom-bots";
      if (S(p), p === "orca-group") {
        const w = E.find((Z) => Z.groupId === B) ?? E.find((Z) => Z.isVideoStudioCapable !== !1) ?? E[0];
        if (w) {
          A(w.groupId);
          const Z = w.members.map((ke) => ke.botId);
          V(Z), se(
            (ke) => jt(w.members, Z, ke)
          );
        }
      } else {
        const w = Xt(L);
        V(w), se(
          (Z) => jt(L, w, Z)
        );
      }
    }
  }, [Ie, F]);
  const qe = (p) => {
    const w = Gt.find(
      (Z) => Z.templateId === p
    );
    w && (Ke(w.templateId), xe(w.defaultGroupName), H(w.members.map((Z) => Z.roleKey)), K(
      Object.fromEntries(w.members.map((Z) => [Z.roleKey, Z.defaultName]))
    ), Ce(
      w.members.find((Z) => Z.isDefaultLead)?.roleKey ?? w.members[0].roleKey
    ), Ve("idle"));
  }, We = (p) => {
    H((w) => {
      if (w.includes(p)) {
        if (w.length <= 1) return w;
        const Z = w.filter((ke) => ke !== p);
        return ue === p && Z[0] && Ce(Z[0]), Z;
      }
      return [...w, p];
    });
  };
  if (!t) return null;
  const Ue = E.filter(
    (p) => p.isVideoStudioCapable !== !1
  ), Ze = E.filter(
    (p) => p.isVideoStudioCapable === !1
  ), Pe = ne.trim().toLowerCase(), k = Pe ? Ze.map((p) => ({
    ...p,
    members: p.members.filter(
      (w) => w.displayName.toLowerCase().includes(Pe) || w.specialtySummary.toLowerCase().includes(Pe)
    )
  })).filter(
    (p) => p.name.toLowerCase().includes(Pe) || p.members.length > 0
  ) : Ze, ee = Ue.length > 0 ? m ? [...Ue, ...k] : Ue : m ? k : [], te = ee.find((p) => p.groupId === B) ?? ee[0] ?? null, he = (p) => {
    if (U(!0), S(p), p === "custom-bots") {
      const w = Xt(L);
      V(w), se(jt(L, w, ""));
    } else if (te) {
      const w = te.members.map((Z) => Z.botId);
      V(w), se(jt(te.members, w, ""));
    }
  }, ye = (p) => {
    A(p.groupId);
    const w = p.members.map((Z) => Z.botId);
    V(w), se(jt(p.members, w, ""));
  }, J = W === "orca-group" ? te?.members ?? [] : L, tt = W === "custom-bots" && ie === "local" ? L.filter((p) => !p.isRemoteHost) : J, Me = new Set(Y), vt = J.filter(
    (p) => Me.has(p.botId)
  ), Je = vt.length, dt = J.length, Ae = J.some((p) => !p.isRemoteHost), at = J.some((p) => p.isRemoteHost === !0), Xe = Ae && at, lt = (p) => {
    V((w) => {
      const Z = w.includes(p), ke = Z ? w.filter((ot) => ot !== p) : [...w, p];
      return Z && ae === p ? se(jt(J, ke, "")) : !Z && !ae && se(p), ke;
    });
  }, y = (p) => {
    V((w) => w.includes(p) ? w : [...w, p]), se(p);
  }, G = () => {
    const p = tt.map((w) => w.botId);
    V((w) => {
      const Z = Array.from(/* @__PURE__ */ new Set([...w, ...p]));
      return se(
        (ke) => jt(J, Z, ke)
      ), Z;
    });
  }, me = () => {
    V([]), se("");
  }, ce = () => {
    const p = J.filter((w) => !w.isRemoteHost).map((w) => w.botId);
    V(p), se(
      (w) => jt(J, p, w)
    );
  }, Oe = () => {
    if (Je === 0) return;
    const p = vt.map((Z) => Z.botId), w = ae && p.includes(ae) ? ae : p[0] ?? null;
    if (W === "orca-group" && te) {
      R({
        groupId: te.groupId,
        groupName: te.name,
        memberBotIds: p,
        defaultResponderBotId: w,
        attachMissingMcp: be
      });
      return;
    }
    R({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: p,
      defaultResponderBotId: w,
      attachMissingMcp: be
    });
  }, _e = () => {
    const p = {};
    for (const Z of Se) {
      const ke = (re[Z] ?? "").trim();
      ke && (p[Z] = ke);
    }
    const w = et.trim();
    Ve("idle"), z({
      templateId: ve.templateId,
      groupName: Be.trim() || ve.defaultGroupName,
      selectedRoleKeys: [...Se],
      memberNameOverrides: p,
      defaultLeadRoleKey: ue,
      ...w ? { worktreeSelector: w } : {},
      attachMissingMcp: !0
    });
  }, je = () => {
    const p = ve.members.filter((w) => Se.includes(w.roleKey)).map((w) => ({
      roleKey: w.roleKey,
      requestedName: (re[w.roleKey] ?? w.defaultName).trim(),
      isDefaultLead: w.roleKey === ue
    }));
    P({
      templateId: ve.templateId,
      groupName: Be.trim() || ve.defaultGroupName,
      memberRequests: p,
      attachMissingMcp: !0
    });
  }, Ee = g?.botPromptText ?? g?.guidedGroupSetupPayload?.starterPromptZh ?? null, u = async () => {
    if (!Ee || !X) return;
    let p = !1;
    try {
      p = !!await X(Ee);
    } catch {
      p = !1;
    }
    p ? Ve("copied") : (Ve("failed"), $e(!0));
  }, D = g?.memberStatuses ?? [], it = D.filter(
    (p) => p.state === "ready_linked"
  ).length, pt = D.length, bt = E.length === 0 && L.length === 0, Ct = h ? "正在接入本工程…" : W === "orca-group" && te ? `导入「${te.name}」（${Je} 位成员）` : `接入已选 ${Je} 位 Bot`, kt = (p) => /* @__PURE__ */ e.jsxs(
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
                onClick: G,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: me,
                children: "清空"
              }
            ),
            Xe && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: ce,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Je,
            " / ",
            dt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: tt.map((w) => {
          const Z = Me.has(w.botId), ke = Z && w.botId === ae, ot = w.hostLabel ?? (w.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${Z ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${w.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${w.botId}`,
                      "aria-label": `选择 ${w.displayName}`,
                      checked: Z,
                      onChange: () => lt(w.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${w.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: w.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${w.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${w.botId}`,
                          children: ot
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${w.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: w.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: w.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ke ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${w.botId}`,
                    "aria-pressed": ke,
                    onClick: () => y(w.botId),
                    children: ke ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            w.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: be,
              onChange: (w) => pe(w.target.checked)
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
              "aria-selected": M === "import-group",
              className: `ovs-wizard-tab-btn ${M === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => q("import-group"),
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
              onClick: () => q("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        c && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${x}`,
            role: x === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": x,
            children: c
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
                          className: `ovs-import-mode-btn ${W === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": W === "orca-group",
                          onClick: () => he("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${W === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": W === "custom-bots",
                          onClick: () => he("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  W === "orca-group" && Ze.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    m && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ne,
                        onChange: (p) => Le(p.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": m,
                        onClick: () => le((p) => !p),
                        children: m ? "收起其他项目群组" : `展开其他项目群组 (${Ze.length})`
                      }
                    )
                  ] }),
                  W === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${ie === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": ie === "local",
                            onClick: () => O("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${ie === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": ie === "all",
                            onClick: () => O("all"),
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
                        onClick: () => q("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : W === "orca-group" ? ee.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      L.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => he("custom-bots"),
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
                    children: ee.map((p) => {
                      const w = te?.groupId === p.groupId, Z = p.hostLabel ?? (p.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${w ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${p.groupId}`,
                          "aria-pressed": w,
                          onClick: () => ye(p),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: p.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${p.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${p.groupId}`,
                                    children: Z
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
                te && kt(`成员勾选：${te.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: h || !te || Je === 0,
                    onClick: Oe,
                    children: Ct
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                kt("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: h || Je === 0,
                    onClick: Oe,
                    children: Ct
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
                  children: Gt.map((p) => {
                    const w = p.templateId === ve.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${w ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${p.templateId}`,
                        "aria-pressed": w,
                        onClick: () => qe(p.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: p.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              p.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: p.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: p.members.map((Z) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: Z.isDefaultLead ? `★ ${Z.defaultName}` : Z.defaultName }, Z.roleKey)) })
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
                  "aria-expanded": Te,
                  onClick: () => Fe((p) => !p),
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
                            value: Be,
                            onChange: (p) => xe(p.target.value),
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
                            value: et,
                            onChange: (p) => nt(p.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ve.members.map((p) => {
                      const w = Se.includes(p.roleKey), Z = p.roleKey === ue;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${w ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${p.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${p.roleKey}`,
                                checked: w,
                                onChange: () => We(p.roleKey)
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
                                    disabled: !w,
                                    value: re[p.roleKey] ?? p.defaultName,
                                    onChange: (ke) => K((ot) => ({
                                      ...ot,
                                      [p.roleKey]: ke.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !w,
                                    className: `ovs-crown-btn ${Z ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${p.roleKey}`,
                                    onClick: () => Ce(p.roleKey),
                                    children: Z ? "★ 默认" : "☆"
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
                    disabled: h || Se.length === 0,
                    onClick: _e,
                    children: h ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: h,
                    onClick: je,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              D.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            it,
                            " / ",
                            pt
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: D.map((p) => {
                      const w = ts[p.state] ?? ts.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${p.roleKey}`,
                          "data-approval-state": p.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: p.isDefaultLead ? `★ ${p.displayName}` : p.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${w.cls}`, children: w.label })
                          ]
                        },
                        p.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Ee && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": He,
                    onClick: () => $e((p) => !p),
                    children: He ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                He && /* @__PURE__ */ e.jsxs(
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
                          children: Ee
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: De === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": De,
                          onClick: () => {
                            u();
                          },
                          children: De === "copied" ? "已重新复制 ✓" : De === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function bi(t) {
  return Ft[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Wi({
  open: t,
  locale: s,
  pendingPatches: n,
  pendingNeedsMeCards: o,
  activeExecutionPlan: i,
  conflictSessions: l,
  autoApprovePolicy: d,
  conflictAuditLog: h,
  rolledBackAuditIds: g,
  activeComparePatchId: c,
  activeCompareCandidateId: x,
  onClose: v,
  onAcceptPatch: f,
  onRejectPatch: N,
  onToggleComparePatch: _,
  onSelectNeedsMeOption: R,
  onFreeformNeedsMeReply: z,
  onToggleSplitCompareCandidate: P,
  onToggleAutoApprovePolicy: X,
  onRollbackConflictAudit: E
}) {
  if (!t) return null;
  const L = new Set(g), T = [...h].reverse().find(($) => !L.has($.auditId));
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
            children: o.map(($) => {
              const M = $.conflictId ? l.find((q) => q.conflictId === $.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                vs,
                {
                  locale: s,
                  card: $,
                  activePlan: i,
                  conflictSession: M,
                  autoApprovePolicy: d,
                  conflictAuditLog: h,
                  rolledBackAuditIds: g,
                  activeCompareCandidateId: x,
                  onSelectOption: R,
                  onFreeformReply: z,
                  onToggleSplitComparePatch: P,
                  onToggleAutoApprovePolicy: X,
                  onRollbackConflictAudit: E
                },
                $.decisionId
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
                  onClick: () => E(T.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map(($) => {
          const M = bi($.authorBotId), q = c === $.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${$.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: $.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${$.patchId}`,
                      onClick: () => f($.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${q ? "aio-btn-active" : ""}`,
                      onClick: () => _($.patchId),
                      children: q ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => N($.patchId),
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
const xi = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Ui({ project: t, clip: s, queueAvailable: n, ready: o, quote: i, run: l, adopt: d, audition: h, openSettings: g }) {
  const [c, x] = r.useState(!1), [v, f] = r.useState([]), [N, _] = r.useState(""), [R, z] = r.useState(5), [P, X] = r.useState("480p"), [E, L] = r.useState("16:9"), [T, $] = r.useState(!1), [M, q] = r.useState({}), [W, S] = r.useState(), [F, U] = r.useState(!1), [ie, O] = r.useState(), B = t.modelPoolConfig ?? rs, A = r.useMemo(() => os(B.customFalEndpoints).filter((m) => m.modality === "video" && B.enabledModelIds.includes(m.modelId)), [B]), Y = s?.id ?? "new-shot", V = r.useMemo(() => {
    const m = v.filter((ne) => A.some((Le) => Le.modelId === ne)), le = (ne) => M[ne]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: Y,
      prompt: N.trim(),
      endpointIds: (m.length ? m : A.slice(0, 1).map((ne) => ne.modelId)).slice(0, c ? 3 : 1),
      dispatchMode: c ? "multi_model" : "single",
      durationSec: R,
      resolution: P,
      aspectRatio: E,
      audio: T,
      startImageUrl: M.startImageUrl?.trim() || void 0,
      endImageUrl: M.endImageUrl?.trim() || void 0,
      videoUrl: M.videoUrl?.trim() || void 0,
      referenceImageUrls: le("referenceImageUrls"),
      referenceVideoUrls: le("referenceVideoUrls"),
      referenceAudioUrls: le("referenceAudioUrls")
    };
  }, [N, A, v, c, Y, t.id, R, P, E, T, M]);
  r.useEffect(() => {
    if (!n || !o || !i || !V.prompt || !V.endpointIds.length || !V.durationSec || V.durationSec < 2 || V.durationSec > 45) return;
    let m = !0;
    const le = setTimeout(() => {
      i(V).then((ne) => {
        m && S({ request: V, quote: ne });
      }).catch(() => {
        m && S({ request: V, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      m = !1, clearTimeout(le);
    };
  }, [n, o, i, V, t.costLedger, t.budgetGuard]);
  const ae = W?.request === V ? W.quote : void 0, se = ae?.ok ? ae.reservedCostUsd : ae?.estimatedCostUsd, be = t.tracks.filter((m) => m.kind === "take-candidates").flatMap((m) => m.clips.flatMap((le) => le.takes.filter((ne) => ne.mediaRef.metadata?.gatewayProviderId === "fal").map((ne) => ({ carrier: le, take: ne })))), pe = async () => {
    if (!(F || !ae?.ok)) {
      U(!0), O(void 0);
      try {
        O(await l({ ...V, confirmedMaxCostUsd: ae.reservedCostUsd }));
      } catch {
        O({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        U(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    n ? o ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: F, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: c, onChange: (m) => x(m.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: c,
            value: c ? [...V.endpointIds] : V.endpointIds[0] ?? "",
            onChange: (m) => f(Array.from(m.target.selectedOptions, (le) => le.value).slice(0, 3)),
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
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: R, onChange: (m) => z(Number(m.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: P, onChange: (m) => X(Ea.parse(m.target.value)), children: Ea.options.map((m) => /* @__PURE__ */ e.jsx("option", { children: m }, m)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: E, onChange: (m) => L(Ta.parse(m.target.value)), children: Ta.options.map((m) => /* @__PURE__ */ e.jsx("option", { children: m }, m)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: T, onChange: (m) => $(m.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        xi.map(([m, le]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          le,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: M[m] ?? "",
              placeholder: m.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ne) => q({ ...M, [m]: ne.target.value })
            }
          )
        ] }, m))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        se !== void 0 && `预占 $${se.toFixed(2)} · `,
        ae?.ok ? "预算充足" : ae?.messageZh ?? "填写生成参数后显示预算与费用。",
        ae?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void pe(), disabled: !ae?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头直出仅在桌面端可用。当前处于离线演示模式，不会发起外部请求或产生费用。" }),
    (F || ie) && /* @__PURE__ */ e.jsx("p", { role: "status", children: F ? "正在生成并下载候选镜头…" : ie?.messageZh }),
    ie?.lanes?.filter((m) => !m.ok).map((m) => /* @__PURE__ */ e.jsxs("small", { children: [
      m.endpointId,
      "：",
      m.errorMessage ?? "生成失败"
    ] }, m.endpointId)),
    be.map(({ carrier: m, take: le }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: le.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => h(m.id, le.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => d(le.id), children: "采用到主轨 V1" })
    ] }, le.id))
  ] });
}
export {
  Ei as A,
  ln as B,
  Si as D,
  zi as E,
  Ui as F,
  Ai as G,
  wi as I,
  Ti as M,
  Pi as O,
  Wi as P,
  Oi as S,
  Hi as T,
  Ha as W,
  Ci as a,
  Yt as b,
  La as c,
  pn as d,
  ki as e,
  ji as f,
  $i as g,
  _i as h,
  fs as i,
  Di as j,
  Ri as k,
  Fi as l,
  Li as m,
  Bi as n,
  ai as o,
  yi as p,
  qn as q,
  za as r,
  Mi as s,
  Ja as t,
  Ii as u
};
