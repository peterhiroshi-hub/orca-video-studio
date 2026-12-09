/* Bundled offline from IcestoneTech/video-studio-core@b073c83d3129e5eb470144560105ab3b68494da8 (@ovs/workbench-ui) */
import { a2 as oa, y as ks, E as ws, a3 as Qt, k as ft, Q as ts, I as ea, a4 as Ss, a5 as Ms, a6 as Is, a7 as _s, j as wa, a8 as Et, a9 as Pt, aa as Sa, ab as Ma, ac as Ts, ad as as, ae as Es, af as Fs, ag as ss, K as Re, N as Ia, ah as $s, e as Ds, d as Rs, ai as Ps, J as As, aj as Os, ak as zs, al as Ls, am as ga, an as Bs, ao as ra, ap as ns, aq as Hs, ar as is, as as os, at as Ws, au as Us, av as Vs, aw as Zs, ax as Gt, H as _a, m as Ta } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Gs, e as Ks, N as qs, g as la, a as Ea, r as Fa, W as Xs, p as Ys, C as Js, b as rs, d as Qs, f as en, h as Kt, i as tn, j as an, k as sn, l as ta, m as aa, n as ls, o as da, M as $a, P as Da, q as Ra } from "./ovs-engines.js";
const nn = Gs();
function sa(t) {
  const s = /* @__PURE__ */ new Set(), n = [];
  for (const o of [...t, ...nn])
    s.has(o.id) || (s.add(o.id), n.push(o));
  return n;
}
function Pa(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Ks(t) };
  } catch (s) {
    return s instanceof qs ? {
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
function Aa() {
  return new Xs();
}
function xi(t) {
  return Ys(t);
}
function Oa(t) {
  const s = t.width ?? 320, n = t.height ?? 180, o = t.decodedFrames?.[t.activeClip?.id ?? ""] ?? la(s, n, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), i = sa(t.luts), l = t.transitionBlend;
  if (l) {
    const d = l.fadeFromBlack ? Ea(s, n, [10, 14, 24, 255]) : (l.fromSeed ? t.decodedFrames?.[l.fromSeed] : void 0) ?? (l.fromSeed && l.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(s, n, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: l.fromSeed
    }) : o), u = l.fadeToBlack ? Ea(s, n, [10, 14, 24, 255]) : (l.toSeed ? t.decodedFrames?.[l.toSeed] : void 0) ?? (l.toSeed && l.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(s, n, {
      frameIndex: t.playhead.value + 8,
      clipSeed: l.toSeed,
      includeChromaPatch: !0
    }) : o), x = t.graph.nodes.find((b) => b.kind === "output"), f = x ? t.graph.edges.find((b) => b.toNodeId === x.id) : void 0;
    if (x && f) {
      const b = {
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
            position: { x: x.position.x - 120, y: x.position.y },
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
          ...t.graph.edges.filter((j) => j.id !== f.id),
          {
            id: "__tr_e_primary",
            fromNodeId: f.fromNodeId,
            fromPort: f.fromPort,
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
            toNodeId: x.id,
            toPort: f.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: b,
        sourceFrame: d,
        secondarySources: { secondary: u },
        luts: i
      }) : Fa(
        {
          graph: b,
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
  }) : Fa(
    {
      graph: t.graph,
      sourceFrame: o,
      luts: i
    },
    t.capability
  );
}
const on = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Na = null;
function ya(t, s = {}) {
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
function rn(t, s, n) {
  const o = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (j) => j.kind !== "take-candidates"
  ), l = t.tracks.length - i.length, d = i.reduce(
    (j, m) => j + m.clips.length,
    0
  ), u = t.tracks.reduce((j, m) => j + m.clips.length, 0);
  if (s === "otio") {
    const j = za(t, "otio", n);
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
          manifest: j,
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
        { label: "Schema", value: `OTIO ${j.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (s === "fcpxml") {
    const j = za(t, "fcpxml", n);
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
          manifest: j,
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
  const x = ya(t, n.localRender), f = n.alphaMode ?? "none", b = n.outputDir ?? ".work/renders";
  return {
    format: s,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: x.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: b,
        alphaMode: f,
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
      { label: "Alpha", value: f }
    ]
  };
}
function Yt(t, s, n = {}) {
  const o = n.provider !== void 0 ? n.provider : Na;
  if (!o)
    return rn(t, s, n);
  const i = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const m = o.serializeProjectToOtio(t, {
      schemaVersion: n.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
      includeMarkers: n.otio?.includeMarkers ?? !0,
      prettyPrint: n.otio?.prettyPrint ?? !0
    }), v = o.validateOtioDocument(m.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: m.json,
      validationValid: v.valid,
      validationIssues: v.issues.map((I) => `${I.path}: ${I.message}`),
      warnings: m.warnings,
      metrics: [
        { label: "Tracks", value: String(v.summary.trackCount) },
        { label: "Clips", value: String(v.summary.clipCount) },
        { label: "Gaps", value: String(v.summary.gapCount) },
        { label: "Markers", value: String(v.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const m = o.exportProjectToFcpxml(t, {
      version: n.fcpxml?.version ?? "1.10",
      targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
    }), v = o.validateFcpxmlDocument(
      m.xml,
      t
    );
    return {
      format: s,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: m.xml,
      validationValid: v.valid,
      validationIssues: v.issues.map((I) => `${I.path}: ${I.message}`),
      warnings: m.warnings,
      metrics: [
        { label: "Resources", value: String(m.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            m.summary.committedVideoClips + m.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(m.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(m.summary.excludedUnadoptedTakes)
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
    const m = n.captureOverlayAssets(t, l, { outputDir: d });
    m && typeof m == "object" && !("then" in m && typeof m.then == "function") && (u = m);
  }
  const x = u !== void 0 && Object.keys(u).length > 0, f = o.planFfmpegRender(t, l, {
    outputDir: d,
    alphaMode: n.alphaMode,
    ...n.mediaPathMap ? { mediaPathMap: n.mediaPathMap } : {},
    ...x ? { commercialMotionOverlayMap: u } : {},
    ...n.overlayFpsMap && Object.keys(n.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: n.overlayFpsMap } : {}
  }), b = [...f.warnings];
  !x && !n.captureOverlayAssets && b.push(
    "Browser/plugin environment: generated deterministic FFmpeg CLI plan only without local offscreen motion compositing; use the Electron desktop host for local offscreen capture & FFmpeg execution."
  );
  const j = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${f.outputPath}`,
    `# Codec: ${f.videoCodec} (${f.pixelFormat}, alpha=${f.alphaMode}) + ${f.audioCodec}`,
    `# Duration: ${f.durationSeconds.toFixed(2)}s @ ${f.fps} fps (${f.width}x${f.height})`,
    "",
    f.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(f.args, null, 2)
  ];
  return {
    format: s,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: l.outputFileName,
    mimeType: "text/plain",
    content: j.join(`
`),
    validationValid: f.args.length > 0 && f.executable === "ffmpeg",
    validationIssues: [],
    warnings: b,
    metrics: [
      { label: "Codec", value: f.videoCodec },
      { label: "Pixel Format", value: f.pixelFormat },
      { label: "Alpha", value: f.alphaMode },
      { label: "argv Tokens", value: String(f.args.length) }
    ]
  };
}
async function ln(t, s, n = {}) {
  if (s === "local-render" && n.captureOverlayAssets) {
    if (n.signal?.aborted)
      return Yt(t, s, {
        ...n,
        captureOverlayAssets: void 0
      });
    const o = n.provider !== void 0 ? n.provider : Na, i = o ? o.createDefaultLocalRenderSpec(t, n.localRender) : ya(t, n.localRender), l = n.outputDir ?? ".work/renders", u = {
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
function za(t, s, n = {}) {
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
  const l = n.provider !== void 0 ? n.provider : Na, d = l ? l.createDefaultLocalRenderSpec(t, n.localRender) : ya(t, n.localRender);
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
function dn(t, s) {
  const n = ea(t), o = ea(s);
  return n.num === o.num && n.den === o.den;
}
function fa(t, s) {
  return dn(t.rate, s) ? { value: t.value, rate: s } : ts(t, s, "nearest");
}
function fi(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const n = s.clips.find((o) => o.id === t.selectedClipId);
    if (n) return n;
  }
  return null;
}
function wt(t, s) {
  return fa(t.sourceRange.duration, s).value;
}
function cn(t, s = 15) {
  const n = t.settings.fps, o = Math.max(1, Math.round(n));
  let i = o * s;
  for (const l of t.tracks)
    for (const d of l.clips) {
      const u = d.timelineStart.value + wt(d, n);
      u > i && (i = u);
    }
  return Math.max(o, i);
}
function La(t, s) {
  if (s === "in")
    return ca.find((o) => o > t + 1e-6) ?? Rt;
  for (let n = ca.length - 1; n >= 0; n--) {
    const o = ca[n];
    if (o < t - 1e-6)
      return o;
  }
  return Dt;
}
function un(t) {
  const s = t.settings.fps, n = [];
  for (const o of t.tracks)
    if (o.kind === "audio") {
      for (const i of o.markers)
        if (i.kind === "beat" && i.beat) {
          const l = fa(i.time, s);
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
        const l = fa(i.sourceRange.duration, s);
        for (const d of i.beatMarkers) {
          if (d.time.value < 0 || ks(d.time, l) > 0) continue;
          const u = ws(i.timelineStart, d.time, s);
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
function mn(t, s, n) {
  const o = Math.max(0, Math.floor(t)), i = Math.max(1, o), l = Math.max(1, Math.round(s)), d = n >= 4 ? 0.5 : n >= 2 ? 1 : n >= 1 ? 2 : n >= 0.5 ? 3 : 5, u = Math.max(1, Math.round(l * d)), x = [4, 5, 3, 2].find(
    (m) => u >= m && u % m === 0
  ), f = x ?? (u >= 4 ? 4 : Math.max(1, u)), b = [];
  let j = -1;
  for (let m = 0; m <= o; m += u) {
    m !== j && (b.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: Qt(ft(m, s)),
      isMajor: !0
    }), j = m);
    for (let v = 1; v < f; v += 1) {
      const I = x ? m + u / x * v : m + Math.round(u * v / f);
      I <= j || I >= m + u || I > o || (b.push({
        frame: I,
        pct: Math.min(100, I / i * 100),
        label: "",
        isMajor: !1
      }), j = I);
    }
  }
  return b;
}
function pn(t, s = 48) {
  let n = 2166136261;
  for (let l = 0; l < t.length; l++)
    n ^= t.charCodeAt(l), n = Math.imul(n, 16777619);
  const o = [], i = Math.max(8, s);
  for (let l = 0; l < i; l++) {
    n = Math.imul(n ^ l + 1, 1664525) + 1013904223;
    const d = (n >>> 0) % 1e3 / 1e3, u = 0.5 + 0.5 * Math.sin(l / i * Math.PI * 6), x = 0.2 + (0.45 * d + 0.3 * u);
    o.push(Number(Math.min(0.95, Math.max(0.18, x)).toFixed(3)));
  }
  return o;
}
function vi(t) {
  return Ss(t);
}
function gi(t, s) {
  return Ms(t, s);
}
const Ba = Object.freeze([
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
]), Ni = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), yi = Object.freeze([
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
function ji(t, s = 120, n = 48e3) {
  const o = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, s)), l = Math.round(o * n), d = new Float32Array(l), u = Math.round(60 / i * n), x = Math.round(0.025 * n);
  for (let f = 0; f < l; f += u) {
    const b = Math.min(l, f + x);
    for (let j = f; j < b; j += 1) {
      const m = 1 - (j - f) / x, v = (j - f) / n;
      d[j] = 0.85 * m * Math.sin(2 * Math.PI * 120 * v);
    }
  }
  return d;
}
const ds = "ovs.workbench.layout.v1", cs = 356, _t = 304, hn = 580, us = 312, Tt = 240, bn = 540, ms = 260, ua = 168, xn = 52, Wt = 8, ps = 42, fn = 360, vn = 260, gn = 300, hs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function mt(t, s, n) {
  const o = Math.max(s, n), i = Math.round(t);
  return Math.max(s, Math.min(o, i));
}
function bs(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Nn(t, s, n) {
  const o = (s ? Wt : 0) + (n ? Wt : 0), d = (s ? _t : 0) + (n ? Tt : ps) + o, u = Math.min(
    fn,
    Math.max(vn, t - d)
  );
  return t < 480 ? Math.min(u, Math.max(180, Math.floor(t * 0.45))) : u;
}
function ma(t, s, n, o) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, l = Number.isFinite(s) && s > 0 ? s : 900, d = o?.leftHubActive ?? !0, u = o?.rightDrawerOpen ?? !0, x = (d ? Wt : 0) + (u ? Wt : 0), f = Nn(
    i,
    d,
    u
  ), b = Math.max(
    180,
    Math.min(hn, Math.floor(i * 0.45))
  ), j = Math.max(
    180,
    Math.min(bn, Math.floor(i * 0.4))
  );
  let m, v, I, E, L, R;
  if (d && u) {
    const q = Math.max(
      0,
      Math.floor(i - x - f)
    ), H = Math.min(_t, b), C = Math.min(Tt, j);
    m = mt(n.leftHubWidth, H, b), v = mt(
      n.rightDrawerWidth,
      C,
      j
    );
    let T = m + v - q;
    if (T > 0) {
      const ee = Math.max(0, v - C), z = Math.min(T, ee);
      v -= z, T -= z;
    }
    if (T > 0) {
      const ee = Math.max(0, m - H), z = Math.min(T, ee);
      m -= z, T -= z;
    }
    if (T > 0) {
      const ee = Math.min(T, Math.max(0, v - 160));
      v -= ee, T -= ee;
    }
    if (T > 0) {
      const ee = Math.min(T, Math.max(0, m - 180));
      m -= ee, T -= ee;
    }
    if (T > 0) {
      const ee = Math.min(T, v);
      v -= ee, T -= ee, m = Math.max(0, m - T);
    }
    const G = Math.max(
      0,
      Math.floor(i - v - x - f)
    ), Z = Math.max(
      0,
      Math.floor(i - m - x - f)
    );
    E = Math.max(m, Math.min(b, G)), I = Math.min(_t, E), R = Math.max(v, Math.min(j, Z)), L = Math.min(Tt, R);
  } else if (d) {
    const q = Math.max(
      0,
      Math.floor(
        i - ps - x - f
      )
    );
    E = Math.max(
      Math.min(_t, q),
      Math.min(b, q)
    ), I = Math.min(_t, E), m = mt(n.leftHubWidth, I, E), R = j, L = Math.min(Tt, R), v = mt(n.rightDrawerWidth, L, R);
  } else if (u) {
    const q = Math.max(
      0,
      Math.floor(i - x - f)
    );
    R = Math.max(
      Math.min(Tt, q),
      Math.min(j, q)
    ), L = Math.min(Tt, R), v = mt(n.rightDrawerWidth, L, R), E = b, I = Math.min(_t, E), m = mt(n.leftHubWidth, I, E);
  } else
    E = b, I = Math.min(_t, E), m = mt(n.leftHubWidth, I, E), R = j, L = Math.min(Tt, R), v = mt(n.rightDrawerWidth, L, R);
  const X = xn + Wt, P = Math.max(
    0,
    Math.floor(l - X - ua)
  ), O = Math.min(
    gn,
    P
  ), D = Math.max(
    ua,
    Math.floor(l - X - O)
  ), k = Math.min(ua, D), B = mt(
    n.timelineHeight,
    k,
    D
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: v,
    timelineHeight: B,
    bounds: {
      leftMin: I,
      leftMax: E,
      rightMin: L,
      rightMax: R,
      timelineMin: k,
      timelineMax: D
    }
  };
}
function yn() {
  const t = {
    leftHubWidth: cs,
    rightDrawerWidth: us,
    timelineHeight: ms,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const s = window.localStorage.getItem(ds);
    if (!s) return t;
    const n = JSON.parse(s);
    if (!n || typeof n != "object") return t;
    const o = n, i = typeof o.leftHubWidth == "number" && Number.isFinite(o.leftHubWidth) && o.leftHubWidth > 0 ? Math.round(o.leftHubWidth) : t.leftHubWidth, l = typeof o.rightDrawerWidth == "number" && Number.isFinite(o.rightDrawerWidth) && o.rightDrawerWidth > 0 ? Math.round(o.rightDrawerWidth) : t.rightDrawerWidth, d = typeof o.timelineHeight == "number" && Number.isFinite(o.timelineHeight) && o.timelineHeight > 0 ? Math.round(o.timelineHeight) : t.timelineHeight, u = bs(o.trackDensity) ? o.trackDensity : t.trackDensity;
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
function jn(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        ds,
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
function Ha() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, s = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: s };
}
function Ci(t, s) {
  const n = s?.leftHubActive ?? !0, o = s?.rightDrawerOpen ?? !0, [i, l] = r.useState(
    () => yn()
  ), [d, u] = r.useState(() => Ha()), [x, f] = r.useState("none"), [b, j] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const z = () => {
      const U = t.current?.getBoundingClientRect(), J = Ha(), fe = U && Number.isFinite(U.width) && U.width > 0 ? Math.round(U.width) : J.width, be = U && Number.isFinite(U.height) && U.height > 0 ? Math.round(U.height) : J.height;
      u(
        (F) => F.width === fe && F.height === be ? F : { width: fe, height: be }
      );
    };
    z(), window.addEventListener("resize", z);
    let A = null;
    return typeof ResizeObserver < "u" && t.current && (A = new ResizeObserver((W) => {
      const U = W[0];
      if (!U) return;
      const { width: J, height: fe } = U.contentRect;
      if (J > 0 && fe > 0) {
        const be = Math.round(J), F = Math.round(fe);
        u(
          (N) => N.width === be && N.height === F ? N : { width: be, height: F }
        );
      }
    }), A.observe(t.current)), () => {
      window.removeEventListener("resize", z), A?.disconnect();
    };
  }, [t]);
  const m = r.useMemo(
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
  ), { bounds: v, leftHubWidth: I, rightDrawerWidth: E, timelineHeight: L } = m, R = i.trackDensity, X = hs[R], P = r.useCallback(
    (z) => {
      l((A) => {
        const W = z(A);
        return jn(W), W;
      });
    },
    []
  ), O = r.useCallback(
    (z) => {
      Number.isFinite(z) && P((A) => {
        const W = ma(
          d.width,
          d.height,
          {
            leftHubWidth: A.leftHubWidth,
            rightDrawerWidth: A.rightDrawerWidth,
            timelineHeight: A.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: o }
        ), U = mt(
          z,
          W.bounds.leftMin,
          W.bounds.leftMax
        ), J = n && o && A.rightDrawerWidth > W.rightDrawerWidth ? W.rightDrawerWidth : A.rightDrawerWidth;
        return A.leftHubWidth === U && A.rightDrawerWidth === J ? A : { ...A, leftHubWidth: U, rightDrawerWidth: J };
      });
    },
    [d.width, d.height, n, o, P]
  ), D = r.useCallback(() => {
    O(cs);
  }, [O]), k = r.useCallback(
    (z) => {
      Number.isFinite(z) && P((A) => {
        const W = ma(
          d.width,
          d.height,
          {
            leftHubWidth: A.leftHubWidth,
            rightDrawerWidth: A.rightDrawerWidth,
            timelineHeight: A.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: o }
        ), U = mt(
          z,
          W.bounds.rightMin,
          W.bounds.rightMax
        ), J = n && o && A.leftHubWidth > W.leftHubWidth ? W.leftHubWidth : A.leftHubWidth;
        return A.rightDrawerWidth === U && A.leftHubWidth === J ? A : { ...A, leftHubWidth: J, rightDrawerWidth: U };
      });
    },
    [d.width, d.height, n, o, P]
  ), B = r.useCallback(() => {
    k(us);
  }, [k]), q = r.useCallback(
    (z) => {
      if (!Number.isFinite(z)) return;
      const A = mt(
        z,
        v.timelineMin,
        v.timelineMax
      );
      P(
        (W) => W.timelineHeight === A ? W : { ...W, timelineHeight: A }
      );
    },
    [v.timelineMin, v.timelineMax, P]
  ), H = r.useCallback(() => {
    const z = mt(
      ms,
      v.timelineMin,
      v.timelineMax
    );
    P((A) => ({ ...A, timelineHeight: z }));
  }, [v.timelineMin, v.timelineMax, P]), C = r.useCallback(
    (z) => {
      bs(z) && P(
        (A) => A.trackDensity === z ? A : { ...A, trackDensity: z }
      );
    },
    [P]
  ), T = r.useCallback(() => {
    f((z) => z === "preview" ? "none" : "preview");
  }, []), G = r.useCallback(() => {
    f((z) => z === "timeline" ? "none" : "timeline");
  }, []), Z = r.useCallback(() => {
    f("none");
  }, []), ee = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${I}px`,
      "--aio-right-drawer-width": `${E}px`,
      "--aio-timeline-height": `${L}px`,
      "--aio-track-row-height": `${X}px`
    }),
    [I, E, L, X]
  );
  return {
    leftHubWidth: I,
    rightDrawerWidth: E,
    timelineHeight: L,
    trackDensity: R,
    trackRowHeight: X,
    bounds: v,
    expandedZone: x,
    isResizing: b,
    layoutStyle: ee,
    setLeftHubWidth: O,
    resetLeftHubWidth: D,
    setRightDrawerWidth: k,
    resetRightDrawerWidth: B,
    setTimelineHeight: q,
    resetTimelineHeight: H,
    setTrackDensity: C,
    toggleExpandPreview: T,
    toggleExpandTimeline: G,
    restoreExpandedZone: Z,
    setIsResizing: j
  };
}
const Cn = 16;
function ki({
  testId: t,
  orientation: s,
  ariaLabel: n,
  value: o,
  min: i,
  max: l,
  reverseDelta: d = !1,
  stepPx: u = Cn,
  title: x,
  onResizeStart: f,
  onResize: b,
  onResizeEnd: j,
  onReset: m
}) {
  const [v, I] = r.useState(!1), E = r.useRef(null), L = r.useRef(null), R = r.useRef({
    min: i,
    max: l,
    reverseDelta: d,
    orientation: s,
    onResize: b,
    onResizeEnd: j
  });
  R.current = {
    min: i,
    max: l,
    reverseDelta: d,
    orientation: s,
    onResize: b,
    onResizeEnd: j
  };
  const X = r.useCallback(() => {
    const D = E.current;
    if (D) {
      if (E.current = null, L.current = null, D.cleanup(), D.captureElement && typeof D.captureElement.releasePointerCapture == "function")
        try {
          D.captureElement.releasePointerCapture(D.pointerId);
        } catch {
        }
      I(!1), R.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    X();
  }, [X]);
  const P = (D) => {
    if (typeof D.button == "number" && D.button !== 0) return;
    D.preventDefault(), D.stopPropagation(), X();
    const k = D.currentTarget, B = D.pointerId;
    if (L.current = B, typeof k.setPointerCapture == "function")
      try {
        k.setPointerCapture(B);
      } catch {
      }
    const q = s === "vertical" ? D.clientX : D.clientY, H = o, C = (G) => {
      const Z = G;
      if (L.current !== null && typeof Z.pointerId == "number" && Z.pointerId !== L.current)
        return;
      const ee = R.current, z = ee.orientation === "vertical" ? Z.clientX : Z.clientY;
      if (!Number.isFinite(z)) return;
      const A = z - q, W = ee.reverseDelta ? -A : A, U = Math.max(
        ee.min,
        Math.min(Math.max(ee.min, ee.max), Math.round(H + W))
      );
      ee.onResize(U);
    }, T = (G) => {
      G.type !== "blur" && L.current !== null && typeof G.pointerId == "number" && G.pointerId !== L.current || X();
    };
    typeof window < "u" && (window.addEventListener("pointermove", C), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T), window.addEventListener("blur", T)), E.current = {
      startPos: q,
      startValue: H,
      pointerId: D.pointerId,
      captureElement: k,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), window.removeEventListener("blur", T));
      }
    }, I(!0), f?.();
  }, O = (D) => {
    let k = 0;
    if (s === "vertical" ? D.key === "ArrowRight" ? k = 1 : D.key === "ArrowLeft" && (k = -1) : D.key === "ArrowDown" ? k = 1 : D.key === "ArrowUp" && (k = -1), k === 0) return;
    D.preventDefault();
    const B = (d ? -k : k) * u, q = Math.max(
      i,
      Math.min(Math.max(i, l), Math.round(o + B))
    );
    b(q);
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
      title: x ?? n,
      "data-testid": t,
      "data-dragging": v ? "true" : "false",
      className: `aio-split-resize-handle ${s === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${v ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: P,
      onKeyDown: O,
      onDoubleClick: (D) => {
        D.preventDefault(), D.stopPropagation(), m();
      }
    }
  );
}
function kn(t, s) {
  const n = s?.liveSyncPhase;
  return n === "sync_error" ? "dot-error" : n === "proposals_pending" || n === "bots_active" ? "dot-active" : n === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function wn(t, s, n, o, i, l) {
  if (l > 0)
    return `Orca Bots · Needs Me ${l}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const d = n?.liveSyncPhase;
  return d === "bots_active" || o > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(o, n?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(o, n?.connectedBotNames.length ?? 0)} live` : d === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : d === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Sn(t, s) {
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
function wi({
  projectName: t,
  locale: s,
  carrierMode: n = "desktop-standalone",
  linkedGroupLabel: o = null,
  defaultResponderName: i = null,
  splitCompareOpen: l = !1,
  pluginProposalsOpen: d = !1,
  orcaConnection: u,
  orcaHostProbe: x,
  activeBotCount: f,
  pendingProposalCount: b,
  pendingNeedsMeCount: j = 0,
  githubBinding: m,
  orcaPopoverOpen: v,
  githubPopoverOpen: I,
  systemPopoverOpen: E,
  onRenameProject: L,
  onToggleOrcaPopover: R,
  onToggleGitHubPopover: X,
  onToggleSplitCompare: P,
  onTogglePluginProposals: O,
  onOpenExportModal: D,
  onToggleLocale: k,
  onToggleSystemPopover: B
}) {
  const [q, H] = r.useState(!1), [C, T] = r.useState(t), G = () => {
    H(!1);
    const W = C.trim();
    W && W !== t ? L(W) : T(t);
  }, Z = kn(x, u), ee = wn(
    s,
    x,
    u,
    f,
    b,
    j
  ), z = Sn(s, m), A = b + j;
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
              value: C,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (W) => T(W.target.value),
              onBlur: G,
              onKeyDown: (W) => {
                W.key === "Enter" && G(), W.key === "Escape" && (T(t), H(!1));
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
                T(t), H(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Z}`, "aria-hidden": "true" }),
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
              onClick: P,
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
              onClick: D,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${E ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": E,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: B,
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
              className: `aio-pill-btn ${v ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": v,
              "aria-haspopup": "dialog",
              onClick: R,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Z}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: ee })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              onClick: X,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${z.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: z.label })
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
              onClick: D,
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
              onClick: k,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${E ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": E,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: B,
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
const Mn = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function In(t, s, n) {
  const o = n?.x ?? 0.5, i = n?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + o * 80),
      y: Math.round(555 + i * 24)
    };
  const l = Mn[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(l.x + (o - 0.5) * 90),
    y: Math.round(l.y + (i - 0.5) * 40)
  };
}
function _n(t, s, n) {
  if (t && typeof t.querySelector == "function") {
    const o = s.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (i) {
      const l = t.getBoundingClientRect(), d = i.getBoundingClientRect();
      if (d.width > 0 && d.height > 0) {
        const u = s.relativeOffset?.x ?? 0.5, x = s.relativeOffset?.y ?? 0.5, f = d.left - l.left + d.width * u, b = d.top - l.top + d.height * x, j = Math.max(24, l.width - 320), m = Math.max(24, l.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(j, f))),
          y: Math.round(Math.max(12, Math.min(m, b)))
        };
      }
    }
  }
  return In(s.targetAnchor, n, s.relativeOffset);
}
function xs(t, s) {
  const n = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(n))
    return !0;
  const o = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - n <= o;
}
function Si({
  presence: t,
  containerRef: s,
  hidden: n = !1,
  nowMs: o
}) {
  const [i, l] = r.useState(
    () => o ?? Date.now()
  ), [d, u] = r.useState(0), x = o ?? i;
  r.useEffect(() => {
    if (o !== void 0 || t.length === 0) return;
    l(Date.now());
    const b = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(b);
  }, [o, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const b = () => u((m) => m + 1);
    window.addEventListener("resize", b);
    const j = typeof requestAnimationFrame == "function" ? requestAnimationFrame(b) : null;
    return () => {
      window.removeEventListener("resize", b), j !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(j);
    };
  }, [t, n]);
  const f = r.useMemo(
    () => t.filter((b) => xs(b, x)).map((b, j) => ({
      bot: b,
      point: _n(s?.current, b, j)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, x, s, d]
  );
  return n || f.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: f.map(({ bot: b, point: j }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${j.x}px, ${j.y}px, 0)`,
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
const Tn = 8, Bt = 0.05, En = 184;
function Wa(t) {
  let s = !0, n = !1;
  const o = () => {
    n || (n = !0, t.onEndTransaction?.());
  }, i = (x) => {
    s && t.onMove(x);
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
      } catch (x) {
        t.onCommitError?.(x);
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
function Fn() {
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
function $n(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Dn(t, s) {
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
function Rn(t) {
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
function Pn(t, s) {
  const n = Math.max(1, wt(t, s)), i = Math.max(0, t.sourceRange.startTime.value) + n;
  if (t.mediaRef.availableRange) {
    const d = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, d);
  }
  const l = t.metadata?.mediaDurationFrames;
  return typeof l == "number" && Number.isFinite(l) && l > 0 ? Math.max(i, Math.round(l)) : i;
}
function An(t, s) {
  const n = t >= 0 ? "+" : "", o = (t / Math.max(1, s)).toFixed(2);
  return `${n}${t}f / ${n}${o}s`;
}
function Ua(t) {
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
function Mi({
  onImportMedia: t,
  importingMedia: s,
  locale: n,
  project: o,
  tracks: i,
  playhead: l,
  selectedClipId: d,
  botPresence: u,
  botActions: x,
  canUndo: f = !1,
  canRedo: b = !1,
  lastTimelineError: j = null,
  nowMs: m,
  onSelectClip: v,
  onScrubPlayhead: I,
  onSplitAtPlayhead: E,
  onSplitClipAtFrame: L,
  onMoveClip: R,
  onTrimClip: X,
  onRippleDeleteClip: P,
  onCloseTrackGaps: O,
  onSnapCutsToBeats: D,
  onToggleTrackSolo: k,
  onToggleTrackMute: B,
  onToggleTrackLock: q,
  onAddVideoTrack: H,
  onAddAudioTrack: C,
  onInsertMediaClip: T,
  onUpsertSubtitleCue: G,
  onUndo: Z,
  onRedo: ee,
  onBeginTimelineTransaction: z,
  onEndTimelineTransaction: A,
  trackDensity: W,
  onChangeTrackDensity: U,
  isExpanded: J = !1,
  onToggleExpand: fe
}) {
  const [be, F] = r.useState("select"), [N, ue] = r.useState(!0), [ne, Ue] = r.useState(1), [qe, Q] = r.useState("standard"), ae = W ?? qe, _e = r.useCallback(
    (a) => {
      U ? U(a) : Q(a);
    },
    [U]
  ), Ze = r.useCallback((a) => {
    if (!Number.isFinite(a)) return 1;
    const h = Math.max(Dt, Math.min(Rt, a)), g = Math.round(h / Bt) * Bt, w = Math.max(Dt, Math.min(Rt, g));
    return Number(w.toFixed(2));
  }, []), [nt, Je] = r.useState(!1), [Pe, Ee] = r.useState(null), [Se, ie] = r.useState(
    null
  ), [de, Ne] = r.useState(null), [Ae, Fe] = r.useState(null), [Xe, he] = r.useState(null), [it, ot] = r.useState(
    () => m ?? Date.now()
  ), $e = r.useRef(null), je = r.useRef(null), Oe = r.useRef(null), Qe = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), S = r.useRef(null), oe = r.useRef(null), ce = r.useRef(null);
  ce.current = de;
  const me = r.useRef(null);
  me.current = Ae;
  const Ce = r.useRef(
    Fn()
  ), ve = r.useRef(null), ge = r.useRef(null), He = m ?? it;
  r.useEffect(() => {
    if (m !== void 0 || u.length === 0) return;
    ot(Date.now());
    const a = setInterval(() => {
      ot(Date.now());
    }, 1e3);
    return () => clearInterval(a);
  }, [m, u]), r.useEffect(() => () => {
    ve.current?.dispose(), ve.current = null, S.current && clearTimeout(S.current), oe.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(oe.current);
  }, []);
  const De = r.useCallback((a) => {
    he(a), S.current && clearTimeout(S.current), S.current = setTimeout(() => {
      he(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!j) {
      ge.current = null;
      return;
    }
    j !== ge.current && (ge.current = j, De(j));
  }, [j, De]);
  const te = o.settings.fps, st = cn(o, 15), Me = ne < 1 ? Math.max(st, Math.round(st / ne)) : st, et = r.useMemo(
    () => i.reduce((a, h) => a + h.clips.length, 0),
    [i]
  ) === 0, tt = r.useMemo(
    () => Dn(i, n),
    [i, n]
  ), Ye = r.useMemo(() => un(o), [o]), at = r.useMemo(
    () => Ye.filter((a) => a.isDownbeat).map((a) => a.frame),
    [Ye]
  ), Ge = r.useMemo(
    () => Is(o),
    [o]
  ), y = r.useMemo(
    () => mn(Me, te, ne),
    [Me, te, ne]
  ), K = Math.min(
    100,
    Math.max(0, l.value / Math.max(1, Me) * 100)
  );
  Qe.current = { zoom: ne, displayTotalFrames: Me, playheadPct: K };
  const re = r.useCallback(
    (a, h) => {
      const g = a.getBoundingClientRect(), w = $e.current?.getBoundingClientRect() ?? null, Y = a.scrollLeft, se = a.clientWidth > 0 ? a.clientWidth : g.width, _ = w && w.width > 0 ? Math.max(0, w.left - g.left + Y) : En, ye = w && w.width > 0 ? w.width : a.scrollWidth > _ ? a.scrollWidth - _ : se > _ ? Math.max(
        1,
        (h > 1 ? se * h : se) - _
      ) : 0, Ve = a.scrollWidth > se ? a.scrollWidth - se : h > 1 && se > 0 ? Math.max(0, Math.round(se * h) - se) : 0;
      return {
        scrollRect: g,
        rulerRect: w,
        oldScrollLeft: Y,
        viewportWidth: se,
        gutterWidth: _,
        trackWidth: ye,
        maxScrollLeft: Ve
      };
    },
    []
  ), pe = r.useCallback(
    (a) => {
      const h = je.current;
      if (!h) return;
      const g = Qe.current, w = re(h, g.zoom);
      if (w.trackWidth <= 0) return;
      let Y;
      if (typeof a == "number" && Number.isFinite(a))
        Y = a;
      else {
        const Ve = w.scrollRect.left + w.gutterWidth - w.oldScrollLeft + g.playheadPct / 100 * w.trackWidth, dt = w.scrollRect.left + w.gutterWidth, vt = w.scrollRect.left + w.viewportWidth;
        Ve >= dt && Ve <= vt ? Y = Ve : Y = dt + Math.max(0, vt - dt) / 2;
      }
      const se = Y - w.scrollRect.left - w.gutterWidth, ye = (w.oldScrollLeft + se) / w.trackWidth * Math.max(1, g.displayTotalFrames);
      Oe.current = {
        anchorFrame: ye,
        anchorViewportOffset: se,
        gutterWidth: w.gutterWidth
      };
    },
    [re]
  ), Te = r.useCallback(
    (a, h) => {
      Oe.current || pe(h), Ue((g) => {
        const w = typeof a == "function" ? a(g) : a;
        return Ze(w);
      });
    },
    [pe, Ze]
  );
  r.useLayoutEffect(() => {
    const a = Oe.current;
    if (!a) return;
    Oe.current = null;
    const h = je.current;
    if (!h) return;
    const g = re(h, ne);
    if (g.trackWidth <= 0) return;
    const Y = a.anchorFrame / Math.max(1, Me) * g.trackWidth - a.anchorViewportOffset, se = Math.max(
      0,
      Math.min(g.maxScrollLeft, Math.round(Y))
    );
    h.scrollLeft = se;
  }, [ne, Me, re]), r.useEffect(() => {
    const a = je.current;
    if (!a) return;
    const h = (g) => {
      if (!(g.ctrlKey || g.metaKey)) return;
      g.preventDefault();
      const w = g.deltaY < 0, Y = w ? 1.2 : 1 / 1.2;
      Te((se) => {
        let _ = Ze(se * Y);
        return w && _ <= se && se < Rt ? _ = Ze(se + Bt) : !w && _ >= se && se > Dt && (_ = Ze(se - Bt)), _;
      }, g.clientX);
    };
    return a.addEventListener("wheel", h, { passive: !1 }), () => {
      a.removeEventListener("wheel", h);
    };
  }, [Ze, Te]);
  const Be = r.useCallback(
    (a) => {
      const h = a && a > 0 ? a : $e.current?.getBoundingClientRect().width || 960, g = Math.max(1, Me / Math.max(1, te));
      return Math.max(10, h / g);
    },
    [Me, te]
  ), ze = r.useCallback(
    (a) => {
      const h = [];
      for (const g of i)
        for (const w of g.clips) {
          if (a && w.id === a) continue;
          const Y = w.timelineStart.value, se = Y + wt(w, te);
          h.push(Y, se);
        }
      return h;
    },
    [i, te]
  ), Ie = r.useCallback(
    (a, h) => _s({
      rawFrame: a,
      snappingEnabled: N,
      snapTolerancePx: Tn,
      zoomPxPerSec: Be(h?.laneWidthPx),
      fps: te,
      playheadFrame: h?.excludePlayhead ? -1 : l.value,
      clipEdgeFrames: ze(h?.excludeClipId),
      downbeatFrames: at
    }),
    [
      N,
      Be,
      te,
      l.value,
      ze,
      at
    ]
  ), We = r.useCallback(
    (a) => a ? i.find((h) => h.clips.some((g) => g.id === a)) ?? null : null,
    [i]
  ), c = r.useCallback(
    (a) => {
      if (!a || !a.locked) return !1;
      const g = tt.get(a.id)?.shortLabel ?? a.name;
      return De(
        n === "zh-CN" ? `「${g}」轨道已锁定，请先解锁后再编辑` : `Track "${g}" is locked. Unlock it before editing.`
      ), !0;
    },
    [tt, De, n]
  ), $ = r.useCallback(() => {
    if (!d) return;
    const a = We(d);
    c(a) || E(d);
  }, [d, We, c, E]), rt = r.useCallback(() => {
    if (!d || !P) return;
    const a = We(d);
    c(a) || (P(d), De(
      n === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    d,
    P,
    We,
    c,
    De,
    n
  ]), St = r.useCallback(() => {
    const a = We(d), h = a && a.kind === "video" ? a : i.find((g) => g.kind === "video") ?? i[0];
    h && (c(h) || O(h.id));
  }, [d, We, i, c, O]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const a = (h) => {
      if ($n(h.target)) return;
      const g = h.key.toLowerCase();
      if ((h.metaKey || h.ctrlKey) && g === "b") {
        h.preventDefault(), $();
        return;
      }
      if (!(h.metaKey || h.ctrlKey || h.altKey)) {
        if (h.shiftKey && g === "z") {
          h.preventDefault(), Ue(1);
          return;
        }
        if (g === "a" || g === "v") {
          h.preventDefault(), F("select"), Ee(null);
          return;
        }
        if (g === "b") {
          h.preventDefault(), F("blade");
          return;
        }
        if (g === "n") {
          h.preventDefault(), ue((w) => !w);
          return;
        }
        (h.key === "Delete" || h.key === "Backspace") && d && P && (h.preventDefault(), rt());
      }
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [
    $,
    rt,
    d,
    P
  ]);
  const bt = r.useCallback(
    (a, h) => {
      const g = Math.max(1, h.width), w = Math.min(1, Math.max(0, (a - h.left) / g)), Y = Math.min(st, Math.round(w * Me)), se = Ie(Y, {
        excludePlayhead: !0,
        laneWidthPx: g
      });
      ie(se.guideFrame), I(ft(se.frame, te));
    },
    [st, Me, Ie, I, te]
  ), Ft = (a) => {
    if (a.button !== 0) return;
    const h = $e.current;
    if (!h) return;
    a.preventDefault(), ve.current?.dispose(), ve.current = null;
    let g = null;
    const w = () => {
      oe.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(oe.current), oe.current = null), g = null;
    }, Y = () => {
      oe.current = null, !(g === null || !$e.current) && (bt(g, $e.current.getBoundingClientRect()), g = null);
    }, se = Wa({
      windowTarget: window,
      captureTarget: a.currentTarget,
      onBeginTransaction: z,
      onEndTransaction: () => {
        ve.current = null, A?.();
      },
      onMove: (_) => {
        g = _.clientX, typeof requestAnimationFrame == "function" ? oe.current === null && (oe.current = requestAnimationFrame(Y)) : Y();
      },
      onCommit: () => {
        const _ = g;
        w(), _ !== null && $e.current && bt(_, $e.current.getBoundingClientRect()), ie(null);
      },
      onAbort: () => {
        w(), ie(null);
      },
      onCommitError: (_) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", _);
      }
    });
    ve.current = se;
    try {
      const _ = h.getBoundingClientRect();
      bt(a.clientX, _);
    } catch (_) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", _), se.dispose();
    }
  }, jt = (a, h, g, w) => {
    if (a.button !== 0 || be === "blade" && h === "move" || (a.stopPropagation(), c(g))) return;
    ve.current?.dispose(), ve.current = null;
    const se = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), _ = Math.max(1, se?.width ?? 960), ye = w.timelineStart.value, Ve = Math.max(1, wt(w, te)), dt = ye + Ve, vt = Math.max(0, w.sourceRange.startTime.value), zt = Pn(w, te);
    let Nt = 0, xe;
    if (g.kind === "video" || g.kind === "subtitle")
      for (const we of g.clips) {
        if (we.id === w.id) continue;
        const le = we.timelineStart.value, Mt = le + wt(we, te);
        Mt <= ye && Mt > Nt && (Nt = Mt), le >= dt && (xe === void 0 || le < xe) && (xe = le);
      }
    v(w.id);
    const Ke = {
      kind: h,
      clipId: w.id,
      sourceTrackId: g.id,
      sourceTrackKind: g.kind,
      startClientX: a.clientX,
      origStartFrame: ye,
      origDurationFrames: Ve,
      origSourceInFrame: vt,
      mediaDurationFrames: zt,
      minNeighborStartFrame: Nt,
      maxNeighborEndFrame: xe,
      laneWidthPx: _,
      currentStartFrame: ye,
      currentDurationFrames: Ve,
      targetTrackId: g.id,
      targetTrackKind: g.kind,
      deltaFrames: 0
    };
    Ne(Ke), ce.current = Ke;
    const Le = (we) => {
      const le = ce.current;
      if (!le) return;
      const Mt = we.clientX - le.startClientX, na = Math.round(Mt / le.laneWidthPx * Me);
      if (le.kind === "move") {
        const It = Math.max(0, le.origStartFrame + na), kt = Ie(It, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        });
        ie(kt.guideFrame);
        let xt = le.targetTrackId, gt = le.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ys = document.elementsFromPoint(
            we.clientX,
            we.clientY
          );
          for (const js of ys) {
            const ka = js.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ka) {
              const ia = i.find((Cs) => Cs.id === ka);
              ia && (xt = ia.id, gt = ia.kind);
              break;
            }
          }
        }
        const Lt = {
          ...le,
          currentStartFrame: kt.frame,
          targetTrackId: xt,
          targetTrackKind: gt,
          deltaFrames: kt.frame - le.origStartFrame
        };
        ce.current = Lt, Ne(Lt);
      } else if (le.kind === "trim-in") {
        const It = le.origStartFrame + na, kt = Ie(It, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), xt = Ma({
          edge: "in",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: le.origStartFrame + le.origDurationFrames,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: kt.frame,
          fps: te,
          minStartFrame: le.minNeighborStartFrame
        });
        ie(kt.snapped ? xt.clampedFrame : null);
        const gt = {
          ...le,
          currentStartFrame: xt.nextStartFrame,
          currentDurationFrames: xt.nextEndFrame - xt.nextStartFrame,
          deltaFrames: xt.nextStartFrame - le.origStartFrame
        };
        ce.current = gt, Ne(gt);
      } else {
        const It = le.origStartFrame + le.origDurationFrames, kt = It + na, xt = Ie(kt, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), gt = Ma({
          edge: "out",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: It,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: xt.frame,
          fps: te,
          maxEndFrame: le.maxNeighborEndFrame
        });
        ie(xt.snapped ? gt.clampedFrame : null);
        const Lt = {
          ...le,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextEndFrame - It
        };
        ce.current = Lt, Ne(Lt);
      }
    }, pt = Wa({
      windowTarget: window,
      captureTarget: a.currentTarget,
      onBeginTransaction: z,
      onEndTransaction: () => {
        ve.current = null, A?.();
      },
      onMove: Le,
      onAbort: () => {
        ce.current = null, Ne(null), ie(null);
      },
      onCommit: () => {
        const we = ce.current;
        if (ce.current = null, Ne(null), ie(null), !!we)
          if (we.kind === "move") {
            const le = i.find(
              (Mt) => Mt.id === we.targetTrackId
            );
            le && le.kind !== we.sourceTrackKind ? De(
              n === "zh-CN" ? `「${Ua(we.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${we.sourceTrackKind} clip onto ${le.kind} track`
            ) : le && le.locked ? c(le) : R && (we.currentStartFrame !== we.origStartFrame || we.targetTrackId !== we.sourceTrackId) && R(
              we.clipId,
              we.targetTrackId,
              ft(we.currentStartFrame, te)
            );
          } else we.kind === "trim-in" && X ? we.deltaFrames !== 0 && X(
            we.clipId,
            "in",
            ft(we.deltaFrames, te)
          ) : we.kind === "trim-out" && X && we.deltaFrames !== 0 && X(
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
    ve.current = pt;
  }, p = (a, h) => {
    const g = h.timelineStart.value, w = Math.max(1, wt(h, te)), Y = g + w, _ = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ye;
    if (_ && _.width > 0) {
      const vt = Math.min(
        1,
        Math.max(0, (a.clientX - _.left) / _.width)
      );
      ye = Math.round(vt * Me);
    } else
      ye = Math.round(g + w / 2);
    const Ve = Ie(ye, {
      excludeClipId: h.id,
      laneWidthPx: _?.width
    }), dt = Sa(te);
    return w >= dt * 2 ? Math.min(Y - dt, Math.max(g + dt, Ve.frame)) : Math.min(Y - 1, Math.max(g + 1, Ve.frame));
  }, M = (a, h, g) => {
    if (be === "blade") {
      if (a.stopPropagation(), c(h)) return;
      const w = g.timelineStart.value, Y = Math.max(1, wt(g, te)), se = w + Y, _ = Sa(te), ye = Pe && Pe.clipId === g.id ? Pe.frame : p(a, g);
      if (Y < _ * 2 || ye - w < _ || se - ye < _) {
        De(
          n === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${_} 帧` : `Cannot split: both resulting segments must be at least ${_} frames`
        ), Ee(null);
        return;
      }
      L ? L(g.id, ye) : (I(ft(ye, te)), E(g.id)), Ee(null);
      return;
    }
    v(g.id);
  }, V = (a, h, g) => {
    if (!T) return;
    const w = a.kind === "audio" ? "audio" : "video", Y = h ? i.find((_) => _.id === h) : (() => {
      const _ = i.filter((Ve) => Ve.kind === w);
      return _.find((Ve) => !Ve.locked) ?? _[0];
    })();
    if (!Y) return;
    if (Y.kind !== w) {
      De(
        n === "zh-CN" ? `「${a.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Ua(Y.kind)}」轨道` : `Incompatible track kind for ${a.label}`
      );
      return;
    }
    if (c(Y)) return;
    T(Y.id, {
      mediaAssetId: a.mediaAssetId,
      label: a.label,
      kind: a.kind,
      atFrame: g ?? l.value,
      durationFrames: Math.min(a.durationFrames, Math.round(te * 4)),
      mode: "insert"
    });
    const se = tt.get(Y.id);
    De(
      n === "zh-CN" ? `已将素材插入到 ${se?.shortLabel ?? Y.name}` : `Inserted media onto ${se?.shortLabel ?? Y.name}`
    );
  }, ke = (a, h) => {
    a.preventDefault();
    const g = a.dataTransfer?.getData("application/x-ovs-media");
    if (g)
      try {
        const w = JSON.parse(g), Y = a.currentTarget.getBoundingClientRect(), se = Y.width > 0 ? Math.min(1, Math.max(0, (a.clientX - Y.left) / Y.width)) : 0, _ = Math.round(se * Me);
        V(w, h.id, _);
      } catch {
      }
  }, lt = r.useCallback(() => {
    const a = me.current;
    if (!a || !G) {
      me.current = null, Fe(null);
      return;
    }
    const h = a.text.trim();
    if (!h) {
      me.current = null, Fe(null);
      return;
    }
    const g = Math.max(0, Math.round(a.startFrame)), w = Math.max(g + 1, Math.round(a.endFrame));
    me.current = null, Fe(null), G(a.trackId, a.clipId, {
      id: a.cueId,
      range: wa(
        ft(g, te),
        ft(w - g, te)
      ),
      text: h
    });
  }, [G, te]), $t = r.useCallback(() => {
    me.current = null, Fe(null);
  }, []), Ut = (a) => {
    if (c(a) || !G) return;
    const h = a.clips[0];
    if (!h) return;
    const g = Math.max(0, l.value), w = Math.max(12, Math.round(te * 2)), Y = `cue_custom_${Date.now().toString(36).slice(-5)}`, se = {
      id: Y,
      range: wa(
        ft(g, te),
        ft(w, te)
      ),
      text: n === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    G(a.id, h.id, se), Ce.current.open();
    const _ = {
      trackId: a.id,
      clipId: h.id,
      cueId: Y,
      text: se.text,
      startFrame: g,
      endFrame: g + w
    };
    me.current = _, Fe(_);
  }, Vt = u.filter(
    (a) => xs(a, He)
  ), Ct = x.slice(-3).reverse(), Zt = Ct.length > 0 ? Ct.map((a) => ({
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
    const h = pn(a.id, 36), g = h.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${g} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: h.map((w, Y) => {
          const se = Math.max(2, w * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: Y * 4 + 0.5,
              y: (14 - se) / 2,
              width: 2.5,
              height: se,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Y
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
      "data-snapping-enabled": N ? "true" : "false",
      "data-track-density": ae,
      style: {
        "--aio-track-row-height": `${hs[ae]}px`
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
              Xe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Xe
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
                    F("select"), Ee(null);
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
                  onClick: () => F("blade"),
                  children: n === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${N ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": N,
                title: "磁吸对齐开关 (N)",
                onClick: () => ue((a) => !a),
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
                onClick: $,
                children: n === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: et || !d || !P,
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
                onClick: D,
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
                disabled: !f || !Z,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => Z?.(),
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !b || !ee,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => ee?.(),
                children: n === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${nt ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": nt,
                onClick: () => Je((a) => !a),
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
                max: st,
                step: 1,
                value: l.value,
                onChange: (a) => I(ft(Number(a.target.value), te))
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
                    className: `aio-density-btn ${ae === a.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${a.id}`,
                    "aria-pressed": ae === a.id,
                    title: `${n === "zh-CN" ? a.zh : a.en} (${a.px}px)`,
                    onClick: () => _e(a.id),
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
                  onClick: () => Te((a) => La(a, "out")),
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
                  onChange: (a) => Te(Number(a.target.value))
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
                  onClick: () => Te((a) => La(a, "in")),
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
                  onClick: () => Ue(1),
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${J ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": J,
                title: J ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => fe?.(),
                children: J ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        nt && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: n === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ge.map((a) => {
            const h = Pt(a.label), g = (a.durationFrames / Math.max(1, te)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (w) => {
                  w.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(a)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: h }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    g,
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
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: je, children: /* @__PURE__ */ e.jsxs(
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
                      disabled: !H,
                      onClick: () => H?.(),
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
                    "aria-valuemax": st,
                    "aria-valuenow": l.value,
                    tabIndex: 0,
                    onPointerDown: Ft,
                    children: [
                      y.map((a) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${a.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${a.pct}%` },
                          children: a.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: a.label })
                        },
                        a.frame
                      )),
                      Se !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Se / Math.max(1, Me) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${K}%` },
                          title: Qt(l)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((a) => {
                const h = tt.get(a.id), g = h?.anchor ?? `track:${a.id}`, w = h?.shortLabel ?? a.name, Y = At(g), se = de !== null && de.kind === "move" && de.targetTrackId === a.id && de.sourceTrackId !== a.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${a.locked ? "aio-track-locked" : ""} ${se ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${a.id}`,
                    "data-track-id": a.id,
                    "data-track-kind": a.kind,
                    "data-track-locked": a.locked ? "true" : "false",
                    "data-ovs-target": g,
                    style: Y ? {
                      boxShadow: `inset 0 0 0 1.5px ${Y.colorHex}`,
                      background: `${Y.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: w }),
                          Y && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${g}`,
                              style: { background: Y.colorHex },
                              children: Y.displayNameZh.split(" ")[0]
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
                              onClick: () => k?.(a.id),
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
                              onClick: () => B(a.id),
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
                          onDragOver: (_) => _.preventDefault(),
                          onDrop: (_) => ke(_, a),
                          onMouseLeave: () => {
                            Pe?.trackId === a.id && Ee(null);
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
                            Ye.filter((_) => _.isDownbeat).map((_) => {
                              const ye = Math.min(
                                100,
                                _.frame / Math.max(1, Me) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ye}%` },
                                  "aria-hidden": "true"
                                },
                                `${a.id}-${_.id}`
                              );
                            }),
                            Se !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Se / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Pe && Pe.trackId === a.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Pe.frame / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${K}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            a.kind === "subtitle" ? a.clips.flatMap(
                              (_) => _.subtitleCues.map((ye) => {
                                const Ve = ye.range.startTime.value, dt = Math.max(1, ye.range.duration.value), vt = Ve / Math.max(1, Me) * 100, zt = Math.max(
                                  8,
                                  dt / Math.max(1, Me) * 100
                                ), Nt = Ae !== null && Ae.cueId === ye.id;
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
                                    onClick: () => v(_.id),
                                    onDoubleClick: (xe) => {
                                      if (xe.stopPropagation(), c(a)) return;
                                      Ce.current.open();
                                      const Ke = {
                                        trackId: a.id,
                                        clipId: _.id,
                                        cueId: ye.id,
                                        text: ye.text,
                                        startFrame: Ve,
                                        endFrame: Ve + dt
                                      };
                                      me.current = Ke, Fe(Ke);
                                    },
                                    children: Nt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (xe) => xe.stopPropagation(),
                                        onPointerDown: (xe) => xe.stopPropagation(),
                                        onBlur: (xe) => {
                                          const Ke = xe.relatedTarget, Le = !!(Ke && xe.currentTarget.contains(Ke));
                                          Ce.current.handleBlur(
                                            Le,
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
                                              value: Ae.text,
                                              onChange: (xe) => {
                                                const Ke = xe.target.value;
                                                Fe((Le) => {
                                                  const pt = Le ? { ...Le, text: Ke } : null;
                                                  return me.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), Ce.current.handleKeyDown(
                                                  xe.key,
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
                                              value: Ae.startFrame,
                                              onChange: (xe) => {
                                                const Ke = Number(xe.target.value);
                                                Fe((Le) => {
                                                  const pt = Le ? { ...Le, startFrame: Ke } : null;
                                                  return me.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), Ce.current.handleKeyDown(
                                                  xe.key,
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
                                              value: Ae.endFrame,
                                              onChange: (xe) => {
                                                const Ke = Number(xe.target.value);
                                                Fe((Le) => {
                                                  const pt = Le ? { ...Le, endFrame: Ke } : null;
                                                  return me.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), Ce.current.handleKeyDown(
                                                  xe.key,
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
                                                Ce.current.handleExplicitSave(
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
                            ) : a.clips.map((_) => {
                              const ye = de?.clipId === _.id, Ve = ye ? de.currentStartFrame : _.timelineStart.value, dt = ye ? de.currentDurationFrames : Math.max(1, wt(_, te)), vt = Ve / Math.max(1, Me) * 100, zt = Math.max(
                                4,
                                dt / Math.max(1, Me) * 100
                              ), Nt = _.id === d, xe = `clip:${_.id}`, Ke = At(xe);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Nt,
                                  "data-testid": `timeline-clip-${_.id}`,
                                  "data-clip-start-frame": Ve,
                                  "data-clip-duration-frames": dt,
                                  "data-ovs-target": xe,
                                  className: `timeline-clip ${Rn(a.kind)} ${Nt ? "clip-selected" : ""} ${ye ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${vt}%`,
                                    width: `${zt}%`,
                                    opacity: a.muted ? 0.45 : 1,
                                    ...Ke ? {
                                      borderColor: Ke.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ke.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Le) => jt(Le, "move", a, _),
                                  onMouseMove: (Le) => {
                                    if (be !== "blade" || a.locked) return;
                                    const pt = p(Le, _);
                                    Ee({
                                      trackId: a.id,
                                      clipId: _.id,
                                      frame: pt
                                    });
                                  },
                                  onClick: (Le) => M(Le, a, _),
                                  onKeyDown: (Le) => {
                                    (Le.key === "Enter" || Le.key === " ") && (Le.preventDefault(), v(_.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${_.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Le) => jt(Le, "trim-in", a, _)
                                      }
                                    ),
                                    _.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${_.id}`,
                                        title: `入场转场 · ${_.transitionIn.presetId} (${_.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          _.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: _.name }),
                                      _.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${_.id}`,
                                          title: `公式与架构动效 · ${_.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      _.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${_.id}`,
                                          title: `3D 动效 · ${_.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!_.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${_.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Ke && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${_.id}`,
                                          style: { background: Ke.colorHex },
                                          children: Ke.displayNameZh
                                        }
                                      )
                                    ] }),
                                    a.kind === "audio" && Ot(_),
                                    _.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${_.id}`,
                                        title: `出场转场 · ${_.transitionOut.presetId} (${_.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          _.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ye && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: An(de.deltaFrames, te)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${_.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Le) => jt(Le, "trim-out", a, _)
                                      }
                                    )
                                  ]
                                },
                                _.id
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
const On = {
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
function zn(t, s) {
  return s ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function fs({
  locale: t,
  card: s,
  activePlan: n,
  conflictSession: o,
  autoApprovePolicy: i,
  conflictAuditLog: l,
  rolledBackAuditIds: d = [],
  activeCompareCandidateId: u,
  onSelectOption: x,
  onFreeformReply: f,
  onToggleSplitComparePatch: b,
  onToggleAutoApprovePolicy: j,
  onRollbackConflictAudit: m
}) {
  const [v, I] = r.useState(""), [E, L] = r.useState({}), R = On[s.triggerKind], X = i ?? Ts, P = [...s.options].sort((C, T) => C.recommended && !T.recommended ? -1 : !C.recommended && T.recommended ? 1 : 0), O = n ? Math.round(
    n.steps.reduce((C, T) => {
      const G = E[T.stepId], Z = G?.enabledByUser ?? T.enabledByUser, ee = !!G?.downgradeToLocal;
      return !Z || ee || T.routeTier !== "external_paid_hero" ? C : C + T.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, D = (C) => {
    C.preventDefault();
    const T = v.trim();
    T && (f(s, T), I(""));
  }, k = o?.candidates[0] ?? null, B = Pt(s.pausedNodeId), q = new Set(d), H = (l ?? []).filter(
    (C) => !q.has(C.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${R.toneClass}`,
      "data-testid": `needs-me-card-${s.triggerKind}`,
      "data-decision-id": s.decisionId,
      "data-paused-node": s.pausedNodeId,
      "data-orca-needs-you-sync": s.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": R.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? R.badgeZh : R.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${B}` : `Paused: ${B}` })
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
                const T = E[C.stepId], G = T?.enabledByUser ?? C.enabledByUser, Z = !!T?.downgradeToLocal, ee = zn(C, Z);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${G ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${C.stepId}`,
                    "data-route-tier": Z ? "local_zero_cost" : C.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: G,
                            onChange: (z) => L((A) => ({
                              ...A,
                              [C.stepId]: {
                                ...A[C.stepId],
                                enabledByUser: z.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: C.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${ee.cls}`, children: ee.label }),
                        C.routeTier === "external_paid_hero" && !Z && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${C.stepId}`,
                            onClick: () => L((z) => ({
                              ...z,
                              [C.stepId]: {
                                ...z[C.stepId],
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
              k && o.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    k.score.weightedTotal,
                    " 分"
                  ] }),
                  b && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${u === k.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => b(
                        k.candidateId,
                        k.patchPayload
                      ),
                      children: u === k.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: k.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: k.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: k.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: k.score.narrativeIntegrityScore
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: o.candidates.map((C, T) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${C.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      T + 1,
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
              j && /* @__PURE__ */ e.jsx(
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
                        onChange: (C) => j(C.target.checked)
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
              H.length > 0 && m && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: H.slice(-2).map((C, T) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  T + 1,
                  " · ",
                  C.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${C.auditId}`,
                    onClick: () => m(C.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, C.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: s.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: P.map((C) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${C.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${C.optionId}`,
            "data-action-type": C.actionType,
            onClick: () => x(s, C, E),
            children: C.labelZh
          },
          C.optionId
        )) }),
        s.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: D, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${s.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: v,
              onChange: (C) => I(C.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Ln = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], Bn = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Hn(t) {
  return Et[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Va(t) {
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function Wn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function Ii({
  locale: t,
  demoBusy: s,
  demoStatusMessage: n,
  pendingPatches: o,
  takeProposals: i,
  activeComparePatchId: l,
  activeCompareCandidateId: d = null,
  guardrailMessage: u,
  permissionMode: x = "ask_before_generating",
  budgetGuard: f = ss,
  costLedger: b = [],
  activeExecutionPlan: j = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: v = [],
  autoApprovePolicy: I,
  conflictAuditLog: E = [],
  rolledBackAuditIds: L = [],
  initialCostLedgerOpen: R = !1,
  roomTitle: X = null,
  roomMode: P = "local_builtin_studio",
  orcaConnected: O = !1,
  discoveredBots: D,
  defaultResponderBotId: k = "director-bot",
  roomMessages: B = [],
  harnessManifest: q,
  continueInOrcaNote: H = null,
  queuedFollowUps: C = [],
  initialTeamMenuOpen: T = !1,
  initialMoreMenuOpen: G = !1,
  initialMembersPopoverOpen: Z = !1,
  onSetDefaultResponderBotId: ee,
  onOpenManageBotsDrawer: z,
  onOpenImportOrcaGroupWizard: A,
  onOpenCreateTeamTemplateWizard: W,
  onContinueInOrca: U,
  onSendRoomMessage: J,
  onInterruptTurn: fe,
  onQueueFollowUp: be,
  onRunFourBotDemo: F,
  onSendInstruction: N,
  onAcceptPatch: ue,
  onRetryPatch: ne,
  onRejectPatch: Ue,
  onToggleComparePatch: qe,
  onPromoteTakeProposal: Q,
  onChangePermissionMode: ae,
  onUpdateBudgetCap: _e,
  onSelectNeedsMeOption: Ze,
  onFreeformNeedsMeReply: nt,
  onToggleSplitCompareCandidate: Je,
  onToggleAutoApprovePolicy: Pe,
  onRollbackConflictAudit: Ee,
  shotRoutingPreview: Se = null,
  onOpenModelSettings: ie
}) {
  const [de, Ne] = r.useState(""), [Ae, Fe] = r.useState(T), [Xe, he] = r.useState(G), [it, ot] = r.useState(
    Z
  ), [$e, je] = r.useState(R), [Oe, Qe] = r.useState([]), [S, oe] = r.useState(!1), [ce, me] = r.useState(""), [Ce, ve] = r.useState(!1), [ge, He] = r.useState(!1), [De, te] = r.useState(!1), [st, Me] = r.useState({}), ht = r.useRef(null), et = r.useRef(null), tt = r.useRef(null), Ye = r.useRef(null), at = as(b), Ge = D && D.length > 0 ? D : Es(k), y = P === "orca_linked_group" ? Ge.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : Ge.filter((a) => a.origin === "builtin_local_perspective"), K = y.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, re = K > 0 ? "orca_linked_group" : "local_builtin_studio", pe = y.find((a) => a.botId === k) ?? y[0] ?? null, Te = q ?? Fs({
    roomMode: re,
    orcaConnected: O,
    linkedBotCount: K
  }), Be = [...B].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), ze = () => {
    Fe(!1), he(!1), ot(!1);
  }, Ie = () => {
    oe(!1), te(!1), ve(!1), He(!1), je(!1);
  }, We = Ae || Xe || it || S || De || Ce || ge || $e;
  r.useEffect(() => {
    if (!We) return;
    const a = (g) => {
      g.key === "Escape" && (ze(), Ie());
    }, h = (g) => {
      const w = g.target;
      if (w instanceof Node) {
        if (!ht.current?.contains(w)) {
          ze(), Ie();
          return;
        }
        et.current?.contains(w) || ze(), tt.current?.contains(w) || Ie();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", h), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", h);
    };
  }, [We]);
  const c = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, $ = (a) => {
    Ne(a), a.startsWith("/") ? (ve(!0), te(!1), He(!1), je(!1)) : ve(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (te(!0), He(!1), je(!1)) : te(!1);
  }, rt = (a) => {
    const h = a.trim().replace(/^["']|["']$/g, "");
    if (!h) return;
    const g = h.split(/[/\\]/).pop() ?? h, w = {
      attachmentId: `att_${Date.now()}_${Oe.length + 1}`,
      kind: Va(g),
      filePath: h,
      displayName: g
    };
    Qe(
      (Y) => Y.some((se) => se.filePath === h) ? Y : [...Y, w]
    ), me(""), oe(!1);
  }, St = (a) => {
    a.preventDefault();
    const h = Array.from(a.dataTransfer?.files ?? []);
    if (h.length === 0) return;
    const g = h.map((w, Y) => ({
      attachmentId: `att_drop_${Date.now()}_${Y}`,
      kind: Va(w.name),
      filePath: w.path || `/dropped/${w.name}`,
      displayName: w.name,
      ...w.type ? { mimeType: w.type } : {},
      ...Number.isFinite(w.size) ? { sizeBytes: w.size } : {}
    }));
    Qe((w) => [...w, ...g]);
  }, bt = (a = !1) => {
    const h = de.trim();
    if (!(!h && Oe.length === 0)) {
      if (a && be) {
        be(h), Ne(""), Ye.current && (Ye.current.style.height = "auto");
        return;
      }
      J ? J({
        content: h,
        ...Oe.length > 0 ? { attachments: Oe } : {}
      }) : N(h), Ne(""), Qe([]), Ie(), Ye.current && (Ye.current.style.height = "auto");
    }
  }, Ft = (a) => {
    a.preventDefault(), bt(!1);
  }, jt = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), bt(!!Be));
  }, p = (a) => {
    const h = a.displayName.replace(/\s+/g, ""), g = de.replace(
      /(?:^|\s)@[^\s"]*$/,
      (w) => w.startsWith(" ") ? ` @${h} ` : `@${h} `
    );
    Ne(
      g === de ? `${de}@${h} ` : g
    ), te(!1);
  }, M = (a) => {
    Me((h) => ({
      ...h,
      [a]: !h[a]
    }));
  }, V = () => {
    ae?.(x === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, ke = pe ? pe.displayName : "分镜导演", lt = Te.mcpServers[0], $t = X?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ut = re === "orca_linked_group" ? `${K} 位真实 Bot 已连接 · 默认负责人：${ke}` : `本地协作模式 · 默认负责人：${ke}（连接 Orca 后可切换真实团队）`, Vt = new Set(L), Ct = [...E].reverse().find((a) => !Vt.has(a.auditId)), Zt = o.length > 0 || i.length > 0, At = B.length > 0 || m.length > 0 || !!(Se && Se.length > 0) || !!(Ct && Ee), Ot = `$${at.toFixed(2)}/$${Wn(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: ht,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": re,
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
                    className: `aio-status-dot ${re === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": re === "orca_linked_group" ? "green" : "muted",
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
                      ze(), ot(a);
                    },
                    children: [
                      y.length,
                      " 人"
                    ]
                  }
                ),
                m.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      m.length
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
                      const a = !Ae;
                      ze(), Fe(a);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Xe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Xe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Xe;
                      ze(), he(a);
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
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: re === "orca_linked_group" ? `${K} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    y.map((a) => {
                      const h = a.botId === pe?.botId, g = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, w = g ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${h ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${a.botId}`,
                          "data-origin": a.origin,
                          "data-link-state": a.linkState,
                          "data-default-lead": String(h),
                          "data-online-dot": g ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${w}`,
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
                                  ee?.(a.botId), ot(!1);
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
                          Fe(!1), W?.();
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
                          Fe(!1), z?.();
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
                          Fe(!1), U?.();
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
              Xe && /* @__PURE__ */ e.jsxs(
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
                          he(!1), F("brand-15s-flagship");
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
                          he(!1), F("tech-unboxing-15s");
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
                          he(!1), F("mood-color-demo");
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
                          he(!1), Ie(), je((a) => !a);
                        },
                        children: [
                          "费用账本（",
                          Ot,
                          "）"
                        ]
                      }
                    ),
                    ie && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          he(!1), ie();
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
            onClick: ze,
            children: [
              H && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: H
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Ln.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      J ? J({ content: a }) : N(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              B.map((a) => {
                const h = a.turnTrace, g = !!st[a.messageId];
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
                            children: Bn[h.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: a.content }),
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((w) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        w.displayName
                      ] }, w.attachmentId)) }),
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
                            "aria-expanded": g,
                            onClick: () => M(a.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                h.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: g ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        g && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${a.messageId}`,
                            children: h.toolCalls.map((w) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: w.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(w.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                w.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                w.outputSummary
                              ] })
                            ] }, w.callId))
                          }
                        )
                      ] }),
                      h?.artifactLinks && h.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: h.artifactLinks.map((w) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            w.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            w.labelZh
                          ] }, w.artifactId))
                        }
                      ),
                      h && (h.state === "working" || h.state === "thinking" || h.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${a.messageId}`,
                          onClick: () => fe?.(a.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  a.messageId
                );
              }),
              Se && Se.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Se.reduce((a, h) => a + h.estimatedCostUsd, 0).toFixed(2),
                        Se.some((a) => a.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Se.map((a, h) => {
                      const g = a.chosenChannel === "local_motion_graphic_ae";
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
                                className: g ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: g ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((w) => Pt(w)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
              m.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: m.map((a) => {
                const h = a.conflictId ? v.find(
                  (w) => w.conflictId === a.conflictId
                ) ?? null : null, g = (a.planId && j?.planId === a.planId, j);
                return /* @__PURE__ */ e.jsx(
                  fs,
                  {
                    locale: t,
                    card: a,
                    activePlan: g,
                    conflictSession: h,
                    autoApprovePolicy: I,
                    conflictAuditLog: E,
                    rolledBackAuditIds: L,
                    activeCompareCandidateId: d,
                    onSelectOption: (w, Y, se) => Ze?.(w, Y, se),
                    onFreeformReply: (w, Y) => nt?.(w, Y),
                    onToggleSplitComparePatch: Je,
                    onToggleAutoApprovePolicy: Pe,
                    onRollbackConflictAudit: Ee
                  },
                  a.decisionId
                );
              }) }),
              Ct && Ee && /* @__PURE__ */ e.jsxs(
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
                        onClick: () => Ee(Ct.auditId),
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
                    const h = Hn(a.authorBotId), g = l === a.patchId;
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
                                onClick: () => ue(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${g ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => qe(a.patchId),
                                children: g ? "退出对比" : "分屏对比"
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
                                onClick: () => Ue(a.patchId),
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
                            onClick: () => Q(a.clipId, a.takeId),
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
                        f.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        Ot
                      ] })
                    ] }),
                    _e && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((a) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${f.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => _e(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      ie && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: ie,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    b.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: b.slice(-6).map((a) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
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
              S && /* @__PURE__ */ e.jsxs(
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
                        value: ce,
                        onChange: (a) => me(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => rt(ce),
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
                  children: y.map((a) => /* @__PURE__ */ e.jsxs(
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
              Ce && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Te.slashCommands.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${a.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${a.command.slice(1)}`,
                      disabled: !a.available,
                      onClick: () => {
                        Ne(`${a.command} `), ve(!1);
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
              ge && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: Te.installedSkills.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${a.skillId}`,
                      onClick: () => {
                        Ne(a.triggerPromptZh), He(!1);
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
                Oe.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Oe.map((a) => /* @__PURE__ */ e.jsxs(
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
                                  (g) => g.attachmentId !== a.attachmentId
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
                    ref: Ye,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${ke}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: de,
                    onChange: (a) => {
                      $(a.target.value), c(a.target);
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
                            className: `ovs-composer-icon-btn ${S ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const a = !S;
                              Ie(), oe(a);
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
                            className: `ovs-composer-icon-btn ${Ce ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !Ce;
                              Ie(), ve(a);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${ge ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const a = !ge;
                              Ie(), He(a);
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
                            onClick: V,
                            children: x === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${$e ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": $e,
                            title: `点击展开费用账本（单次上限 $${f.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !$e;
                              Ie(), je(a);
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
                              onClick: () => fe?.(Be.messageId),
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
function Za(t, s, n, o, i, l, d, u) {
  const x = Jt(t) ? t.mediaRef.uri : void 0, f = t?.mediaRef.kind === "image", b = x ? d?.[x] : void 0, [j, m] = r.useState(), v = b ?? (j?.uri === x ? j?.url : void 0), [I, E] = r.useState(), L = r.useRef(null), R = t ? Re(t.sourceRange.startTime) + Math.min(Math.max(0, Re(t.sourceRange.duration) - 1e-3), Math.max(0, s)) : 0, X = r.useRef({ sourceTime: R, playing: n, muted: o });
  return X.current = { sourceTime: R, playing: n, muted: o }, r.useEffect(() => {
    if (!x || b || !u) return;
    let P = !0;
    return u(x).then((O) => {
      P && m({ uri: x, url: O });
    }).catch(() => {
    }), () => {
      P = !1;
    };
  }, [x, b, u]), r.useEffect(() => {
    if (!v || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(v)) return;
    const P = document.createElement("canvas");
    P.width = i, P.height = l;
    const O = P.getContext("2d", { willReadFrequently: !0 });
    if (!O) return;
    const D = (C, T, G) => {
      if (!T || !G) return;
      const Z = Math.min(i / T, l / G);
      O.fillStyle = "#000", O.fillRect(0, 0, i, l), O.drawImage(C, (i - T * Z) / 2, (l - G * Z) / 2, T * Z, G * Z), E({ url: v, frame: O.getImageData(0, 0, i, l) });
    };
    if (f) {
      const C = new Image();
      return C.crossOrigin = "anonymous", C.onload = () => D(C, C.naturalWidth, C.naturalHeight), C.src = v, () => {
        C.onload = null, C.removeAttribute("src");
      };
    }
    const k = document.createElement("video");
    L.current = k, k.playsInline = !0, k.crossOrigin = "anonymous", k.preload = "auto";
    let B;
    const q = () => {
      !k.seeking && k.readyState >= 2 && D(k, k.videoWidth, k.videoHeight);
    }, H = () => {
      L.current === k && (q(), B = k.requestVideoFrameCallback(H));
    };
    return k.onloadedmetadata = () => Ga(k, X.current, !0), k.onloadeddata = q, k.onseeked = q, k.requestVideoFrameCallback ? B = k.requestVideoFrameCallback(H) : k.ontimeupdate = q, k.src = v, () => {
      L.current = null, B !== void 0 && k.cancelVideoFrameCallback(B), k.pause(), k.onloadedmetadata = k.onloadeddata = k.onseeked = k.ontimeupdate = null, k.removeAttribute("src"), k.load();
    };
  }, [v, f, i, l]), r.useEffect(() => {
    L.current && Ga(L.current, X.current);
  }, [v, t?.id, R, n, o]), I?.url === v ? I?.frame : void 0;
}
function Ga(t, { sourceTime: s, playing: n, muted: o }, i = !1) {
  if (t.muted = o, n || t.pause(), !t.readyState) return;
  const l = Math.min(s, Math.max(0, t.duration - 1e-3));
  Number.isFinite(l) && Math.abs(t.currentTime - l) > (n && !i ? 0.15 : 2e-3) && (t.currentTime = l), n && t.paused && t.play().catch(() => {
  });
}
const ja = 0.25, Ca = 4, pa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ka = [0.5, 1, 1.5, 2, 3], ct = 480, ut = 270;
function qa(t) {
  if (!Number.isFinite(t)) return 1;
  const s = Math.max(ja, Math.min(Ca, t));
  return Math.round(s * 100) / 100;
}
function Xa(t, s) {
  if (s === "in")
    return pa.find((o) => o > t + 1e-4) ?? Ca;
  for (let n = pa.length - 1; n >= 0; n -= 1) {
    const o = pa[n];
    if (o < t - 1e-4)
      return o;
  }
  return ja;
}
function Un(t) {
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
  return n.num === o.num && n.den === o.den ? t.value : ts(t, s, "nearest").value;
}
function Vn(t, s, n) {
  const o = Number.isFinite(n) && n > 0 ? n : 24, i = Math.max(0, ha(s, o)), l = t.filter((f) => f.kind === "subtitle");
  if (l.length === 0) return [];
  const d = l.some((f) => f.solo), u = l.filter(
    (f) => !f.muted && (!d || f.solo)
  ), x = [];
  for (const f of u)
    for (const b of f.clips)
      if (b.enabled)
        for (const j of b.subtitleCues) {
          if (!j.text || j.text.trim().length === 0) continue;
          const m = Math.max(0, ha(j.range.startTime, o)), v = Math.max(1, ha(j.range.duration, o)), I = m + v;
          m <= i && i < I && x.push(j);
        }
  return x;
}
function Zn(t, s, n) {
  const o = Math.max(0, Re(n));
  let i = null;
  for (const v of t.tracks)
    if (!(v.kind !== "video" || v.muted)) {
      for (const I of v.clips) {
        if (!I.enabled) continue;
        const E = Re(I.timelineStart), L = E + Math.max(0.04, Re(I.sourceRange.duration));
        if (o >= E - 1e-4 && o <= L + 1e-4) {
          if (I.transitionIn || I.transitionOut) {
            i = I;
            break;
          }
          i || (i = I);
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
  const x = t.tracks.find(
    (v) => v.clips.some((I) => I.id === i.id)
  ), f = x ? [...x.clips].sort(
    (v, I) => Re(v.timelineStart) - Re(I.timelineStart)
  ) : [], b = f.findIndex((v) => v.id === i.id), j = b > 0 ? f[b - 1] ?? null : null, m = b >= 0 && b < f.length - 1 ? f[b + 1] ?? null : null;
  if (i.transitionIn) {
    const v = i.transitionIn, I = Math.max(0.04, Math.min(v.durationSec, d * 0.5)), E = o - l;
    if (E >= -1e-4 && E <= I + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, E / I)), R = Ia(v.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: v,
        progress: L,
        displayNameZh: R.displayNameZh,
        displayNameEn: R.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: L,
          easing: v.easing,
          smoothness: v.params?.smoothness,
          strength: v.params?.strength,
          squaresX: v.params?.squaresX,
          squaresY: v.params?.squaresY,
          fromSeed: j?.id,
          toSeed: i.id,
          fadeFromBlack: j === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const v = i.transitionOut, I = Math.max(0.04, Math.min(v.durationSec, d * 0.5)), E = u - I;
    if (o >= E - 1e-4 && o <= u + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, (o - E) / I)), R = Ia(v.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: v,
        progress: L,
        displayNameZh: R.displayNameZh,
        displayNameEn: R.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: L,
          easing: v.easing,
          smoothness: v.params?.smoothness,
          strength: v.params?.strength,
          squaresX: v.params?.squaresX,
          squaresY: v.params?.squaresY,
          fromSeed: i.id,
          toSeed: m?.id,
          fadeToBlack: m === null
        }
      };
    }
  }
  return null;
}
function Ya(t) {
  const s = t?.metadata?.commercialMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const n = s, o = Js.safeParse(n.templateId);
  if (!o.success) return null;
  const i = rs(o.data), l = Qs.safeParse({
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
function Gn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  let l = null, d = null;
  for (const f of t.tracks)
    if (!(f.kind !== "video" || f.muted)) {
      for (const b of f.clips) {
        if (!b.enabled) continue;
        const j = Re(b.timelineStart), m = Math.max(0.04, Re(b.sourceRange.duration)), v = j + m;
        if (i >= j - 1e-4 && i <= v + 1e-4) {
          const I = Ya(b);
          if (I) {
            l = b, d = I;
            break;
          }
        }
      }
      if (l && d)
        break;
    }
  if (l && d) {
    const f = Re(l.timelineStart), b = Math.max(0, i - f), j = Math.min(d.params.durationSec, b);
    return {
      ...d,
      clipId: l.id,
      mode: o ? "playback" : "scrub",
      localTimeSec: j
    };
  }
  if (o)
    return null;
  const u = Ya(s);
  if (!s || !u)
    return null;
  const x = Math.min(
    u.params.durationSec,
    Math.max(0.35, u.params.durationSec * 0.35)
  );
  return {
    ...u,
    clipId: s.id,
    mode: "audition",
    localTimeSec: x
  };
}
function Ja(t) {
  const s = t?.metadata?.programmaticMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const n = s, o = Ds.safeParse(n.templateId);
  if (!o.success) return null;
  const i = ls(o.data), l = Rs.safeParse({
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
function Kn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled || !u.mathExplainer) continue;
        const x = Re(u.timelineStart), f = Math.max(0.04, Re(u.sourceRange.duration));
        if (i >= x - 1e-4 && i <= x + f + 1e-4) {
          const b = aa(u.mathExplainer.templateId);
          return {
            clipId: u.id,
            scene: u.mathExplainer,
            titleZh: b.title,
            titleEn: b.titleEn,
            mode: o ? "playback" : "scrub",
            localTimeSec: Math.min(
              u.mathExplainer.durationSec,
              Math.max(0, i - x)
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
function qn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled || !u.motion3D) continue;
        const x = Re(u.timelineStart), f = Math.max(0.04, Re(u.sourceRange.duration));
        if (i >= x - 1e-4 && i <= x + f + 1e-4) {
          const b = ta(u.motion3D.presetId);
          return {
            clipId: u.id,
            scene: u.motion3D,
            titleZh: b.title,
            titleEn: b.titleEn,
            mode: o ? "playback" : "scrub",
            localTimeSec: Math.min(u.motion3D.durationSec, Math.max(0, i - x))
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
function Xn(t, s, n, o) {
  const i = Math.max(0, Re(n));
  for (const d of t.tracks)
    if (!(d.kind !== "video" || d.muted))
      for (const u of d.clips) {
        if (!u.enabled) continue;
        const x = Re(u.timelineStart), f = Math.max(0.04, Re(u.sourceRange.duration));
        if (i >= x - 1e-4 && i <= x + f + 1e-4) {
          const b = Ja(u);
          if (b)
            return {
              clipId: u.id,
              ...b,
              mode: o ? "playback" : "scrub",
              localTimeSec: Math.min(b.params.durationSec, Math.max(0, i - x))
            };
        }
      }
  if (o) return null;
  const l = Ja(s);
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
function _i({
  locale: t,
  project: s,
  activeClip: n,
  activeGraph: o,
  playbackUrls: i,
  resolveMediaPlaybackUrl: l,
  luts: d,
  playhead: u,
  isPlaying: x,
  canUndo: f,
  canRedo: b,
  cursorsHidden: j,
  splitCompareOpen: m,
  splitPositionPct: v,
  comparePatch: I,
  isExpanded: E = !1,
  onToggleExpand: L,
  onTogglePlay: R,
  onUndo: X,
  onRedo: P,
  onToggleCursorsHidden: O,
  onToggleSplitCompare: D,
  onChangeSplitPosition: k
}) {
  const [B, q] = r.useState("16:9"), [H, C] = r.useState(!1), [T, G] = r.useState("fit"), [Z, ee] = r.useState(1), [z, A] = r.useState({
    x: 0,
    y: 0
  }), [W, U] = r.useState(!1), [J, fe] = r.useState({ width: 0, height: 0 }), be = r.useRef(null), F = r.useRef(null), N = r.useRef(null), ue = r.useRef(null), ne = r.useRef(null), Ue = r.useRef(null), qe = r.useRef(null), Q = r.useRef(null), ae = r.useRef(null), _e = r.useRef(null), [Ze, nt] = r.useState(!1);
  r.useEffect(() => {
    const y = be.current;
    if (!y) return;
    (() => {
      const pe = y.getBoundingClientRect();
      if (pe.width > 0 && pe.height > 0) {
        const Te = Math.floor(pe.width), Be = Math.floor(pe.height);
        fe(
          (ze) => ze.width === Te && ze.height === Be ? ze : { width: Te, height: Be }
        );
      }
    })();
    let re = null;
    return typeof ResizeObserver < "u" && (re = new ResizeObserver((pe) => {
      const Te = pe[0];
      if (!Te) return;
      const Be = Math.floor(Te.contentRect.width), ze = Math.floor(Te.contentRect.height);
      Be > 0 && ze > 0 && fe(
        (Ie) => Ie.width === Be && Ie.height === ze ? Ie : { width: Be, height: ze }
      );
    }), re.observe(y)), () => {
      re?.disconnect();
    };
  }, []);
  const Je = r.useMemo(() => {
    if (J.width <= 0 || J.height <= 0) return null;
    const y = Un(B), K = Math.max(1, J.width - 4), re = Math.max(1, J.height - 4), pe = Math.max(1, Math.floor(Math.min(K, re * y))), Te = Math.max(1, Math.floor(pe / y));
    return { width: pe, height: Te };
  }, [J.width, J.height, B]), Pe = T === "fit" ? 1 : Z, Ee = T === "custom" && Z > 1, Se = r.useMemo(() => {
    if (!Ee) return { maxX: 0, maxY: 0 };
    const y = Je?.width ?? ct, K = Je?.height ?? ut, re = J.width > 0 ? J.width : y, pe = J.height > 0 ? J.height : K;
    return {
      maxX: Math.max(0, Math.round((y * Z - re) / 2)),
      maxY: Math.max(0, Math.round((K * Z - pe) / 2))
    };
  }, [Ee, Je, J.width, J.height, Z]), ie = r.useCallback(
    (y, K) => ({
      x: Math.max(-Se.maxX, Math.min(Se.maxX, Math.round(y))),
      y: Math.max(-Se.maxY, Math.min(Se.maxY, Math.round(K)))
    }),
    [Se.maxX, Se.maxY]
  ), de = r.useMemo(
    () => Ee ? ie(z.x, z.y) : { x: 0, y: 0 },
    [Ee, ie, z.x, z.y]
  ), Ne = r.useCallback(() => {
    G("fit"), ee(1), A({ x: 0, y: 0 });
  }, []), Ae = r.useCallback((y) => {
    const K = qa(y);
    G("custom"), ee(K), K <= 1 && A({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const y = be.current;
    if (!y) return;
    const K = (re) => {
      if (!(re.ctrlKey || re.metaKey)) return;
      re.preventDefault();
      const pe = re.deltaY < 0 ? 1.2 : 1 / 1.2;
      G("custom"), ee((Te) => {
        const Be = qa(Te * pe);
        return Be <= 1 && A({ x: 0, y: 0 }), Be;
      });
    };
    return y.addEventListener("wheel", K, { passive: !1 }), () => {
      y.removeEventListener("wheel", K);
    };
  }, []), r.useEffect(() => () => {
    Q.current?.(), Q.current = null;
  }, []);
  const Fe = r.useMemo(() => sa(d), [d]), Xe = r.useMemo(
    () => Vn(
      s.tracks,
      u,
      s.settings.fps
    ),
    [s.tracks, u, s.settings.fps]
  ), he = r.useMemo(
    () => Zn(s, n, u),
    [s, n, u]
  ), it = Re(u), ot = (y) => y ? s.tracks.flatMap((K) => K.clips).find((K) => K.id === y && K.enabled) : void 0, $e = s.tracks.filter((y) => y.kind === "video" && !y.muted).flatMap((y) => y.clips).find((y) => {
    const K = it - Re(y.timelineStart);
    return y.enabled && K >= 0 && K < Re(y.sourceRange.duration);
  }), je = !x && Jt(n) ? n : Jt($e) || x && Jt(n) ? $e : n, Oe = he?.edge === "in" ? ot(he.blendOptions.fromSeed) : ot(he?.blendOptions.toSeed), Qe = Za(
    je,
    je ? it - Re(je.timelineStart) : 0,
    x,
    !1,
    ct,
    ut,
    i,
    l
  ), S = he?.transition.durationSec ?? 0, oe = Oe ? Re(Oe.sourceRange.duration) : 0, ce = (he?.edge === "in" ? oe - S : 0) + S * (he?.progress ?? 0), me = Za(
    Oe?.id !== je?.id ? Oe : null,
    ce,
    !1,
    !0,
    ct,
    ut,
    i,
    l
  ), Ce = r.useMemo(
    () => Gn(
      s,
      n,
      u,
      x
    ),
    [s, n, u, x]
  ), ve = r.useMemo(
    () => qn(s, n, u, x),
    [s, n, u, x]
  ), ge = r.useMemo(
    () => Kn(
      s,
      n,
      u,
      x
    ),
    [s, n, u, x]
  ), He = r.useMemo(
    () => Xn(
      s,
      n,
      u,
      x
    ),
    [s, n, u, x]
  ), De = r.useMemo(() => {
    if (!m || !o)
      return null;
    const y = I ?? {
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
      const K = $s(s, {
        ...y,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: K.nodeGraphs.find((pe) => pe.id === o.id) ?? K.nodeGraphs[0] ?? o,
        luts: sa(K.luts),
        label: y.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Fe,
        label: y.summaryZh ?? "Bot 新方案"
      };
    }
  }, [m, o, I, s, Fe]);
  r.useEffect(() => {
    let y = !1;
    const K = Aa(), re = Aa();
    return Ue.current = K, qe.current = re, Promise.all([
      K.initialize(N.current),
      re.initialize(ne.current)
    ]).then(() => {
      y || nt(!0);
    }), () => {
      y = !0, K.dispose(), re.dispose(), Ue.current = null, qe.current = null;
    };
  }, []), r.useEffect(() => {
    const y = s.nodeGraphs.find((pe) => pe.id === je?.nodeGraphId) ?? o;
    if (!Ze || !y || !Pa(y)?.ok) return;
    const re = {
      ...je && Qe ? { [je.id]: Qe } : {},
      ...Oe && me ? { [Oe.id]: me } : {}
    };
    Oa({
      graph: y,
      luts: Fe,
      activeClip: je ?? null,
      playhead: u,
      width: ct,
      height: ut,
      renderer: Ue.current ?? void 0,
      transitionBlend: he?.blendOptions ?? null,
      decodedFrames: re
    }), m && De && ne.current && (qe.current?.attachFallbackCanvas(ne.current), Pa(De.graph)?.ok && Oa({
      graph: De.graph,
      luts: De.luts,
      activeClip: je ?? null,
      playhead: u,
      width: ct,
      height: ut,
      renderer: qe.current ?? void 0,
      transitionBlend: he?.blendOptions ?? null,
      decodedFrames: re
    }));
  }, [
    Ze,
    o,
    Fe,
    je,
    s.nodeGraphs,
    Qe,
    Oe,
    me,
    u,
    m,
    De,
    he
  ]), r.useEffect(() => {
    const y = ue.current;
    if (!y) return;
    const K = y.getContext("2d");
    if (!K) return;
    if (ge) {
      const pe = en({
        scene: ge.scene,
        timeSec: ge.localTimeSec,
        width: ct,
        height: ut
      });
      Kt(K, pe);
      return;
    }
    if (ve) {
      const pe = tn({
        scene: ve.scene,
        timeSec: ve.localTimeSec,
        width: ct,
        height: ut
      });
      Kt(K, pe);
      return;
    }
    if (He) {
      const pe = an({
        templateId: He.templateId,
        timeSec: He.localTimeSec,
        params: He.params,
        width: ct,
        height: ut
      });
      Kt(K, pe);
      return;
    }
    if (!Ce) {
      K.clearRect(0, 0, ct, ut);
      return;
    }
    const re = sn({
      templateId: Ce.templateId,
      timeSec: Ce.localTimeSec,
      params: Ce.params,
      width: ct,
      height: ut
    });
    Kt(K, re);
  }, [ge, ve, He, Ce]);
  const te = (y) => {
    const K = F.current;
    if (!K) return;
    const re = K.getBoundingClientRect();
    if (re.width <= 0) return;
    const pe = Math.round(
      Math.max(0, Math.min(100, (y - re.left) / re.width * 100))
    );
    k(pe);
  }, st = (y) => {
    if (y.stopPropagation(), y.preventDefault(), _e.current = y.pointerId, C(!0), typeof y.currentTarget.setPointerCapture == "function")
      try {
        y.currentTarget.setPointerCapture(y.pointerId);
      } catch {
      }
    te(y.clientX);
  }, Me = (y) => {
    H && (_e.current !== null && typeof y.pointerId == "number" && y.pointerId !== _e.current || (y.stopPropagation(), te(y.clientX)));
  }, ht = (y) => {
    if (H && !(_e.current !== null && typeof y.pointerId == "number" && y.pointerId !== _e.current) && (y.stopPropagation(), _e.current = null, C(!1), typeof y.currentTarget.releasePointerCapture == "function"))
      try {
        y.currentTarget.releasePointerCapture(y.pointerId);
      } catch {
      }
  }, et = (y) => {
    if (!Ee || typeof y.button == "number" && y.button !== 0 || y.target instanceof Element && y.target.closest('[data-testid="split-compare-divider"]'))
      return;
    y.preventDefault(), Q.current?.(), Q.current = null;
    const K = y.currentTarget, re = y.pointerId;
    if (ae.current = re, typeof K.setPointerCapture == "function")
      try {
        K.setPointerCapture(re);
      } catch {
      }
    const pe = y.clientX, Te = y.clientY, Be = de.x, ze = de.y, Ie = ($) => {
      const rt = $;
      if (ae.current !== null && typeof rt.pointerId == "number" && rt.pointerId !== ae.current || !Number.isFinite(rt.clientX) || !Number.isFinite(rt.clientY))
        return;
      const St = rt.clientX - pe, bt = rt.clientY - Te;
      A(ie(Be + St, ze + bt));
    }, We = () => {
      if (ae.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ie), window.removeEventListener("pointerup", c), window.removeEventListener("pointercancel", c), window.removeEventListener("blur", c)), typeof K.releasePointerCapture == "function")
        try {
          K.releasePointerCapture(re);
        } catch {
        }
    }, c = ($) => {
      $.type !== "blur" && ae.current !== null && typeof $.pointerId == "number" && $.pointerId !== ae.current || (Q.current = null, We(), U(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ie), window.addEventListener("pointerup", c), window.addEventListener("pointercancel", c), window.addEventListener("blur", c)), Q.current = We, U(!0);
  }, tt = Math.max(0, Math.min(100, v)), Ye = T === "custom" && Ka.some((y) => Math.abs(y - Z) < 1e-4), at = T === "fit" ? "fit" : String(Z), Ge = {
    ...Je ? {
      width: `${Je.width}px`,
      height: `${Je.height}px`
    } : {},
    ...T === "custom" ? {
      transform: `translate3d(${de.x}px, ${de.y}px, 0) scale(${Pe})`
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
                  disabled: T === "custom" && Z <= ja,
                  onClick: () => Ae(Xa(Pe, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: at,
                  onChange: (y) => {
                    const K = y.target.value;
                    K === "fit" ? Ne() : Ae(Number(K));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    T === "custom" && !Ye && /* @__PURE__ */ e.jsxs("option", { value: String(Z), children: [
                      Math.round(Z * 100),
                      "%"
                    ] }),
                    Ka.map((y) => /* @__PURE__ */ e.jsxs("option", { value: String(y), children: [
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
                  disabled: T === "custom" && Z >= Ca,
                  onClick: () => Ae(Xa(Pe, "in")),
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
                  onClick: Ne,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${m ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": m,
                onClick: D,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !j,
                onClick: O,
                children: j ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${E ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": E,
                title: E ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => L?.(),
                children: E ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: be,
              className: `aio-viewport-stage-box ${Ee ? "aio-viewport-pannable" : ""} ${W ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: F,
                  className: `aio-viewport-frame aio-aspect-${B.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": T,
                  "data-preview-zoom-scale": Pe.toFixed(2),
                  "data-preview-pan-x": String(de.x),
                  "data-preview-pan-y": String(de.y),
                  style: Ge,
                  onPointerDown: et,
                  onDoubleClick: (y) => {
                    y.target instanceof Element && y.target.closest('[data-testid="split-compare-divider"]') || Ne();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: N,
                        width: ct,
                        height: ut,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-decoded-media": Qe ? "true" : void 0,
                        "data-active-transition-preset": he?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ue,
                        width: ct,
                        height: ut,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ce?.templateId ?? "",
                        "data-motion-window-mode": Ce?.mode ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    he && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${he.displayNameZh} ${Math.round(he.progress * 100)}%` : `Transition · ${he.displayNameEn} ${Math.round(he.progress * 100)}%`
                      }
                    ),
                    !he && ge && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${ge.titleZh}` : `Math Motion · ${ge.titleEn}`
                      }
                    ),
                    !he && !ge && ve && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${ve.titleZh}` : `3D · ${ve.titleEn}`
                      }
                    ),
                    !he && !ge && !ve && He && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${He.titleZh}` : `Motion Canvas · ${He.titleEn}`
                      }
                    ),
                    !he && !ge && !ve && !He && Ce && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ce.nameZh}` : `Motion · ${Ce.nameEn}`
                      }
                    ),
                    Xe.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: Xe.map((y) => /* @__PURE__ */ e.jsx(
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
                    m && /* @__PURE__ */ e.jsxs(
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
                              onMouseDown: (y) => y.stopPropagation(),
                              onDoubleClick: (y) => y.stopPropagation(),
                              onPointerDown: st,
                              onPointerMove: Me,
                              onPointerUp: ht,
                              onPointerCancel: ht,
                              onKeyDown: (y) => {
                                y.key === "ArrowLeft" ? (y.preventDefault(), k(Math.max(0, tt - 5))) : y.key === "ArrowRight" && (y.preventDefault(), k(Math.min(100, tt + 5)));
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
          m && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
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
                onChange: (y) => k(Number(y.target.value))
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
                disabled: !f,
                title: "撤销 (Cmd+Z)",
                onClick: X,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !b,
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
                onClick: R,
                children: x ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Qt(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((y) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${B === y ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${y}`,
              onClick: () => q(y),
              children: y
            },
            y
          )) })
        ] })
      ]
    }
  );
}
function Ti({
  generationCard: t,
  locale: s,
  open: n,
  project: o,
  activeClip: i,
  activeGraph: l,
  luts: d,
  onToggleOpen: u,
  onUpdateColorGrade: x,
  onUpdateLut3d: f,
  onUpdateAudioMix: b,
  onSnapCutsToBeats: j,
  onApplyMotionTemplate: m,
  onSetClipTransition: v,
  onApplyCommercialMotion: I,
  onClearCommercialMotion: E,
  onApplyMotion3D: L,
  onClearMotion3D: R,
  onApplyProgrammaticMotion: X,
  onClearProgrammaticMotion: P,
  manimProbe: O = null,
  onApplyMathExplainer: D,
  onClearMathExplainer: k,
  onUpdateSubtitleCue: B
}) {
  const [q, H] = r.useState(
    Ba[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [C, T] = r.useState("in"), [G, Z] = r.useState("circleopen"), [ee, z] = r.useState(0.6), [A, W] = r.useState("kinetic_title"), [U, J] = r.useState(
    da[0].defaultParams.title
  ), [fe, be] = r.useState(
    da[0].defaultParams.subtitle
  ), [F, N] = r.useState(320), [ue, ne] = r.useState("#38BDF8"), Ue = $a[0], [qe, Q] = r.useState(Ue.id), [ae, _e] = r.useState(
    Ue.defaultScene.headline
  ), [Ze, nt] = r.useState(
    Ue.defaultScene.subtitle
  ), [Je, Pe] = r.useState(
    Ue.defaultScene.accentColor
  ), [Ee, Se] = r.useState(
    Ue.defaultScene.cameraOrbitDeg
  ), [ie, de] = r.useState(
    Ue.defaultPostprocessing
  ), Ne = Da[0], [Ae, Fe] = r.useState(Ne.id), [Xe, he] = r.useState(
    Ne.defaultParams.title
  ), [it, ot] = r.useState(
    Ne.defaultParams.subtitle
  ), [$e, je] = r.useState(Ne.defaultParams.bpm), [Oe, Qe] = r.useState(
    Ne.defaultParams.accentColor
  ), S = Ra[0], [oe, ce] = r.useState(S.id), [me, Ce] = r.useState(
    S.defaultScene.title
  ), [ve, ge] = r.useState(
    S.defaultScene.subtitle
  ), [He, De] = r.useState(
    S.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [te, st] = r.useState(
    S.defaultScene.accentColor
  ), Me = (c) => {
    ce(c);
    const $ = aa(c);
    Ce($.defaultScene.title), ge($.defaultScene.subtitle), De(
      $.defaultScene.equations[0] ?? $.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), st($.defaultScene.accentColor);
  }, ht = (c) => {
    Q(c);
    const $ = ta(c);
    _e($.defaultScene.headline), nt($.defaultScene.subtitle), Pe($.defaultScene.accentColor), Se($.defaultScene.cameraOrbitDeg), de($.defaultPostprocessing);
  }, et = (c) => {
    Fe(c);
    const $ = ls(c);
    he($.defaultParams.title), ot($.defaultParams.subtitle), je($.defaultParams.bpm), Qe($.defaultParams.accentColor);
  }, tt = (c) => {
    W(c);
    const $ = rs(c);
    J($.defaultParams.title), be($.defaultParams.subtitle), N($.defaultParams.kpiValue), ne($.defaultParams.accentColor);
  }, Ye = l?.nodes.find((c) => c.kind === "color_grade"), at = l?.nodes.find((c) => c.kind === "lut_3d"), Ge = Ye && Ye.kind === "color_grade" ? Ye.params : Ps, y = sa(d), K = o.audioMixSpec, re = K && K.targetLufs <= -15 ? -16 : -14, pe = K?.ducking.enabled ?? !0, Te = K?.ducking.attenuationDb ?? -8, Be = o.tracks.find((c) => c.kind === "subtitle"), ze = Be?.clips[0] ?? null, Ie = ze?.subtitleCues[0] ?? null, We = (c) => {
    !l || !Ye || Ye.kind !== "color_grade" || x(l.id, Ye.id, {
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
                        const $ = Number(c.target.value);
                        We({ lift: [$, $, $] });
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
                        const $ = Number(c.target.value);
                        We({ gamma: [$, $, $] });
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
                        onChange: (c) => f(
                          l.id,
                          at.id,
                          c.target.value === "__none__" ? null : c.target.value,
                          at.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          y.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.id, children: c.title }, c.id))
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
                        onChange: (c) => f(
                          l.id,
                          at.id,
                          at.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${re === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => b(-14, pe, Te),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${re === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => b(-16, pe, Te),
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
                      onChange: (c) => b(
                        re,
                        c.target.checked,
                        Te
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Te,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: j,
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
                            onClick: () => T("in"),
                            children: s === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${C === "out" ? "aio-btn-active" : ""}`,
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
                            value: G,
                            onChange: (c) => Z(
                              c.target.value
                            ),
                            children: As.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.presetId, children: s === "zh-CN" ? `${c.displayNameZh} (${c.presetId})` : c.displayNameEn }, c.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          s === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          ee.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: ee,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (c) => z(Number(c.target.value))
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
                              i && v?.(i.id, C, {
                                id: `tr_${i.id}_${C}`,
                                presetId: G,
                                durationSec: ee,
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
                              i && v?.(i.id, C, null);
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
                            value: U,
                            onChange: (c) => J(c.target.value)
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
                            value: fe,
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
                              value: F,
                              onChange: (c) => N(Math.max(0, Number(c.target.value) || 0))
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
                              value: ue,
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
                              i && I?.(i.id, A, {
                                title: U.trim() || "ORCA VIDEO STUDIO",
                                subtitle: fe,
                                kpiValue: F,
                                accentColor: ue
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
                              i && E?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: $a.map((c) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${qe === c.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: ae,
                                onChange: (c) => _e(c.target.value)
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
                                  value: Ze,
                                  onChange: (c) => nt(c.target.value)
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
                                  value: Je,
                                  onChange: (c) => Pe(c.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              s === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Ee,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Ee,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (c) => Se(Number(c.target.value))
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
                                  checked: ie.bloom.enabled,
                                  onChange: (c) => de(($) => ({
                                    ...$,
                                    bloom: { ...$.bloom, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                ie.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ie.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: ie.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (c) => de(($) => ({
                                  ...$,
                                  bloom: { ...$.bloom, intensity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: ie.glitch.enabled,
                                  onChange: (c) => de(($) => ({
                                    ...$,
                                    glitch: { ...$.glitch, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(ie.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            ie.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ie.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (c) => de(($) => ({
                                  ...$,
                                  glitch: { ...$.glitch, intensity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: ie.noise.enabled,
                                  onChange: (c) => de(($) => ({
                                    ...$,
                                    noise: { ...$.noise, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(ie.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            ie.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: ie.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (c) => de(($) => ({
                                  ...$,
                                  noise: { ...$.noise, opacity: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: ie.depthOfField.enabled,
                                  onChange: (c) => de(($) => ({
                                    ...$,
                                    depthOfField: {
                                      ...$.depthOfField,
                                      enabled: c.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                ie.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            ie.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: ie.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (c) => de(($) => ({
                                  ...$,
                                  depthOfField: {
                                    ...$.depthOfField,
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
                                  checked: ie.vignette.enabled,
                                  onChange: (c) => de(($) => ({
                                    ...$,
                                    vignette: { ...$.vignette, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(ie.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            ie.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ie.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (c) => de(($) => ({
                                  ...$,
                                  vignette: { ...$.vignette, darkness: Number(c.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: ie.godRays.enabled,
                                  onChange: (c) => de(($) => ({
                                    ...$,
                                    godRays: { ...$.godRays, enabled: c.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                s === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                ie.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ie.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: ie.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (c) => de(($) => ({
                                  ...$,
                                  godRays: { ...$.godRays, exposure: Number(c.target.value) }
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
                                  const c = ta(qe);
                                  L?.(i.id, {
                                    ...c.defaultScene,
                                    presetId: qe,
                                    headline: ae.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ze,
                                    accentColor: Je,
                                    cameraOrbitDeg: Ee,
                                    postprocessing: ie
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
                                  i && R?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Da.map((c) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ae === c.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: Xe,
                                onChange: (c) => he(c.target.value)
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
                                  onChange: (c) => je(Math.max(40, Math.min(240, Number(c.target.value) || 120)))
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
                                  value: Oe,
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
                                  i && X?.(i.id, Ae, {
                                    title: Xe.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: it,
                                    bpm: $e,
                                    accentColor: Oe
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
                                  i && P?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ra.map((c) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${oe === c.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: me,
                                onChange: (c) => Ce(c.target.value)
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
                                  value: He,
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
                                  onChange: (c) => st(c.target.value)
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
                                  const c = aa(oe), $ = He.trim(), rt = $ ? [$, ...c.defaultScene.equations.slice(1)] : [...c.defaultScene.equations];
                                  D?.(i.id, {
                                    ...c.defaultScene,
                                    templateId: oe,
                                    title: me.trim() || c.defaultScene.title,
                                    subtitle: ve,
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
                                  i && k?.(i.id);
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
                          onChange: (c) => H(c.target.value),
                          children: Ba.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.id, children: c.name }, c.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !i,
                          onClick: () => {
                            i && m(i.id, q);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Be && ze && Ie && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Ie.text,
                          onChange: (c) => B(Be.id, ze.id, {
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
const Yn = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Ei({
  open: t,
  locale: s,
  projectName: n,
  orcaHostProbe: o,
  orcaConnection: i,
  botPresence: l,
  boundProjectPath: d,
  probing: u,
  onClose: x,
  onRecheckHost: f,
  onOpenOrcaApp: b,
  onBindAndWatchProject: j,
  onCopyText: m
}) {
  const [v, I] = r.useState(null), [E, L] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const R = o?.status ?? "not_installed", X = o?.installPluginCommand ?? Os, P = d ?? i?.boundProjectPath ?? null, O = i?.liveSyncPhase ?? (P ? "watching" : "unbound"), D = async () => {
    const B = await m(X);
    I(
      B ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${X}`
    );
  }, k = async () => {
    let B = P;
    B || (B = await j());
    const q = B ?? "/Users/creator/Projects/brand-promo.ovs.json", H = zs({
      projectFilePath: q,
      projectName: n,
      userIntentZh: E.trim() || "请四位 Bot 协同优化当前视频工程"
    }), C = await m(H);
    I(
      C ? `已复制多 Bot 协作指令（已嵌入工程路径：${q}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": R,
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
              onClick: x,
              children: "×"
            }
          )
        ] }),
        R === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
                onClick: () => void D(),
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
              onClick: f,
              children: u ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        R === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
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
                disabled: u,
                onClick: f,
                children: u ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        R === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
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
                onClick: () => void D(),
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
              onClick: f,
              children: u ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        R === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: Yn[O] ?? O })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (B) => {
              const q = Et[B], H = l.find((C) => C.role === B);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: H ? H.status === "waiting_approval" ? "待采纳" : H.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, B);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: P ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: E,
                onChange: (B) => L(B.target.value)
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
                  j().then((B) => {
                    B && I(`已绑定并开启 Live Sync：${B}`);
                  });
                },
                children: P ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void k(),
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
const Jn = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, vs = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Qn(t, s) {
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
  return !d || vs.test(d) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : d;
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
function Fi({
  open: t,
  locale: s,
  githubBinding: n,
  boundProjectPath: o,
  busy: i,
  statusMessage: l,
  onClose: d,
  onBindProject: u,
  onRunAction: x
}) {
  const [f, b] = r.useState(n?.repoFullName ?? ""), [j, m] = r.useState("variant/warm-cut"), [v, I] = r.useState("保存 15s 品牌大片剪辑版本"), E = r.useRef(n?.repoFullName);
  if (r.useEffect(() => {
    const D = n?.repoFullName;
    D && D !== E.current && (E.current = D, b((k) => k.trim().length === 0 ? D : k));
  }, [n?.repoFullName]), !t) return null;
  const L = n?.status ?? "not_connected", R = n?.pendingChangeSummary ?? [], X = {
    repoSlug: f,
    commitMessage: v,
    branchName: j
  }, P = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, O = l ? vs.test(l) ? Qn(l) : l.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": L,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Jn[L] ?? L })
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
        L === "auth_required" && /* @__PURE__ */ e.jsxs(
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
          P && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: P })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: n?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              R.length,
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
                value: f,
                onChange: (D) => b(D.target.value)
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
                value: v,
                onChange: (D) => I(D.target.value)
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
                value: j,
                onChange: (D) => m(D.target.value)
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
              onClick: () => x(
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
              onClick: () => x(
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
              onClick: () => x(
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
              onClick: () => x(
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
              onClick: () => x(
                "open_review_pr",
                Ht("open_review_pr", X)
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
function $i({
  open: t,
  locale: s,
  revision: n,
  invariantsValid: o,
  boundProjectPath: i,
  diagnostics: l,
  statusNote: d,
  onClose: u,
  onOpenProjectFile: x,
  onSaveProjectFile: f,
  onOpenModelSettings: b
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
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: f,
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
                u(), b();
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
const ei = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function Di({
  project: t,
  open: s,
  initialFormat: n = "otio",
  manifests: o = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: l,
  captureOverlayAssets: d,
  provider: u,
  onClose: x,
  onPlanExport: f,
  hostAdapter: b
}) {
  const [j, m] = r.useState(n), [v, I] = r.useState(!0), [E, L] = r.useState(!0), [R, X] = r.useState(
    "relative"
  ), [P, O] = r.useState("h264_videotoolbox"), [D, k] = r.useState(!1), [B, q] = r.useState("mp4"), [H, C] = r.useState(null), [T, G] = r.useState(!1), [Z, ee] = r.useState(), z = r.useRef(), A = j === "local-render" && b?.runLocalFfmpegExport, W = P === "prores_ks" ? "mov" : B, U = r.useMemo(() => ({
    videoCodec: P,
    container: W,
    audioCodec: P === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${W}`
  }), [W, t.revision, P]), J = P === "prores_ks" && D, fe = r.useMemo(
    () => Yt(t, j, {
      otio: { includeTakeCandidates: v },
      fcpxml: { includeSubtitles: E, mediaPathMode: R },
      localRender: U,
      alphaMode: J ? "straight" : "none",
      outputDir: i,
      overlayAssets: l,
      provider: u
    }),
    [
      t,
      j,
      v,
      E,
      R,
      U,
      J,
      i,
      l,
      u
    ]
  ), [be, F] = r.useState(
    null
  ), [N, ue] = r.useState(!1);
  r.useEffect(() => {
    if (!s || A || j !== "local-render" || !d || l) {
      F(null), ue(!1);
      return;
    }
    let Q = !1;
    const ae = typeof AbortController < "u" ? new AbortController() : null;
    return F(null), ue(!0), ln(t, j, {
      otio: { includeTakeCandidates: v },
      fcpxml: { includeSubtitles: E, mediaPathMode: R },
      localRender: U,
      alphaMode: J ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: d,
      ...ae ? { signal: ae.signal } : {},
      provider: u
    }).then((_e) => {
      Q || ae?.signal.aborted || F(_e);
    }).catch(() => {
      Q || ae?.signal.aborted || F(null);
    }).finally(() => {
      Q || ae?.signal.aborted || ue(!1);
    }), () => {
      Q = !0, ae?.abort();
    };
  }, [
    s,
    t,
    j,
    v,
    E,
    R,
    U,
    A,
    J,
    i,
    l,
    d,
    u
  ]);
  const ne = be ?? fe;
  r.useEffect(() => b?.onLocalFfmpegExportProgress?.(({ jobId: Q, percent: ae }) => {
    z.current?.id === Q && C(ae);
  }), [b]);
  const Ue = () => {
    z.current && (G(!0), z.current.abort.abort(), b?.cancelLocalFfmpegExport?.(z.current.id).catch(() => {
    }));
  }, qe = async () => {
    if (!A || z.current) return;
    const Q = crypto.randomUUID(), ae = new AbortController();
    z.current = { id: Q, abort: ae }, C(0), ee(void 0);
    try {
      const _e = {
        ...U,
        container: W,
        videoCodec: P,
        outputFileName: U.outputFileName,
        audioCodec: U.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Ze = l ?? await d?.(t, _e, { outputDir: i, signal: ae.signal });
      ae.signal.throwIfAborted(), ee(await A({
        jobId: Q,
        project: t,
        spec: _e,
        overlayAssets: Ze,
        alphaMode: J ? "straight" : "none"
      }));
    } catch (_e) {
      ee(ae.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: _e instanceof Error ? _e.message : "导出失败。" });
    } finally {
      z.current = void 0, C(null), G(!1);
    }
  };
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
                      o.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    N && /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "badge badge-tech",
                        "data-testid": "export-preview-loading",
                        "aria-live": "polite",
                        children: "Capturing overlays..."
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${ne.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: ne.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    x && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: x,
                        disabled: H !== null,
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
                children: on.map((Q) => {
                  const ae = Q.format === j;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": ae,
                      className: `btn ${ae ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => m(Q.format),
                      disabled: H !== null,
                      children: Q.format === "local-render" && b?.runLocalFfmpegExport ? "MP4 / MOV" : Q.label
                    },
                    Q.format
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
                  j === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: v,
                        onChange: (Q) => I(Q.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  j === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: E,
                          onChange: (Q) => L(Q.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: R,
                          onChange: (Q) => X(
                            Q.target.value === "absolute" ? "absolute" : "relative"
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
                  j === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    A && /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: W,
                          disabled: P === "prores_ks" || H !== null,
                          onChange: (Q) => q(Q.target.value === "mov" ? "mov" : "mp4"),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "mp4", children: "MP4" }),
                            /* @__PURE__ */ e.jsx("option", { value: "mov", children: "MOV" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: P,
                          disabled: H !== null,
                          onChange: (Q) => O(
                            Q.target.value
                          ),
                          children: ei.map((Q) => /* @__PURE__ */ e.jsx("option", { value: Q.value, children: Q.label }, Q.value))
                        }
                      )
                    ] }),
                    P === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: D,
                          disabled: H !== null,
                          onChange: (Q) => k(Q.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              ne.metrics.map((Q) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                Q.label,
                ": ",
                Q.value
              ] }, Q.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                ne.fileName
              ] })
            ] }),
            ne.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: ne.warnings.map((Q, ae) => /* @__PURE__ */ e.jsx("div", { children: Q }, ae))
              }
            ),
            ne.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: ne.validationIssues.map((Q, ae) => /* @__PURE__ */ e.jsx("div", { children: Q }, ae))
              }
            ),
            (!A || H === null && !Z) && /* @__PURE__ */ e.jsx(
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
                children: ne.content
              }
            ),
            A && H !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: H, max: 100 }),
              " ",
              H,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", disabled: T, onClick: Ue, children: T ? "正在取消…" : "取消导出" })
            ] }),
            A && Z && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: Z.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: Z.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (Z.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                Z.durationSeconds.toFixed(2),
                " 秒 · ",
                Z.width,
                " × ",
                Z.height
              ] }),
              /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => {
                b?.revealExportedFile?.(Z.outputPath).catch((Q) => {
                  ee({ ok: !1, code: "REVEAL_FAILED", message: Q instanceof Error ? Q.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : Z.message }),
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
                    ne.title,
                    " (",
                    ne.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: A ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ne.validationValid || H !== null,
                      onClick: () => void qe(),
                      children: [
                        "导出 ",
                        W.toUpperCase()
                      ]
                    }
                  ) : f && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ne.validationValid,
                      onClick: () => f(j),
                      children: [
                        "Queue ",
                        j.toUpperCase(),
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
const va = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Qa = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function gs(t, s) {
  const n = s && Object.hasOwn(Qa, s) ? Qa[s] : void 0;
  return t === void 0 || t > 100 || !n ? "报价未知" : `$${t}/${n}`;
}
const ti = [void 0, "video", "image", "audio", "3d"], qt = { limit: 5, includePricing: !0 }, ai = Object.entries(Ls).map(([t, s]) => `$${s.toFixed(2)}/s ${t}`).join(" · ");
function Ns({ endpointId: t }) {
  const s = ga(t);
  return s ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: ai }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      s !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Bs,
        "s 长镜头"
      ] }),
      (s === "reference-to-video" || s === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function si(t, s) {
  const n = s.endpointId;
  if (t.enabledModelIds.includes(n))
    return {
      enabledModelIds: t.enabledModelIds.filter((l) => l !== n),
      customFalEndpoints: t.customFalEndpoints.filter((l) => l.modelId !== n)
    };
  const o = ns.some((l) => l.modelId === n) || t.customFalEndpoints.some((l) => l.modelId === n), i = {
    modelId: n,
    displayName: s.displayName,
    modality: s.modality,
    category: s.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: s.category === "image-to-video",
    ...s.unitPriceUsd !== void 0 ? { unitPriceUsd: s.unitPriceUsd } : {},
    pricingUnit: s.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Hs(s.unitPriceUsd, s.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: s.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, n],
    customFalEndpoints: o ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function ni({ search: t, modelPool: s, updateModelPool: n }) {
  const [o, i] = r.useState(""), [l, d] = r.useState(qt), [u, x] = r.useState(() => ({
    result: ra(qt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: f } = u, [b, j] = r.useState(!1);
  return r.useEffect(() => {
    let m = !0;
    const v = t ?? ra;
    return j(!0), Promise.resolve().then(() => v(l)).catch(() => ra(l)).then((I) => {
      m && (x((E) => {
        const L = !!l.cursor && E.result.source === I.source, R = new Set(L ? E.visitedCursors : []);
        l.cursor && R.add(l.cursor);
        const X = new Map(L ? E.result.models.map((O) => [O.endpointId, O]) : []);
        for (const O of I.models.slice(0, l.limit ?? 10)) X.set(O.endpointId, O);
        const P = I.hasMore && I.nextCursor && !R.has(I.nextCursor) ? I.nextCursor : null;
        return {
          result: { ...I, models: [...X.values()], nextCursor: P, hasMore: P !== null },
          visitedCursors: R
        };
      }), j(!1));
    }), () => {
      m = !1;
    };
  }, [l, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (m) => {
      m.preventDefault(), d({ ...qt, q: o.trim(), modality: l.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: ti.map((m) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${l.modality === m ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": l.modality === m,
          onClick: () => d({ ...qt, q: o.trim(), modality: m }),
          children: m ? va[m] : "全部"
        },
        m ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: o,
          onChange: (m) => i(m.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: b ? "正在搜索…" : f.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      f.models.map((m) => {
        const v = s.enabledModelIds.includes(m.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${m.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: m.endpointId, children: m.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: va[m.modality] }),
            m.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: m.licenseType }),
            !ga(m.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: gs(m.unitPriceUsd, m.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ns, { endpointId: m.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => n(si(s, m)),
              children: v ? "移出" : "加入并启用"
            }
          )
        ] }) }, m.endpointId);
      }),
      !b && f.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    f.hasMore && f.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: b,
        onClick: () => d({ ...l, cursor: f.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
const ii = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ba = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, xa = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function oi(t) {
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
function Ri({
  open: t,
  locale: s,
  modelPoolConfig: n = os,
  budgetGuard: o = ss,
  costLedger: i = [],
  cycleSpentUsd: l,
  currentRunSpentUsd: d = 0,
  initialVaultRecords: u,
  initialEncryptionAvailable: x = !0,
  onClose: f,
  onUpdateModelPool: b,
  onUpdateBudgetGuard: j,
  onListVaultSecrets: m,
  onSearchFalModels: v,
  onUpsertVaultSecret: I,
  onDeleteVaultSecret: E,
  onVerifyVaultSecret: L
}) {
  const [R, X] = r.useState("fal"), [P, O] = r.useState(u ?? []), [D, k] = r.useState(
    x
  ), [B, q] = r.useState(""), [H, C] = r.useState(!1), [T, G] = r.useState(null), [Z, ee] = r.useState(!1), [z, A] = r.useState(""), [W, U] = r.useState(""), [J, fe] = r.useState(
    "video"
  ), [be, F] = r.useState("0.28"), [N, ue] = r.useState(
    null
  ), [ne, Ue] = r.useState(
    o.runCostCapUsd.toFixed(2)
  ), [qe, Q] = r.useState(
    o.projectCostCapUsd.toFixed(2)
  ), [ae, _e] = r.useState(
    o.cycleCostCapUsd.toFixed(2)
  ), [Ze, nt] = r.useState(
    o.cyclePeriod
  ), [Je, Pe] = r.useState(null);
  r.useEffect(() => {
    Ue(o.runCostCapUsd.toFixed(2)), Q(o.projectCostCapUsd.toFixed(2)), _e(o.cycleCostCapUsd.toFixed(2)), nt(o.cyclePeriod);
  }, [
    o.runCostCapUsd,
    o.projectCostCapUsd,
    o.cycleCostCapUsd,
    o.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !m) return;
    let S = !0;
    return m().then((oe) => {
      S && (k(oe.encryptionAvailable), O(oe.records));
    }).catch(() => {
    }), () => {
      S = !1;
    };
  }, [t, m]);
  const Ee = r.useMemo(
    () => is(
      n.customFalEndpoints,
      ns
    ),
    [n.customFalEndpoints]
  ), Se = r.useMemo(
    () => as(i),
    [i]
  ), ie = Math.max(l ?? 0, Se), de = r.useMemo(
    () => Ws({
      budgetGuard: o,
      runSpentUsd: d,
      projectSpentUsd: Se,
      cycleSpentUsd: ie
    }),
    [o, d, Se, ie]
  );
  if (!t) return null;
  const Ne = P.find((S) => S.providerId === R) ?? null, Ae = async () => {
    if (!m) return;
    const S = await m();
    k(S.encryptionAvailable), O(S.records);
  }, Fe = async () => {
    const S = B.trim();
    if (!S) {
      G("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!I) {
      G("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    C(!0), G(null);
    try {
      const oe = await I({
        providerId: R,
        rawApiKey: S
      });
      q(""), G(oe.messageZh), oe.ok && oe.record ? O((ce) => [
        ...ce.filter((me) => me.providerId !== oe.record.providerId),
        oe.record
      ]) : await Ae();
    } finally {
      C(!1);
    }
  }, Xe = async () => {
    if (!L) {
      G("当前预览环境未连接连通性测试通道。");
      return;
    }
    C(!0), G(null);
    try {
      const S = await L(R);
      G(S.messageZh), S.record ? O((oe) => [
        ...oe.filter((ce) => ce.providerId !== S.record.providerId),
        S.record
      ]) : await Ae();
    } finally {
      C(!1);
    }
  }, he = async () => {
    if (E) {
      C(!0), G(null);
      try {
        await E(R), O(
          (S) => S.filter((oe) => oe.providerId !== R)
        ), q(""), G(`已清除 ${R} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        C(!1);
      }
    }
  }, it = (S) => {
    const ce = n.enabledModelIds.includes(S) ? n.enabledModelIds.filter((me) => me !== S) : [...n.enabledModelIds, S];
    b({ enabledModelIds: ce });
  }, ot = () => {
    ue(null);
    const S = z.trim().toLowerCase();
    if (!Us(S)) {
      ue(
        `端点 ID 格式需为 ${xa}。`
      );
      return;
    }
    const oe = Number(be);
    if (!Number.isFinite(oe) || oe < 0 || oe > 100) {
      ue("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const ce = Vs.parse({
      modelId: S,
      displayName: W.trim() || `自定义 · ${S}`,
      modality: J,
      isCustomEndpoint: !0,
      supportsImageToVideo: J === "video",
      estimatedUnitCostUsd: oe,
      typicalLatencySec: J === "video" ? 30 : 6,
      strengthTags: J === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), me = [
      ...n.customFalEndpoints.filter(
        (ve) => ve.modelId !== ce.modelId
      ),
      ce
    ], Ce = n.enabledModelIds.includes(ce.modelId) ? n.enabledModelIds : [...n.enabledModelIds, ce.modelId];
    b({
      customFalEndpoints: me,
      enabledModelIds: Ce
    }), A(""), U(""), ee(!1);
  }, $e = (S) => {
    b(S === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : S === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, je = () => {
    const S = Number(ne), oe = Number(qe), ce = Number(ae), me = Zs.safeParse({
      ...o,
      runCostCapUsd: S,
      projectCostCapUsd: oe,
      cycleCostCapUsd: ce,
      cyclePeriod: Ze,
      autoFallbackToAskOnCap: !0
    });
    if (!me.success) {
      Pe({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    j(me.data), Pe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${me.data.runCostCapUsd.toFixed(2)} / 工程 $${me.data.projectCostCapUsd.toFixed(2)} / ${ba[me.data.cyclePeriod]} $${me.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Oe = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Qe = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: de.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: de.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ba[de.cyclePeriod]}）`,
      usage: de.cycle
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
              onClick: f,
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
                      className: `ovs-vault-hw-badge ${D ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: D ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ii.map((S) => {
                  const oe = P.find((ce) => ce.providerId === S.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": R === S.id,
                      "data-testid": `vault-provider-tab-${S.id}`,
                      className: `ovs-provider-tab ${R === S.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        X(S.id), q(""), G(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: S.labelZh }),
                        oe && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    S.id
                  );
                }) }),
                Ne ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${Ne.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: Ne.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Ne.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const S = oi(
                          Ne.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${S.tone}`,
                            "data-testid": "vault-verify-status",
                            children: S.text
                          }
                        );
                      })()
                    ]
                  }
                ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                  "当前未配置 ",
                  R,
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
                      placeholder: R === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${R} API Key（硬件加密，永不写入工程文件）`,
                      value: B,
                      onChange: (S) => q(S.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: H,
                      onClick: () => void Fe(),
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
                      onClick: () => void Xe(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: H || !Ne,
                      onClick: () => void he(),
                      children: "清除"
                    }
                  )
                ] }),
                T && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: T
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
                        onChange: (S) => b({
                          preferMotionGraphicForGraphics: S.target.checked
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
                      ].map((S) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${S.id}`,
                          className: `ovs-mode-pill ${Oe === S.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => $e(S.id),
                          children: S.label
                        },
                        S.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ee.map((S) => {
                  const oe = ga(S.modelId), ce = n.enabledModelIds.includes(
                    S.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${ce ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${S.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ce,
                            onChange: () => it(S.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: S.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              va[S.modality],
                              S.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: S.modelId,
                                children: S.modelId
                              }
                            ),
                            !oe && /* @__PURE__ */ e.jsxs("span", { children: [
                              gs(
                                S.unitPriceUsd ?? S.estimatedUnitCostUsd ?? void 0,
                                S.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              S.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(Ns, { endpointId: S.modelId })
                        ] })
                      ]
                    },
                    S.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${xa}`,
                      onClick: () => {
                        ee((S) => !S), ue(null);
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
                          "aria-label": "自定义模型端点",
                          placeholder: xa,
                          value: z,
                          onChange: (S) => A(S.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: W,
                          onChange: (S) => U(S.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: J,
                          onChange: (S) => fe(S.target.value),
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
                          onChange: (S) => F(S.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: ot,
                          children: "确认添加"
                        }
                      ),
                      N && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: N })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            ni,
            {
              search: v,
              modelPool: n,
              updateModelPool: b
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
                      children: ["daily", "weekly", "monthly"].map((S) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${S}`,
                          className: `ovs-mode-pill ${Ze === S ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => nt(S),
                          children: ba[S]
                        },
                        S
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
                        value: ne,
                        onChange: (S) => Ue(S.target.value)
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
                        onChange: (S) => Q(S.target.value)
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
                        value: ae,
                        onChange: (S) => _e(S.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: je,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Je && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Je.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Je.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Qe.map(({ key: S, labelZh: oe, usage: ce }) => {
                  const me = Math.min(100, Math.round(ce.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${S}`,
                      "data-tone": ce.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: oe }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            ce.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            ce.capUsd.toFixed(2),
                            " · 剩余 $",
                            ce.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${ce.tone}`,
                            style: { width: `${me}%` }
                          }
                        ) })
                      ]
                    },
                    S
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
function Pi({
  open: t,
  locale: s,
  discoveredBots: n,
  defaultResponderBotId: o,
  probeDurationMs: i,
  refreshing: l = !1,
  statusMessage: d = null,
  statusTone: u = "info",
  handoffPromptText: x = null,
  autoExpandPrompt: f = !1,
  onClose: b,
  onRefresh: j,
  onAuthorizeBot: m,
  onSetDefaultLead: v,
  onProposeNewBot: I,
  onCopyPrompt: E
}) {
  const [L, R] = r.useState(!1), [X, P] = r.useState(!1), [O, D] = r.useState(f), [k, B] = r.useState(f);
  f && !k ? (B(!0), D(!0)) : !f && k && B(!1);
  const [q, H] = r.useState("idle"), [C, T] = r.useState("VideoDirectorBot"), [G, Z] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    H("idle");
  }, [x]), !t) return null;
  const ee = Array.isArray(n) ? n : [], z = ee.filter((N) => N.origin === "orca_real_bot"), A = z.filter(
    (N) => N.linkState === "linked_ready" || N.linkState === "needs_mcp_setup"
  ), W = z.filter(
    (N) => N.linkState === "capable_unbound"
  ), U = z.filter(
    (N) => N.linkState === "unrelated_hidden"
  ), J = ee.filter(
    (N) => N.origin === "builtin_local_perspective"
  ), fe = (N) => {
    N.preventDefault();
    const ue = C.trim(), ne = G.trim();
    !ue || !ne || (H("idle"), I(ue, ne));
  }, be = async () => {
    if (!x || !E) return;
    let N = !1;
    try {
      N = !!await E(x);
    } catch {
      N = !1;
    }
    N ? H("copied") : (H("failed"), D(!0));
  }, F = (N) => {
    const ue = N.hostLabel ?? (N.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${N.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${N.botId}`,
        children: ue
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
                onClick: j,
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
                onClick: b,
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
              x && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": O,
                    onClick: () => D((N) => !N),
                    children: O ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                O && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: x
                    }
                  ),
                  E && /* @__PURE__ */ e.jsx(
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
                A.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: J.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: A.map((N) => {
                  const ue = N.botId === o, ne = N.linkState === "linked_ready" && !N.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${N.botId}`,
                      "data-link-state": N.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ne ? "dot-ok" : N.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
                              F(N),
                              ue && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              N.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              N.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: N.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          N.linkState === "linked_ready" && !ue && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${N.botId}`,
                              onClick: () => v(N.botId),
                              children: "设为默认"
                            }
                          ),
                          N.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${N.botId}`,
                              onClick: () => m(N.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${N.botId}`,
                              onClick: () => m(N.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    N.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: W.length })
                ] }),
                W.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: W.map((N) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${N.botId}`,
                    "data-link-state": N.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
                            F(N),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: N.signals.hasVideoStudioMcp ? "视频工具已就绪" : N.signals.installedOvsSkills.length > 0 ? `含 ${N.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: N.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${N.botId}`,
                          onClick: () => m(
                            N.botId,
                            "bind",
                            !N.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  N.botId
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
                    "aria-expanded": L,
                    onClick: () => R((N) => !N),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        U.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: L ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                L && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: U.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : U.map((N) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${N.botId}`,
                        "data-link-state": N.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
                                F(N),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: N.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${N.botId}`,
                              onClick: () => m(N.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      N.botId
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
            onSubmit: fe,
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
                    onChange: (N) => T(N.target.value)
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
                    onChange: (N) => Z(N.target.value)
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
                    onClick: () => P(!1),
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
            onClick: () => P(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const ri = Object.freeze([]), es = Object.freeze({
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
function li(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function di(t) {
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
  return t.filter((s) => !s.isRemoteHost && li(s)).map((s) => s.botId);
}
function Ai({
  open: t,
  initialTab: s = "import-group",
  locale: n,
  provisioningMode: o,
  existingGroups: i,
  discoveredBots: l = ri,
  loadingGroups: d = !1,
  busy: u = !1,
  provisioningResult: x = null,
  statusMessage: f = null,
  statusTone: b = "info",
  errorMessage: j = null,
  autoExpandPrompt: m = !1,
  onClose: v,
  onRefreshGroups: I,
  onImportGroup: E,
  onProvisionTemplate: L,
  onRefreshTemplateStatus: R,
  onCopyGuidedSetup: X
}) {
  const P = r.useMemo(
    () => i.filter((p) => p.groupKind !== "custom_bots"),
    [i]
  ), O = r.useMemo(() => {
    const p = /* @__PURE__ */ new Map();
    for (const M of l)
      M.origin === "orca_real_bot" && !p.has(M.botId) && p.set(M.botId, di(M));
    for (const M of i)
      for (const V of M.members)
        p.has(V.botId) || p.set(V.botId, V);
    return Array.from(p.values());
  }, [l, i]), D = P.length > 0, k = P.find((p) => p.isVideoStudioCapable !== !1) ?? P[0] ?? null, [B, q] = r.useState(s), [H, C] = r.useState(
    () => D ? "orca-group" : "custom-bots"
  ), [T, G] = r.useState(!1), [Z, ee] = r.useState("all"), [z, A] = r.useState(
    () => k?.groupId ?? ""
  ), [W, U] = r.useState(
    () => D && k ? k.members.map((p) => p.botId) : Xt(O)
  ), [J, fe] = r.useState(() => {
    const p = D && k ? k.members.map((V) => V.botId) : Xt(O), M = D && k ? k.members : O;
    return yt(M, p, "");
  }), [be, F] = r.useState(!0), [N, ue] = r.useState(!1), [ne, Ue] = r.useState(""), [qe, Q] = r.useState("ai-ad-4bot-crew"), ae = r.useMemo(
    () => Gt.find(
      (p) => p.templateId === qe
    ) ?? Gt[0],
    [qe]
  ), [_e, Ze] = r.useState(
    ae.defaultGroupName
  ), [nt, Je] = r.useState(""), [Pe, Ee] = r.useState(
    () => ae.members.map((p) => p.roleKey)
  ), [Se, ie] = r.useState(
    () => Object.fromEntries(
      ae.members.map((p) => [p.roleKey, p.defaultName])
    )
  ), [de, Ne] = r.useState(
    () => ae.members.find((p) => p.isDefaultLead)?.roleKey ?? ae.members[0].roleKey
  ), [Ae, Fe] = r.useState(!1), [Xe, he] = r.useState(m), [it, ot] = r.useState(m);
  m && !it ? (ot(!0), he(!0)) : !m && it && ot(!1);
  const [$e, je] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (q(s), G(!1));
  }, [t, s]);
  const Oe = r.useMemo(() => {
    const p = P.map((V) => `${V.groupId}:${V.members.map((ke) => ke.botId).join(",")}`).join("|"), M = O.map((V) => V.botId).join(",");
    return `${p}::${M}`;
  }, [P, O]);
  r.useEffect(() => {
    if (!T) {
      const p = P.length > 0 ? "orca-group" : "custom-bots";
      if (C(p), p === "orca-group") {
        const M = P.find((V) => V.groupId === z) ?? P.find((V) => V.isVideoStudioCapable !== !1) ?? P[0];
        if (M) {
          A(M.groupId);
          const V = M.members.map((ke) => ke.botId);
          U(V), fe(
            (ke) => yt(M.members, V, ke)
          );
        }
      } else {
        const M = Xt(O);
        U(M), fe(
          (V) => yt(O, M, V)
        );
      }
    }
  }, [Oe, T]);
  const Qe = (p) => {
    const M = Gt.find(
      (V) => V.templateId === p
    );
    M && (Q(M.templateId), Ze(M.defaultGroupName), Ee(M.members.map((V) => V.roleKey)), ie(
      Object.fromEntries(M.members.map((V) => [V.roleKey, V.defaultName]))
    ), Ne(
      M.members.find((V) => V.isDefaultLead)?.roleKey ?? M.members[0].roleKey
    ), je("idle"));
  }, S = (p) => {
    Ee((M) => {
      if (M.includes(p)) {
        if (M.length <= 1) return M;
        const V = M.filter((ke) => ke !== p);
        return de === p && V[0] && Ne(V[0]), V;
      }
      return [...M, p];
    });
  };
  if (!t) return null;
  const oe = P.filter(
    (p) => p.isVideoStudioCapable !== !1
  ), ce = P.filter(
    (p) => p.isVideoStudioCapable === !1
  ), me = ne.trim().toLowerCase(), Ce = me ? ce.map((p) => ({
    ...p,
    members: p.members.filter(
      (M) => M.displayName.toLowerCase().includes(me) || M.specialtySummary.toLowerCase().includes(me)
    )
  })).filter(
    (p) => p.name.toLowerCase().includes(me) || p.members.length > 0
  ) : ce, ve = oe.length > 0 ? N ? [...oe, ...Ce] : oe : N ? Ce : [], ge = ve.find((p) => p.groupId === z) ?? ve[0] ?? null, He = (p) => {
    if (G(!0), C(p), p === "custom-bots") {
      const M = Xt(O);
      U(M), fe(yt(O, M, ""));
    } else if (ge) {
      const M = ge.members.map((V) => V.botId);
      U(M), fe(yt(ge.members, M, ""));
    }
  }, De = (p) => {
    A(p.groupId);
    const M = p.members.map((V) => V.botId);
    U(M), fe(yt(p.members, M, ""));
  }, te = H === "orca-group" ? ge?.members ?? [] : O, st = H === "custom-bots" && Z === "local" ? O.filter((p) => !p.isRemoteHost) : te, Me = new Set(W), ht = te.filter(
    (p) => Me.has(p.botId)
  ), et = ht.length, tt = te.length, Ye = te.some((p) => !p.isRemoteHost), at = te.some((p) => p.isRemoteHost === !0), Ge = Ye && at, y = (p) => {
    U((M) => {
      const V = M.includes(p), ke = V ? M.filter((lt) => lt !== p) : [...M, p];
      return V && J === p ? fe(yt(te, ke, "")) : !V && !J && fe(p), ke;
    });
  }, K = (p) => {
    U((M) => M.includes(p) ? M : [...M, p]), fe(p);
  }, re = () => {
    const p = st.map((M) => M.botId);
    U((M) => {
      const V = Array.from(/* @__PURE__ */ new Set([...M, ...p]));
      return fe(
        (ke) => yt(te, V, ke)
      ), V;
    });
  }, pe = () => {
    U([]), fe("");
  }, Te = () => {
    const p = te.filter((M) => !M.isRemoteHost).map((M) => M.botId);
    U(p), fe(
      (M) => yt(te, p, M)
    );
  }, Be = () => {
    if (et === 0) return;
    const p = ht.map((V) => V.botId), M = J && p.includes(J) ? J : p[0] ?? null;
    if (H === "orca-group" && ge) {
      E({
        groupId: ge.groupId,
        groupName: ge.name,
        memberBotIds: p,
        defaultResponderBotId: M,
        attachMissingMcp: be
      });
      return;
    }
    E({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: p,
      defaultResponderBotId: M,
      attachMissingMcp: be
    });
  }, ze = () => {
    const p = {};
    for (const V of Pe) {
      const ke = (Se[V] ?? "").trim();
      ke && (p[V] = ke);
    }
    const M = nt.trim();
    je("idle"), L({
      templateId: ae.templateId,
      groupName: _e.trim() || ae.defaultGroupName,
      selectedRoleKeys: [...Pe],
      memberNameOverrides: p,
      defaultLeadRoleKey: de,
      ...M ? { worktreeSelector: M } : {},
      attachMissingMcp: !0
    });
  }, Ie = () => {
    const p = ae.members.filter((M) => Pe.includes(M.roleKey)).map((M) => ({
      roleKey: M.roleKey,
      requestedName: (Se[M.roleKey] ?? M.defaultName).trim(),
      isDefaultLead: M.roleKey === de
    }));
    R({
      templateId: ae.templateId,
      groupName: _e.trim() || ae.defaultGroupName,
      memberRequests: p,
      attachMissingMcp: !0
    });
  }, We = x?.botPromptText ?? x?.guidedGroupSetupPayload?.starterPromptZh ?? null, c = async () => {
    if (!We || !X) return;
    let p = !1;
    try {
      p = !!await X(We);
    } catch {
      p = !1;
    }
    p ? je("copied") : (je("failed"), he(!0));
  }, $ = x?.memberStatuses ?? [], rt = $.filter(
    (p) => p.state === "ready_linked"
  ).length, St = $.length, bt = P.length === 0 && O.length === 0, Ft = u ? "正在接入本工程…" : H === "orca-group" && ge ? `导入「${ge.name}」（${et} 位成员）` : `接入已选 ${et} 位 Bot`, jt = (p) => /* @__PURE__ */ e.jsxs(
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
                onClick: re,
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
            Ge && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Te,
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
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: st.map((M) => {
          const V = Me.has(M.botId), ke = V && M.botId === J, lt = M.hostLabel ?? (M.isRemoteHost ? "远端主机" : "本机");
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
                      onChange: () => y(M.botId)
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
                    className: `ovs-crown-btn ${ke ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${M.botId}`,
                    "aria-pressed": ke,
                    onClick: () => K(M.botId),
                    children: ke ? "★ 默认负责人" : "☆ 设为默认"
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
              onChange: (M) => F(M.target.checked)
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
              onClick: v,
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
              "aria-selected": B === "import-group",
              className: `ovs-wizard-tab-btn ${B === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": B === "create-template",
              className: `ovs-wizard-tab-btn ${B === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => q("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${b}`,
            role: b === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": b,
            children: f
          }
        ),
        j && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: j
          }
        ),
        B === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${H === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": H === "orca-group",
                          onClick: () => He("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${H === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": H === "custom-bots",
                          onClick: () => He("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  H === "orca-group" && ce.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    N && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ne,
                        onChange: (p) => Ue(p.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": N,
                        onClick: () => ue((p) => !p),
                        children: N ? "收起其他项目群组" : `展开其他项目群组 (${ce.length})`
                      }
                    )
                  ] }),
                  H === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${Z === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": Z === "local",
                            onClick: () => ee("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${Z === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": Z === "all",
                            onClick: () => ee("all"),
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
                      onClick: I,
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
              ) : H === "orca-group" ? ve.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => He("custom-bots"),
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
                    children: ve.map((p) => {
                      const M = ge?.groupId === p.groupId, V = p.hostLabel ?? (p.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${M ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${p.groupId}`,
                          "aria-pressed": M,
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
                ge && jt(`成员勾选：${ge.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: u || !ge || et === 0,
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
        B === "create-template" && /* @__PURE__ */ e.jsxs(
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
                    const M = p.templateId === ae.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${M ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${p.templateId}`,
                        "aria-pressed": M,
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
                  "aria-expanded": Ae,
                  onClick: () => Fe((p) => !p),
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
                            value: _e,
                            onChange: (p) => Ze(p.target.value),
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
                            value: nt,
                            onChange: (p) => Je(p.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ae.members.map((p) => {
                      const M = Pe.includes(p.roleKey), V = p.roleKey === de;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${M ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${p.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${p.roleKey}`,
                                checked: M,
                                onChange: () => S(p.roleKey)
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
                                    disabled: !M,
                                    value: Se[p.roleKey] ?? p.defaultName,
                                    onChange: (ke) => ie((lt) => ({
                                      ...lt,
                                      [p.roleKey]: ke.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !M,
                                    className: `ovs-crown-btn ${V ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${p.roleKey}`,
                                    onClick: () => Ne(p.roleKey),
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
                    disabled: u || Pe.length === 0,
                    onClick: ze,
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
              $.length > 0 && /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: $.map((p) => {
                      const M = es[p.state] ?? es.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${p.roleKey}`,
                          "data-approval-state": p.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: p.isDefaultLead ? `★ ${p.displayName}` : p.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${M.cls}`, children: M.label })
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
                    "aria-expanded": Xe,
                    onClick: () => he((p) => !p),
                    children: Xe ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Xe && /* @__PURE__ */ e.jsxs(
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
function ci(t) {
  return Et[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Oi({
  open: t,
  locale: s,
  pendingPatches: n,
  pendingNeedsMeCards: o,
  activeExecutionPlan: i,
  conflictSessions: l,
  autoApprovePolicy: d,
  conflictAuditLog: u,
  rolledBackAuditIds: x,
  activeComparePatchId: f,
  activeCompareCandidateId: b,
  onClose: j,
  onAcceptPatch: m,
  onRejectPatch: v,
  onToggleComparePatch: I,
  onSelectNeedsMeOption: E,
  onFreeformNeedsMeReply: L,
  onToggleSplitCompareCandidate: R,
  onToggleAutoApprovePolicy: X,
  onRollbackConflictAudit: P
}) {
  if (!t) return null;
  const O = new Set(x), D = [...u].reverse().find((k) => !O.has(k.auditId));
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
              onClick: j,
              children: "×"
            }
          )
        ] }),
        o.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: o.map((k) => {
              const B = k.conflictId ? l.find((q) => q.conflictId === k.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                fs,
                {
                  locale: s,
                  card: k,
                  activePlan: i,
                  conflictSession: B,
                  autoApprovePolicy: d,
                  conflictAuditLog: u,
                  rolledBackAuditIds: x,
                  activeCompareCandidateId: b,
                  onSelectOption: E,
                  onFreeformReply: L,
                  onToggleSplitComparePatch: R,
                  onToggleAutoApprovePolicy: X,
                  onRollbackConflictAudit: P
                },
                k.decisionId
              );
            })
          }
        ),
        D && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                D.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => P(D.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((k) => {
          const B = ci(k.authorBotId), q = f === k.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${k.patchId}`,
              style: { borderLeftColor: B.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${B.colorHex}26`,
                        color: B.colorHex,
                        borderColor: `${B.colorHex}66`
                      },
                      children: B.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: k.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${k.patchId}`,
                      onClick: () => m(k.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${q ? "aio-btn-active" : ""}`,
                      onClick: () => I(k.patchId),
                      children: q ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => v(k.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            k.patchId
          );
        }) })
      ]
    }
  );
}
const ui = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function zi({ project: t, clip: s, ready: n, quote: o, run: i, adopt: l, audition: d, openSettings: u }) {
  const [x, f] = r.useState(!1), [b, j] = r.useState([]), [m, v] = r.useState(""), [I, E] = r.useState(5), [L, R] = r.useState("480p"), [X, P] = r.useState("16:9"), [O, D] = r.useState(!1), [k, B] = r.useState({}), [q, H] = r.useState(), [C, T] = r.useState(!1), [G, Z] = r.useState(), ee = t.modelPoolConfig ?? os, z = r.useMemo(() => is(ee.customFalEndpoints).filter((F) => F.modality === "video" && ee.enabledModelIds.includes(F.modelId)), [ee]), A = s?.id ?? "new-shot", W = r.useMemo(() => {
    const F = b.filter((ue) => z.some((ne) => ne.modelId === ue)), N = (ue) => k[ue]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: A,
      prompt: m.trim(),
      endpointIds: (F.length ? F : z.slice(0, 1).map((ue) => ue.modelId)).slice(0, x ? 3 : 1),
      dispatchMode: x ? "multi_model" : "single",
      durationSec: I,
      resolution: L,
      aspectRatio: X,
      audio: O,
      startImageUrl: k.startImageUrl?.trim() || void 0,
      endImageUrl: k.endImageUrl?.trim() || void 0,
      videoUrl: k.videoUrl?.trim() || void 0,
      referenceImageUrls: N("referenceImageUrls"),
      referenceVideoUrls: N("referenceVideoUrls"),
      referenceAudioUrls: N("referenceAudioUrls")
    };
  }, [m, z, b, x, A, t.id, I, L, X, O, k]);
  r.useEffect(() => {
    if (!n || !o || !W.prompt || !W.endpointIds.length || !W.durationSec || W.durationSec < 2 || W.durationSec > 45) return;
    let F = !0;
    const N = setTimeout(() => {
      o(W).then((ue) => {
        F && H({ request: W, quote: ue });
      }).catch(() => {
        F && H({ request: W, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      F = !1, clearTimeout(N);
    };
  }, [n, o, W, t.costLedger, t.budgetGuard]);
  const U = q?.request === W ? q.quote : void 0, J = U?.ok ? U.reservedCostUsd : U?.estimatedCostUsd, fe = t.tracks.filter((F) => F.kind === "take-candidates").flatMap((F) => F.clips.flatMap((N) => N.takes.filter((ue) => ue.mediaRef.metadata?.gatewayProviderId === "fal").map((ue) => ({ carrier: N, take: ue })))), be = async () => {
    if (!(C || !U?.ok)) {
      T(!0), Z(void 0);
      try {
        Z(await i({ ...W, confirmedMaxCostUsd: U.reservedCostUsd }));
      } catch {
        Z({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        T(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    n ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: C, style: { border: 0, padding: 0, minWidth: 0 }, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: x, onChange: (F) => f(F.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: x,
            value: x ? [...W.endpointIds] : W.endpointIds[0] ?? "",
            onChange: (F) => j(Array.from(F.target.selectedOptions, (N) => N.value).slice(0, 3)),
            children: [
              !z.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              z.map((F) => /* @__PURE__ */ e.jsx("option", { value: F.modelId, children: F.displayName }, F.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: u, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面描述",
        /* @__PURE__ */ e.jsx("textarea", { value: m, maxLength: 4e3, onChange: (F) => v(F.target.value) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (F) => E(Number(F.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: L, onChange: (F) => R(_a.parse(F.target.value)), children: _a.options.map((F) => /* @__PURE__ */ e.jsx("option", { children: F }, F)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: X, onChange: (F) => P(Ta.parse(F.target.value)), children: Ta.options.map((F) => /* @__PURE__ */ e.jsx("option", { children: F }, F)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: O, onChange: (F) => D(F.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        ui.map(([F, N]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          N,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: k[F] ?? "",
              placeholder: F.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ue) => B({ ...k, [F]: ue.target.value })
            }
          )
        ] }, F))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        J !== void 0 && `预占 $${J.toFixed(2)} · `,
        U?.ok ? "预算充足" : U?.messageZh ?? "填写生成参数后显示预算与费用。",
        U?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => void be(), disabled: !U?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "离线演示 · 配置密钥后可生成真实镜头。" }),
    /* @__PURE__ */ e.jsx("p", { role: "status", children: C ? "正在生成并下载候选镜头…" : G?.messageZh }),
    G?.lanes?.filter((F) => !F.ok).map((F) => /* @__PURE__ */ e.jsxs("small", { children: [
      F.endpointId,
      "：",
      F.errorMessage ?? "生成失败"
    ] }, F.endpointId)),
    fe.map(({ carrier: F, take: N }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: N.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => d(F.id, N.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => l(N.id), children: "采用到主轨 V1" })
    ] }, N.id))
  ] });
}
export {
  wi as A,
  nn as B,
  yi as D,
  Di as E,
  zi as F,
  Fi as G,
  Ni as I,
  Si as M,
  Ei as O,
  Oi as P,
  $i as S,
  Ai as T,
  Ba as W,
  vi as a,
  Yt as b,
  za as c,
  cn as d,
  gi as e,
  fi as f,
  Ii as g,
  ki as h,
  xs as i,
  _i as j,
  Ti as k,
  Mi as l,
  Ri as m,
  Pi as n,
  Qn as o,
  xi as p,
  Zn as q,
  Oa as r,
  ji as s,
  Ya as t,
  Ci as u
};
