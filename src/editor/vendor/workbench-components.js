/* Bundled offline from IcestoneTech/video-studio-core@e2f1a92fe432ef5059ad34f1e02f7bcd298fcdab (@ovs/workbench-ui) */
import { a2 as oa, y as ws, E as Ss, a3 as Qt, k as ft, Q as as, I as ea, a4 as Ms, a5 as Is, a6 as _s, a7 as Es, j as Sa, a8 as Tt, a9 as Pt, aa as Ma, ab as Ia, ac as Ts, ad as ss, ae as Fs, af as $s, ag as ns, K as De, N as _a, ah as Ds, e as Rs, d as Ps, ai as As, J as Os, aj as zs, ak as Ls, al as Bs, am as Na, an as Hs, ao as ra, ap as is, aq as Ws, ar as Us, as as Vs, at as os, au as rs, av as Zs, aw as Gs, ax as Ks, ay as qs, az as Gt, H as Ea, m as Ta } from "./core-schema.js";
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
    }) : o), u = l.fadeToBlack ? Fa(s, n, [10, 14, 24, 255]) : (l.toSeed ? t.decodedFrames?.[l.toSeed] : void 0) ?? (l.toSeed && l.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(s, n, {
      frameIndex: t.playhead.value + 8,
      clipSeed: l.toSeed,
      includeChromaPatch: !0
    }) : o), g = t.graph.nodes.find((x) => x.kind === "output"), m = g ? t.graph.edges.find((x) => x.toNodeId === g.id) : void 0;
    if (g && m) {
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
          ...t.graph.edges.filter((v) => v.id !== m.id),
          {
            id: "__tr_e_primary",
            fromNodeId: m.fromNodeId,
            fromPort: m.fromPort,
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
            toPort: m.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: x,
        sourceFrame: d,
        secondarySources: { secondary: u },
        luts: i
      }) : $a(
        {
          graph: x,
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
  ), u = t.tracks.reduce((v, f) => v + f.clips.length, 0);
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
  const g = ja(t, n.localRender), m = n.alphaMode ?? "none", x = n.outputDir ?? ".work/renders";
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
        alphaMode: m,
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
      { label: "Alpha", value: m }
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
  let u = n.overlayAssets;
  if (!u && n.captureOverlayAssets) {
    const v = n.captureOverlayAssets(t, l, { outputDir: d });
    v && typeof v == "object" && !("then" in v && typeof v.then == "function") && (u = v);
  }
  const g = u !== void 0 && Object.keys(u).length > 0, m = o.planFfmpegRender(t, l, {
    outputDir: d,
    alphaMode: n.alphaMode,
    ...n.mediaPathMap ? { mediaPathMap: n.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: u } : {},
    ...n.overlayFpsMap && Object.keys(n.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: n.overlayFpsMap } : {}
  }), x = [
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
    fileName: l.outputFileName,
    mimeType: "text/plain",
    content: x.join(`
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
async function un(t, s, n = {}) {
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
function wt(t, s) {
  return va(t.sourceRange.duration, s).value;
}
function pn(t, s = 15) {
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
function bn(t, s, n) {
  const o = Math.max(0, Math.floor(t)), i = Math.max(1, o), l = Math.max(1, Math.round(s)), d = n >= 4 ? 0.5 : n >= 2 ? 1 : n >= 1 ? 2 : n >= 0.5 ? 3 : 5, u = Math.max(1, Math.round(l * d)), g = [4, 5, 3, 2].find(
    (f) => u >= f && u % f === 0
  ), m = g ?? (u >= 4 ? 4 : Math.max(1, u)), x = [];
  let v = -1;
  for (let f = 0; f <= o; f += u) {
    f !== v && (x.push({
      frame: f,
      pct: Math.min(100, f / i * 100),
      label: Qt(ft(f, s)),
      isMajor: !0
    }), v = f);
    for (let N = 1; N < m; N += 1) {
      const E = g ? f + u / g * N : f + Math.round(u * N / m);
      E <= v || E >= f + u || E > o || (x.push({
        frame: E,
        pct: Math.min(100, E / i * 100),
        label: "",
        isMajor: !1
      }), v = E);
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
    const d = (n >>> 0) % 1e3 / 1e3, u = 0.5 + 0.5 * Math.sin(l / i * Math.PI * 6), g = 0.2 + (0.45 * d + 0.3 * u);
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
  const o = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, s)), l = Math.round(o * n), d = new Float32Array(l), u = Math.round(60 / i * n), g = Math.round(0.025 * n);
  for (let m = 0; m < l; m += u) {
    const x = Math.min(l, m + g);
    for (let v = m; v < x; v += 1) {
      const f = 1 - (v - m) / g, N = (v - m) / n;
      d[v] = 0.85 * f * Math.sin(2 * Math.PI * 120 * N);
    }
  }
  return d;
}
const cs = "ovs.workbench.layout.v1", us = 356, _t = 304, fn = 580, ms = 312, Et = 240, vn = 540, ps = 260, ua = 168, gn = 52, Wt = 8, hs = 42, Nn = 360, yn = 260, jn = 300, bs = {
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
  const o = (s ? Wt : 0) + (n ? Wt : 0), d = (s ? _t : 0) + (n ? Et : hs) + o, u = Math.min(
    Nn,
    Math.max(yn, t - d)
  );
  return t < 480 ? Math.min(u, Math.max(180, Math.floor(t * 0.45))) : u;
}
function ma(t, s, n, o) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, l = Number.isFinite(s) && s > 0 ? s : 900, d = o?.leftHubActive ?? !0, u = o?.rightDrawerOpen ?? !0, g = (d ? Wt : 0) + (u ? Wt : 0), m = Cn(
    i,
    d,
    u
  ), x = Math.max(
    180,
    Math.min(fn, Math.floor(i * 0.45))
  ), v = Math.max(
    180,
    Math.min(vn, Math.floor(i * 0.4))
  );
  let f, N, E, F, O, A;
  if (d && u) {
    const Y = Math.max(
      0,
      Math.floor(i - g - m)
    ), W = Math.min(_t, x), w = Math.min(Et, v);
    f = mt(n.leftHubWidth, W, x), N = mt(
      n.rightDrawerWidth,
      w,
      v
    );
    let T = f + N - Y;
    if (T > 0) {
      const Z = Math.max(0, N - w), L = Math.min(T, Z);
      N -= L, T -= L;
    }
    if (T > 0) {
      const Z = Math.max(0, f - W), L = Math.min(T, Z);
      f -= L, T -= L;
    }
    if (T > 0) {
      const Z = Math.min(T, Math.max(0, N - 160));
      N -= Z, T -= Z;
    }
    if (T > 0) {
      const Z = Math.min(T, Math.max(0, f - 180));
      f -= Z, T -= Z;
    }
    if (T > 0) {
      const Z = Math.min(T, N);
      N -= Z, T -= Z, f = Math.max(0, f - T);
    }
    const J = Math.max(
      0,
      Math.floor(i - N - g - m)
    ), Q = Math.max(
      0,
      Math.floor(i - f - g - m)
    );
    F = Math.max(f, Math.min(x, J)), E = Math.min(_t, F), A = Math.max(N, Math.min(v, Q)), O = Math.min(Et, A);
  } else if (d) {
    const Y = Math.max(
      0,
      Math.floor(
        i - hs - g - m
      )
    );
    F = Math.max(
      Math.min(_t, Y),
      Math.min(x, Y)
    ), E = Math.min(_t, F), f = mt(n.leftHubWidth, E, F), A = v, O = Math.min(Et, A), N = mt(n.rightDrawerWidth, O, A);
  } else if (u) {
    const Y = Math.max(
      0,
      Math.floor(i - g - m)
    );
    A = Math.max(
      Math.min(Et, Y),
      Math.min(v, Y)
    ), O = Math.min(Et, A), N = mt(n.rightDrawerWidth, O, A), F = x, E = Math.min(_t, F), f = mt(n.leftHubWidth, E, F);
  } else
    F = x, E = Math.min(_t, F), f = mt(n.leftHubWidth, E, F), A = v, O = Math.min(Et, A), N = mt(n.rightDrawerWidth, O, A);
  const K = gn + Wt, _ = Math.max(
    0,
    Math.floor(l - K - ua)
  ), z = Math.min(
    jn,
    _
  ), $ = Math.max(
    ua,
    Math.floor(l - K - z)
  ), S = Math.min(ua, $), P = mt(
    n.timelineHeight,
    S,
    $
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: N,
    timelineHeight: P,
    bounds: {
      leftMin: E,
      leftMax: F,
      rightMin: O,
      rightMax: A,
      timelineMin: S,
      timelineMax: $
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
  ), [d, u] = r.useState(() => Wa()), [g, m] = r.useState("none"), [x, v] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const L = () => {
      const H = t.current?.getBoundingClientRect(), U = Wa(), ce = H && Number.isFinite(H.width) && H.width > 0 ? Math.round(H.width) : U.width, be = H && Number.isFinite(H.height) && H.height > 0 ? Math.round(H.height) : U.height;
      u(
        (he) => he.width === ce && he.height === be ? he : { width: ce, height: be }
      );
    };
    L(), window.addEventListener("resize", L);
    let R = null;
    return typeof ResizeObserver < "u" && t.current && (R = new ResizeObserver((ae) => {
      const H = ae[0];
      if (!H) return;
      const { width: U, height: ce } = H.contentRect;
      if (U > 0 && ce > 0) {
        const be = Math.round(U), he = Math.round(ce);
        u(
          (p) => p.width === be && p.height === he ? p : { width: be, height: he }
        );
      }
    }), R.observe(t.current)), () => {
      window.removeEventListener("resize", L), R?.disconnect();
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
  ), { bounds: N, leftHubWidth: E, rightDrawerWidth: F, timelineHeight: O } = f, A = i.trackDensity, K = bs[A], _ = r.useCallback(
    (L) => {
      l((R) => {
        const ae = L(R);
        return wn(ae), ae;
      });
    },
    []
  ), z = r.useCallback(
    (L) => {
      Number.isFinite(L) && _((R) => {
        const ae = ma(
          d.width,
          d.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: o }
        ), H = mt(
          L,
          ae.bounds.leftMin,
          ae.bounds.leftMax
        ), U = n && o && R.rightDrawerWidth > ae.rightDrawerWidth ? ae.rightDrawerWidth : R.rightDrawerWidth;
        return R.leftHubWidth === H && R.rightDrawerWidth === U ? R : { ...R, leftHubWidth: H, rightDrawerWidth: U };
      });
    },
    [d.width, d.height, n, o, _]
  ), $ = r.useCallback(() => {
    z(us);
  }, [z]), S = r.useCallback(
    (L) => {
      Number.isFinite(L) && _((R) => {
        const ae = ma(
          d.width,
          d.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: o }
        ), H = mt(
          L,
          ae.bounds.rightMin,
          ae.bounds.rightMax
        ), U = n && o && R.leftHubWidth > ae.leftHubWidth ? ae.leftHubWidth : R.leftHubWidth;
        return R.rightDrawerWidth === H && R.leftHubWidth === U ? R : { ...R, leftHubWidth: U, rightDrawerWidth: H };
      });
    },
    [d.width, d.height, n, o, _]
  ), P = r.useCallback(() => {
    S(ms);
  }, [S]), Y = r.useCallback(
    (L) => {
      if (!Number.isFinite(L)) return;
      const R = mt(
        L,
        N.timelineMin,
        N.timelineMax
      );
      _(
        (ae) => ae.timelineHeight === R ? ae : { ...ae, timelineHeight: R }
      );
    },
    [N.timelineMin, N.timelineMax, _]
  ), W = r.useCallback(() => {
    const L = mt(
      ps,
      N.timelineMin,
      N.timelineMax
    );
    _((R) => ({ ...R, timelineHeight: L }));
  }, [N.timelineMin, N.timelineMax, _]), w = r.useCallback(
    (L) => {
      xs(L) && _(
        (R) => R.trackDensity === L ? R : { ...R, trackDensity: L }
      );
    },
    [_]
  ), T = r.useCallback(() => {
    m((L) => L === "preview" ? "none" : "preview");
  }, []), J = r.useCallback(() => {
    m((L) => L === "timeline" ? "none" : "timeline");
  }, []), Q = r.useCallback(() => {
    m("none");
  }, []), Z = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${E}px`,
      "--aio-right-drawer-width": `${F}px`,
      "--aio-timeline-height": `${O}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [E, F, O, K]
  );
  return {
    leftHubWidth: E,
    rightDrawerWidth: F,
    timelineHeight: O,
    trackDensity: A,
    trackRowHeight: K,
    bounds: N,
    expandedZone: g,
    isResizing: x,
    layoutStyle: Z,
    setLeftHubWidth: z,
    resetLeftHubWidth: $,
    setRightDrawerWidth: S,
    resetRightDrawerWidth: P,
    setTimelineHeight: Y,
    resetTimelineHeight: W,
    setTrackDensity: w,
    toggleExpandPreview: T,
    toggleExpandTimeline: J,
    restoreExpandedZone: Q,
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
  stepPx: u = Sn,
  title: g,
  onResizeStart: m,
  onResize: x,
  onResizeEnd: v,
  onReset: f
}) {
  const [N, E] = r.useState(!1), F = r.useRef(null), O = r.useRef(null), A = r.useRef({
    min: i,
    max: l,
    reverseDelta: d,
    orientation: s,
    onResize: x,
    onResizeEnd: v
  });
  A.current = {
    min: i,
    max: l,
    reverseDelta: d,
    orientation: s,
    onResize: x,
    onResizeEnd: v
  };
  const K = r.useCallback(() => {
    const $ = F.current;
    if ($) {
      if (F.current = null, O.current = null, $.cleanup(), $.captureElement && typeof $.captureElement.releasePointerCapture == "function")
        try {
          $.captureElement.releasePointerCapture($.pointerId);
        } catch {
        }
      E(!1), A.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    K();
  }, [K]);
  const _ = ($) => {
    if (typeof $.button == "number" && $.button !== 0) return;
    $.preventDefault(), $.stopPropagation(), K();
    const S = $.currentTarget, P = $.pointerId;
    if (O.current = P, typeof S.setPointerCapture == "function")
      try {
        S.setPointerCapture(P);
      } catch {
      }
    const Y = s === "vertical" ? $.clientX : $.clientY, W = o, w = (J) => {
      const Q = J;
      if (O.current !== null && typeof Q.pointerId == "number" && Q.pointerId !== O.current)
        return;
      const Z = A.current, L = Z.orientation === "vertical" ? Q.clientX : Q.clientY;
      if (!Number.isFinite(L)) return;
      const R = L - Y, ae = Z.reverseDelta ? -R : R, H = Math.max(
        Z.min,
        Math.min(Math.max(Z.min, Z.max), Math.round(W + ae))
      );
      Z.onResize(H);
    }, T = (J) => {
      J.type !== "blur" && O.current !== null && typeof J.pointerId == "number" && J.pointerId !== O.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T), window.addEventListener("blur", T)), F.current = {
      startPos: Y,
      startValue: W,
      pointerId: $.pointerId,
      captureElement: S,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), window.removeEventListener("blur", T));
      }
    }, E(!0), m?.();
  }, z = ($) => {
    let S = 0;
    if (s === "vertical" ? $.key === "ArrowRight" ? S = 1 : $.key === "ArrowLeft" && (S = -1) : $.key === "ArrowDown" ? S = 1 : $.key === "ArrowUp" && (S = -1), S === 0) return;
    $.preventDefault();
    const P = (d ? -S : S) * u, Y = Math.max(
      i,
      Math.min(Math.max(i, l), Math.round(o + P))
    );
    x(Y);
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
      onPointerDown: _,
      onKeyDown: z,
      onDoubleClick: ($) => {
        $.preventDefault(), $.stopPropagation(), f();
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
  orcaConnection: u,
  orcaHostProbe: g,
  activeBotCount: m,
  pendingProposalCount: x,
  pendingNeedsMeCount: v = 0,
  githubBinding: f,
  orcaPopoverOpen: N,
  githubPopoverOpen: E,
  systemPopoverOpen: F,
  onRenameProject: O,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: _,
  onTogglePluginProposals: z,
  onOpenExportModal: $,
  onToggleLocale: S,
  onToggleSystemPopover: P
}) {
  const [Y, W] = r.useState(!1), [w, T] = r.useState(t), J = () => {
    W(!1);
    const ae = w.trim();
    ae && ae !== t ? O(ae) : T(t);
  }, Q = Mn(g, u), Z = In(
    s,
    g,
    u,
    m,
    x,
    v
  ), L = _n(s, f), R = x + v;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": n,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          Y ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: w,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ae) => T(ae.target.value),
              onBlur: J,
              onKeyDown: (ae) => {
                ae.key === "Enter" && J(), ae.key === "Escape" && (T(t), W(!1));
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
                T(t), W(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Q}`, "aria-hidden": "true" }),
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
              onClick: z,
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${R})` : `Proposals / Needs Me (${R})` })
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
              onClick: _,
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
              onClick: $,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${F ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": F,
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
              onClick: A,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Q}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: Z })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${E ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": E,
              "aria-haspopup": "dialog",
              onClick: K,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${L.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: L.label })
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
              onClick: $,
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
              onClick: S,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${F ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": F,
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
        const u = s.relativeOffset?.x ?? 0.5, g = s.relativeOffset?.y ?? 0.5, m = d.left - l.left + d.width * u, x = d.top - l.top + d.height * g, v = Math.max(24, l.width - 320), f = Math.max(24, l.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(v, m))),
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
  ), [d, u] = r.useState(0), g = o ?? i;
  r.useEffect(() => {
    if (o !== void 0 || t.length === 0) return;
    l(Date.now());
    const x = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(x);
  }, [o, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const x = () => u((f) => f + 1);
    window.addEventListener("resize", x);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(x) : null;
    return () => {
      window.removeEventListener("resize", x), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [t, n]);
  const m = r.useMemo(
    () => t.filter((x) => fs(x, g)).map((x, v) => ({
      bot: x,
      point: Fn(s?.current, x, v)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, g, s, d]
  );
  return n || m.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: m.map(({ bot: x, point: v }) => /* @__PURE__ */ e.jsxs(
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
  const n = Math.max(1, wt(t, s)), i = Math.max(0, t.sourceRange.startTime.value) + n;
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
  botPresence: u,
  botActions: g,
  canUndo: m = !1,
  canRedo: x = !1,
  lastTimelineError: v = null,
  nowMs: f,
  onSelectClip: N,
  onScrubPlayhead: E,
  onSplitAtPlayhead: F,
  onSplitClipAtFrame: O,
  onMoveClip: A,
  onTrimClip: K,
  onRippleDeleteClip: _,
  onCloseTrackGaps: z,
  onSnapCutsToBeats: $,
  onToggleTrackSolo: S,
  onToggleTrackMute: P,
  onToggleTrackLock: Y,
  onAddVideoTrack: W,
  onAddAudioTrack: w,
  onInsertMediaClip: T,
  onUpsertSubtitleCue: J,
  onUndo: Q,
  onRedo: Z,
  onBeginTimelineTransaction: L,
  onEndTimelineTransaction: R,
  trackDensity: ae,
  onChangeTrackDensity: H,
  isExpanded: U = !1,
  onToggleExpand: ce
}) {
  const [be, he] = r.useState("select"), [p, re] = r.useState(!0), [ne, Le] = r.useState(1), [Xe, Be] = r.useState("standard"), ve = ae ?? Xe, Oe = r.useCallback(
    (a) => {
      H ? H(a) : Be(a);
    },
    [H]
  ), ge = r.useCallback((a) => {
    if (!Number.isFinite(a)) return 1;
    const b = Math.max(Dt, Math.min(Rt, a)), j = Math.round(b / Bt) * Bt, k = Math.max(Dt, Math.min(Rt, j));
    return Number(k.toFixed(2));
  }, []), [at, Ye] = r.useState(!1), [_e, B] = r.useState(null), [oe, X] = r.useState(
    null
  ), [ue, Se] = r.useState(null), [Fe, Ee] = r.useState(null), [Ue, me] = r.useState(null), [nt, ot] = r.useState(
    () => f ?? Date.now()
  ), $e = r.useRef(null), ye = r.useRef(null), Re = r.useRef(null), Qe = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ve = r.useRef(null), He = r.useRef(null), Ze = r.useRef(null);
  Ze.current = ue;
  const Te = r.useRef(null);
  Te.current = Fe;
  const y = r.useRef(
    Rn()
  ), ee = r.useRef(null), te = r.useRef(null), xe = f ?? nt;
  r.useEffect(() => {
    if (f !== void 0 || u.length === 0) return;
    ot(Date.now());
    const a = setInterval(() => {
      ot(Date.now());
    }, 1e3);
    return () => clearInterval(a);
  }, [f, u]), r.useEffect(() => () => {
    ee.current?.dispose(), ee.current = null, Ve.current && clearTimeout(Ve.current), He.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(He.current);
  }, []);
  const Me = r.useCallback((a) => {
    me(a), Ve.current && clearTimeout(Ve.current), Ve.current = setTimeout(() => {
      me(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!v) {
      te.current = null;
      return;
    }
    v !== te.current && (te.current = v, Me(v));
  }, [v, Me]);
  const se = o.settings.fps, it = pn(o, 15), ke = ne < 1 ? Math.max(it, Math.round(it / ne)) : it, et = r.useMemo(
    () => i.reduce((a, b) => a + b.clips.length, 0),
    [i]
  ) === 0, tt = r.useMemo(
    () => An(i, n),
    [i, n]
  ), Je = r.useMemo(() => hn(o), [o]), st = r.useMemo(
    () => Je.filter((a) => a.isDownbeat).map((a) => a.frame),
    [Je]
  ), Ke = r.useMemo(
    () => _s(o),
    [o]
  ), C = r.useMemo(
    () => bn(ke, se, ne),
    [ke, se, ne]
  ), G = Math.min(
    100,
    Math.max(0, l.value / Math.max(1, ke) * 100)
  );
  Qe.current = { zoom: ne, displayTotalFrames: ke, playheadPct: G };
  const le = r.useCallback(
    (a, b) => {
      const j = a.getBoundingClientRect(), k = $e.current?.getBoundingClientRect() ?? null, q = a.scrollLeft, ie = a.clientWidth > 0 ? a.clientWidth : j.width, I = k && k.width > 0 ? Math.max(0, k.left - j.left + q) : Dn, Ne = k && k.width > 0 ? k.width : a.scrollWidth > I ? a.scrollWidth - I : ie > I ? Math.max(
        1,
        (b > 1 ? ie * b : ie) - I
      ) : 0, Ge = a.scrollWidth > ie ? a.scrollWidth - ie : b > 1 && ie > 0 ? Math.max(0, Math.round(ie * b) - ie) : 0;
      return {
        scrollRect: j,
        rulerRect: k,
        oldScrollLeft: q,
        viewportWidth: ie,
        gutterWidth: I,
        trackWidth: Ne,
        maxScrollLeft: Ge
      };
    },
    []
  ), pe = r.useCallback(
    (a) => {
      const b = ye.current;
      if (!b) return;
      const j = Qe.current, k = le(b, j.zoom);
      if (k.trackWidth <= 0) return;
      let q;
      if (typeof a == "number" && Number.isFinite(a))
        q = a;
      else {
        const Ge = k.scrollRect.left + k.gutterWidth - k.oldScrollLeft + j.playheadPct / 100 * k.trackWidth, dt = k.scrollRect.left + k.gutterWidth, vt = k.scrollRect.left + k.viewportWidth;
        Ge >= dt && Ge <= vt ? q = Ge : q = dt + Math.max(0, vt - dt) / 2;
      }
      const ie = q - k.scrollRect.left - k.gutterWidth, Ne = (k.oldScrollLeft + ie) / k.trackWidth * Math.max(1, j.displayTotalFrames);
      Re.current = {
        anchorFrame: Ne,
        anchorViewportOffset: ie,
        gutterWidth: k.gutterWidth
      };
    },
    [le]
  ), Ie = r.useCallback(
    (a, b) => {
      Re.current || pe(b), Le((j) => {
        const k = typeof a == "function" ? a(j) : a;
        return ge(k);
      });
    },
    [pe, ge]
  );
  r.useLayoutEffect(() => {
    const a = Re.current;
    if (!a) return;
    Re.current = null;
    const b = ye.current;
    if (!b) return;
    const j = le(b, ne);
    if (j.trackWidth <= 0) return;
    const q = a.anchorFrame / Math.max(1, ke) * j.trackWidth - a.anchorViewportOffset, ie = Math.max(
      0,
      Math.min(j.maxScrollLeft, Math.round(q))
    );
    b.scrollLeft = ie;
  }, [ne, ke, le]), r.useEffect(() => {
    const a = ye.current;
    if (!a) return;
    const b = (j) => {
      if (!(j.ctrlKey || j.metaKey)) return;
      j.preventDefault();
      const k = j.deltaY < 0, q = k ? 1.2 : 1 / 1.2;
      Ie((ie) => {
        let I = ge(ie * q);
        return k && I <= ie && ie < Rt ? I = ge(ie + Bt) : !k && I >= ie && ie > Dt && (I = ge(ie - Bt)), I;
      }, j.clientX);
    };
    return a.addEventListener("wheel", b, { passive: !1 }), () => {
      a.removeEventListener("wheel", b);
    };
  }, [ge, Ie]);
  const ze = r.useCallback(
    (a) => {
      const b = a && a > 0 ? a : $e.current?.getBoundingClientRect().width || 960, j = Math.max(1, ke / Math.max(1, se));
      return Math.max(10, b / j);
    },
    [ke, se]
  ), Pe = r.useCallback(
    (a) => {
      const b = [];
      for (const j of i)
        for (const k of j.clips) {
          if (a && k.id === a) continue;
          const q = k.timelineStart.value, ie = q + wt(k, se);
          b.push(q, ie);
        }
      return b;
    },
    [i, se]
  ), we = r.useCallback(
    (a, b) => Es({
      rawFrame: a,
      snappingEnabled: p,
      snapTolerancePx: $n,
      zoomPxPerSec: ze(b?.laneWidthPx),
      fps: se,
      playheadFrame: b?.excludePlayhead ? -1 : l.value,
      clipEdgeFrames: Pe(b?.excludeClipId),
      downbeatFrames: st
    }),
    [
      p,
      ze,
      se,
      l.value,
      Pe,
      st
    ]
  ), We = r.useCallback(
    (a) => a ? i.find((b) => b.clips.some((j) => j.id === a)) ?? null : null,
    [i]
  ), c = r.useCallback(
    (a) => {
      if (!a || !a.locked) return !1;
      const j = tt.get(a.id)?.shortLabel ?? a.name;
      return Me(
        n === "zh-CN" ? `「${j}」轨道已锁定，请先解锁后再编辑` : `Track "${j}" is locked. Unlock it before editing.`
      ), !0;
    },
    [tt, Me, n]
  ), D = r.useCallback(() => {
    if (!d) return;
    const a = We(d);
    c(a) || F(d);
  }, [d, We, c, F]), rt = r.useCallback(() => {
    if (!d || !_) return;
    const a = We(d);
    c(a) || (_(d), Me(
      n === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    d,
    _,
    We,
    c,
    Me,
    n
  ]), St = r.useCallback(() => {
    const a = We(d), b = a && a.kind === "video" ? a : i.find((j) => j.kind === "video") ?? i[0];
    b && (c(b) || z(b.id));
  }, [d, We, i, c, z]);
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
          b.preventDefault(), he("select"), B(null);
          return;
        }
        if (j === "b") {
          b.preventDefault(), he("blade");
          return;
        }
        if (j === "n") {
          b.preventDefault(), re((k) => !k);
          return;
        }
        (b.key === "Delete" || b.key === "Backspace") && d && _ && (b.preventDefault(), rt());
      }
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [
    D,
    rt,
    d,
    _
  ]);
  const bt = r.useCallback(
    (a, b) => {
      const j = Math.max(1, b.width), k = Math.min(1, Math.max(0, (a - b.left) / j)), q = Math.min(it, Math.round(k * ke)), ie = we(q, {
        excludePlayhead: !0,
        laneWidthPx: j
      });
      X(ie.guideFrame), E(ft(ie.frame, se));
    },
    [it, ke, we, E, se]
  ), Ft = (a) => {
    if (a.button !== 0) return;
    const b = $e.current;
    if (!b) return;
    a.preventDefault(), ee.current?.dispose(), ee.current = null;
    let j = null;
    const k = () => {
      He.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(He.current), He.current = null), j = null;
    }, q = () => {
      He.current = null, !(j === null || !$e.current) && (bt(j, $e.current.getBoundingClientRect()), j = null);
    }, ie = Ua({
      windowTarget: window,
      captureTarget: a.currentTarget,
      onBeginTransaction: L,
      onEndTransaction: () => {
        ee.current = null, R?.();
      },
      onMove: (I) => {
        j = I.clientX, typeof requestAnimationFrame == "function" ? He.current === null && (He.current = requestAnimationFrame(q)) : q();
      },
      onCommit: () => {
        const I = j;
        k(), I !== null && $e.current && bt(I, $e.current.getBoundingClientRect()), X(null);
      },
      onAbort: () => {
        k(), X(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    ee.current = ie;
    try {
      const I = b.getBoundingClientRect();
      bt(a.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), ie.dispose();
    }
  }, jt = (a, b, j, k) => {
    if (a.button !== 0 || be === "blade" && b === "move" || (a.stopPropagation(), c(j))) return;
    ee.current?.dispose(), ee.current = null;
    const ie = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, ie?.width ?? 960), Ne = k.timelineStart.value, Ge = Math.max(1, wt(k, se)), dt = Ne + Ge, vt = Math.max(0, k.sourceRange.startTime.value), zt = zn(k, se);
    let Nt = 0, fe;
    if (j.kind === "video" || j.kind === "subtitle")
      for (const Ce of j.clips) {
        if (Ce.id === k.id) continue;
        const de = Ce.timelineStart.value, Mt = de + wt(Ce, se);
        Mt <= Ne && Mt > Nt && (Nt = Mt), de >= dt && (fe === void 0 || de < fe) && (fe = de);
      }
    N(k.id);
    const qe = {
      kind: b,
      clipId: k.id,
      sourceTrackId: j.id,
      sourceTrackKind: j.kind,
      startClientX: a.clientX,
      origStartFrame: Ne,
      origDurationFrames: Ge,
      origSourceInFrame: vt,
      mediaDurationFrames: zt,
      minNeighborStartFrame: Nt,
      maxNeighborEndFrame: fe,
      laneWidthPx: I,
      currentStartFrame: Ne,
      currentDurationFrames: Ge,
      targetTrackId: j.id,
      targetTrackKind: j.kind,
      deltaFrames: 0
    };
    Se(qe), Ze.current = qe;
    const Ae = (Ce) => {
      const de = Ze.current;
      if (!de) return;
      const Mt = Ce.clientX - de.startClientX, na = Math.round(Mt / de.laneWidthPx * ke);
      if (de.kind === "move") {
        const It = Math.max(0, de.origStartFrame + na), kt = we(It, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        });
        X(kt.guideFrame);
        let xt = de.targetTrackId, gt = de.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const js = document.elementsFromPoint(
            Ce.clientX,
            Ce.clientY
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
          ...de,
          currentStartFrame: kt.frame,
          targetTrackId: xt,
          targetTrackKind: gt,
          deltaFrames: kt.frame - de.origStartFrame
        };
        Ze.current = Lt, Se(Lt);
      } else if (de.kind === "trim-in") {
        const It = de.origStartFrame + na, kt = we(It, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        }), xt = Ia({
          edge: "in",
          currentStartFrame: de.origStartFrame,
          currentEndFrame: de.origStartFrame + de.origDurationFrames,
          currentSourceInFrame: de.origSourceInFrame,
          currentSourceOutFrame: de.origSourceInFrame + de.origDurationFrames,
          mediaDurationFrames: de.mediaDurationFrames,
          requestedFrame: kt.frame,
          fps: se,
          minStartFrame: de.minNeighborStartFrame
        });
        X(kt.snapped ? xt.clampedFrame : null);
        const gt = {
          ...de,
          currentStartFrame: xt.nextStartFrame,
          currentDurationFrames: xt.nextEndFrame - xt.nextStartFrame,
          deltaFrames: xt.nextStartFrame - de.origStartFrame
        };
        Ze.current = gt, Se(gt);
      } else {
        const It = de.origStartFrame + de.origDurationFrames, kt = It + na, xt = we(kt, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        }), gt = Ia({
          edge: "out",
          currentStartFrame: de.origStartFrame,
          currentEndFrame: It,
          currentSourceInFrame: de.origSourceInFrame,
          currentSourceOutFrame: de.origSourceInFrame + de.origDurationFrames,
          mediaDurationFrames: de.mediaDurationFrames,
          requestedFrame: xt.frame,
          fps: se,
          maxEndFrame: de.maxNeighborEndFrame
        });
        X(xt.snapped ? gt.clampedFrame : null);
        const Lt = {
          ...de,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextEndFrame - It
        };
        Ze.current = Lt, Se(Lt);
      }
    }, pt = Ua({
      windowTarget: window,
      captureTarget: a.currentTarget,
      onBeginTransaction: L,
      onEndTransaction: () => {
        ee.current = null, R?.();
      },
      onMove: Ae,
      onAbort: () => {
        Ze.current = null, Se(null), X(null);
      },
      onCommit: () => {
        const Ce = Ze.current;
        if (Ze.current = null, Se(null), X(null), !!Ce)
          if (Ce.kind === "move") {
            const de = i.find(
              (Mt) => Mt.id === Ce.targetTrackId
            );
            de && de.kind !== Ce.sourceTrackKind ? Me(
              n === "zh-CN" ? `「${Va(Ce.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${Ce.sourceTrackKind} clip onto ${de.kind} track`
            ) : de && de.locked ? c(de) : A && (Ce.currentStartFrame !== Ce.origStartFrame || Ce.targetTrackId !== Ce.sourceTrackId) && A(
              Ce.clipId,
              Ce.targetTrackId,
              ft(Ce.currentStartFrame, se)
            );
          } else Ce.kind === "trim-in" && K ? Ce.deltaFrames !== 0 && K(
            Ce.clipId,
            "in",
            ft(Ce.deltaFrames, se)
          ) : Ce.kind === "trim-out" && K && Ce.deltaFrames !== 0 && K(
            Ce.clipId,
            "out",
            ft(Ce.deltaFrames, se)
          );
      },
      onCommitError: (Ce) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", Ce), Me(
          n === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ee.current = pt;
  }, h = (a, b) => {
    const j = b.timelineStart.value, k = Math.max(1, wt(b, se)), q = j + k, I = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let Ne;
    if (I && I.width > 0) {
      const vt = Math.min(
        1,
        Math.max(0, (a.clientX - I.left) / I.width)
      );
      Ne = Math.round(vt * ke);
    } else
      Ne = Math.round(j + k / 2);
    const Ge = we(Ne, {
      excludeClipId: b.id,
      laneWidthPx: I?.width
    }), dt = Ma(se);
    return k >= dt * 2 ? Math.min(q - dt, Math.max(j + dt, Ge.frame)) : Math.min(q - 1, Math.max(j + 1, Ge.frame));
  }, M = (a, b, j) => {
    if (be === "blade") {
      if (a.stopPropagation(), c(b)) return;
      const k = j.timelineStart.value, q = Math.max(1, wt(j, se)), ie = k + q, I = Ma(se), Ne = _e && _e.clipId === j.id ? _e.frame : h(a, j);
      if (q < I * 2 || Ne - k < I || ie - Ne < I) {
        Me(
          n === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), B(null);
        return;
      }
      O ? O(j.id, Ne) : (E(ft(Ne, se)), F(j.id)), B(null);
      return;
    }
    N(j.id);
  }, V = (a, b, j) => {
    if (!T) return;
    const k = a.kind === "audio" ? "audio" : "video", q = b ? i.find((I) => I.id === b) : (() => {
      const I = i.filter((Ge) => Ge.kind === k);
      return I.find((Ge) => !Ge.locked) ?? I[0];
    })();
    if (!q) return;
    if (q.kind !== k) {
      Me(
        n === "zh-CN" ? `「${a.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Va(q.kind)}」轨道` : `Incompatible track kind for ${a.label}`
      );
      return;
    }
    if (c(q)) return;
    T(q.id, {
      mediaAssetId: a.mediaAssetId,
      label: a.label,
      kind: a.kind,
      atFrame: j ?? l.value,
      durationFrames: Math.min(a.durationFrames, Math.round(se * 4)),
      mode: "insert"
    });
    const ie = tt.get(q.id);
    Me(
      n === "zh-CN" ? `已将素材插入到 ${ie?.shortLabel ?? q.name}` : `Inserted media onto ${ie?.shortLabel ?? q.name}`
    );
  }, je = (a, b) => {
    a.preventDefault();
    const j = a.dataTransfer?.getData("application/x-ovs-media");
    if (j)
      try {
        const k = JSON.parse(j), q = a.currentTarget.getBoundingClientRect(), ie = q.width > 0 ? Math.min(1, Math.max(0, (a.clientX - q.left) / q.width)) : 0, I = Math.round(ie * ke);
        V(k, b.id, I);
      } catch {
      }
  }, lt = r.useCallback(() => {
    const a = Te.current;
    if (!a || !J) {
      Te.current = null, Ee(null);
      return;
    }
    const b = a.text.trim();
    if (!b) {
      Te.current = null, Ee(null);
      return;
    }
    const j = Math.max(0, Math.round(a.startFrame)), k = Math.max(j + 1, Math.round(a.endFrame));
    Te.current = null, Ee(null), J(a.trackId, a.clipId, {
      id: a.cueId,
      range: Sa(
        ft(j, se),
        ft(k - j, se)
      ),
      text: b
    });
  }, [J, se]), $t = r.useCallback(() => {
    Te.current = null, Ee(null);
  }, []), Ut = (a) => {
    if (c(a) || !J) return;
    const b = a.clips[0];
    if (!b) return;
    const j = Math.max(0, l.value), k = Math.max(12, Math.round(se * 2)), q = `cue_custom_${Date.now().toString(36).slice(-5)}`, ie = {
      id: q,
      range: Sa(
        ft(j, se),
        ft(k, se)
      ),
      text: n === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    J(a.id, b.id, ie), y.current.open();
    const I = {
      trackId: a.id,
      clipId: b.id,
      cueId: q,
      text: ie.text,
      startFrame: j,
      endFrame: j + k
    };
    Te.current = I, Ee(I);
  }, Vt = u.filter(
    (a) => fs(a, xe)
  ), Ct = g.slice(-3).reverse(), Zt = Ct.length > 0 ? Ct.map((a) => ({
    id: a.id,
    name: Tt[a.role].displayNameZh,
    color: Tt[a.role].colorHex,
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
        children: b.map((k, q) => {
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
      className: `aio-timeline-dock ${be === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": be,
      "data-snapping-enabled": p ? "true" : "false",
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
              Ue && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ue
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
                    he("select"), B(null);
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
                  onClick: () => he("blade"),
                  children: n === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${p ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": p,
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
                disabled: et || !d || !_,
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
                onClick: $,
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
                disabled: !m || !Q,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => Q?.(),
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !x || !Z,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Z?.(),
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
                max: it,
                step: 1,
                value: l.value,
                onChange: (a) => E(ft(Number(a.target.value), se))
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
                    onClick: () => Oe(a.id),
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
                  onClick: () => Ie((a) => Ba(a, "out")),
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
                  onChange: (a) => Ie(Number(a.target.value))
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
                  onClick: () => Ie((a) => Ba(a, "in")),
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
                className: `btn btn-secondary btn-compact ${U ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": U,
                title: U ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ce?.(),
                children: U ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        at && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: n === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ke.map((a) => {
            const b = Pt(a.label), j = (a.durationFrames / Math.max(1, se)).toFixed(1);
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
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: ye, children: /* @__PURE__ */ e.jsxs(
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
                      disabled: !w,
                      onClick: () => w?.(),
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
                    "aria-valuemax": it,
                    "aria-valuenow": l.value,
                    tabIndex: 0,
                    onPointerDown: Ft,
                    children: [
                      C.map((a) => /* @__PURE__ */ e.jsx(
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
                            left: `${Math.min(100, oe / Math.max(1, ke) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${G}%` },
                          title: Qt(l)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((a) => {
                const b = tt.get(a.id), j = b?.anchor ?? `track:${a.id}`, k = b?.shortLabel ?? a.name, q = At(j), ie = ue !== null && ue.kind === "move" && ue.targetTrackId === a.id && ue.sourceTrackId !== a.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${a.locked ? "aio-track-locked" : ""} ${ie ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${a.id}`,
                    "data-track-id": a.id,
                    "data-track-kind": a.kind,
                    "data-track-locked": a.locked ? "true" : "false",
                    "data-ovs-target": j,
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
                              "data-testid": `track-bot-highlight-${j}`,
                              style: { background: q.colorHex },
                              children: q.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          a.kind === "subtitle" && J && /* @__PURE__ */ e.jsx(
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
                              onClick: () => S?.(a.id),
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
                              onClick: () => Y(a.id),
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
                          onDrop: (I) => je(I, a),
                          onMouseLeave: () => {
                            _e?.trackId === a.id && B(null);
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
                              const Ne = Math.min(
                                100,
                                I.frame / Math.max(1, ke) * 100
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
                            oe !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, oe / Math.max(1, ke) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            _e && _e.trackId === a.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, _e.frame / Math.max(1, ke) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${G}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            a.kind === "subtitle" ? a.clips.flatMap(
                              (I) => I.subtitleCues.map((Ne) => {
                                const Ge = Ne.range.startTime.value, dt = Math.max(1, Ne.range.duration.value), vt = Ge / Math.max(1, ke) * 100, zt = Math.max(
                                  8,
                                  dt / Math.max(1, ke) * 100
                                ), Nt = Fe !== null && Fe.cueId === Ne.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Nt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${Ne.id}`,
                                    style: {
                                      left: `${vt}%`,
                                      width: `${zt}%`,
                                      opacity: a.muted ? 0.45 : 1
                                    },
                                    onClick: () => N(I.id),
                                    onDoubleClick: (fe) => {
                                      if (fe.stopPropagation(), c(a)) return;
                                      y.current.open();
                                      const qe = {
                                        trackId: a.id,
                                        clipId: I.id,
                                        cueId: Ne.id,
                                        text: Ne.text,
                                        startFrame: Ge,
                                        endFrame: Ge + dt
                                      };
                                      Te.current = qe, Ee(qe);
                                    },
                                    children: Nt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (fe) => fe.stopPropagation(),
                                        onPointerDown: (fe) => fe.stopPropagation(),
                                        onBlur: (fe) => {
                                          const qe = fe.relatedTarget, Ae = !!(qe && fe.currentTarget.contains(qe));
                                          y.current.handleBlur(
                                            Ae,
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
                                              value: Fe.text,
                                              onChange: (fe) => {
                                                const qe = fe.target.value;
                                                Ee((Ae) => {
                                                  const pt = Ae ? { ...Ae, text: qe } : null;
                                                  return Te.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), y.current.handleKeyDown(
                                                  fe.key,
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
                                              value: Fe.startFrame,
                                              onChange: (fe) => {
                                                const qe = Number(fe.target.value);
                                                Ee((Ae) => {
                                                  const pt = Ae ? { ...Ae, startFrame: qe } : null;
                                                  return Te.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), y.current.handleKeyDown(
                                                  fe.key,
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
                                              value: Fe.endFrame,
                                              onChange: (fe) => {
                                                const qe = Number(fe.target.value);
                                                Ee((Ae) => {
                                                  const pt = Ae ? { ...Ae, endFrame: qe } : null;
                                                  return Te.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), y.current.handleKeyDown(
                                                  fe.key,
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
                                                y.current.handleExplicitSave(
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
                                        children: Ne.text
                                      }
                                    )
                                  },
                                  Ne.id
                                );
                              })
                            ) : a.clips.map((I) => {
                              const Ne = ue?.clipId === I.id, Ge = Ne ? ue.currentStartFrame : I.timelineStart.value, dt = Ne ? ue.currentDurationFrames : Math.max(1, wt(I, se)), vt = Ge / Math.max(1, ke) * 100, zt = Math.max(
                                4,
                                dt / Math.max(1, ke) * 100
                              ), Nt = I.id === d, fe = `clip:${I.id}`, qe = At(fe);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Nt,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Ge,
                                  "data-clip-duration-frames": dt,
                                  "data-ovs-target": fe,
                                  className: `timeline-clip ${On(a.kind)} ${Nt ? "clip-selected" : ""} ${Ne ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${vt}%`,
                                    width: `${zt}%`,
                                    opacity: a.muted ? 0.45 : 1,
                                    ...qe ? {
                                      borderColor: qe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${qe.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Ae) => jt(Ae, "move", a, I),
                                  onMouseMove: (Ae) => {
                                    if (be !== "blade" || a.locked) return;
                                    const pt = h(Ae, I);
                                    B({
                                      trackId: a.id,
                                      clipId: I.id,
                                      frame: pt
                                    });
                                  },
                                  onClick: (Ae) => M(Ae, a, I),
                                  onKeyDown: (Ae) => {
                                    (Ae.key === "Enter" || Ae.key === " ") && (Ae.preventDefault(), N(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Ae) => jt(Ae, "trim-in", a, I)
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
                                    Ne && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Ln(ue.deltaFrames, se)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Ae) => jt(Ae, "trim-out", a, I)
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
  activeCompareCandidateId: u,
  onSelectOption: g,
  onFreeformReply: m,
  onToggleSplitComparePatch: x,
  onToggleAutoApprovePolicy: v,
  onRollbackConflictAudit: f
}) {
  const [N, E] = r.useState(""), [F, O] = r.useState({}), A = Bn[s.triggerKind], K = i ?? Ts, _ = [...s.options].sort((w, T) => w.recommended && !T.recommended ? -1 : !w.recommended && T.recommended ? 1 : 0), z = n ? Math.round(
    n.steps.reduce((w, T) => {
      const J = F[T.stepId], Q = J?.enabledByUser ?? T.enabledByUser, Z = !!J?.downgradeToLocal;
      return !Q || Z || T.routeTier !== "external_paid_hero" ? w : w + T.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (w) => {
    w.preventDefault();
    const T = N.trim();
    T && (m(s, T), E(""));
  }, S = o?.candidates[0] ?? null, P = Pt(s.pausedNodeId), Y = new Set(d), W = (l ?? []).filter(
    (w) => !Y.has(w.auditId)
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
                    (z ?? n.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  n.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: n.steps.map((w) => {
                const T = F[w.stepId], J = T?.enabledByUser ?? w.enabledByUser, Q = !!T?.downgradeToLocal, Z = Hn(w, Q);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${J ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": Q ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: J,
                            onChange: (L) => O((R) => ({
                              ...R,
                              [w.stepId]: {
                                ...R[w.stepId],
                                enabledByUser: L.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${Z.cls}`, children: Z.label }),
                        w.routeTier === "external_paid_hero" && !Q && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => O((L) => ({
                              ...L,
                              [w.stepId]: {
                                ...L[w.stepId],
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
                /* @__PURE__ */ e.jsx("ul", { children: o.failingQcItemsZh.map((w) => /* @__PURE__ */ e.jsx("li", { children: w }, w)) })
              ] }),
              S && o.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    S.score.weightedTotal,
                    " 分"
                  ] }),
                  x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${u === S.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => x(
                        S.candidateId,
                        S.patchPayload
                      ),
                      children: u === S.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: S.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: S.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: S.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: S.score.narrativeIntegrityScore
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: o.candidates.map((w, T) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      T + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((J) => Pt(J)).join(" + "),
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
                        checked: K.mode === "authorized_bot_auto",
                        onChange: (w) => v(w.target.checked)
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
              W.length > 0 && f && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: W.slice(-2).map((w, T) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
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
                    onClick: () => f(w.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, w.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: s.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: _.map((w) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${w.optionId}`,
            "data-action-type": w.actionType,
            onClick: () => g(s, w, F),
            children: w.labelZh
          },
          w.optionId
        )) }),
        s.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: $, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${s.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: N,
              onChange: (w) => E(w.target.value)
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
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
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
  guardrailMessage: u,
  permissionMode: g = "ask_before_generating",
  budgetGuard: m = ns,
  costLedger: x = [],
  activeExecutionPlan: v = null,
  pendingNeedsMeCards: f = [],
  conflictSessions: N = [],
  autoApprovePolicy: E,
  conflictAuditLog: F = [],
  rolledBackAuditIds: O = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: K = null,
  roomMode: _ = "local_builtin_studio",
  orcaConnected: z = !1,
  discoveredBots: $,
  defaultResponderBotId: S = "director-bot",
  roomMessages: P = [],
  harnessManifest: Y,
  continueInOrcaNote: W = null,
  queuedFollowUps: w = [],
  initialTeamMenuOpen: T = !1,
  initialMoreMenuOpen: J = !1,
  initialMembersPopoverOpen: Q = !1,
  onSetDefaultResponderBotId: Z,
  onOpenManageBotsDrawer: L,
  onOpenImportOrcaGroupWizard: R,
  onOpenCreateTeamTemplateWizard: ae,
  onContinueInOrca: H,
  onSendRoomMessage: U,
  onInterruptTurn: ce,
  onQueueFollowUp: be,
  onRunFourBotDemo: he,
  onSendInstruction: p,
  onAcceptPatch: re,
  onRetryPatch: ne,
  onRejectPatch: Le,
  onToggleComparePatch: Xe,
  onPromoteTakeProposal: Be,
  onChangePermissionMode: ve,
  onUpdateBudgetCap: Oe,
  onSelectNeedsMeOption: ge,
  onFreeformNeedsMeReply: at,
  onToggleSplitCompareCandidate: Ye,
  onToggleAutoApprovePolicy: _e,
  onRollbackConflictAudit: B,
  shotRoutingPreview: oe = null,
  onOpenModelSettings: X
}) {
  const [ue, Se] = r.useState(""), [Fe, Ee] = r.useState(T), [Ue, me] = r.useState(J), [nt, ot] = r.useState(
    Q
  ), [$e, ye] = r.useState(A), [Re, Qe] = r.useState([]), [Ve, He] = r.useState(!1), [Ze, Te] = r.useState(""), [y, ee] = r.useState(!1), [te, xe] = r.useState(!1), [Me, se] = r.useState(!1), [it, ke] = r.useState({}), ht = r.useRef(null), et = r.useRef(null), tt = r.useRef(null), Je = r.useRef(null), st = ss(x), Ke = $ && $.length > 0 ? $ : Fs(S), C = _ === "orca_linked_group" ? Ke.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : Ke.filter((a) => a.origin === "builtin_local_perspective"), G = C.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, le = G > 0 ? "orca_linked_group" : "local_builtin_studio", pe = C.find((a) => a.botId === S) ?? C[0] ?? null, Ie = Y ?? $s({
    roomMode: le,
    orcaConnected: z,
    linkedBotCount: G
  }), ze = [...P].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), Pe = () => {
    Ee(!1), me(!1), ot(!1);
  }, we = () => {
    He(!1), se(!1), ee(!1), xe(!1), ye(!1);
  }, We = Fe || Ue || nt || Ve || Me || y || te || $e;
  r.useEffect(() => {
    if (!We) return;
    const a = (j) => {
      j.key === "Escape" && (Pe(), we());
    }, b = (j) => {
      const k = j.target;
      if (k instanceof Node) {
        if (!ht.current?.contains(k)) {
          Pe(), we();
          return;
        }
        et.current?.contains(k) || Pe(), tt.current?.contains(k) || we();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", b), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", b);
    };
  }, [We]);
  const c = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, D = (a) => {
    Se(a), a.startsWith("/") ? (ee(!0), se(!1), xe(!1), ye(!1)) : ee(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (se(!0), xe(!1), ye(!1)) : se(!1);
  }, rt = (a) => {
    const b = a.trim().replace(/^["']|["']$/g, "");
    if (!b) return;
    const j = b.split(/[/\\]/).pop() ?? b, k = {
      attachmentId: `att_${Date.now()}_${Re.length + 1}`,
      kind: Za(j),
      filePath: b,
      displayName: j
    };
    Qe(
      (q) => q.some((ie) => ie.filePath === b) ? q : [...q, k]
    ), Te(""), He(!1);
  }, St = (a) => {
    a.preventDefault();
    const b = Array.from(a.dataTransfer?.files ?? []);
    if (b.length === 0) return;
    const j = b.map((k, q) => ({
      attachmentId: `att_drop_${Date.now()}_${q}`,
      kind: Za(k.name),
      filePath: k.path || `/dropped/${k.name}`,
      displayName: k.name,
      ...k.type ? { mimeType: k.type } : {},
      ...Number.isFinite(k.size) ? { sizeBytes: k.size } : {}
    }));
    Qe((k) => [...k, ...j]);
  }, bt = (a = !1) => {
    const b = ue.trim();
    if (!(!b && Re.length === 0)) {
      if (a && be) {
        be(b), Se(""), Je.current && (Je.current.style.height = "auto");
        return;
      }
      U ? U({
        content: b,
        ...Re.length > 0 ? { attachments: Re } : {}
      }) : p(b), Se(""), Qe([]), we(), Je.current && (Je.current.style.height = "auto");
    }
  }, Ft = (a) => {
    a.preventDefault(), bt(!1);
  }, jt = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), bt(!!ze));
  }, h = (a) => {
    const b = a.displayName.replace(/\s+/g, ""), j = ue.replace(
      /(?:^|\s)@[^\s"]*$/,
      (k) => k.startsWith(" ") ? ` @${b} ` : `@${b} `
    );
    Se(
      j === ue ? `${ue}@${b} ` : j
    ), se(!1);
  }, M = (a) => {
    ke((b) => ({
      ...b,
      [a]: !b[a]
    }));
  }, V = () => {
    ve?.(g === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, je = pe ? pe.displayName : "分镜导演", lt = Ie.mcpServers[0], $t = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ut = le === "orca_linked_group" ? `${G} 位真实 Bot 已连接 · 默认负责人：${je}` : `本地协作模式 · 默认负责人：${je}（连接 Orca 后可切换真实团队）`, Vt = new Set(O), Ct = [...F].reverse().find((a) => !Vt.has(a.auditId)), Zt = o.length > 0 || i.length > 0, At = P.length > 0 || f.length > 0 || !!(oe && oe.length > 0) || !!(Ct && B), Ot = `$${st.toFixed(2)}/$${Zn(
    m.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: ht,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": le,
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
                    className: `aio-status-dot ${le === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": le === "orca_linked_group" ? "green" : "muted",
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
                    "aria-expanded": nt,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${je}）`,
                    onClick: () => {
                      const a = !nt;
                      Pe(), ot(a);
                    },
                    children: [
                      C.length,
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
                    className: `ovs-header-icon-btn ${Fe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Fe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Fe;
                      Pe(), Ee(a);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Ue ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Ue,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Ue;
                      Pe(), me(a);
                    },
                    children: "···"
                  }
                )
              ] }),
              nt && /* @__PURE__ */ e.jsxs(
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
                        je,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: le === "orca_linked_group" ? `${G} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    C.map((a) => {
                      const b = a.botId === pe?.botId, j = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, k = j ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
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
                                className: `ovs-crown-btn ${b ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${a.botId}`,
                                title: b ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${a.displayName}）`,
                                "aria-label": `设 ${a.displayName} 为默认负责人`,
                                "aria-pressed": b,
                                onClick: () => {
                                  Z?.(a.botId), ot(!1);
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
              Fe && /* @__PURE__ */ e.jsxs(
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
                          Ee(!1), R?.();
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
                          Ee(!1), ae?.();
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
                          Ee(!1), L?.();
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
                          Ee(!1), H?.();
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
              Ue && /* @__PURE__ */ e.jsxs(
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
                          me(!1), he("brand-15s-flagship");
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
                          me(!1), he("tech-unboxing-15s");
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
                          me(!1), he("mood-color-demo");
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
                          me(!1), we(), ye((a) => !a);
                        },
                        children: [
                          "费用账本（",
                          Ot,
                          "）"
                        ]
                      }
                    ),
                    X && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          me(!1), X();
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
            onClick: Pe,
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Wn.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      U ? U({ content: a }) : p(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              P.map((a) => {
                const b = a.turnTrace, j = !!it[a.messageId];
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
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((k) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        k.displayName
                      ] }, k.attachmentId)) }),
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
                            onClick: () => M(a.messageId),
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
                            children: b.toolCalls.map((k) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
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
                      b?.artifactLinks && b.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: b.artifactLinks.map((k) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            k.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            k.labelZh
                          ] }, k.artifactId))
                        }
                      ),
                      b && (b.state === "working" || b.state === "thinking" || b.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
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
                        oe.reduce((a, b) => a + b.estimatedCostUsd, 0).toFixed(2),
                        oe.some((a) => a.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: oe.map((a, b) => {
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
                                children: j ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((k) => Pt(k)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
                  (k) => k.conflictId === a.conflictId
                ) ?? null : null, j = (a.planId && v?.planId === a.planId, v);
                return /* @__PURE__ */ e.jsx(
                  vs,
                  {
                    locale: t,
                    card: a,
                    activePlan: j,
                    conflictSession: b,
                    autoApprovePolicy: E,
                    conflictAuditLog: F,
                    rolledBackAuditIds: O,
                    activeCompareCandidateId: d,
                    onSelectOption: (k, q, ie) => ge?.(k, q, ie),
                    onFreeformReply: (k, q) => at?.(k, q),
                    onToggleSplitComparePatch: Ye,
                    onToggleAutoApprovePolicy: _e,
                    onRollbackConflictAudit: B
                  },
                  a.decisionId
                );
              }) }),
              Ct && B && /* @__PURE__ */ e.jsxs(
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
                        onClick: () => B(Ct.auditId),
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
                                onClick: () => re(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${j ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => Xe(a.patchId),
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
                        m.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        Ot
                      ] })
                    ] }),
                    Oe && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((a) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${m.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => Oe(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      X && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: X,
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
              Ve && /* @__PURE__ */ e.jsxs(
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
                        onChange: (a) => Te(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => rt(Ze),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              Me && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: C.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${a.botId}`,
                      onClick: () => h(a),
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
              y && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Ie.slashCommands.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${a.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${a.command.slice(1)}`,
                      disabled: !a.available,
                      onClick: () => {
                        Se(`${a.command} `), ee(!1);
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
                  children: Ie.installedSkills.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${a.skillId}`,
                      onClick: () => {
                        Se(a.triggerPromptZh), xe(!1);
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
                Re.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Re.map((a) => /* @__PURE__ */ e.jsxs(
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
                    ref: Je,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${je}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ue,
                    onChange: (a) => {
                      D(a.target.value), c(a.target);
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
                            className: `ovs-composer-icon-btn ${Ve ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const a = !Ve;
                              we(), He(a);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Me ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const a = !Me;
                              we(), se(a);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${y ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !y;
                              we(), ee(a);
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
                              we(), xe(a);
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
                            title: `点击展开费用账本（单次上限 $${m.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !$e;
                              we(), ye(a);
                            },
                            children: Ot
                          }
                        ),
                        ze ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ce?.(ze.messageId),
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
  const g = Jt(t) ? t.mediaRef.uri : void 0, m = t?.mediaRef.kind === "image", x = g ? d?.[g] : void 0, [v, f] = r.useState(), N = x ?? (v?.uri === g ? v?.url : void 0), [E, F] = r.useState(), O = r.useRef(null), A = t ? De(t.sourceRange.startTime) + Math.min(Math.max(0, De(t.sourceRange.duration) - 1e-3), Math.max(0, s)) : 0, K = r.useRef({ sourceTime: A, playing: n, muted: o });
  return K.current = { sourceTime: A, playing: n, muted: o }, r.useEffect(() => {
    if (!g || x || !u) return;
    let _ = !0;
    return u(g).then((z) => {
      _ && f({ uri: g, url: z });
    }).catch(() => {
    }), () => {
      _ = !1;
    };
  }, [g, x, u]), r.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const _ = document.createElement("canvas");
    _.width = i, _.height = l;
    const z = _.getContext("2d", { willReadFrequently: !0 });
    if (!z) return;
    const $ = (w, T, J) => {
      if (!T || !J) return;
      const Q = Math.min(i / T, l / J);
      z.fillStyle = "#000", z.fillRect(0, 0, i, l), z.drawImage(w, (i - T * Q) / 2, (l - J * Q) / 2, T * Q, J * Q), F({ url: N, frame: z.getImageData(0, 0, i, l) });
    };
    if (m) {
      const w = new Image();
      return w.crossOrigin = "anonymous", w.onload = () => $(w, w.naturalWidth, w.naturalHeight), w.src = N, () => {
        w.onload = null, w.removeAttribute("src");
      };
    }
    const S = document.createElement("video");
    O.current = S, S.playsInline = !0, S.crossOrigin = "anonymous", S.preload = "auto";
    let P;
    const Y = () => {
      !S.seeking && S.readyState >= 2 && $(S, S.videoWidth, S.videoHeight);
    }, W = () => {
      O.current === S && (Y(), P = S.requestVideoFrameCallback(W));
    };
    return S.onloadedmetadata = () => Ka(S, K.current, !0), S.onloadeddata = Y, S.onseeked = Y, S.requestVideoFrameCallback ? P = S.requestVideoFrameCallback(W) : S.ontimeupdate = Y, S.src = N, () => {
      O.current = null, P !== void 0 && S.cancelVideoFrameCallback(P), S.pause(), S.onloadedmetadata = S.onloadeddata = S.onseeked = S.ontimeupdate = null, S.removeAttribute("src"), S.load();
    };
  }, [N, m, i, l]), r.useEffect(() => {
    O.current && Ka(O.current, K.current);
  }, [N, t?.id, A, n, o]), E?.url === N ? E?.frame : void 0;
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
  const o = Number.isFinite(n) && n > 0 ? n : 24, i = Math.max(0, ha(s, o)), l = t.filter((m) => m.kind === "subtitle");
  if (l.length === 0) return [];
  const d = l.some((m) => m.solo), u = l.filter(
    (m) => !m.muted && (!d || m.solo)
  ), g = [];
  for (const m of u)
    for (const x of m.clips)
      if (x.enabled)
        for (const v of x.subtitleCues) {
          if (!v.text || v.text.trim().length === 0) continue;
          const f = Math.max(0, ha(v.range.startTime, o)), N = Math.max(1, ha(v.range.duration, o)), E = f + N;
          f <= i && i < E && g.push(v);
        }
  return g;
}
function qn(t, s, n) {
  const o = Math.max(0, De(n));
  let i = null;
  for (const N of t.tracks)
    if (!(N.kind !== "video" || N.muted)) {
      for (const E of N.clips) {
        if (!E.enabled) continue;
        const F = De(E.timelineStart), O = F + Math.max(0.04, De(E.sourceRange.duration));
        if (o >= F - 1e-4 && o <= O + 1e-4) {
          if (E.transitionIn || E.transitionOut) {
            i = E;
            break;
          }
          i || (i = E);
        }
      }
      if (i && (i.transitionIn || i.transitionOut))
        break;
    }
  if (i || (i = s), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const l = De(i.timelineStart), d = Math.max(0.04, De(i.sourceRange.duration)), u = l + d;
  if (o < l - 1e-4 || o > u + 1e-4)
    return null;
  const g = t.tracks.find(
    (N) => N.clips.some((E) => E.id === i.id)
  ), m = g ? [...g.clips].sort(
    (N, E) => De(N.timelineStart) - De(E.timelineStart)
  ) : [], x = m.findIndex((N) => N.id === i.id), v = x > 0 ? m[x - 1] ?? null : null, f = x >= 0 && x < m.length - 1 ? m[x + 1] ?? null : null;
  if (i.transitionIn) {
    const N = i.transitionIn, E = Math.max(0.04, Math.min(N.durationSec, d * 0.5)), F = o - l;
    if (F >= -1e-4 && F <= E + 1e-4) {
      const O = Math.max(0.02, Math.min(0.98, F / E)), A = _a(N.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: N,
        progress: O,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: O,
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
    const N = i.transitionOut, E = Math.max(0.04, Math.min(N.durationSec, d * 0.5)), F = u - E;
    if (o >= F - 1e-4 && o <= u + 1e-4) {
      const O = Math.max(0.02, Math.min(0.98, (o - F) / E)), A = _a(N.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: N,
        progress: O,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: O,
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
  const i = Math.max(0, De(n));
  let l = null, d = null;
  for (const m of t.tracks)
    if (!(m.kind !== "video" || m.muted)) {
      for (const x of m.clips) {
        if (!x.enabled) continue;
        const v = De(x.timelineStart), f = Math.max(0.04, De(x.sourceRange.duration)), N = v + f;
        if (i >= v - 1e-4 && i <= N + 1e-4) {
          const E = Ja(x);
          if (E) {
            l = x, d = E;
            break;
          }
        }
      }
      if (l && d)
        break;
    }
  if (l && d) {
    const m = De(l.timelineStart), x = Math.max(0, i - m), v = Math.min(d.params.durationSec, x);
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
function Yn(t, s, n, o) {
  const i = Math.max(0, De(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled || !u.mathExplainer) continue;
        const g = De(u.timelineStart), m = Math.max(0.04, De(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + m + 1e-4) {
          const x = aa(u.mathExplainer.templateId);
          return {
            clipId: u.id,
            scene: u.mathExplainer,
            titleZh: x.title,
            titleEn: x.titleEn,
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
function Jn(t, s, n, o) {
  const i = Math.max(0, De(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled || !u.motion3D) continue;
        const g = De(u.timelineStart), m = Math.max(0.04, De(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + m + 1e-4) {
          const x = ta(u.motion3D.presetId);
          return {
            clipId: u.id,
            scene: u.motion3D,
            titleZh: x.title,
            titleEn: x.titleEn,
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
function Qn(t, s, n, o) {
  const i = Math.max(0, De(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled) continue;
        const g = De(u.timelineStart), m = Math.max(0.04, De(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + m + 1e-4) {
          const x = Qa(u);
          if (x)
            return {
              clipId: u.id,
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
  luts: d,
  playhead: u,
  isPlaying: g,
  canUndo: m,
  canRedo: x,
  cursorsHidden: v,
  splitCompareOpen: f,
  splitPositionPct: N,
  comparePatch: E,
  isExpanded: F = !1,
  onToggleExpand: O,
  onTogglePlay: A,
  onUndo: K,
  onRedo: _,
  onToggleCursorsHidden: z,
  onToggleSplitCompare: $,
  onChangeSplitPosition: S
}) {
  const [P, Y] = r.useState("16:9"), [W, w] = r.useState(!1), [T, J] = r.useState("fit"), [Q, Z] = r.useState(1), [L, R] = r.useState({
    x: 0,
    y: 0
  }), [ae, H] = r.useState(!1), [U, ce] = r.useState({ width: 0, height: 0 }), be = r.useRef(null), he = r.useRef(null), p = r.useRef(null), re = r.useRef(null), ne = r.useRef(null), Le = r.useRef(null), Xe = r.useRef(null), Be = r.useRef(null), ve = r.useRef(null), Oe = r.useRef(null), [ge, at] = r.useState(!1);
  r.useEffect(() => {
    const C = be.current;
    if (!C) return;
    (() => {
      const pe = C.getBoundingClientRect();
      if (pe.width > 0 && pe.height > 0) {
        const Ie = Math.floor(pe.width), ze = Math.floor(pe.height);
        ce(
          (Pe) => Pe.width === Ie && Pe.height === ze ? Pe : { width: Ie, height: ze }
        );
      }
    })();
    let le = null;
    return typeof ResizeObserver < "u" && (le = new ResizeObserver((pe) => {
      const Ie = pe[0];
      if (!Ie) return;
      const ze = Math.floor(Ie.contentRect.width), Pe = Math.floor(Ie.contentRect.height);
      ze > 0 && Pe > 0 && ce(
        (we) => we.width === ze && we.height === Pe ? we : { width: ze, height: Pe }
      );
    }), le.observe(C)), () => {
      le?.disconnect();
    };
  }, []);
  const Ye = r.useMemo(() => {
    if (U.width <= 0 || U.height <= 0) return null;
    const C = Gn(P), G = Math.max(1, U.width - 4), le = Math.max(1, U.height - 4), pe = Math.max(1, Math.floor(Math.min(G, le * C))), Ie = Math.max(1, Math.floor(pe / C));
    return { width: pe, height: Ie };
  }, [U.width, U.height, P]), _e = T === "fit" ? 1 : Q, B = T === "custom" && Q > 1, oe = r.useMemo(() => {
    if (!B) return { maxX: 0, maxY: 0 };
    const C = Ye?.width ?? ct, G = Ye?.height ?? ut, le = U.width > 0 ? U.width : C, pe = U.height > 0 ? U.height : G;
    return {
      maxX: Math.max(0, Math.round((C * Q - le) / 2)),
      maxY: Math.max(0, Math.round((G * Q - pe) / 2))
    };
  }, [B, Ye, U.width, U.height, Q]), X = r.useCallback(
    (C, G) => ({
      x: Math.max(-oe.maxX, Math.min(oe.maxX, Math.round(C))),
      y: Math.max(-oe.maxY, Math.min(oe.maxY, Math.round(G)))
    }),
    [oe.maxX, oe.maxY]
  ), ue = r.useMemo(
    () => B ? X(L.x, L.y) : { x: 0, y: 0 },
    [B, X, L.x, L.y]
  ), Se = r.useCallback(() => {
    J("fit"), Z(1), R({ x: 0, y: 0 });
  }, []), Fe = r.useCallback((C) => {
    const G = Xa(C);
    J("custom"), Z(G), G <= 1 && R({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const C = be.current;
    if (!C) return;
    const G = (le) => {
      if (!(le.ctrlKey || le.metaKey)) return;
      le.preventDefault();
      const pe = le.deltaY < 0 ? 1.2 : 1 / 1.2;
      J("custom"), Z((Ie) => {
        const ze = Xa(Ie * pe);
        return ze <= 1 && R({ x: 0, y: 0 }), ze;
      });
    };
    return C.addEventListener("wheel", G, { passive: !1 }), () => {
      C.removeEventListener("wheel", G);
    };
  }, []), r.useEffect(() => () => {
    Be.current?.(), Be.current = null;
  }, []);
  const Ee = r.useMemo(() => sa(d), [d]), Ue = r.useMemo(
    () => Kn(
      s.tracks,
      u,
      s.settings.fps
    ),
    [s.tracks, u, s.settings.fps]
  ), me = r.useMemo(
    () => qn(s, n, u),
    [s, n, u]
  ), nt = De(u), ot = (C) => C ? s.tracks.flatMap((G) => G.clips).find((G) => G.id === C && G.enabled) : void 0, $e = s.tracks.filter((C) => C.kind === "video" && !C.muted).flatMap((C) => C.clips).find((C) => {
    const G = nt - De(C.timelineStart);
    return C.enabled && G >= 0 && G < De(C.sourceRange.duration);
  }), ye = !g && Jt(n) ? n : Jt($e) || g && Jt(n) ? $e : n, Re = me?.edge === "in" ? ot(me.blendOptions.fromSeed) : ot(me?.blendOptions.toSeed), Qe = Ga(
    ye,
    ye ? nt - De(ye.timelineStart) : 0,
    g,
    !1,
    ct,
    ut,
    i,
    l
  ), Ve = me?.transition.durationSec ?? 0, He = Re ? De(Re.sourceRange.duration) : 0, Ze = (me?.edge === "in" ? He - Ve : 0) + Ve * (me?.progress ?? 0), Te = Ga(
    Re?.id !== ye?.id ? Re : null,
    Ze,
    !1,
    !0,
    ct,
    ut,
    i,
    l
  ), y = r.useMemo(
    () => Xn(
      s,
      n,
      u,
      g
    ),
    [s, n, u, g]
  ), ee = r.useMemo(
    () => Jn(s, n, u, g),
    [s, n, u, g]
  ), te = r.useMemo(
    () => Yn(
      s,
      n,
      u,
      g
    ),
    [s, n, u, g]
  ), xe = r.useMemo(
    () => Qn(
      s,
      n,
      u,
      g
    ),
    [s, n, u, g]
  ), Me = r.useMemo(() => {
    if (!f || !o)
      return null;
    const C = E ?? {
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
        ...C,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: G.nodeGraphs.find((pe) => pe.id === o.id) ?? G.nodeGraphs[0] ?? o,
        luts: sa(G.luts),
        label: C.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Ee,
        label: C.summaryZh ?? "Bot 新方案"
      };
    }
  }, [f, o, E, s, Ee]);
  r.useEffect(() => {
    let C = !1;
    const G = Oa(), le = Oa();
    return Le.current = G, Xe.current = le, Promise.all([
      G.initialize(p.current),
      le.initialize(ne.current)
    ]).then(() => {
      C || at(!0);
    }), () => {
      C = !0, G.dispose(), le.dispose(), Le.current = null, Xe.current = null;
    };
  }, []), r.useEffect(() => {
    const C = s.nodeGraphs.find((pe) => pe.id === ye?.nodeGraphId) ?? o;
    if (!ge || !C || !Aa(C)?.ok) return;
    const le = {
      ...ye && Qe ? { [ye.id]: Qe } : {},
      ...Re && Te ? { [Re.id]: Te } : {}
    };
    za({
      graph: C,
      luts: Ee,
      activeClip: ye ?? null,
      playhead: u,
      width: ct,
      height: ut,
      renderer: Le.current ?? void 0,
      transitionBlend: me?.blendOptions ?? null,
      decodedFrames: le
    }), f && Me && ne.current && (Xe.current?.attachFallbackCanvas(ne.current), Aa(Me.graph)?.ok && za({
      graph: Me.graph,
      luts: Me.luts,
      activeClip: ye ?? null,
      playhead: u,
      width: ct,
      height: ut,
      renderer: Xe.current ?? void 0,
      transitionBlend: me?.blendOptions ?? null,
      decodedFrames: le
    }));
  }, [
    ge,
    o,
    Ee,
    ye,
    s.nodeGraphs,
    Qe,
    Re,
    Te,
    u,
    f,
    Me,
    me
  ]), r.useEffect(() => {
    const C = re.current;
    if (!C) return;
    const G = C.getContext("2d");
    if (!G) return;
    if (te) {
      const pe = sn({
        scene: te.scene,
        timeSec: te.localTimeSec,
        width: ct,
        height: ut
      });
      Kt(G, pe);
      return;
    }
    if (ee) {
      const pe = nn({
        scene: ee.scene,
        timeSec: ee.localTimeSec,
        width: ct,
        height: ut
      });
      Kt(G, pe);
      return;
    }
    if (xe) {
      const pe = on({
        templateId: xe.templateId,
        timeSec: xe.localTimeSec,
        params: xe.params,
        width: ct,
        height: ut
      });
      Kt(G, pe);
      return;
    }
    if (!y) {
      G.clearRect(0, 0, ct, ut);
      return;
    }
    const le = rn({
      templateId: y.templateId,
      timeSec: y.localTimeSec,
      params: y.params,
      width: ct,
      height: ut
    });
    Kt(G, le);
  }, [te, ee, xe, y]);
  const se = (C) => {
    const G = he.current;
    if (!G) return;
    const le = G.getBoundingClientRect();
    if (le.width <= 0) return;
    const pe = Math.round(
      Math.max(0, Math.min(100, (C - le.left) / le.width * 100))
    );
    S(pe);
  }, it = (C) => {
    if (C.stopPropagation(), C.preventDefault(), Oe.current = C.pointerId, w(!0), typeof C.currentTarget.setPointerCapture == "function")
      try {
        C.currentTarget.setPointerCapture(C.pointerId);
      } catch {
      }
    se(C.clientX);
  }, ke = (C) => {
    W && (Oe.current !== null && typeof C.pointerId == "number" && C.pointerId !== Oe.current || (C.stopPropagation(), se(C.clientX)));
  }, ht = (C) => {
    if (W && !(Oe.current !== null && typeof C.pointerId == "number" && C.pointerId !== Oe.current) && (C.stopPropagation(), Oe.current = null, w(!1), typeof C.currentTarget.releasePointerCapture == "function"))
      try {
        C.currentTarget.releasePointerCapture(C.pointerId);
      } catch {
      }
  }, et = (C) => {
    if (!B || typeof C.button == "number" && C.button !== 0 || C.target instanceof Element && C.target.closest('[data-testid="split-compare-divider"]'))
      return;
    C.preventDefault(), Be.current?.(), Be.current = null;
    const G = C.currentTarget, le = C.pointerId;
    if (ve.current = le, typeof G.setPointerCapture == "function")
      try {
        G.setPointerCapture(le);
      } catch {
      }
    const pe = C.clientX, Ie = C.clientY, ze = ue.x, Pe = ue.y, we = (D) => {
      const rt = D;
      if (ve.current !== null && typeof rt.pointerId == "number" && rt.pointerId !== ve.current || !Number.isFinite(rt.clientX) || !Number.isFinite(rt.clientY))
        return;
      const St = rt.clientX - pe, bt = rt.clientY - Ie;
      R(X(ze + St, Pe + bt));
    }, We = () => {
      if (ve.current = null, typeof window < "u" && (window.removeEventListener("pointermove", we), window.removeEventListener("pointerup", c), window.removeEventListener("pointercancel", c), window.removeEventListener("blur", c)), typeof G.releasePointerCapture == "function")
        try {
          G.releasePointerCapture(le);
        } catch {
        }
    }, c = (D) => {
      D.type !== "blur" && ve.current !== null && typeof D.pointerId == "number" && D.pointerId !== ve.current || (Be.current = null, We(), H(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", we), window.addEventListener("pointerup", c), window.addEventListener("pointercancel", c), window.addEventListener("blur", c)), Be.current = We, H(!0);
  }, tt = Math.max(0, Math.min(100, N)), Je = T === "custom" && qa.some((C) => Math.abs(C - Q) < 1e-4), st = T === "fit" ? "fit" : String(Q), Ke = {
    ...Ye ? {
      width: `${Ye.width}px`,
      height: `${Ye.height}px`
    } : {},
    ...T === "custom" ? {
      transform: `translate3d(${ue.x}px, ${ue.y}px, 0) scale(${_e})`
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
                  disabled: T === "custom" && Q <= Ca,
                  onClick: () => Fe(Ya(_e, "out")),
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
                  onChange: (C) => {
                    const G = C.target.value;
                    G === "fit" ? Se() : Fe(Number(G));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    T === "custom" && !Je && /* @__PURE__ */ e.jsxs("option", { value: String(Q), children: [
                      Math.round(Q * 100),
                      "%"
                    ] }),
                    qa.map((C) => /* @__PURE__ */ e.jsxs("option", { value: String(C), children: [
                      Math.round(C * 100),
                      "%"
                    ] }, C))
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
                  disabled: T === "custom" && Q >= ka,
                  onClick: () => Fe(Ya(_e, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${T === "fit" ? "aio-btn-active" : ""}`,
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
                className: `btn btn-secondary btn-compact ${f ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": f,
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
                "aria-pressed": !v,
                onClick: z,
                children: v ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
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
                onClick: () => O?.(),
                children: F ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: be,
              className: `aio-viewport-stage-box ${B ? "aio-viewport-pannable" : ""} ${ae ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: he,
                  className: `aio-viewport-frame aio-aspect-${P.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": T,
                  "data-preview-zoom-scale": _e.toFixed(2),
                  "data-preview-pan-x": String(ue.x),
                  "data-preview-pan-y": String(ue.y),
                  style: Ke,
                  onPointerDown: et,
                  onDoubleClick: (C) => {
                    C.target instanceof Element && C.target.closest('[data-testid="split-compare-divider"]') || Se();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: p,
                        width: ct,
                        height: ut,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-decoded-media": Qe ? "true" : void 0,
                        "data-active-transition-preset": me?.transition.presetId ?? "",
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
                        "data-motion-template": y?.templateId ?? "",
                        "data-motion-window-mode": y?.mode ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    me && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${me.displayNameZh} ${Math.round(me.progress * 100)}%` : `Transition · ${me.displayNameEn} ${Math.round(me.progress * 100)}%`
                      }
                    ),
                    !me && te && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${te.titleZh}` : `Math Motion · ${te.titleEn}`
                      }
                    ),
                    !me && !te && ee && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${ee.titleZh}` : `3D · ${ee.titleEn}`
                      }
                    ),
                    !me && !te && !ee && xe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${xe.titleZh}` : `Motion Canvas · ${xe.titleEn}`
                      }
                    ),
                    !me && !te && !ee && !xe && y && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${y.nameZh}` : `Motion · ${y.nameEn}`
                      }
                    ),
                    Ue.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: Ue.map((C) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${C.id}`,
                            children: C.text
                          },
                          C.id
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
                              style: { clipPath: `inset(0 0 0 ${tt}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: ne,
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
                              onMouseDown: (C) => C.stopPropagation(),
                              onDoubleClick: (C) => C.stopPropagation(),
                              onPointerDown: it,
                              onPointerMove: ke,
                              onPointerUp: ht,
                              onPointerCancel: ht,
                              onKeyDown: (C) => {
                                C.key === "ArrowLeft" ? (C.preventDefault(), S(Math.max(0, tt - 5))) : C.key === "ArrowRight" && (C.preventDefault(), S(Math.min(100, tt + 5)));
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
                value: tt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (C) => S(Number(C.target.value))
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
                disabled: !m,
                title: "撤销 (Cmd+Z)",
                onClick: K,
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
                onClick: _,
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
                children: g ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Qt(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((C) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${P === C ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${C}`,
              onClick: () => Y(C),
              children: C
            },
            C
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
  onToggleOpen: u,
  onUpdateColorGrade: g,
  onUpdateLut3d: m,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: v,
  onApplyMotionTemplate: f,
  onSetClipTransition: N,
  onApplyCommercialMotion: E,
  onClearCommercialMotion: F,
  onApplyMotion3D: O,
  onClearMotion3D: A,
  onApplyProgrammaticMotion: K,
  onClearProgrammaticMotion: _,
  manimProbe: z = null,
  onApplyMathExplainer: $,
  onClearMathExplainer: S,
  onUpdateSubtitleCue: P
}) {
  const [Y, W] = r.useState(
    Ha[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [w, T] = r.useState("in"), [J, Q] = r.useState("circleopen"), [Z, L] = r.useState(0.6), [R, ae] = r.useState("kinetic_title"), [H, U] = r.useState(
    da[0].defaultParams.title
  ), [ce, be] = r.useState(
    da[0].defaultParams.subtitle
  ), [he, p] = r.useState(320), [re, ne] = r.useState("#38BDF8"), Le = Da[0], [Xe, Be] = r.useState(Le.id), [ve, Oe] = r.useState(
    Le.defaultScene.headline
  ), [ge, at] = r.useState(
    Le.defaultScene.subtitle
  ), [Ye, _e] = r.useState(
    Le.defaultScene.accentColor
  ), [B, oe] = r.useState(
    Le.defaultScene.cameraOrbitDeg
  ), [X, ue] = r.useState(
    Le.defaultPostprocessing
  ), Se = Ra[0], [Fe, Ee] = r.useState(Se.id), [Ue, me] = r.useState(
    Se.defaultParams.title
  ), [nt, ot] = r.useState(
    Se.defaultParams.subtitle
  ), [$e, ye] = r.useState(Se.defaultParams.bpm), [Re, Qe] = r.useState(
    Se.defaultParams.accentColor
  ), Ve = Pa[0], [He, Ze] = r.useState(Ve.id), [Te, y] = r.useState(
    Ve.defaultScene.title
  ), [ee, te] = r.useState(
    Ve.defaultScene.subtitle
  ), [xe, Me] = r.useState(
    Ve.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [se, it] = r.useState(
    Ve.defaultScene.accentColor
  ), ke = (c) => {
    Ze(c);
    const D = aa(c);
    y(D.defaultScene.title), te(D.defaultScene.subtitle), Me(
      D.defaultScene.equations[0] ?? D.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), it(D.defaultScene.accentColor);
  }, ht = (c) => {
    Be(c);
    const D = ta(c);
    Oe(D.defaultScene.headline), at(D.defaultScene.subtitle), _e(D.defaultScene.accentColor), oe(D.defaultScene.cameraOrbitDeg), ue(D.defaultPostprocessing);
  }, et = (c) => {
    Ee(c);
    const D = ds(c);
    me(D.defaultParams.title), ot(D.defaultParams.subtitle), ye(D.defaultParams.bpm), Qe(D.defaultParams.accentColor);
  }, tt = (c) => {
    ae(c);
    const D = ls(c);
    U(D.defaultParams.title), be(D.defaultParams.subtitle), p(D.defaultParams.kpiValue), ne(D.defaultParams.accentColor);
  }, Je = l?.nodes.find((c) => c.kind === "color_grade"), st = l?.nodes.find((c) => c.kind === "lut_3d"), Ke = Je && Je.kind === "color_grade" ? Je.params : As, C = sa(d), G = o.audioMixSpec, le = G && G.targetLufs <= -15 ? -16 : -14, pe = G?.ducking.enabled ?? !0, Ie = G?.ducking.attenuationDb ?? -8, ze = o.tracks.find((c) => c.kind === "subtitle"), Pe = ze?.clips[0] ?? null, we = Pe?.subtitleCues[0] ?? null, We = (c) => {
    !l || !Je || Je.kind !== "color_grade" || g(l.id, Je.id, {
      ...Ke,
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
                    Ke.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Ke.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (c) => We({ exposure: Number(c.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Ke.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Ke.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (c) => We({ contrast: Number(c.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Ke.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Ke.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (c) => We({ saturation: Number(c.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Ke.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Ke.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (c) => We({ temperature: Number(c.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Ke.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Ke.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (c) => {
                        const D = Number(c.target.value);
                        We({ lift: [D, D, D] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Ke.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Ke.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (c) => {
                        const D = Number(c.target.value);
                        We({ gamma: [D, D, D] });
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
                        onChange: (c) => m(
                          l.id,
                          st.id,
                          c.target.value === "__none__" ? null : c.target.value,
                          st.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          C.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.id, children: c.title }, c.id))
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
                        onChange: (c) => m(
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
                      className: `btn btn-secondary btn-compact ${le === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-14, pe, Ie),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${le === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, pe, Ie),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: pe,
                      onChange: (c) => x(
                        le,
                        c.target.checked,
                        Ie
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Ie,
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
                            className: `btn btn-secondary btn-compact ${w === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => T("in"),
                            children: s === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${w === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => T("out"),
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
                            value: J,
                            onChange: (c) => Q(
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
                          Z.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: Z,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (c) => L(Number(c.target.value))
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
                              i && N?.(i.id, w, {
                                id: `tr_${i.id}_${w}`,
                                presetId: J,
                                durationSec: Z,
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
                            disabled: !i || !(w === "in" ? i.transitionIn : i.transitionOut),
                            onClick: () => {
                              i && N?.(i.id, w, null);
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
                              className: `aio-pro-motion-chip ${R === c.id ? "aio-pro-motion-chip-active" : ""}`,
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
                            value: H,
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
                            value: ce,
                            onChange: (c) => be(c.target.value)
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
                              value: he,
                              onChange: (c) => p(Math.max(0, Number(c.target.value) || 0))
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
                              onChange: (c) => ne(c.target.value)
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
                              i && E?.(i.id, R, {
                                title: H.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ce,
                                kpiValue: he,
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
                              i && F?.(i.id);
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
                                value: ve,
                                onChange: (c) => Oe(c.target.value)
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
                                  value: ge,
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
                                  onChange: (c) => _e(c.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              s === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              B,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: B,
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
                                  checked: X.bloom.enabled,
                                  onChange: (c) => ue((D) => ({
                                    ...D,
                                    bloom: { ...D.bloom, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                X.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            X.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: X.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (c) => ue((D) => ({
                                  ...D,
                                  bloom: { ...D.bloom, intensity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: X.glitch.enabled,
                                  onChange: (c) => ue((D) => ({
                                    ...D,
                                    glitch: { ...D.glitch, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(X.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            X.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: X.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (c) => ue((D) => ({
                                  ...D,
                                  glitch: { ...D.glitch, intensity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: X.noise.enabled,
                                  onChange: (c) => ue((D) => ({
                                    ...D,
                                    noise: { ...D.noise, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(X.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            X.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: X.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (c) => ue((D) => ({
                                  ...D,
                                  noise: { ...D.noise, opacity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: X.depthOfField.enabled,
                                  onChange: (c) => ue((D) => ({
                                    ...D,
                                    depthOfField: {
                                      ...D.depthOfField,
                                      enabled: c.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                X.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            X.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: X.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (c) => ue((D) => ({
                                  ...D,
                                  depthOfField: {
                                    ...D.depthOfField,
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
                                  checked: X.vignette.enabled,
                                  onChange: (c) => ue((D) => ({
                                    ...D,
                                    vignette: { ...D.vignette, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(X.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            X.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: X.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (c) => ue((D) => ({
                                  ...D,
                                  vignette: { ...D.vignette, darkness: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: X.godRays.enabled,
                                  onChange: (c) => ue((D) => ({
                                    ...D,
                                    godRays: { ...D.godRays, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                X.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            X.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: X.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (c) => ue((D) => ({
                                  ...D,
                                  godRays: { ...D.godRays, exposure: Number(c.target.value) }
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
                                  O?.(i.id, {
                                    ...c.defaultScene,
                                    presetId: Xe,
                                    headline: ve.trim() || "ORCA STUDIO 3D",
                                    subtitle: ge,
                                    accentColor: Ye,
                                    cameraOrbitDeg: B,
                                    postprocessing: X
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
                                  i && A?.(i.id);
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
                              className: `aio-pro-motion-chip ${Fe === c.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: Ue,
                                onChange: (c) => me(c.target.value)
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
                                  onChange: (c) => ye(Math.max(40, Math.min(240, Number(c.target.value) || 120)))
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
                                  value: Re,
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
                                  i && K?.(i.id, Fe, {
                                    title: Ue.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: nt,
                                    bpm: $e,
                                    accentColor: Re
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
                                  i && _?.(i.id);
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
                              className: `aio-manim-readiness-badge ${z?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": z?.healthy ? "true" : "false",
                              title: z?.healthy ? `Manim ${z.version ?? ""} (${z.binaryPath ?? "manim"})` : z?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: z?.healthy ? s === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : s === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Pa.map((c) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${He === c.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${c.id}`,
                              onClick: () => ke(c.id),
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
                                value: Te,
                                onChange: (c) => y(c.target.value)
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
                                  value: xe,
                                  onChange: (c) => Me(c.target.value)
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
                                  value: se,
                                  onChange: (c) => it(c.target.value)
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
                                  const c = aa(He), D = xe.trim(), rt = D ? [D, ...c.defaultScene.equations.slice(1)] : [...c.defaultScene.equations];
                                  $?.(i.id, {
                                    ...c.defaultScene,
                                    templateId: He,
                                    title: Te.trim() || c.defaultScene.title,
                                    subtitle: ee,
                                    equations: rt,
                                    accentColor: se,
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
                                  i && S?.(i.id);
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
                          value: Y,
                          onChange: (c) => W(c.target.value),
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
                            i && f(i.id, Y);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    ze && Pe && we && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: we.text,
                          onChange: (c) => P(ze.id, Pe.id, {
                            ...we,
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
  probing: u,
  onClose: g,
  onRecheckHost: m,
  onOpenOrcaApp: x,
  onBindAndWatchProject: v,
  onCopyText: f
}) {
  const [N, E] = r.useState(null), [F, O] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const A = o?.status ?? "not_installed", K = o?.installPluginCommand ?? zs, _ = d ?? i?.boundProjectPath ?? null, z = i?.liveSyncPhase ?? (_ ? "watching" : "unbound"), $ = async () => {
    const P = await f(K);
    E(
      P ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${K}`
    );
  }, S = async () => {
    let P = _;
    P || (P = await v());
    const Y = P ?? "/Users/creator/Projects/brand-promo.ovs.json", W = Ls({
      projectFilePath: Y,
      projectName: n,
      userIntentZh: F.trim() || "请四位 Bot 协同优化当前视频工程"
    }), w = await f(W);
    E(
      w ? `已复制多 Bot 协作指令（已嵌入工程路径：${Y}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
              onClick: g,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: K }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void $(),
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
              onClick: m,
              children: u ? "检测中…" : "安装好后重新检测"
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
                disabled: u,
                onClick: m,
                children: u ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: K }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void $(),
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
              onClick: m,
              children: u ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        A === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: ei[z] ?? z })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (P) => {
              const Y = Tt[P], W = l.find((w) => w.role === P);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: Y.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: Y.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: W ? W.status === "waiting_approval" ? "待采纳" : W.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, P);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: _ ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: F,
                onChange: (P) => O(P.target.value)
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
                    P && E(`已绑定并开启 Live Sync：${P}`);
                  });
                },
                children: _ ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void S(),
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
  onBindProject: u,
  onRunAction: g
}) {
  const [m, x] = r.useState(n?.repoFullName ?? ""), [v, f] = r.useState("variant/warm-cut"), [N, E] = r.useState("保存 15s 品牌大片剪辑版本"), F = r.useRef(n?.repoFullName);
  if (r.useEffect(() => {
    const $ = n?.repoFullName;
    $ && $ !== F.current && (F.current = $, x((S) => S.trim().length === 0 ? $ : S));
  }, [n?.repoFullName]), !t) return null;
  const O = n?.status ?? "not_connected", A = n?.pendingChangeSummary ?? [], K = {
    repoSlug: m,
    commitMessage: N,
    branchName: v
  }, _ = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, z = l ? gs.test(l) ? ai(l) : l.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": O,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: ti[O] ?? O })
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
        O === "auth_required" && /* @__PURE__ */ e.jsxs(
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
          _ && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: _ })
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
                value: m,
                onChange: ($) => x($.target.value)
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
                onChange: ($) => E($.target.value)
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
                onChange: ($) => f($.target.value)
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
                Ht("init_backup", K)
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
                Ht("connect_repo", K)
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
                Ht("commit_version", K)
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
                Ht("create_variant_branch", K)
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
                Ht("open_review_pr", K)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        z && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: z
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
  onClose: u,
  onOpenProjectFile: g,
  onSaveProjectFile: m,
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
          m && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: m,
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
                u(), x();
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
  provider: u,
  onClose: g,
  onPlanExport: m,
  hostAdapter: x
}) {
  const [v, f] = r.useState(n), [N, E] = r.useState(!0), [F, O] = r.useState(!0), [A, K] = r.useState(
    "relative"
  ), [_, z] = r.useState("h264_videotoolbox"), [$, S] = r.useState(!1), [P, Y] = r.useState("mp4"), [W, w] = r.useState(null), [T, J] = r.useState(!1), [Q, Z] = r.useState(!1), [L, R] = r.useState(""), [ae, H] = r.useState(), U = r.useRef(), ce = v === "local-render", be = !!x?.runLocalFfmpegExport, he = ce ? x?.runLocalFfmpegExport : void 0, p = _ === "prores_ks" ? "mov" : P, re = r.useMemo(() => ({
    videoCodec: _,
    container: p,
    audioCodec: _ === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${p}`
  }), [p, t.revision, _]), ne = _ === "prores_ks" && $, Le = r.useMemo(
    () => Yt(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: F, mediaPathMode: A },
      localRender: re,
      alphaMode: ne ? "straight" : "none",
      outputDir: i,
      overlayAssets: l,
      provider: u
    }),
    [
      t,
      v,
      N,
      F,
      A,
      re,
      ne,
      i,
      l,
      u
    ]
  ), [Xe, Be] = r.useState(
    null
  ), [ve, Oe] = r.useState(!1);
  r.useEffect(() => {
    if (!s || he || v !== "local-render" || !d || l) {
      Be(null), Oe(!1);
      return;
    }
    let B = !1;
    const oe = typeof AbortController < "u" ? new AbortController() : null;
    return Be(null), Oe(!0), un(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: F, mediaPathMode: A },
      localRender: re,
      alphaMode: ne ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: d,
      ...oe ? { signal: oe.signal } : {},
      provider: u
    }).then((X) => {
      B || oe?.signal.aborted || Be(X);
    }).catch(() => {
      B || oe?.signal.aborted || Be(null);
    }).finally(() => {
      B || oe?.signal.aborted || Oe(!1);
    }), () => {
      B = !0, oe?.abort();
    };
  }, [
    s,
    t,
    v,
    N,
    F,
    A,
    re,
    he,
    ne,
    i,
    l,
    d,
    u
  ]);
  const ge = Xe ?? Le;
  r.useEffect(() => x?.onLocalFfmpegExportProgress?.(({ jobId: B, percent: oe }) => {
    U.current?.id === B && Number.isFinite(oe) && w((X) => X === null ? null : Math.max(X, Math.min(oe, 100)));
  }), [x]);
  const at = async () => {
    if (!(!m || Q)) {
      Z(!0), R("");
      try {
        ce ? (await m(v, {
          localRender: re,
          alphaMode: ne ? "straight" : "none",
          outputDir: i,
          overlayAssets: l
        }), R("已生成离线导出方案。")) : await m(v);
      } catch {
        R("无法保存导出方案，请重试。");
      } finally {
        Z(!1);
      }
    }
  }, Ye = () => {
    U.current && (J(!0), U.current.abort.abort(), x?.cancelLocalFfmpegExport?.(U.current.id).catch(() => {
    }));
  }, _e = async () => {
    if (!he || U.current) return;
    const B = crypto.randomUUID(), oe = new AbortController();
    U.current = { id: B, abort: oe }, w(0), H(void 0);
    try {
      const X = {
        ...re,
        container: p,
        videoCodec: _,
        outputFileName: re.outputFileName,
        audioCodec: re.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ue = l ?? await d?.(t, X, { outputDir: i, signal: oe.signal });
      oe.signal.throwIfAborted(), H(await he({
        jobId: B,
        project: t,
        spec: X,
        overlayAssets: ue,
        alphaMode: ne ? "straight" : "none"
      }));
    } catch (X) {
      H(oe.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: X instanceof Error ? X.message : "导出失败。" });
    } finally {
      U.current = void 0, w(null), J(!1);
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
                        className: `badge ${ge.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: ge.validationValid ? "参数有效" : "参数无效"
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
                children: dn.map((B) => {
                  const oe = B.format === v;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": oe,
                      className: `btn ${oe ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        f(B.format), R("");
                      },
                      disabled: W !== null || Q,
                      children: B.format === "local-render" ? "MP4 / MOV" : B.label
                    },
                    B.format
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
                        onChange: (B) => E(B.target.checked)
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
                          checked: F,
                          onChange: (B) => O(B.target.checked)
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
                          value: A,
                          onChange: (B) => K(
                            B.target.value === "absolute" ? "absolute" : "relative"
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
                  ce && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ba,
                          value: p,
                          disabled: _ === "prores_ks" || W !== null,
                          onChange: (B) => Y(B.target.value === "mov" ? "mov" : "mp4"),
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
                          value: _,
                          disabled: W !== null,
                          onChange: (B) => z(
                            B.target.value
                          ),
                          children: si.map((B) => /* @__PURE__ */ e.jsx("option", { value: B.value, children: B.label }, B.value))
                        }
                      )
                    ] }),
                    _ === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: $,
                          disabled: W !== null,
                          onChange: (B) => S(B.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !ce && ge.metrics.map((B) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                B.label,
                ": ",
                B.value
              ] }, B.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ge.fileName
              ] })
            ] }),
            (ce ? !be : ge.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: ce ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : ge.warnings.map((B, oe) => /* @__PURE__ */ e.jsx("div", { children: B }, oe))
              }
            ),
            ge.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: ce ? "导出参数无效，请检查项目和所选格式。" : ge.validationIssues.map((B, oe) => /* @__PURE__ */ e.jsx("div", { children: B }, oe))
              }
            ),
            !ce && /* @__PURE__ */ e.jsx(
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
                children: ge.content
              }
            ),
            he && W !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: W, max: 100 }),
              " ",
              W,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: T, onClick: Ye, children: T ? "正在取消…" : "取消导出" })
            ] }),
            he && ae && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: ae.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: ae.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (ae.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                ae.durationSeconds.toFixed(2),
                " 秒 · ",
                ae.width,
                " × ",
                ae.height
              ] }),
              x?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                x?.revealExportedFile?.(ae.outputPath).catch((B) => {
                  H({ ok: !1, code: "REVEAL_FAILED", message: B instanceof Error ? B.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : ae.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: L ? /* @__PURE__ */ e.jsx("span", { role: "status", children: L }) : ce ? be ? "桌面端视频导出" : "离线导出方案" : `${ge.title} (${ge.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: he ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ge.validationValid || W !== null,
                      onClick: () => void _e(),
                      children: [
                        "导出 ",
                        p.toUpperCase()
                      ]
                    }
                  ) : m && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ge.validationValid || Q || ve,
                      onClick: () => void at(),
                      children: ce ? "生成离线导出方案" : `生成 ${v.toUpperCase()} 导出方案`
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
  const [o, i] = r.useState(""), [l, d] = r.useState(qt), [u, g] = r.useState(() => ({
    result: ra(qt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: m } = u, [x, v] = r.useState(!1);
  return r.useEffect(() => {
    let f = !0;
    const N = t ?? ra;
    return v(!0), Promise.resolve().then(() => N(l)).catch(() => ra(l)).then((E) => {
      f && (g((F) => {
        const O = !!l.cursor && F.result.source === E.source, A = new Set(O ? F.visitedCursors : []);
        l.cursor && A.add(l.cursor);
        const K = new Map(O ? F.result.models.map((z) => [z.endpointId, z]) : []);
        for (const z of E.models.slice(0, l.limit ?? 10)) K.set(z.endpointId, z);
        const _ = E.hasMore && E.nextCursor && !A.has(E.nextCursor) ? E.nextCursor : null;
        return {
          result: { ...E, models: [...K.values()], nextCursor: _, hasMore: _ !== null },
          visitedCursors: A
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
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: x ? "正在搜索…" : m.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      m.models.map((f) => {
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
      !x && m.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    m.hasMore && m.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: x,
        onClick: () => d({ ...l, cursor: m.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function li(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function di({ probe: t, copyText: s }) {
  const [n, o] = r.useState(0), [i, l] = r.useState(), [d, u] = r.useState();
  r.useEffect(() => {
    if (!t) return;
    let m = !0;
    return l(void 0), Promise.resolve().then(() => t()).then(
      (x) => {
        m && l(x.engines);
      },
      () => {
        m && l(null);
      }
    ), () => {
      m = !1;
    };
  }, [t, n]), r.useEffect(() => {
    if (!d) return;
    const m = setTimeout(() => u(void 0), 2e3);
    return () => clearTimeout(m);
  }, [d]);
  const g = async (m) => {
    let x = !1;
    try {
      s ? x = await s(m) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(m), x = !0);
    } catch {
    }
    u({ text: x ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" });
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
          onClick: () => o((m) => m + 1),
          children: "重新检测"
        }
      )
    ] }),
    !t && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    t && i === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Us.map((m) => {
      const x = t ? i?.find(({ engineId: v }) => v === m.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: m.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${x?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: x ? li(x) : i === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: m.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: m.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${m.engineId}`,
              "aria-label": `复制 ${m.displayName} 安装命令`,
              onClick: () => void g(m.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, m.engineId);
    }),
    !i?.some(({ ready: m }) => m) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Vs }),
    d && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: d.text })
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
  initialVaultRecords: u,
  initialEncryptionAvailable: g = !1,
  onClose: m,
  onUpdateModelPool: x,
  onUpdateBudgetGuard: v,
  onListVaultSecrets: f,
  onSearchFalModels: N,
  onProbeExternalCodeVideoEngines: E,
  onCopyText: F,
  onUpsertVaultSecret: O,
  onDeleteVaultSecret: A,
  onVerifyVaultSecret: K
}) {
  const [_, z] = r.useState("fal"), [$, S] = r.useState(u ?? []), [P, Y] = r.useState(
    g
  ), [W, w] = r.useState(""), [T, J] = r.useState(!1), [Q, Z] = r.useState(null), L = !!(f && O), R = L && P, [ae, H] = r.useState(!1), [U, ce] = r.useState(""), [be, he] = r.useState(""), [p, re] = r.useState(
    "video"
  ), [ne, Le] = r.useState("0.28"), [Xe, Be] = r.useState(
    null
  ), [ve, Oe] = r.useState(
    o.runCostCapUsd.toFixed(2)
  ), [ge, at] = r.useState(
    o.projectCostCapUsd.toFixed(2)
  ), [Ye, _e] = r.useState(
    o.cycleCostCapUsd.toFixed(2)
  ), [B, oe] = r.useState(
    o.cyclePeriod
  ), [X, ue] = r.useState(null);
  r.useEffect(() => {
    Oe(o.runCostCapUsd.toFixed(2)), at(o.projectCostCapUsd.toFixed(2)), _e(o.cycleCostCapUsd.toFixed(2)), oe(o.cyclePeriod);
  }, [
    o.runCostCapUsd,
    o.projectCostCapUsd,
    o.cycleCostCapUsd,
    o.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !f) return;
    let y = !0;
    return f().then((ee) => {
      y && (Y(ee.encryptionAvailable), S(ee.records));
    }).catch(() => {
    }), () => {
      y = !1;
    };
  }, [t, f]);
  const Se = r.useMemo(
    () => os(
      n.customFalEndpoints,
      is
    ),
    [n.customFalEndpoints]
  ), Fe = r.useMemo(
    () => ss(i),
    [i]
  ), Ee = Math.max(l ?? 0, Fe), Ue = r.useMemo(
    () => Zs({
      budgetGuard: o,
      runSpentUsd: d,
      projectSpentUsd: Fe,
      cycleSpentUsd: Ee
    }),
    [o, d, Fe, Ee]
  );
  if (!t) return null;
  const me = $.find((y) => y.providerId === _) ?? null, nt = async () => {
    if (!f) return;
    const y = await f();
    Y(y.encryptionAvailable), S(y.records);
  }, ot = async () => {
    if (!R || !O) return;
    const y = W.trim();
    if (!y) {
      Z("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    J(!0), Z(null);
    try {
      const ee = await O({
        providerId: _,
        rawApiKey: y
      });
      w(""), Z(ee.messageZh), ee.ok && ee.record ? S((te) => [
        ...te.filter((xe) => xe.providerId !== ee.record.providerId),
        ee.record
      ]) : await nt();
    } finally {
      J(!1);
    }
  }, $e = async () => {
    if (!K) {
      Z("当前预览环境未连接连通性测试通道。");
      return;
    }
    J(!0), Z(null);
    try {
      const y = await K(_);
      Z(y.messageZh), y.record ? S((ee) => [
        ...ee.filter((te) => te.providerId !== y.record.providerId),
        y.record
      ]) : await nt();
    } finally {
      J(!1);
    }
  }, ye = async () => {
    if (A) {
      J(!0), Z(null);
      try {
        await A(_), S(
          (y) => y.filter((ee) => ee.providerId !== _)
        ), w(""), Z(`已清除 ${_} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        J(!1);
      }
    }
  }, Re = (y) => {
    const te = n.enabledModelIds.includes(y) ? n.enabledModelIds.filter((xe) => xe !== y) : [...n.enabledModelIds, y];
    x({ enabledModelIds: te });
  }, Qe = () => {
    Be(null);
    const y = U.trim().toLowerCase();
    if (!Gs(y)) {
      Be(
        `端点 ID 格式需为 ${fa}。`
      );
      return;
    }
    const ee = Number(ne);
    if (!Number.isFinite(ee) || ee < 0 || ee > 100) {
      Be("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const te = Ks.parse({
      modelId: y,
      displayName: be.trim() || `自定义 · ${y}`,
      modality: p,
      isCustomEndpoint: !0,
      supportsImageToVideo: p === "video",
      estimatedUnitCostUsd: ee,
      typicalLatencySec: p === "video" ? 30 : 6,
      strengthTags: p === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), xe = [
      ...n.customFalEndpoints.filter(
        (se) => se.modelId !== te.modelId
      ),
      te
    ], Me = n.enabledModelIds.includes(te.modelId) ? n.enabledModelIds : [...n.enabledModelIds, te.modelId];
    x({
      customFalEndpoints: xe,
      enabledModelIds: Me
    }), ce(""), he(""), H(!1);
  }, Ve = (y) => {
    x(y === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : y === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, He = () => {
    const y = Number(ve), ee = Number(ge), te = Number(Ye), xe = qs.safeParse({
      ...o,
      runCostCapUsd: y,
      projectCostCapUsd: ee,
      cycleCostCapUsd: te,
      cyclePeriod: B,
      autoFallbackToAskOnCap: !0
    });
    if (!xe.success) {
      ue({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    v(xe.data), ue({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${xe.data.runCostCapUsd.toFixed(2)} / 工程 $${xe.data.projectCostCapUsd.toFixed(2)} / ${xa[xe.data.cyclePeriod]} $${xe.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ze = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Te = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ue.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ue.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${xa[Ue.cyclePeriod]}）`,
      usage: Ue.cycle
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
              onClick: m,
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
                      className: `ovs-vault-hw-badge ${R ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: L ? P ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                L && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ci.map((y) => {
                    const ee = $.find((te) => te.providerId === y.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": _ === y.id,
                        "data-testid": `vault-provider-tab-${y.id}`,
                        className: `ovs-provider-tab ${_ === y.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          z(y.id), w(""), Z(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: y.labelZh }),
                          ee && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      y.id
                    );
                  }) }),
                  me ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${me.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: me.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: me.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const y = ui(
                            me.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${y.tone}`,
                              "data-testid": "vault-verify-status",
                              children: y.text
                            }
                          );
                        })()
                      ]
                    }
                  ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                    "当前未配置 ",
                    _,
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
                        placeholder: _ === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${_} API Key（硬件加密，永不写入工程文件）`,
                        value: W,
                        disabled: !R || T,
                        onChange: (y) => w(y.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !R || T,
                        onClick: () => void ot(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !K || T,
                        onClick: () => void $e(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !A || T || !me,
                        onClick: () => void ye(),
                        children: "清除"
                      }
                    )
                  ] }),
                  Q && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: Q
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
                        onChange: (y) => x({
                          preferMotionGraphicForGraphics: y.target.checked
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
                      ].map((y) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${y.id}`,
                          className: `ovs-mode-pill ${Ze === y.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ve(y.id),
                          children: y.label
                        },
                        y.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Se.map((y) => {
                  const ee = Na(y.modelId), te = n.enabledModelIds.includes(
                    y.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${te ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${y.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: te,
                            onChange: () => Re(y.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: y.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              ga[y.modality],
                              y.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: y.modelId,
                                children: y.modelId
                              }
                            ),
                            !ee && /* @__PURE__ */ e.jsxs("span", { children: [
                              Ns(
                                y.unitPriceUsd ?? y.estimatedUnitCostUsd ?? void 0,
                                y.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              y.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(ys, { endpointId: y.modelId })
                        ] })
                      ]
                    },
                    y.modelId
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
                        H((y) => !y), Be(null);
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
                ae && /* @__PURE__ */ e.jsxs(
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
                          value: U,
                          onChange: (y) => ce(y.target.value)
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
                          onChange: (y) => he(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: p,
                          onChange: (y) => re(y.target.value),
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
                          onChange: (y) => Le(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Qe,
                          children: "确认添加"
                        }
                      ),
                      Xe && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: Xe })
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
                      children: ["daily", "weekly", "monthly"].map((y) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${y}`,
                          className: `ovs-mode-pill ${B === y ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => oe(y),
                          children: xa[y]
                        },
                        y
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
                        onChange: (y) => Oe(y.target.value)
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
                        onChange: (y) => at(y.target.value)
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
                        value: Ye,
                        onChange: (y) => _e(y.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: He,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                X && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: X.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: X.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Te.map(({ key: y, labelZh: ee, usage: te }) => {
                  const xe = Math.min(100, Math.round(te.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${y}`,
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
                            style: { width: `${xe}%` }
                          }
                        ) })
                      ]
                    },
                    y
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(di, { probe: E, copyText: F })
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
  statusTone: u = "info",
  handoffPromptText: g = null,
  autoExpandPrompt: m = !1,
  onClose: x,
  onRefresh: v,
  onAuthorizeBot: f,
  onSetDefaultLead: N,
  onProposeNewBot: E,
  onCopyPrompt: F
}) {
  const [O, A] = r.useState(!1), [K, _] = r.useState(!1), [z, $] = r.useState(m), [S, P] = r.useState(m);
  m && !S ? (P(!0), $(!0)) : !m && S && P(!1);
  const [Y, W] = r.useState("idle"), [w, T] = r.useState("VideoDirectorBot"), [J, Q] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    W("idle");
  }, [g]), !t) return null;
  const Z = Array.isArray(n) ? n : [], L = Z.filter((p) => p.origin === "orca_real_bot"), R = L.filter(
    (p) => p.linkState === "linked_ready" || p.linkState === "needs_mcp_setup"
  ), ae = L.filter(
    (p) => p.linkState === "capable_unbound"
  ), H = L.filter(
    (p) => p.linkState === "unrelated_hidden"
  ), U = Z.filter(
    (p) => p.origin === "builtin_local_perspective"
  ), ce = (p) => {
    p.preventDefault();
    const re = w.trim(), ne = J.trim();
    !re || !ne || (W("idle"), E(re, ne));
  }, be = async () => {
    if (!g || !F) return;
    let p = !1;
    try {
      p = !!await F(g);
    } catch {
      p = !1;
    }
    p ? W("copied") : (W("failed"), $(!0));
  }, he = (p) => {
    const re = p.hostLabel ?? (p.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${p.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${p.botId}`,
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
                onClick: x,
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
                    "aria-expanded": z,
                    onClick: () => $((p) => !p),
                    children: z ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                z && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: g
                    }
                  ),
                  F && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: Y === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": Y,
                      onClick: () => {
                        be();
                      },
                      children: Y === "copied" ? "已重新复制 ✓" : Y === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: R.length })
                ] }),
                R.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: U.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: R.map((p) => {
                  const re = p.botId === o, ne = p.linkState === "linked_ready" && !p.paused;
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
                              className: `aio-status-dot ${ne ? "dot-ok" : p.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
                              he(p),
                              re && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              p.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              p.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: p.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          p.linkState === "linked_ready" && !re && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${p.botId}`,
                              onClick: () => N(p.botId),
                              children: "设为默认"
                            }
                          ),
                          p.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${p.botId}`,
                              onClick: () => f(p.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${p.botId}`,
                              onClick: () => f(p.botId, "unbind"),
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
                          onClick: () => f(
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
                    "aria-expanded": O,
                    onClick: () => A((p) => !p),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        H.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: O ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                O && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: H.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : H.map((p) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => f(p.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: K ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: ce,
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
                    onChange: (p) => T(p.target.value)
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
                    onChange: (p) => Q(p.target.value)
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
                    onClick: () => _(!1),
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
            onClick: () => _(!0),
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
function yt(t, s, n) {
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
  busy: u = !1,
  provisioningResult: g = null,
  statusMessage: m = null,
  statusTone: x = "info",
  errorMessage: v = null,
  autoExpandPrompt: f = !1,
  onClose: N,
  onRefreshGroups: E,
  onImportGroup: F,
  onProvisionTemplate: O,
  onRefreshTemplateStatus: A,
  onCopyGuidedSetup: K
}) {
  const _ = r.useMemo(
    () => i.filter((h) => h.groupKind !== "custom_bots"),
    [i]
  ), z = r.useMemo(() => {
    const h = /* @__PURE__ */ new Map();
    for (const M of l)
      M.origin === "orca_real_bot" && !h.has(M.botId) && h.set(M.botId, hi(M));
    for (const M of i)
      for (const V of M.members)
        h.has(V.botId) || h.set(V.botId, V);
    return Array.from(h.values());
  }, [l, i]), $ = _.length > 0, S = _.find((h) => h.isVideoStudioCapable !== !1) ?? _[0] ?? null, [P, Y] = r.useState(s), [W, w] = r.useState(
    () => $ ? "orca-group" : "custom-bots"
  ), [T, J] = r.useState(!1), [Q, Z] = r.useState("all"), [L, R] = r.useState(
    () => S?.groupId ?? ""
  ), [ae, H] = r.useState(
    () => $ && S ? S.members.map((h) => h.botId) : Xt(z)
  ), [U, ce] = r.useState(() => {
    const h = $ && S ? S.members.map((V) => V.botId) : Xt(z), M = $ && S ? S.members : z;
    return yt(M, h, "");
  }), [be, he] = r.useState(!0), [p, re] = r.useState(!1), [ne, Le] = r.useState(""), [Xe, Be] = r.useState("ai-ad-4bot-crew"), ve = r.useMemo(
    () => Gt.find(
      (h) => h.templateId === Xe
    ) ?? Gt[0],
    [Xe]
  ), [Oe, ge] = r.useState(
    ve.defaultGroupName
  ), [at, Ye] = r.useState(""), [_e, B] = r.useState(
    () => ve.members.map((h) => h.roleKey)
  ), [oe, X] = r.useState(
    () => Object.fromEntries(
      ve.members.map((h) => [h.roleKey, h.defaultName])
    )
  ), [ue, Se] = r.useState(
    () => ve.members.find((h) => h.isDefaultLead)?.roleKey ?? ve.members[0].roleKey
  ), [Fe, Ee] = r.useState(!1), [Ue, me] = r.useState(f), [nt, ot] = r.useState(f);
  f && !nt ? (ot(!0), me(!0)) : !f && nt && ot(!1);
  const [$e, ye] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (Y(s), J(!1));
  }, [t, s]);
  const Re = r.useMemo(() => {
    const h = _.map((V) => `${V.groupId}:${V.members.map((je) => je.botId).join(",")}`).join("|"), M = z.map((V) => V.botId).join(",");
    return `${h}::${M}`;
  }, [_, z]);
  r.useEffect(() => {
    if (!T) {
      const h = _.length > 0 ? "orca-group" : "custom-bots";
      if (w(h), h === "orca-group") {
        const M = _.find((V) => V.groupId === L) ?? _.find((V) => V.isVideoStudioCapable !== !1) ?? _[0];
        if (M) {
          R(M.groupId);
          const V = M.members.map((je) => je.botId);
          H(V), ce(
            (je) => yt(M.members, V, je)
          );
        }
      } else {
        const M = Xt(z);
        H(M), ce(
          (V) => yt(z, M, V)
        );
      }
    }
  }, [Re, T]);
  const Qe = (h) => {
    const M = Gt.find(
      (V) => V.templateId === h
    );
    M && (Be(M.templateId), ge(M.defaultGroupName), B(M.members.map((V) => V.roleKey)), X(
      Object.fromEntries(M.members.map((V) => [V.roleKey, V.defaultName]))
    ), Se(
      M.members.find((V) => V.isDefaultLead)?.roleKey ?? M.members[0].roleKey
    ), ye("idle"));
  }, Ve = (h) => {
    B((M) => {
      if (M.includes(h)) {
        if (M.length <= 1) return M;
        const V = M.filter((je) => je !== h);
        return ue === h && V[0] && Se(V[0]), V;
      }
      return [...M, h];
    });
  };
  if (!t) return null;
  const He = _.filter(
    (h) => h.isVideoStudioCapable !== !1
  ), Ze = _.filter(
    (h) => h.isVideoStudioCapable === !1
  ), Te = ne.trim().toLowerCase(), y = Te ? Ze.map((h) => ({
    ...h,
    members: h.members.filter(
      (M) => M.displayName.toLowerCase().includes(Te) || M.specialtySummary.toLowerCase().includes(Te)
    )
  })).filter(
    (h) => h.name.toLowerCase().includes(Te) || h.members.length > 0
  ) : Ze, ee = He.length > 0 ? p ? [...He, ...y] : He : p ? y : [], te = ee.find((h) => h.groupId === L) ?? ee[0] ?? null, xe = (h) => {
    if (J(!0), w(h), h === "custom-bots") {
      const M = Xt(z);
      H(M), ce(yt(z, M, ""));
    } else if (te) {
      const M = te.members.map((V) => V.botId);
      H(M), ce(yt(te.members, M, ""));
    }
  }, Me = (h) => {
    R(h.groupId);
    const M = h.members.map((V) => V.botId);
    H(M), ce(yt(h.members, M, ""));
  }, se = W === "orca-group" ? te?.members ?? [] : z, it = W === "custom-bots" && Q === "local" ? z.filter((h) => !h.isRemoteHost) : se, ke = new Set(ae), ht = se.filter(
    (h) => ke.has(h.botId)
  ), et = ht.length, tt = se.length, Je = se.some((h) => !h.isRemoteHost), st = se.some((h) => h.isRemoteHost === !0), Ke = Je && st, C = (h) => {
    H((M) => {
      const V = M.includes(h), je = V ? M.filter((lt) => lt !== h) : [...M, h];
      return V && U === h ? ce(yt(se, je, "")) : !V && !U && ce(h), je;
    });
  }, G = (h) => {
    H((M) => M.includes(h) ? M : [...M, h]), ce(h);
  }, le = () => {
    const h = it.map((M) => M.botId);
    H((M) => {
      const V = Array.from(/* @__PURE__ */ new Set([...M, ...h]));
      return ce(
        (je) => yt(se, V, je)
      ), V;
    });
  }, pe = () => {
    H([]), ce("");
  }, Ie = () => {
    const h = se.filter((M) => !M.isRemoteHost).map((M) => M.botId);
    H(h), ce(
      (M) => yt(se, h, M)
    );
  }, ze = () => {
    if (et === 0) return;
    const h = ht.map((V) => V.botId), M = U && h.includes(U) ? U : h[0] ?? null;
    if (W === "orca-group" && te) {
      F({
        groupId: te.groupId,
        groupName: te.name,
        memberBotIds: h,
        defaultResponderBotId: M,
        attachMissingMcp: be
      });
      return;
    }
    F({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: h,
      defaultResponderBotId: M,
      attachMissingMcp: be
    });
  }, Pe = () => {
    const h = {};
    for (const V of _e) {
      const je = (oe[V] ?? "").trim();
      je && (h[V] = je);
    }
    const M = at.trim();
    ye("idle"), O({
      templateId: ve.templateId,
      groupName: Oe.trim() || ve.defaultGroupName,
      selectedRoleKeys: [..._e],
      memberNameOverrides: h,
      defaultLeadRoleKey: ue,
      ...M ? { worktreeSelector: M } : {},
      attachMissingMcp: !0
    });
  }, we = () => {
    const h = ve.members.filter((M) => _e.includes(M.roleKey)).map((M) => ({
      roleKey: M.roleKey,
      requestedName: (oe[M.roleKey] ?? M.defaultName).trim(),
      isDefaultLead: M.roleKey === ue
    }));
    A({
      templateId: ve.templateId,
      groupName: Oe.trim() || ve.defaultGroupName,
      memberRequests: h,
      attachMissingMcp: !0
    });
  }, We = g?.botPromptText ?? g?.guidedGroupSetupPayload?.starterPromptZh ?? null, c = async () => {
    if (!We || !K) return;
    let h = !1;
    try {
      h = !!await K(We);
    } catch {
      h = !1;
    }
    h ? ye("copied") : (ye("failed"), me(!0));
  }, D = g?.memberStatuses ?? [], rt = D.filter(
    (h) => h.state === "ready_linked"
  ).length, St = D.length, bt = _.length === 0 && z.length === 0, Ft = u ? "正在接入本工程…" : W === "orca-group" && te ? `导入「${te.name}」（${et} 位成员）` : `接入已选 ${et} 位 Bot`, jt = (h) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: h }),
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
                onClick: le,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: pe,
                children: "清空"
              }
            ),
            Ke && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Ie,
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
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: it.map((M) => {
          const V = ke.has(M.botId), je = V && M.botId === U, lt = M.hostLabel ?? (M.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${V ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${M.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${M.botId}`,
                      "aria-label": `选择 ${M.displayName}`,
                      checked: V,
                      onChange: () => C(M.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${M.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: M.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${M.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${M.botId}`,
                          children: lt
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${M.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: M.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: M.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${je ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${M.botId}`,
                    "aria-pressed": je,
                    onClick: () => G(M.botId),
                    children: je ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            M.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: be,
              onChange: (M) => he(M.target.checked)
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
              onClick: () => Y("import-group"),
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
              onClick: () => Y("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        m && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${x}`,
            role: x === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": x,
            children: m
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
                          className: `ovs-import-mode-btn ${W === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": W === "orca-group",
                          onClick: () => xe("orca-group"),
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
                          onClick: () => xe("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  W === "orca-group" && Ze.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    p && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ne,
                        onChange: (h) => Le(h.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": p,
                        onClick: () => re((h) => !h),
                        children: p ? "收起其他项目群组" : `展开其他项目群组 (${Ze.length})`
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
                            className: `ovs-import-mode-btn ${Q === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": Q === "local",
                            onClick: () => Z("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${Q === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": Q === "all",
                            onClick: () => Z("all"),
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
                      onClick: E,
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
                        onClick: () => Y("create-template"),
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
                      z.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => xe("custom-bots"),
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
                    children: ee.map((h) => {
                      const M = te?.groupId === h.groupId, V = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${M ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${h.groupId}`,
                          "aria-pressed": M,
                          onClick: () => Me(h),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: h.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${h.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${h.groupId}`,
                                    children: V
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  h.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.members.map((je) => je.displayName).join(" · ") })
                          ]
                        },
                        h.groupId
                      );
                    })
                  }
                ),
                te && jt(`成员勾选：${te.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: u || !te || et === 0,
                    onClick: ze,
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
                    onClick: ze,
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
                  children: Gt.map((h) => {
                    const M = h.templateId === ve.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${M ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${h.templateId}`,
                        "aria-pressed": M,
                        onClick: () => Qe(h.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: h.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              h.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: h.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: h.members.map((V) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: V.isDefaultLead ? `★ ${V.defaultName}` : V.defaultName }, V.roleKey)) })
                        ]
                      },
                      h.templateId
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
                  "aria-expanded": Fe,
                  onClick: () => Ee((h) => !h),
                  children: Fe ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              Fe && /* @__PURE__ */ e.jsxs(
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
                            value: Oe,
                            onChange: (h) => ge(h.target.value),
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
                            onChange: (h) => Ye(h.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ve.members.map((h) => {
                      const M = _e.includes(h.roleKey), V = h.roleKey === ue;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${M ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${h.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${h.roleKey}`,
                                checked: M,
                                onChange: () => Ve(h.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${h.roleKey}`,
                                    disabled: !M,
                                    value: oe[h.roleKey] ?? h.defaultName,
                                    onChange: (je) => X((lt) => ({
                                      ...lt,
                                      [h.roleKey]: je.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !M,
                                    className: `ovs-crown-btn ${V ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${h.roleKey}`,
                                    onClick: () => Se(h.roleKey),
                                    children: V ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.purposeOneLine })
                            ] })
                          ] })
                        },
                        h.roleKey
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
                    disabled: u || _e.length === 0,
                    onClick: Pe,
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
                    onClick: we,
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
                            rt,
                            " / ",
                            St
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: D.map((h) => {
                      const M = ts[h.state] ?? ts.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${h.roleKey}`,
                          "data-approval-state": h.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: h.isDefaultLead ? `★ ${h.displayName}` : h.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${M.cls}`, children: M.label })
                          ]
                        },
                        h.roleKey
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
                    "aria-expanded": Ue,
                    onClick: () => me((h) => !h),
                    children: Ue ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Ue && /* @__PURE__ */ e.jsxs(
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
function bi(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Wi({
  open: t,
  locale: s,
  pendingPatches: n,
  pendingNeedsMeCards: o,
  activeExecutionPlan: i,
  conflictSessions: l,
  autoApprovePolicy: d,
  conflictAuditLog: u,
  rolledBackAuditIds: g,
  activeComparePatchId: m,
  activeCompareCandidateId: x,
  onClose: v,
  onAcceptPatch: f,
  onRejectPatch: N,
  onToggleComparePatch: E,
  onSelectNeedsMeOption: F,
  onFreeformNeedsMeReply: O,
  onToggleSplitCompareCandidate: A,
  onToggleAutoApprovePolicy: K,
  onRollbackConflictAudit: _
}) {
  if (!t) return null;
  const z = new Set(g), $ = [...u].reverse().find((S) => !z.has(S.auditId));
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
            children: o.map((S) => {
              const P = S.conflictId ? l.find((Y) => Y.conflictId === S.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                vs,
                {
                  locale: s,
                  card: S,
                  activePlan: i,
                  conflictSession: P,
                  autoApprovePolicy: d,
                  conflictAuditLog: u,
                  rolledBackAuditIds: g,
                  activeCompareCandidateId: x,
                  onSelectOption: F,
                  onFreeformReply: O,
                  onToggleSplitComparePatch: A,
                  onToggleAutoApprovePolicy: K,
                  onRollbackConflictAudit: _
                },
                S.decisionId
              );
            })
          }
        ),
        $ && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                $.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => _($.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((S) => {
          const P = bi(S.authorBotId), Y = m === S.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${S.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: S.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${S.patchId}`,
                      onClick: () => f(S.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Y ? "aio-btn-active" : ""}`,
                      onClick: () => E(S.patchId),
                      children: Y ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => N(S.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            S.patchId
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
function Ui({ project: t, clip: s, queueAvailable: n, ready: o, quote: i, run: l, adopt: d, audition: u, openSettings: g }) {
  const [m, x] = r.useState(!1), [v, f] = r.useState([]), [N, E] = r.useState(""), [F, O] = r.useState(5), [A, K] = r.useState("480p"), [_, z] = r.useState("16:9"), [$, S] = r.useState(!1), [P, Y] = r.useState({}), [W, w] = r.useState(), [T, J] = r.useState(!1), [Q, Z] = r.useState(), L = t.modelPoolConfig ?? rs, R = r.useMemo(() => os(L.customFalEndpoints).filter((p) => p.modality === "video" && L.enabledModelIds.includes(p.modelId)), [L]), ae = s?.id ?? "new-shot", H = r.useMemo(() => {
    const p = v.filter((ne) => R.some((Le) => Le.modelId === ne)), re = (ne) => P[ne]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: ae,
      prompt: N.trim(),
      endpointIds: (p.length ? p : R.slice(0, 1).map((ne) => ne.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: F,
      resolution: A,
      aspectRatio: _,
      audio: $,
      startImageUrl: P.startImageUrl?.trim() || void 0,
      endImageUrl: P.endImageUrl?.trim() || void 0,
      videoUrl: P.videoUrl?.trim() || void 0,
      referenceImageUrls: re("referenceImageUrls"),
      referenceVideoUrls: re("referenceVideoUrls"),
      referenceAudioUrls: re("referenceAudioUrls")
    };
  }, [N, R, v, m, ae, t.id, F, A, _, $, P]);
  r.useEffect(() => {
    if (!n || !o || !i || !H.prompt || !H.endpointIds.length || !H.durationSec || H.durationSec < 2 || H.durationSec > 45) return;
    let p = !0;
    const re = setTimeout(() => {
      i(H).then((ne) => {
        p && w({ request: H, quote: ne });
      }).catch(() => {
        p && w({ request: H, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      p = !1, clearTimeout(re);
    };
  }, [n, o, i, H, t.costLedger, t.budgetGuard]);
  const U = W?.request === H ? W.quote : void 0, ce = U?.ok ? U.reservedCostUsd : U?.estimatedCostUsd, be = t.tracks.filter((p) => p.kind === "take-candidates").flatMap((p) => p.clips.flatMap((re) => re.takes.filter((ne) => ne.mediaRef.metadata?.gatewayProviderId === "fal").map((ne) => ({ carrier: re, take: ne })))), he = async () => {
    if (!(T || !U?.ok)) {
      J(!0), Z(void 0);
      try {
        Z(await l({ ...H, confirmedMaxCostUsd: U.reservedCostUsd }));
      } catch {
        Z({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        J(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    n ? o ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: T, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: m, onChange: (p) => x(p.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...H.endpointIds] : H.endpointIds[0] ?? "",
            onChange: (p) => f(Array.from(p.target.selectedOptions, (re) => re.value).slice(0, 3)),
            children: [
              !R.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              R.map((p) => /* @__PURE__ */ e.jsx("option", { value: p.modelId, children: p.displayName }, p.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面描述",
        /* @__PURE__ */ e.jsx("textarea", { value: N, maxLength: 4e3, onChange: (p) => E(p.target.value) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: F, onChange: (p) => O(Number(p.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: A, onChange: (p) => K(Ea.parse(p.target.value)), children: Ea.options.map((p) => /* @__PURE__ */ e.jsx("option", { children: p }, p)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: _, onChange: (p) => z(Ta.parse(p.target.value)), children: Ta.options.map((p) => /* @__PURE__ */ e.jsx("option", { children: p }, p)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: $, onChange: (p) => S(p.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        xi.map(([p, re]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          re,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: P[p] ?? "",
              placeholder: p.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ne) => Y({ ...P, [p]: ne.target.value })
            }
          )
        ] }, p))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        ce !== void 0 && `预占 $${ce.toFixed(2)} · `,
        U?.ok ? "预算充足" : U?.messageZh ?? "填写生成参数后显示预算与费用。",
        U?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void he(), disabled: !U?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头直出仅在桌面端可用。当前处于离线演示模式，不会发起外部请求或产生费用。" }),
    (T || Q) && /* @__PURE__ */ e.jsx("p", { role: "status", children: T ? "正在生成并下载候选镜头…" : Q?.messageZh }),
    Q?.lanes?.filter((p) => !p.ok).map((p) => /* @__PURE__ */ e.jsxs("small", { children: [
      p.endpointId,
      "：",
      p.errorMessage ?? "生成失败"
    ] }, p.endpointId)),
    be.map(({ carrier: p, take: re }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: re.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => u(p.id, re.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => d(re.id), children: "采用到主轨 V1" })
    ] }, re.id))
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
