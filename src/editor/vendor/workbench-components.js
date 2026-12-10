/* Bundled offline from IcestoneTech/video-studio-core@5aaa1ef24f3c4d240f9bede0fcf4a3fe22d3bcd8 (@ovs/workbench-ui) */
import { a0 as oa, w as Cs, B as ws, a1 as Jt, i as yt, K as ts, D as Qt, a2 as Ss, a3 as Ms, a4 as Is, a5 as _s, h as Sa, a6 as Ot, a7 as Rt, a8 as Ma, a9 as Ia, aa as Ts, ab as as, ac as Es, ad as Fs, ae as ss, af as $s, I as Re, J as _a, ag as Ds, getMathExplainerTemplate as ea, e as Rs, d as Os, MATH_EXPLAINER_TEMPLATES as Ta, ah as As, E as Ps, ai as zs, aj as Ls, ak as Bs, al as Na, am as Hs, an as ra, ao as ns, ap as Ws, aq as Us, ar as Vs, as as is, at as os, au as Zs, av as Gs, aw as Ks, ax as qs, ay as Zt, H as Ea, k as Fa } from "./core-schema.js";
import { r as o, j as e } from "./react-vendor.js";
import { c as Xs, e as Ys, N as Js, g as la, a as $a, r as Da, W as Qs, p as en, C as tn, b as rs, d as an, f as sn, h as Gt, i as nn, j as on, k as rn, l as ta, m as ls, n as da, M as Ra, P as Oa } from "./ovs-engines.js";
const ln = Xs();
function aa(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const i of [...t, ...ln])
    a.has(i.id) || (a.add(i.id), s.push(i));
  return s;
}
function Aa(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Ys(t) };
  } catch (a) {
    return a instanceof Js ? {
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
function Pa() {
  return new Qs();
}
function yi(t) {
  return en(t);
}
function za(t) {
  const a = t.width ?? 320, s = t.height ?? 180, i = t.decodedFrames?.[t.activeClip?.id ?? ""] ?? la(a, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), n = aa(t.luts), l = t.transitionBlend;
  if (l) {
    const c = l.fadeFromBlack ? $a(a, s, [10, 14, 24, 255]) : (l.fromSeed ? t.decodedFrames?.[l.fromSeed] : void 0) ?? (l.fromSeed && l.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(a, s, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: l.fromSeed
    }) : i), b = l.fadeToBlack ? $a(a, s, [10, 14, 24, 255]) : (l.toSeed ? t.decodedFrames?.[l.toSeed] : void 0) ?? (l.toSeed && l.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(a, s, {
      frameIndex: t.playhead.value + 8,
      clipSeed: l.toSeed,
      includeChromaPatch: !0
    }) : i), g = t.graph.nodes.find((x) => x.kind === "output"), u = g ? t.graph.edges.find((x) => x.toNodeId === g.id) : void 0;
    if (g && u) {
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
          ...t.graph.edges.filter((v) => v.id !== u.id),
          {
            id: "__tr_e_primary",
            fromNodeId: u.fromNodeId,
            fromPort: u.fromPort,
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
            toPort: u.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: x,
        sourceFrame: c,
        secondarySources: { secondary: b },
        luts: n
      }) : Da(
        {
          graph: x,
          sourceFrame: c,
          secondarySources: { secondary: b },
          luts: n
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: i,
    luts: n
  }) : Da(
    {
      graph: t.graph,
      sourceFrame: i,
      luts: n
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
function ja(t, a = {}) {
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
function cn(t, a, s) {
  const i = `${t.id}-rev${t.revision}`, n = t.tracks.filter(
    (v) => v.kind !== "take-candidates"
  ), l = t.tracks.length - n.length, c = n.reduce(
    (v, f) => v + f.clips.length,
    0
  ), b = t.tracks.reduce((v, f) => v + f.clips.length, 0);
  if (a === "otio") {
    const v = La(t, "otio", s);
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
          manifest: v,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: b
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
        { label: "Clips", value: String(b) },
        { label: "Schema", value: `OTIO ${v.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const v = La(t, "fcpxml", s);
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
          manifest: v,
          nonLeakagePolicy: {
            committedTracks: n.length,
            committedClips: c,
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
        { label: "Committed Tracks", value: String(n.length) },
        { label: "Committed Clips", value: String(c) },
        {
          label: "Excluded Take Tracks",
          value: String(l)
        }
      ]
    };
  }
  const g = ja(t, s.localRender), u = s.alphaMode ?? "none", x = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: g.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: x,
        alphaMode: u,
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
      { label: "Alpha", value: u }
    ]
  };
}
function Xt(t, a, s = {}) {
  const i = s.provider !== void 0 ? s.provider : ya;
  if (!i)
    return cn(t, a, s);
  const n = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const v = i.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), f = i.validateOtioDocument(v.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${n}.otio`,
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
  if (a === "fcpxml") {
    const v = i.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), f = i.validateFcpxmlDocument(
      v.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${n}.fcpxml`,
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
  const l = i.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), c = s.outputDir ?? ".work/renders";
  let b = s.overlayAssets;
  if (!b && s.captureOverlayAssets) {
    const v = s.captureOverlayAssets(t, l, { outputDir: c });
    v && typeof v == "object" && !("then" in v && typeof v.then == "function") && (b = v);
  }
  const g = b !== void 0 && Object.keys(b).length > 0, u = i.planFfmpegRender(t, l, {
    outputDir: c,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: b } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), x = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${u.outputPath}`,
    `# Codec: ${u.videoCodec} (${u.pixelFormat}, alpha=${u.alphaMode}) + ${u.audioCodec}`,
    `# Duration: ${u.durationSeconds.toFixed(2)}s @ ${u.fps} fps (${u.width}x${u.height})`,
    "",
    u.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(u.args, null, 2)
  ];
  return {
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: l.outputFileName,
    mimeType: "text/plain",
    content: x.join(`
`),
    validationValid: u.args.length > 0 && u.executable === "ffmpeg",
    validationIssues: [],
    warnings: u.warnings,
    metrics: [
      { label: "Codec", value: u.videoCodec },
      { label: "Pixel Format", value: u.pixelFormat },
      { label: "Alpha", value: u.alphaMode },
      { label: "argv Tokens", value: String(u.args.length) }
    ]
  };
}
async function un(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Xt(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const i = s.provider !== void 0 ? s.provider : ya, n = i ? i.createDefaultLocalRenderSpec(t, s.localRender) : ja(t, s.localRender), l = s.outputDir ?? ".work/renders", b = {
      ...await s.captureOverlayAssets(t, n, {
        outputDir: l,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Xt(t, a, {
      ...s,
      overlayAssets: b
    });
  }
  return Xt(t, a, s);
}
function La(t, a, s = {}) {
  const i = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, n = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return oa.parse({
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
      createdAt: n
    });
  if (a === "fcpxml")
    return oa.parse({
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
      createdAt: n
    });
  const l = s.provider !== void 0 ? s.provider : ya, c = l ? l.createDefaultLocalRenderSpec(t, s.localRender) : ja(t, s.localRender);
  return oa.parse({
    id: i,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: n
  });
}
const $t = 0.25, Dt = 8, ca = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function mn(t, a) {
  const s = Qt(t), i = Qt(a);
  return s.num === i.num && s.den === i.den;
}
function va(t, a) {
  return mn(t.rate, a) ? { value: t.value, rate: a } : ts(t, a, "nearest");
}
function ji(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((i) => i.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function It(t, a) {
  return va(t.sourceRange.duration, a).value;
}
function pn(t, a = 15) {
  const s = t.settings.fps, i = Math.max(1, Math.round(s));
  let n = i * a;
  for (const l of t.tracks)
    for (const c of l.clips) {
      const b = c.timelineStart.value + It(c, s);
      b > n && (n = b);
    }
  return Math.max(i, n);
}
function Ba(t, a) {
  if (a === "in")
    return ca.find((i) => i > t + 1e-6) ?? Dt;
  for (let s = ca.length - 1; s >= 0; s--) {
    const i = ca[s];
    if (i < t - 1e-6)
      return i;
  }
  return $t;
}
function hn(t) {
  const a = t.settings.fps, s = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const n of i.markers)
        if (n.kind === "beat" && n.beat) {
          const l = va(n.time, a);
          l.value >= 0 && s.push({
            id: n.beat.id,
            frame: l.value,
            time: l,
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
        const l = va(n.sourceRange.duration, a);
        for (const c of n.beatMarkers) {
          if (c.time.value < 0 || Cs(c.time, l) > 0) continue;
          const b = ws(n.timelineStart, c.time, a);
          b.value >= 0 && s.push({
            id: c.id,
            frame: b.value,
            time: b,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: i.id,
            clipId: n.id
          });
        }
      }
    }
  return s.sort((i, n) => i.frame !== n.frame ? i.frame - n.frame : i.isDownbeat !== n.isDownbeat ? i.isDownbeat ? -1 : 1 : i.strength !== n.strength ? n.strength - i.strength : i.id.localeCompare(n.id)), s;
}
function bn(t, a, s) {
  const i = Math.max(0, Math.floor(t)), n = Math.max(1, i), l = Math.max(1, Math.round(a)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, b = Math.max(1, Math.round(l * c)), g = [4, 5, 3, 2].find(
    (f) => b >= f && b % f === 0
  ), u = g ?? (b >= 4 ? 4 : Math.max(1, b)), x = [];
  let v = -1;
  for (let f = 0; f <= i; f += b) {
    f !== v && (x.push({
      frame: f,
      pct: Math.min(100, f / n * 100),
      label: Jt(yt(f, a)),
      isMajor: !0
    }), v = f);
    for (let N = 1; N < u; N += 1) {
      const M = g ? f + b / g * N : f + Math.round(b * N / u);
      M <= v || M >= f + b || M > i || (x.push({
        frame: M,
        pct: Math.min(100, M / n * 100),
        label: "",
        isMajor: !1
      }), v = M);
    }
  }
  return x;
}
function xn(t, a = 48) {
  let s = 2166136261;
  for (let l = 0; l < t.length; l++)
    s ^= t.charCodeAt(l), s = Math.imul(s, 16777619);
  const i = [], n = Math.max(8, a);
  for (let l = 0; l < n; l++) {
    s = Math.imul(s ^ l + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, b = 0.5 + 0.5 * Math.sin(l / n * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * b);
    i.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return i;
}
function ki(t) {
  return Ss(t);
}
function Ci(t, a) {
  return Ms(t, a);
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
function Mi(t, a = 120, s = 48e3) {
  const i = Math.max(1, Math.min(30, t)), n = Math.max(60, Math.min(200, a)), l = Math.round(i * s), c = new Float32Array(l), b = Math.round(60 / n * s), g = Math.round(0.025 * s);
  for (let u = 0; u < l; u += b) {
    const x = Math.min(l, u + g);
    for (let v = u; v < x; v += 1) {
      const f = 1 - (v - u) / g, N = (v - u) / s;
      c[v] = 0.85 * f * Math.sin(2 * Math.PI * 120 * N);
    }
  }
  return c;
}
const ds = "ovs.workbench.layout.v1", cs = 356, Et = 304, fn = 580, us = 312, Ft = 240, vn = 540, ms = 260, ua = 168, gn = 52, Ht = 8, ps = 42, Nn = 360, yn = 260, jn = 300, hs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function xt(t, a, s) {
  const i = Math.max(a, s), n = Math.round(t);
  return Math.max(a, Math.min(i, n));
}
function bs(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function kn(t, a, s) {
  const i = (a ? Ht : 0) + (s ? Ht : 0), c = (a ? Et : 0) + (s ? Ft : ps) + i, b = Math.min(
    Nn,
    Math.max(yn, t - c)
  );
  return t < 480 ? Math.min(b, Math.max(180, Math.floor(t * 0.45))) : b;
}
function ma(t, a, s, i) {
  const n = Number.isFinite(t) && t > 0 ? t : 1440, l = Number.isFinite(a) && a > 0 ? a : 900, c = i?.leftHubActive ?? !0, b = i?.rightDrawerOpen ?? !0, g = (c ? Ht : 0) + (b ? Ht : 0), u = kn(
    n,
    c,
    b
  ), x = Math.max(
    180,
    Math.min(fn, Math.floor(n * 0.45))
  ), v = Math.max(
    180,
    Math.min(vn, Math.floor(n * 0.4))
  );
  let f, N, M, R, H, B;
  if (c && b) {
    const Q = Math.max(
      0,
      Math.floor(n - g - u)
    ), K = Math.min(Et, x), w = Math.min(Ft, v);
    f = xt(s.leftHubWidth, K, x), N = xt(
      s.rightDrawerWidth,
      w,
      v
    );
    let j = f + N - Q;
    if (j > 0) {
      const A = Math.max(0, N - w), U = Math.min(j, A);
      N -= U, j -= U;
    }
    if (j > 0) {
      const A = Math.max(0, f - K), U = Math.min(j, A);
      f -= U, j -= U;
    }
    if (j > 0) {
      const A = Math.min(j, Math.max(0, N - 160));
      N -= A, j -= A;
    }
    if (j > 0) {
      const A = Math.min(j, Math.max(0, f - 180));
      f -= A, j -= A;
    }
    if (j > 0) {
      const A = Math.min(j, N);
      N -= A, j -= A, f = Math.max(0, f - j);
    }
    const W = Math.max(
      0,
      Math.floor(n - N - g - u)
    ), oe = Math.max(
      0,
      Math.floor(n - f - g - u)
    );
    R = Math.max(f, Math.min(x, W)), M = Math.min(Et, R), B = Math.max(N, Math.min(v, oe)), H = Math.min(Ft, B);
  } else if (c) {
    const Q = Math.max(
      0,
      Math.floor(
        n - ps - g - u
      )
    );
    R = Math.max(
      Math.min(Et, Q),
      Math.min(x, Q)
    ), M = Math.min(Et, R), f = xt(s.leftHubWidth, M, R), B = v, H = Math.min(Ft, B), N = xt(s.rightDrawerWidth, H, B);
  } else if (b) {
    const Q = Math.max(
      0,
      Math.floor(n - g - u)
    );
    B = Math.max(
      Math.min(Ft, Q),
      Math.min(v, Q)
    ), H = Math.min(Ft, B), N = xt(s.rightDrawerWidth, H, B), R = x, M = Math.min(Et, R), f = xt(s.leftHubWidth, M, R);
  } else
    R = x, M = Math.min(Et, R), f = xt(s.leftHubWidth, M, R), B = v, H = Math.min(Ft, B), N = xt(s.rightDrawerWidth, H, B);
  const q = gn + Ht, E = Math.max(
    0,
    Math.floor(l - q - ua)
  ), L = Math.min(
    jn,
    E
  ), $ = Math.max(
    ua,
    Math.floor(l - q - L)
  ), O = Math.min(ua, $), F = xt(
    s.timelineHeight,
    O,
    $
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: N,
    timelineHeight: F,
    bounds: {
      leftMin: M,
      leftMax: R,
      rightMin: H,
      rightMax: B,
      timelineMin: O,
      timelineMax: $
    }
  };
}
function Cn() {
  const t = {
    leftHubWidth: cs,
    rightDrawerWidth: us,
    timelineHeight: ms,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(ds);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const i = s, n = typeof i.leftHubWidth == "number" && Number.isFinite(i.leftHubWidth) && i.leftHubWidth > 0 ? Math.round(i.leftHubWidth) : t.leftHubWidth, l = typeof i.rightDrawerWidth == "number" && Number.isFinite(i.rightDrawerWidth) && i.rightDrawerWidth > 0 ? Math.round(i.rightDrawerWidth) : t.rightDrawerWidth, c = typeof i.timelineHeight == "number" && Number.isFinite(i.timelineHeight) && i.timelineHeight > 0 ? Math.round(i.timelineHeight) : t.timelineHeight, b = bs(i.trackDensity) ? i.trackDensity : t.trackDensity;
    return {
      leftHubWidth: n,
      rightDrawerWidth: l,
      timelineHeight: c,
      trackDensity: b
    };
  } catch {
    return t;
  }
}
function wn(t) {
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
function Wa() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function Ii(t, a) {
  const s = a?.leftHubActive ?? !0, i = a?.rightDrawerOpen ?? !0, [n, l] = o.useState(
    () => Cn()
  ), [c, b] = o.useState(() => Wa()), [g, u] = o.useState("none"), [x, v] = o.useState(!1);
  o.useEffect(() => {
    if (typeof window > "u") return;
    const U = () => {
      const Z = t.current?.getBoundingClientRect(), ne = Wa(), te = Z && Number.isFinite(Z.width) && Z.width > 0 ? Math.round(Z.width) : ne.width, ve = Z && Number.isFinite(Z.height) && Z.height > 0 ? Math.round(Z.height) : ne.height;
      b(
        (be) => be.width === te && be.height === ve ? be : { width: te, height: ve }
      );
    };
    U(), window.addEventListener("resize", U);
    let P = null;
    return typeof ResizeObserver < "u" && t.current && (P = new ResizeObserver((X) => {
      const Z = X[0];
      if (!Z) return;
      const { width: ne, height: te } = Z.contentRect;
      if (ne > 0 && te > 0) {
        const ve = Math.round(ne), be = Math.round(te);
        b(
          (p) => p.width === ve && p.height === be ? p : { width: ve, height: be }
        );
      }
    }), P.observe(t.current)), () => {
      window.removeEventListener("resize", U), P?.disconnect();
    };
  }, [t]);
  const f = o.useMemo(
    () => ma(
      c.width,
      c.height,
      {
        leftHubWidth: n.leftHubWidth,
        rightDrawerWidth: n.rightDrawerWidth,
        timelineHeight: n.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: i }
    ),
    [
      c.width,
      c.height,
      n.leftHubWidth,
      n.rightDrawerWidth,
      n.timelineHeight,
      s,
      i
    ]
  ), { bounds: N, leftHubWidth: M, rightDrawerWidth: R, timelineHeight: H } = f, B = n.trackDensity, q = hs[B], E = o.useCallback(
    (U) => {
      l((P) => {
        const X = U(P);
        return wn(X), X;
      });
    },
    []
  ), L = o.useCallback(
    (U) => {
      Number.isFinite(U) && E((P) => {
        const X = ma(
          c.width,
          c.height,
          {
            leftHubWidth: P.leftHubWidth,
            rightDrawerWidth: P.rightDrawerWidth,
            timelineHeight: P.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: i }
        ), Z = xt(
          U,
          X.bounds.leftMin,
          X.bounds.leftMax
        ), ne = s && i && P.rightDrawerWidth > X.rightDrawerWidth ? X.rightDrawerWidth : P.rightDrawerWidth;
        return P.leftHubWidth === Z && P.rightDrawerWidth === ne ? P : { ...P, leftHubWidth: Z, rightDrawerWidth: ne };
      });
    },
    [c.width, c.height, s, i, E]
  ), $ = o.useCallback(() => {
    L(cs);
  }, [L]), O = o.useCallback(
    (U) => {
      Number.isFinite(U) && E((P) => {
        const X = ma(
          c.width,
          c.height,
          {
            leftHubWidth: P.leftHubWidth,
            rightDrawerWidth: P.rightDrawerWidth,
            timelineHeight: P.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: i }
        ), Z = xt(
          U,
          X.bounds.rightMin,
          X.bounds.rightMax
        ), ne = s && i && P.leftHubWidth > X.leftHubWidth ? X.leftHubWidth : P.leftHubWidth;
        return P.rightDrawerWidth === Z && P.leftHubWidth === ne ? P : { ...P, leftHubWidth: ne, rightDrawerWidth: Z };
      });
    },
    [c.width, c.height, s, i, E]
  ), F = o.useCallback(() => {
    O(us);
  }, [O]), Q = o.useCallback(
    (U) => {
      if (!Number.isFinite(U)) return;
      const P = xt(
        U,
        N.timelineMin,
        N.timelineMax
      );
      E(
        (X) => X.timelineHeight === P ? X : { ...X, timelineHeight: P }
      );
    },
    [N.timelineMin, N.timelineMax, E]
  ), K = o.useCallback(() => {
    const U = xt(
      ms,
      N.timelineMin,
      N.timelineMax
    );
    E((P) => ({ ...P, timelineHeight: U }));
  }, [N.timelineMin, N.timelineMax, E]), w = o.useCallback(
    (U) => {
      bs(U) && E(
        (P) => P.trackDensity === U ? P : { ...P, trackDensity: U }
      );
    },
    [E]
  ), j = o.useCallback(() => {
    u((U) => U === "preview" ? "none" : "preview");
  }, []), W = o.useCallback(() => {
    u((U) => U === "timeline" ? "none" : "timeline");
  }, []), oe = o.useCallback(() => {
    u("none");
  }, []), A = o.useMemo(
    () => ({
      "--aio-left-hub-width": `${M}px`,
      "--aio-right-drawer-width": `${R}px`,
      "--aio-timeline-height": `${H}px`,
      "--aio-track-row-height": `${q}px`
    }),
    [M, R, H, q]
  );
  return {
    leftHubWidth: M,
    rightDrawerWidth: R,
    timelineHeight: H,
    trackDensity: B,
    trackRowHeight: q,
    bounds: N,
    expandedZone: g,
    isResizing: x,
    layoutStyle: A,
    setLeftHubWidth: L,
    resetLeftHubWidth: $,
    setRightDrawerWidth: O,
    resetRightDrawerWidth: F,
    setTimelineHeight: Q,
    resetTimelineHeight: K,
    setTrackDensity: w,
    toggleExpandPreview: j,
    toggleExpandTimeline: W,
    restoreExpandedZone: oe,
    setIsResizing: v
  };
}
const Sn = 16;
function _i({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: i,
  min: n,
  max: l,
  reverseDelta: c = !1,
  stepPx: b = Sn,
  title: g,
  onResizeStart: u,
  onResize: x,
  onResizeEnd: v,
  onReset: f
}) {
  const [N, M] = o.useState(!1), R = o.useRef(null), H = o.useRef(null), B = o.useRef({
    min: n,
    max: l,
    reverseDelta: c,
    orientation: a,
    onResize: x,
    onResizeEnd: v
  });
  B.current = {
    min: n,
    max: l,
    reverseDelta: c,
    orientation: a,
    onResize: x,
    onResizeEnd: v
  };
  const q = o.useCallback(() => {
    const $ = R.current;
    if ($) {
      if (R.current = null, H.current = null, $.cleanup(), $.captureElement && typeof $.captureElement.releasePointerCapture == "function")
        try {
          $.captureElement.releasePointerCapture($.pointerId);
        } catch {
        }
      M(!1), B.current.onResizeEnd?.();
    }
  }, []);
  o.useEffect(() => () => {
    q();
  }, [q]);
  const E = ($) => {
    if (typeof $.button == "number" && $.button !== 0) return;
    $.preventDefault(), $.stopPropagation(), q();
    const O = $.currentTarget, F = $.pointerId;
    if (H.current = F, typeof O.setPointerCapture == "function")
      try {
        O.setPointerCapture(F);
      } catch {
      }
    const Q = a === "vertical" ? $.clientX : $.clientY, K = i, w = (W) => {
      const oe = W;
      if (H.current !== null && typeof oe.pointerId == "number" && oe.pointerId !== H.current)
        return;
      const A = B.current, U = A.orientation === "vertical" ? oe.clientX : oe.clientY;
      if (!Number.isFinite(U)) return;
      const P = U - Q, X = A.reverseDelta ? -P : P, Z = Math.max(
        A.min,
        Math.min(Math.max(A.min, A.max), Math.round(K + X))
      );
      A.onResize(Z);
    }, j = (W) => {
      W.type !== "blur" && H.current !== null && typeof W.pointerId == "number" && W.pointerId !== H.current || q();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", j), window.addEventListener("pointercancel", j), window.addEventListener("blur", j)), R.current = {
      startPos: Q,
      startValue: K,
      pointerId: $.pointerId,
      captureElement: O,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", j), window.removeEventListener("pointercancel", j), window.removeEventListener("blur", j));
      }
    }, M(!0), u?.();
  }, L = ($) => {
    let O = 0;
    if (a === "vertical" ? $.key === "ArrowRight" ? O = 1 : $.key === "ArrowLeft" && (O = -1) : $.key === "ArrowDown" ? O = 1 : $.key === "ArrowUp" && (O = -1), O === 0) return;
    $.preventDefault();
    const F = (c ? -O : O) * b, Q = Math.max(
      n,
      Math.min(Math.max(n, l), Math.round(i + F))
    );
    x(Q);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": n,
      "aria-valuemax": Math.max(n, l),
      "aria-valuenow": Math.round(i),
      tabIndex: 0,
      title: g ?? s,
      "data-testid": t,
      "data-dragging": N ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${N ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: E,
      onKeyDown: L,
      onDoubleClick: ($) => {
        $.preventDefault(), $.stopPropagation(), f();
      }
    }
  );
}
function Mn(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function In(t, a, s, i, n, l) {
  if (l > 0)
    return `Orca Bots · Needs Me ${l}`;
  if (n > 0)
    return t === "zh-CN" ? `Orca Bots · ${n} 条待采纳` : `Orca Bots · ${n} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function _n(t, a) {
  const s = a?.status ?? "not_connected", i = a?.branch ? ` · ${a.branch}` : "", n = a?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${i || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: n > 0 ? `GitHub${i} · ${n}` : `GitHub${i || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function Ti({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: n = null,
  splitCompareOpen: l = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: b,
  orcaHostProbe: g,
  activeBotCount: u,
  pendingProposalCount: x,
  pendingNeedsMeCount: v = 0,
  githubBinding: f,
  orcaPopoverOpen: N,
  githubPopoverOpen: M,
  systemPopoverOpen: R,
  onRenameProject: H,
  onToggleOrcaPopover: B,
  onToggleGitHubPopover: q,
  onToggleSplitCompare: E,
  onTogglePluginProposals: L,
  onOpenExportModal: $,
  onToggleLocale: O,
  onToggleSystemPopover: F
}) {
  const [Q, K] = o.useState(!1), [w, j] = o.useState(t), W = () => {
    K(!1);
    const X = w.trim();
    X && X !== t ? H(X) : j(t);
  }, oe = Mn(g, b), A = In(
    a,
    g,
    b,
    u,
    x,
    v
  ), U = _n(a, f), P = x + v;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          Q ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: w,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (X) => j(X.target.value),
              onBlur: W,
              onKeyDown: (X) => {
                X.key === "Enter" && W(), X.key === "Escape" && (j(t), K(!1));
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
                j(t), K(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${oe}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  i ?? "Orca 原生协作群",
                  n ? ` · ★ ${n}` : ""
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
              onClick: L,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${P})` : `Proposals / Needs Me (${P})` })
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
              onClick: $,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${R ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": R,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: F,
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
              onClick: B,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${oe}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: A })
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
              onClick: q,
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
              onClick: $,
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
              onClick: O,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${R ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": R,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: F,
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
const Tn = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function En(t, a, s) {
  const i = s?.x ?? 0.5, n = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + i * 80),
      y: Math.round(555 + n * 24)
    };
  const l = Tn[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(l.x + (i - 0.5) * 90),
    y: Math.round(l.y + (n - 0.5) * 40)
  };
}
function Fn(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const i = a.targetAnchor.replace(/"/g, '\\"'), n = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (n) {
      const l = t.getBoundingClientRect(), c = n.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const b = a.relativeOffset?.x ?? 0.5, g = a.relativeOffset?.y ?? 0.5, u = c.left - l.left + c.width * b, x = c.top - l.top + c.height * g, v = Math.max(24, l.width - 320), f = Math.max(24, l.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(v, u))),
          y: Math.round(Math.max(12, Math.min(f, x)))
        };
      }
    }
  }
  return En(a.targetAnchor, s, a.relativeOffset);
}
function xs(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= i;
}
function Ei({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: i
}) {
  const [n, l] = o.useState(
    () => i ?? Date.now()
  ), [c, b] = o.useState(0), g = i ?? n;
  o.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    l(Date.now());
    const x = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(x);
  }, [i, t]), o.useEffect(() => {
    if (typeof window > "u") return;
    const x = () => b((f) => f + 1);
    window.addEventListener("resize", x);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(x) : null;
    return () => {
      window.removeEventListener("resize", x), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [t, s]);
  const u = o.useMemo(
    () => t.filter((x) => xs(x, g)).map((x, v) => ({
      bot: x,
      point: Fn(a?.current, x, v)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, g, a, c]
  );
  return s || u.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: u.map(({ bot: x, point: v }) => /* @__PURE__ */ e.jsxs(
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
const $n = 8, Lt = 0.05, Dn = 184;
function Ua(t) {
  let a = !0, s = !1;
  const i = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, n = (g) => {
    a && t.onMove(g);
  }, l = () => {
    t.windowTarget.removeEventListener("pointermove", n), t.windowTarget.removeEventListener("pointerup", b), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (a) {
      a = !1, l();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, b = () => {
    if (a) {
      a = !1, l();
      try {
        t.onCommit();
      } catch (g) {
        t.onCommitError?.(g);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", n), t.windowTarget.addEventListener("pointerup", b), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => a,
    dispose: () => {
      c();
    }
  };
}
function Rn() {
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
function On(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function An(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, i = /* @__PURE__ */ new Map();
  for (const n of t) {
    s[n.kind] += 1;
    const l = s[n.kind];
    if (n.kind === "video") {
      const c = `V${l}`;
      i.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? l === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (n.kind === "take-candidates") {
      const c = `T${l}`;
      i.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (n.kind === "audio") {
      const c = `A${l}`;
      i.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? l === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${l}`;
      i.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return i;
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
function zn(t, a) {
  const s = Math.max(1, It(t, a)), n = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(n, c);
  }
  const l = t.metadata?.mediaDurationFrames;
  return typeof l == "number" && Number.isFinite(l) && l > 0 ? Math.max(n, Math.round(l)) : n;
}
function Ln(t, a) {
  const s = t >= 0 ? "+" : "", i = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${i}s`;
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
  importingMedia: a,
  locale: s,
  project: i,
  tracks: n,
  playhead: l,
  selectedClipId: c,
  botPresence: b,
  botActions: g,
  canUndo: u = !1,
  canRedo: x = !1,
  lastTimelineError: v = null,
  nowMs: f,
  onSelectClip: N,
  onScrubPlayhead: M,
  onSplitAtPlayhead: R,
  onSplitClipAtFrame: H,
  onMoveClip: B,
  onTrimClip: q,
  onRippleDeleteClip: E,
  onCloseTrackGaps: L,
  onSnapCutsToBeats: $,
  onToggleTrackSolo: O,
  onToggleTrackMute: F,
  onToggleTrackLock: Q,
  onAddVideoTrack: K,
  onAddAudioTrack: w,
  onInsertMediaClip: j,
  onUpsertSubtitleCue: W,
  onUndo: oe,
  onRedo: A,
  onBeginTimelineTransaction: U,
  onEndTimelineTransaction: P,
  trackDensity: X,
  onChangeTrackDensity: Z,
  isExpanded: ne = !1,
  onToggleExpand: te
}) {
  const [ve, be] = o.useState("select"), [p, de] = o.useState(!0), [ie, Oe] = o.useState(1), [at, Xe] = o.useState("standard"), je = X ?? at, Ze = o.useCallback(
    (d) => {
      Z ? Z(d) : Xe(d);
    },
    [Z]
  ), ge = o.useCallback((d) => {
    if (!Number.isFinite(d)) return 1;
    const T = Math.max($t, Math.min(Dt, d)), I = Math.round(T / Lt) * Lt, z = Math.max($t, Math.min(Dt, I));
    return Number(z.toFixed(2));
  }, []), [st, ct] = o.useState(!1), [Ie, G] = o.useState(null), [me, Y] = o.useState(
    null
  ), [xe, we] = o.useState(null), [Ae, Pe] = o.useState(null), [ze, Ve] = o.useState(null), [ye, ot] = o.useState(
    () => f ?? Date.now()
  ), _e = o.useRef(null), Ye = o.useRef(null), Le = o.useRef(null), Ke = o.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Be = o.useRef(null), $e = o.useRef(null), Ge = o.useRef(null);
  Ge.current = xe;
  const He = o.useRef(null);
  He.current = Ae;
  const C = o.useRef(
    Rn()
  ), se = o.useRef(null), ae = o.useRef(null), fe = f ?? ye;
  o.useEffect(() => {
    if (f !== void 0 || b.length === 0) return;
    ot(Date.now());
    const d = setInterval(() => {
      ot(Date.now());
    }, 1e3);
    return () => clearInterval(d);
  }, [f, b]), o.useEffect(() => () => {
    se.current?.dispose(), se.current = null, Be.current && clearTimeout(Be.current), $e.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame($e.current);
  }, []);
  const ke = o.useCallback((d) => {
    Ve(d), Be.current && clearTimeout(Be.current), Be.current = setTimeout(() => {
      Ve(null);
    }, 3200);
  }, []);
  o.useEffect(() => {
    if (!v) {
      ae.current = null;
      return;
    }
    v !== ae.current && (ae.current = v, ke(v));
  }, [v, ke]);
  const ee = i.settings.fps, Je = pn(i, 15), Se = ie < 1 ? Math.max(Je, Math.round(Je / ie)) : Je, nt = o.useMemo(
    () => n.reduce((d, T) => d + T.clips.length, 0),
    [n]
  ) === 0, ft = o.useMemo(
    () => An(n, s),
    [n, s]
  ), qe = o.useMemo(() => hn(i), [i]), it = o.useMemo(
    () => qe.filter((d) => d.isDownbeat).map((d) => d.frame),
    [qe]
  ), Qe = o.useMemo(
    () => Is(i),
    [i]
  ), pt = o.useMemo(
    () => bn(Se, ee, ie),
    [Se, ee, ie]
  ), y = Math.min(
    100,
    Math.max(0, l.value / Math.max(1, Se) * 100)
  );
  Ke.current = { zoom: ie, displayTotalFrames: Se, playheadPct: y };
  const J = o.useCallback(
    (d, T) => {
      const I = d.getBoundingClientRect(), z = _e.current?.getBoundingClientRect() ?? null, re = d.scrollLeft, le = d.clientWidth > 0 ? d.clientWidth : I.width, S = z && z.width > 0 ? Math.max(0, z.left - I.left + re) : Dn, r = z && z.width > 0 ? z.width : d.scrollWidth > S ? d.scrollWidth - S : le > S ? Math.max(
        1,
        (T > 1 ? le * T : le) - S
      ) : 0, _ = d.scrollWidth > le ? d.scrollWidth - le : T > 1 && le > 0 ? Math.max(0, Math.round(le * T) - le) : 0;
      return {
        scrollRect: I,
        rulerRect: z,
        oldScrollLeft: re,
        viewportWidth: le,
        gutterWidth: S,
        trackWidth: r,
        maxScrollLeft: _
      };
    },
    []
  ), he = o.useCallback(
    (d) => {
      const T = Ye.current;
      if (!T) return;
      const I = Ke.current, z = J(T, I.zoom);
      if (z.trackWidth <= 0) return;
      let re;
      if (typeof d == "number" && Number.isFinite(d))
        re = d;
      else {
        const _ = z.scrollRect.left + z.gutterWidth - z.oldScrollLeft + I.playheadPct / 100 * z.trackWidth, pe = z.scrollRect.left + z.gutterWidth, Ce = z.scrollRect.left + z.viewportWidth;
        _ >= pe && _ <= Ce ? re = _ : re = pe + Math.max(0, Ce - pe) / 2;
      }
      const le = re - z.scrollRect.left - z.gutterWidth, r = (z.oldScrollLeft + le) / z.trackWidth * Math.max(1, I.displayTotalFrames);
      Le.current = {
        anchorFrame: r,
        anchorViewportOffset: le,
        gutterWidth: z.gutterWidth
      };
    },
    [J]
  ), ue = o.useCallback(
    (d, T) => {
      Le.current || he(T), Oe((I) => {
        const z = typeof d == "function" ? d(I) : d;
        return ge(z);
      });
    },
    [he, ge]
  );
  o.useLayoutEffect(() => {
    const d = Le.current;
    if (!d) return;
    Le.current = null;
    const T = Ye.current;
    if (!T) return;
    const I = J(T, ie);
    if (I.trackWidth <= 0) return;
    const re = d.anchorFrame / Math.max(1, Se) * I.trackWidth - d.anchorViewportOffset, le = Math.max(
      0,
      Math.min(I.maxScrollLeft, Math.round(re))
    );
    T.scrollLeft = le;
  }, [ie, Se, J]), o.useEffect(() => {
    const d = Ye.current;
    if (!d) return;
    const T = (I) => {
      if (!(I.ctrlKey || I.metaKey)) return;
      I.preventDefault();
      const z = I.deltaY < 0, re = z ? 1.2 : 1 / 1.2;
      ue((le) => {
        let S = ge(le * re);
        return z && S <= le && le < Dt ? S = ge(le + Lt) : !z && S >= le && le > $t && (S = ge(le - Lt)), S;
      }, I.clientX);
    };
    return d.addEventListener("wheel", T, { passive: !1 }), () => {
      d.removeEventListener("wheel", T);
    };
  }, [ge, ue]);
  const Te = o.useCallback(
    (d) => {
      const T = d && d > 0 ? d : _e.current?.getBoundingClientRect().width || 960, I = Math.max(1, Se / Math.max(1, ee));
      return Math.max(10, T / I);
    },
    [Se, ee]
  ), We = o.useCallback(
    (d) => {
      const T = [];
      for (const I of n)
        for (const z of I.clips) {
          if (d && z.id === d) continue;
          const re = z.timelineStart.value, le = re + It(z, ee);
          T.push(re, le);
        }
      return T;
    },
    [n, ee]
  ), Ee = o.useCallback(
    (d, T) => _s({
      rawFrame: d,
      snappingEnabled: p,
      snapTolerancePx: $n,
      zoomPxPerSec: Te(T?.laneWidthPx),
      fps: ee,
      playheadFrame: T?.excludePlayhead ? -1 : l.value,
      clipEdgeFrames: We(T?.excludeClipId),
      downbeatFrames: it
    }),
    [
      p,
      Te,
      ee,
      l.value,
      We,
      it
    ]
  ), Fe = o.useCallback(
    (d) => d ? n.find((T) => T.clips.some((I) => I.id === d)) ?? null : null,
    [n]
  ), m = o.useCallback(
    (d) => {
      if (!d || !d.locked) return !1;
      const I = ft.get(d.id)?.shortLabel ?? d.name;
      return ke(
        s === "zh-CN" ? `「${I}」轨道已锁定，请先解锁后再编辑` : `Track "${I}" is locked. Unlock it before editing.`
      ), !0;
    },
    [ft, ke, s]
  ), D = o.useCallback(() => {
    if (!c) return;
    const d = Fe(c);
    m(d) || R(c);
  }, [c, Fe, m, R]), dt = o.useCallback(() => {
    if (!c || !E) return;
    const d = Fe(c);
    m(d) || (E(c), ke(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    E,
    Fe,
    m,
    ke,
    s
  ]), rt = o.useCallback(() => {
    const d = Fe(c), T = d && d.kind === "video" ? d : n.find((I) => I.kind === "video") ?? n[0];
    T && (m(T) || L(T.id));
  }, [c, Fe, n, m, L]);
  o.useEffect(() => {
    if (typeof window > "u") return;
    const d = (T) => {
      if (On(T.target)) return;
      const I = T.key.toLowerCase();
      if ((T.metaKey || T.ctrlKey) && I === "b") {
        T.preventDefault(), D();
        return;
      }
      if (!(T.metaKey || T.ctrlKey || T.altKey)) {
        if (T.shiftKey && I === "z") {
          T.preventDefault(), Oe(1);
          return;
        }
        if (I === "a" || I === "v") {
          T.preventDefault(), be("select"), G(null);
          return;
        }
        if (I === "b") {
          T.preventDefault(), be("blade");
          return;
        }
        if (I === "n") {
          T.preventDefault(), de((z) => !z);
          return;
        }
        (T.key === "Delete" || T.key === "Backspace") && c && E && (T.preventDefault(), dt());
      }
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [
    D,
    dt,
    c,
    E
  ]);
  const lt = o.useCallback(
    (d, T) => {
      const I = Math.max(1, T.width), z = Math.min(1, Math.max(0, (d - T.left) / I)), re = Math.min(Je, Math.round(z * Se)), le = Ee(re, {
        excludePlayhead: !0,
        laneWidthPx: I
      });
      Y(le.guideFrame), M(yt(le.frame, ee));
    },
    [Je, Se, Ee, M, ee]
  ), kt = (d) => {
    if (d.button !== 0) return;
    const T = _e.current;
    if (!T) return;
    d.preventDefault(), se.current?.dispose(), se.current = null;
    let I = null;
    const z = () => {
      $e.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame($e.current), $e.current = null), I = null;
    }, re = () => {
      $e.current = null, !(I === null || !_e.current) && (lt(I, _e.current.getBoundingClientRect()), I = null);
    }, le = Ua({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: U,
      onEndTransaction: () => {
        se.current = null, P?.();
      },
      onMove: (S) => {
        I = S.clientX, typeof requestAnimationFrame == "function" ? $e.current === null && ($e.current = requestAnimationFrame(re)) : re();
      },
      onCommit: () => {
        const S = I;
        z(), S !== null && _e.current && lt(S, _e.current.getBoundingClientRect()), Y(null);
      },
      onAbort: () => {
        z(), Y(null);
      },
      onCommitError: (S) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", S);
      }
    });
    se.current = le;
    try {
      const S = T.getBoundingClientRect();
      lt(d.clientX, S);
    } catch (S) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", S), le.dispose();
    }
  }, wt = (d, T, I, z) => {
    if (d.button !== 0 || ve === "blade" && T === "move" || (d.stopPropagation(), m(I))) return;
    se.current?.dispose(), se.current = null;
    const le = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), S = Math.max(1, le?.width ?? 960), r = z.timelineStart.value, _ = Math.max(1, It(z, ee)), pe = r + _, Ce = Math.max(0, z.sourceRange.startTime.value), et = zn(z, ee);
    let gt = 0, Ne;
    if (I.kind === "video" || I.kind === "subtitle")
      for (const Me of I.clips) {
        if (Me.id === z.id) continue;
        const ce = Me.timelineStart.value, _t = ce + It(Me, ee);
        _t <= r && _t > gt && (gt = _t), ce >= pe && (Ne === void 0 || ce < Ne) && (Ne = ce);
      }
    N(z.id);
    const tt = {
      kind: T,
      clipId: z.id,
      sourceTrackId: I.id,
      sourceTrackKind: I.kind,
      startClientX: d.clientX,
      origStartFrame: r,
      origDurationFrames: _,
      origSourceInFrame: Ce,
      mediaDurationFrames: et,
      minNeighborStartFrame: gt,
      maxNeighborEndFrame: Ne,
      laneWidthPx: S,
      currentStartFrame: r,
      currentDurationFrames: _,
      targetTrackId: I.id,
      targetTrackKind: I.kind,
      deltaFrames: 0
    };
    we(tt), Ge.current = tt;
    const Ue = (Me) => {
      const ce = Ge.current;
      if (!ce) return;
      const _t = Me.clientX - ce.startClientX, na = Math.round(_t / ce.laneWidthPx * Se);
      if (ce.kind === "move") {
        const Tt = Math.max(0, ce.origStartFrame + na), Mt = Ee(Tt, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        });
        Y(Mt.guideFrame);
        let Nt = ce.targetTrackId, jt = ce.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ys = document.elementsFromPoint(
            Me.clientX,
            Me.clientY
          );
          for (const js of ys) {
            const wa = js.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (wa) {
              const ia = n.find((ks) => ks.id === wa);
              ia && (Nt = ia.id, jt = ia.kind);
              break;
            }
          }
        }
        const zt = {
          ...ce,
          currentStartFrame: Mt.frame,
          targetTrackId: Nt,
          targetTrackKind: jt,
          deltaFrames: Mt.frame - ce.origStartFrame
        };
        Ge.current = zt, we(zt);
      } else if (ce.kind === "trim-in") {
        const Tt = ce.origStartFrame + na, Mt = Ee(Tt, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        }), Nt = Ia({
          edge: "in",
          currentStartFrame: ce.origStartFrame,
          currentEndFrame: ce.origStartFrame + ce.origDurationFrames,
          currentSourceInFrame: ce.origSourceInFrame,
          currentSourceOutFrame: ce.origSourceInFrame + ce.origDurationFrames,
          mediaDurationFrames: ce.mediaDurationFrames,
          requestedFrame: Mt.frame,
          fps: ee,
          minStartFrame: ce.minNeighborStartFrame
        });
        Y(Mt.snapped ? Nt.clampedFrame : null);
        const jt = {
          ...ce,
          currentStartFrame: Nt.nextStartFrame,
          currentDurationFrames: Nt.nextEndFrame - Nt.nextStartFrame,
          deltaFrames: Nt.nextStartFrame - ce.origStartFrame
        };
        Ge.current = jt, we(jt);
      } else {
        const Tt = ce.origStartFrame + ce.origDurationFrames, Mt = Tt + na, Nt = Ee(Mt, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        }), jt = Ia({
          edge: "out",
          currentStartFrame: ce.origStartFrame,
          currentEndFrame: Tt,
          currentSourceInFrame: ce.origSourceInFrame,
          currentSourceOutFrame: ce.origSourceInFrame + ce.origDurationFrames,
          mediaDurationFrames: ce.mediaDurationFrames,
          requestedFrame: Nt.frame,
          fps: ee,
          maxEndFrame: ce.maxNeighborEndFrame
        });
        Y(Nt.snapped ? jt.clampedFrame : null);
        const zt = {
          ...ce,
          currentDurationFrames: jt.nextEndFrame - jt.nextStartFrame,
          deltaFrames: jt.nextEndFrame - Tt
        };
        Ge.current = zt, we(zt);
      }
    }, vt = Ua({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: U,
      onEndTransaction: () => {
        se.current = null, P?.();
      },
      onMove: Ue,
      onAbort: () => {
        Ge.current = null, we(null), Y(null);
      },
      onCommit: () => {
        const Me = Ge.current;
        if (Ge.current = null, we(null), Y(null), !!Me)
          if (Me.kind === "move") {
            const ce = n.find(
              (_t) => _t.id === Me.targetTrackId
            );
            ce && ce.kind !== Me.sourceTrackKind ? ke(
              s === "zh-CN" ? `「${Va(Me.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${Me.sourceTrackKind} clip onto ${ce.kind} track`
            ) : ce && ce.locked ? m(ce) : B && (Me.currentStartFrame !== Me.origStartFrame || Me.targetTrackId !== Me.sourceTrackId) && B(
              Me.clipId,
              Me.targetTrackId,
              yt(Me.currentStartFrame, ee)
            );
          } else Me.kind === "trim-in" && q ? Me.deltaFrames !== 0 && q(
            Me.clipId,
            "in",
            yt(Me.deltaFrames, ee)
          ) : Me.kind === "trim-out" && q && Me.deltaFrames !== 0 && q(
            Me.clipId,
            "out",
            yt(Me.deltaFrames, ee)
          );
      },
      onCommitError: (Me) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", Me), ke(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    se.current = vt;
  }, h = (d, T) => {
    const I = T.timelineStart.value, z = Math.max(1, It(T, ee)), re = I + z, S = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let r;
    if (S && S.width > 0) {
      const Ce = Math.min(
        1,
        Math.max(0, (d.clientX - S.left) / S.width)
      );
      r = Math.round(Ce * Se);
    } else
      r = Math.round(I + z / 2);
    const _ = Ee(r, {
      excludeClipId: T.id,
      laneWidthPx: S?.width
    }), pe = Ma(ee);
    return z >= pe * 2 ? Math.min(re - pe, Math.max(I + pe, _.frame)) : Math.min(re - 1, Math.max(I + 1, _.frame));
  }, k = (d, T, I) => {
    if (ve === "blade") {
      if (d.stopPropagation(), m(T)) return;
      const z = I.timelineStart.value, re = Math.max(1, It(I, ee)), le = z + re, S = Ma(ee), r = Ie && Ie.clipId === I.id ? Ie.frame : h(d, I);
      if (re < S * 2 || r - z < S || le - r < S) {
        ke(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${S} 帧` : `Cannot split: both resulting segments must be at least ${S} frames`
        ), G(null);
        return;
      }
      H ? H(I.id, r) : (M(yt(r, ee)), R(I.id)), G(null);
      return;
    }
    N(I.id);
  }, V = (d, T, I) => {
    if (!j) return;
    const z = d.kind === "audio" ? "audio" : "video", re = T ? n.find((S) => S.id === T) : (() => {
      const S = n.filter((_) => _.kind === z);
      return S.find((_) => !_.locked) ?? S[0];
    })();
    if (!re) return;
    if (re.kind !== z) {
      ke(
        s === "zh-CN" ? `「${d.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Va(re.kind)}」轨道` : `Incompatible track kind for ${d.label}`
      );
      return;
    }
    if (m(re)) return;
    j(re.id, {
      mediaAssetId: d.mediaAssetId,
      label: d.label,
      kind: d.kind,
      atFrame: I ?? l.value,
      durationFrames: Math.min(d.durationFrames, Math.round(ee * 4)),
      mode: "insert"
    });
    const le = ft.get(re.id);
    ke(
      s === "zh-CN" ? `已将素材插入到 ${le?.shortLabel ?? re.name}` : `Inserted media onto ${le?.shortLabel ?? re.name}`
    );
  }, De = (d, T) => {
    d.preventDefault();
    const I = d.dataTransfer?.getData("application/x-ovs-media");
    if (I)
      try {
        const z = JSON.parse(I), re = d.currentTarget.getBoundingClientRect(), le = re.width > 0 ? Math.min(1, Math.max(0, (d.clientX - re.left) / re.width)) : 0, S = Math.round(le * Se);
        V(z, T.id, S);
      } catch {
      }
  }, ut = o.useCallback(() => {
    const d = He.current;
    if (!d || !W) {
      He.current = null, Pe(null);
      return;
    }
    const T = d.text.trim();
    if (!T) {
      He.current = null, Pe(null);
      return;
    }
    const I = Math.max(0, Math.round(d.startFrame)), z = Math.max(I + 1, Math.round(d.endFrame));
    He.current = null, Pe(null), W(d.trackId, d.clipId, {
      id: d.cueId,
      range: Sa(
        yt(I, ee),
        yt(z - I, ee)
      ),
      text: T
    });
  }, [W, ee]), At = o.useCallback(() => {
    He.current = null, Pe(null);
  }, []), sa = (d) => {
    if (m(d) || !W) return;
    const T = d.clips[0];
    if (!T) return;
    const I = Math.max(0, l.value), z = Math.max(12, Math.round(ee * 2)), re = `cue_custom_${Date.now().toString(36).slice(-5)}`, le = {
      id: re,
      range: Sa(
        yt(I, ee),
        yt(z, ee)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    W(d.id, T.id, le), C.current.open();
    const S = {
      trackId: d.id,
      clipId: T.id,
      cueId: re,
      text: le.text,
      startFrame: I,
      endFrame: I + z
    };
    He.current = S, Pe(S);
  }, Wt = b.filter(
    (d) => xs(d, fe)
  ), Ut = g.slice(-3).reverse(), Vt = Ut.length > 0 ? Ut.map((d) => ({
    id: d.id,
    name: Ot[d.role].displayNameZh,
    color: Ot[d.role].colorHex,
    text: d.summaryZh
  })) : Wt.map((d) => ({
    id: d.botId,
    name: d.displayNameZh,
    color: d.colorHex,
    text: d.actionBubbleZh
  })), St = (d) => Wt.find((T) => T.targetAnchor === d) ?? null, Pt = (d) => {
    const T = xn(d.id, 36), I = T.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${I} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: T.map((z, re) => {
          const le = Math.max(2, z * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: re * 4 + 0.5,
              y: (14 - le) / 2,
              width: 2.5,
              height: le,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            re
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${ve === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ve,
      "data-snapping-enabled": p ? "true" : "false",
      "data-track-density": je,
      style: {
        "--aio-track-row-height": `${hs[je]}px`
      },
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: s === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Vt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Vt.map((d) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: d.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: d.name }),
                /* @__PURE__ */ e.jsx("span", { children: d.text })
              ] }, d.id)) }),
              ze && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: ze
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
                disabled: a,
                children: a ? "导入中…" : "导入素材"
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ve === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ve === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    be("select"), G(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ve === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ve === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => be("blade"),
                  children: s === "zh-CN" ? "B 剃刀" : "B Blade"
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
                onClick: () => de((d) => !d),
                children: s === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: nt || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: D,
                children: s === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: nt || !c || !E,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: dt,
                children: s === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: nt,
                onClick: rt,
                children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: nt,
                onClick: $,
                children: s === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !u || !oe,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => oe?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !x || !A,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => A?.(),
                children: s === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${st ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": st,
                onClick: () => ct((d) => !d),
                children: s === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "aio-timecode-readout",
                "data-testid": "timeline-timecode",
                children: Jt(l)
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
                max: Je,
                step: 1,
                value: l.value,
                onChange: (d) => M(yt(Number(d.target.value), ee))
              }
            ),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                className: "aio-density-group",
                "data-testid": "timeline-track-height-control",
                role: "group",
                "aria-label": s === "zh-CN" ? "轨道高度密度" : "Track height density",
                children: [
                  { id: "compact", zh: "紧凑", en: "Compact", px: 38 },
                  { id: "standard", zh: "标准", en: "Standard", px: 52 },
                  { id: "wide", zh: "宽轨", en: "Wide", px: 74 }
                ].map((d) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${je === d.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${d.id}`,
                    "aria-pressed": je === d.id,
                    title: `${s === "zh-CN" ? d.zh : d.en} (${d.px}px)`,
                    onClick: () => Ze(d.id),
                    children: s === "zh-CN" ? d.zh : d.en
                  },
                  d.id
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
                  "aria-label": s === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: s === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: ie <= $t,
                  onClick: () => ue((d) => Ba(d, "out")),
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
                  max: Dt,
                  step: Lt,
                  value: ie,
                  onChange: (d) => ue(Number(d.target.value))
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": s === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: s === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: ie >= Dt,
                  onClick: () => ue((d) => Ba(d, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(ie * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Oe(1),
                  children: s === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ne ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ne,
                title: ne ? s === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => te?.(),
                children: ne ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        st && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Qe.map((d) => {
            const T = Rt(d.label), I = (d.durationFrames / Math.max(1, ee)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (z) => {
                  z.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(d)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: T }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    I,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${d.mediaAssetId}`,
                      onClick: () => V(d),
                      children: s === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              d.mediaAssetId
            );
          }) })
        ] }),
        nt && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: Ye, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: ie > 1 ? `${Math.round(ie * 100)}%` : "100%" },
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
                      disabled: !K,
                      onClick: () => K?.(),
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
                    ref: _e,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Je,
                    "aria-valuenow": l.value,
                    tabIndex: 0,
                    onPointerDown: kt,
                    children: [
                      pt.map((d) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${d.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${d.pct}%` },
                          children: d.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: d.label })
                        },
                        d.frame
                      )),
                      me !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, me / Math.max(1, Se) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${y}%` },
                          title: Jt(l)
                        }
                      )
                    ]
                  }
                )
              ] }),
              n.map((d) => {
                const T = ft.get(d.id), I = T?.anchor ?? `track:${d.id}`, z = T?.shortLabel ?? d.name, re = St(I), le = xe !== null && xe.kind === "move" && xe.targetTrackId === d.id && xe.sourceTrackId !== d.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${d.locked ? "aio-track-locked" : ""} ${le ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${d.id}`,
                    "data-track-id": d.id,
                    "data-track-kind": d.kind,
                    "data-track-locked": d.locked ? "true" : "false",
                    "data-ovs-target": I,
                    style: re ? {
                      boxShadow: `inset 0 0 0 1.5px ${re.colorHex}`,
                      background: `${re.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: z }),
                          re && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${I}`,
                              style: { background: re.colorHex },
                              children: re.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          d.kind === "subtitle" && W && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => sa(d),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${d.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${d.id}`,
                              "aria-pressed": d.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => O?.(d.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${d.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${d.id}`,
                              "aria-pressed": d.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => F(d.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${d.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${d.id}`,
                              "aria-pressed": d.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => Q(d.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${d.id}`,
                          onDragOver: (S) => S.preventDefault(),
                          onDrop: (S) => De(S, d),
                          onMouseLeave: () => {
                            Ie?.trackId === d.id && G(null);
                          },
                          children: [
                            d.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${d.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            qe.filter((S) => S.isDownbeat).map((S) => {
                              const r = Math.min(
                                100,
                                S.frame / Math.max(1, Se) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${r}%` },
                                  "aria-hidden": "true"
                                },
                                `${d.id}-${S.id}`
                              );
                            }),
                            me !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, me / Math.max(1, Se) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ie && Ie.trackId === d.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ie.frame / Math.max(1, Se) * 100)}%`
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
                            d.kind === "subtitle" ? d.clips.flatMap(
                              (S) => S.subtitleCues.map((r) => {
                                const _ = r.range.startTime.value, pe = Math.max(1, r.range.duration.value), Ce = _ / Math.max(1, Se) * 100, et = Math.max(
                                  8,
                                  pe / Math.max(1, Se) * 100
                                ), gt = Ae !== null && Ae.cueId === r.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${gt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${r.id}`,
                                    style: {
                                      left: `${Ce}%`,
                                      width: `${et}%`,
                                      opacity: d.muted ? 0.45 : 1
                                    },
                                    onClick: () => N(S.id),
                                    onDoubleClick: (Ne) => {
                                      if (Ne.stopPropagation(), m(d)) return;
                                      C.current.open();
                                      const tt = {
                                        trackId: d.id,
                                        clipId: S.id,
                                        cueId: r.id,
                                        text: r.text,
                                        startFrame: _,
                                        endFrame: _ + pe
                                      };
                                      He.current = tt, Pe(tt);
                                    },
                                    children: gt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (Ne) => Ne.stopPropagation(),
                                        onPointerDown: (Ne) => Ne.stopPropagation(),
                                        onBlur: (Ne) => {
                                          const tt = Ne.relatedTarget, Ue = !!(tt && Ne.currentTarget.contains(tt));
                                          C.current.handleBlur(
                                            Ue,
                                            ut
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
                                              onChange: (Ne) => {
                                                const tt = Ne.target.value;
                                                Pe((Ue) => {
                                                  const vt = Ue ? { ...Ue, text: tt } : null;
                                                  return He.current = vt, vt;
                                                });
                                              },
                                              onKeyDown: (Ne) => {
                                                (Ne.key === "Enter" || Ne.key === "Escape") && (Ne.preventDefault(), C.current.handleKeyDown(
                                                  Ne.key,
                                                  ut,
                                                  At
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
                                              onChange: (Ne) => {
                                                const tt = Number(Ne.target.value);
                                                Pe((Ue) => {
                                                  const vt = Ue ? { ...Ue, startFrame: tt } : null;
                                                  return He.current = vt, vt;
                                                });
                                              },
                                              onKeyDown: (Ne) => {
                                                (Ne.key === "Enter" || Ne.key === "Escape") && (Ne.preventDefault(), C.current.handleKeyDown(
                                                  Ne.key,
                                                  ut,
                                                  At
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
                                              onChange: (Ne) => {
                                                const tt = Number(Ne.target.value);
                                                Pe((Ue) => {
                                                  const vt = Ue ? { ...Ue, endFrame: tt } : null;
                                                  return He.current = vt, vt;
                                                });
                                              },
                                              onKeyDown: (Ne) => {
                                                (Ne.key === "Enter" || Ne.key === "Escape") && (Ne.preventDefault(), C.current.handleKeyDown(
                                                  Ne.key,
                                                  ut,
                                                  At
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
                                                C.current.handleExplicitSave(
                                                  ut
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
                                        children: r.text
                                      }
                                    )
                                  },
                                  r.id
                                );
                              })
                            ) : d.clips.map((S) => {
                              const r = xe?.clipId === S.id, _ = r ? xe.currentStartFrame : S.timelineStart.value, pe = r ? xe.currentDurationFrames : Math.max(1, It(S, ee)), Ce = _ / Math.max(1, Se) * 100, et = Math.max(
                                4,
                                pe / Math.max(1, Se) * 100
                              ), gt = S.id === c, Ne = `clip:${S.id}`, tt = St(Ne);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": gt,
                                  "data-testid": `timeline-clip-${S.id}`,
                                  "data-clip-start-frame": _,
                                  "data-clip-duration-frames": pe,
                                  "data-ovs-target": Ne,
                                  className: `timeline-clip ${Pn(d.kind)} ${gt ? "clip-selected" : ""} ${r ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${Ce}%`,
                                    width: `${et}%`,
                                    opacity: d.muted ? 0.45 : 1,
                                    ...tt ? {
                                      borderColor: tt.colorHex,
                                      boxShadow: `0 0 0 1.5px ${tt.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Ue) => wt(Ue, "move", d, S),
                                  onMouseMove: (Ue) => {
                                    if (ve !== "blade" || d.locked) return;
                                    const vt = h(Ue, S);
                                    G({
                                      trackId: d.id,
                                      clipId: S.id,
                                      frame: vt
                                    });
                                  },
                                  onClick: (Ue) => k(Ue, d, S),
                                  onKeyDown: (Ue) => {
                                    (Ue.key === "Enter" || Ue.key === " ") && (Ue.preventDefault(), N(S.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${S.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Ue) => wt(Ue, "trim-in", d, S)
                                      }
                                    ),
                                    S.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${S.id}`,
                                        title: `入场转场 · ${S.transitionIn.presetId} (${S.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          S.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: S.name }),
                                      S.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${S.id}`,
                                          title: `公式与架构动效 · ${S.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      S.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${S.id}`,
                                          title: `3D 动效 · ${S.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!S.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${S.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      tt && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${S.id}`,
                                          style: { background: tt.colorHex },
                                          children: tt.displayNameZh
                                        }
                                      )
                                    ] }),
                                    d.kind === "audio" && Pt(S),
                                    S.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${S.id}`,
                                        title: `出场转场 · ${S.transitionOut.presetId} (${S.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          S.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    r && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Ln(xe.deltaFrames, ee)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${S.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Ue) => wt(Ue, "trim-out", d, S)
                                      }
                                    )
                                  ]
                                },
                                S.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  d.id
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
function Hn(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function fs({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: i,
  autoApprovePolicy: n,
  conflictAuditLog: l,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: b,
  onSelectOption: g,
  onFreeformReply: u,
  onToggleSplitComparePatch: x,
  onToggleAutoApprovePolicy: v,
  onRollbackConflictAudit: f
}) {
  const [N, M] = o.useState(""), [R, H] = o.useState({}), B = Bn[a.triggerKind], q = n ?? Ts, E = [...a.options].sort((w, j) => w.recommended && !j.recommended ? -1 : !w.recommended && j.recommended ? 1 : 0), L = s ? Math.round(
    s.steps.reduce((w, j) => {
      const W = R[j.stepId], oe = W?.enabledByUser ?? j.enabledByUser, A = !!W?.downgradeToLocal;
      return !oe || A || j.routeTier !== "external_paid_hero" ? w : w + j.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (w) => {
    w.preventDefault();
    const j = N.trim();
    j && (u(a, j), M(""));
  }, O = i?.candidates[0] ?? null, F = Rt(a.pausedNodeId), Q = new Set(c), K = (l ?? []).filter(
    (w) => !Q.has(w.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${B.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": B.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? B.badgeZh : B.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${F}` : `Paused: ${F}` })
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
                    (L ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((w) => {
                const j = R[w.stepId], W = j?.enabledByUser ?? w.enabledByUser, oe = !!j?.downgradeToLocal, A = Hn(w, oe);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${W ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": oe ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: W,
                            onChange: (U) => H((P) => ({
                              ...P,
                              [w.stepId]: {
                                ...P[w.stepId],
                                enabledByUser: U.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${A.cls}`, children: A.label }),
                        w.routeTier === "external_paid_hero" && !oe && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => H((U) => ({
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
                /* @__PURE__ */ e.jsx("ul", { children: i.failingQcItemsZh.map((w) => /* @__PURE__ */ e.jsx("li", { children: w }, w)) })
              ] }),
              O && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    O.score.weightedTotal,
                    " 分"
                  ] }),
                  x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${b === O.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => x(
                        O.candidateId,
                        O.patchPayload
                      ),
                      children: b === O.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: O.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: O.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: O.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: O.score.narrativeIntegrityScore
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((w, j) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      j + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((W) => Rt(W)).join(" + "),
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
                        checked: q.mode === "authorized_bot_auto",
                        onChange: (w) => v(w.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      q.mode === "authorized_bot_auto" ? `开启 · >=${q.minOutcomeScore}分且领先+${q.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              K.length > 0 && f && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: K.slice(-2).map((w, j) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  j + 1,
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
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: E.map((w) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${w.optionId}`,
            "data-action-type": w.actionType,
            onClick: () => g(a, w, R),
            children: w.labelZh
          },
          w.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: $, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: N,
              onChange: (w) => M(w.target.value)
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
  return Ot[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Zn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function $i({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: i,
  takeProposals: n,
  activeComparePatchId: l,
  activeCompareCandidateId: c = null,
  guardrailMessage: b,
  permissionMode: g = "ask_before_generating",
  budgetGuard: u = ss,
  costLedger: x = [],
  activeExecutionPlan: v = null,
  pendingNeedsMeCards: f = [],
  conflictSessions: N = [],
  autoApprovePolicy: M,
  conflictAuditLog: R = [],
  rolledBackAuditIds: H = [],
  initialCostLedgerOpen: B = !1,
  roomTitle: q = null,
  roomMode: E = "local_builtin_studio",
  orcaConnected: L = !1,
  discoveredBots: $,
  defaultResponderBotId: O = "director-bot",
  roomMessages: F = [],
  harnessManifest: Q,
  continueInOrcaNote: K = null,
  orcaDispatchFeedback: w,
  queuedFollowUps: j = [],
  initialTeamMenuOpen: W = !1,
  initialMoreMenuOpen: oe = !1,
  initialMembersPopoverOpen: A = !1,
  onSetDefaultResponderBotId: U,
  onOpenManageBotsDrawer: P,
  onOpenImportOrcaGroupWizard: X,
  onOpenCreateTeamTemplateWizard: Z,
  onContinueInOrca: ne,
  onPickAttachments: te,
  onDropAttachments: ve,
  onSendRoomMessage: be,
  onInterruptTurn: p,
  onQueueFollowUp: de,
  onRunFourBotDemo: ie,
  onSendInstruction: Oe,
  onAcceptPatch: at,
  onRetryPatch: Xe,
  onRejectPatch: je,
  onToggleComparePatch: Ze,
  onPromoteTakeProposal: ge,
  onChangePermissionMode: st,
  onUpdateBudgetCap: ct,
  onSelectNeedsMeOption: Ie,
  onFreeformNeedsMeReply: G,
  onToggleSplitCompareCandidate: me,
  onToggleAutoApprovePolicy: Y,
  onRollbackConflictAudit: xe,
  shotRoutingPreview: we = null,
  onOpenModelSettings: Ae
}) {
  const [Pe, ze] = o.useState(""), [Ve, ye] = o.useState(W), [ot, _e] = o.useState(oe), [Ye, Le] = o.useState(
    A
  ), [Ke, Be] = o.useState(B), [$e, Ge] = o.useState([]), [He, C] = o.useState(null), [se, ae] = o.useState(!1), [fe, ke] = o.useState(!1), [ee, Je] = o.useState(!1), [Se, mt] = o.useState(!1), [nt, ft] = o.useState({}), qe = o.useRef(null), it = o.useRef(null), Qe = o.useRef(null), pt = o.useRef(null), y = o.useRef(null), J = as(x), he = $?.filter((r) => r.origin === "orca_real_bot") ?? [], ue = E === "orca_linked_group" ? he.filter((r) => r.linkState === "linked_ready" || r.linkState === "needs_mcp_setup") : [], Te = ue.length > 0 ? ue : Es(O), We = ue.filter(
    (r) => r.origin === "orca_real_bot" && r.linkState === "linked_ready" && !r.paused
  ).length, Ee = ue.length > 0 ? "orca_linked_group" : "local_builtin_studio", Fe = Ee === "local_builtin_studio" && he.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    he.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: X, children: "导入已有团队" })
  ] }), m = Te.find((r) => r.botId === O) ?? Te[0] ?? null, D = Q ?? Fs({
    roomMode: Ee,
    orcaConnected: L,
    linkedBotCount: We
  }), dt = [...F].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), rt = () => {
    ye(!1), _e(!1), Le(!1);
  }, lt = () => {
    mt(!1), ke(!1), Je(!1), Be(!1);
  }, kt = Ve || ot || Ye || Se || fe || ee || Ke;
  o.useEffect(() => {
    if (!kt) return;
    const r = (pe) => {
      pe.key === "Escape" && (rt(), lt());
    }, _ = (pe) => {
      const Ce = pe.target;
      if (Ce instanceof Node) {
        if (!qe.current?.contains(Ce)) {
          rt(), lt();
          return;
        }
        it.current?.contains(Ce) || rt(), Qe.current?.contains(Ce) || lt();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", _), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", _);
    };
  }, [kt]);
  const wt = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, h = (r) => {
    ze(r), r.startsWith("/") ? (ke(!0), mt(!1), Je(!1), Be(!1)) : ke(!1), /(?:^|\s)@[^\s"]*$/.test(r) ? (mt(!0), Je(!1), Be(!1)) : mt(!1);
  }, k = async (r) => {
    C(null);
    try {
      const _ = await r();
      Ge((pe) => [...new Map(
        [...pe, ..._].map((Ce) => [Ce.filePath, Ce])
      ).values()].slice(0, 16));
    } catch (_) {
      C(_ instanceof Error ? _.message : String(_));
    }
  }, V = (r) => k(
    async () => r.map((_) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: $s(_.name),
      filePath: _.name,
      displayName: _.name,
      ..._.type ? { mimeType: _.type } : {},
      sizeBytes: _.size
    }))
  ), De = (r) => {
    r.preventDefault(), ae(!1);
    const _ = Array.from(r.dataTransfer.files);
    _.length && (ve ? k(() => ve(_)) : V(_));
  }, ut = (r = !1) => {
    const _ = Pe.trim();
    if (!(!_ && $e.length === 0)) {
      if (r && de) {
        de(_), ze(""), pt.current && (pt.current.style.height = "auto");
        return;
      }
      be ? be({
        content: _,
        ...$e.length > 0 ? { attachments: $e } : {}
      }) : Oe(_), ze(""), Ge([]), lt(), pt.current && (pt.current.style.height = "auto");
    }
  }, At = (r) => {
    r.preventDefault(), ut(!1);
  }, sa = (r) => {
    r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), ut(!!dt));
  }, Wt = (r) => {
    const _ = r.displayName.replace(/\s+/g, ""), pe = Pe.replace(
      /(?:^|\s)@[^\s"]*$/,
      (Ce) => Ce.startsWith(" ") ? ` @${_} ` : `@${_} `
    );
    ze(
      pe === Pe ? `${Pe}@${_} ` : pe
    ), mt(!1);
  }, Ut = (r) => {
    ft((_) => ({
      ..._,
      [r]: !_[r]
    }));
  }, Vt = () => {
    st?.(g === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, St = m ? m.displayName : "分镜导演", Pt = D.mcpServers[0], d = q?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), T = Ee === "orca_linked_group" ? `${We} 位真实 Bot 已连接 · 默认负责人：${St}` : `本地协作模式 · 默认负责人：${St}（连接 Orca 后可切换真实团队）`, I = new Set(H), z = [...R].reverse().find((r) => !I.has(r.auditId)), re = i.length > 0 || n.length > 0, le = F.length > 0 || f.length > 0 || !!(we && we.length > 0) || !!(z && xe), S = `$${J.toFixed(2)}/$${Zn(
    u.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: qe,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Ee,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: it,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${We > 0 && L ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": We > 0 && L ? "green" : "muted",
                    title: T,
                    "aria-label": T
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: d, children: d }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Ye,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${St}）`,
                    onClick: () => {
                      const r = !Ye;
                      rt(), Le(r);
                    },
                    children: [
                      Te.length,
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
                    className: `ovs-header-icon-btn ${Ve ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Ve,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !Ve;
                      rt(), ye(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${ot ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": ot,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !ot;
                      rt(), _e(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              Ye && /* @__PURE__ */ e.jsxs(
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
                        St,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Ee === "orca_linked_group" ? `${We} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Te.map((r) => {
                      const _ = r.botId === m?.botId, pe = L && r.origin === "orca_real_bot" && r.linkState === "linked_ready" && !r.paused, Ce = pe ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${_ ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(_),
                          "data-online-dot": pe ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${Ce}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : pe ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${_ ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${r.botId}`,
                                title: _ ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${r.displayName}）`,
                                "aria-label": `设 ${r.displayName} 为默认负责人`,
                                "aria-pressed": _,
                                onClick: () => {
                                  U?.(r.botId), Le(!1);
                                },
                                children: _ ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        r.botId
                      );
                    })
                  ]
                }
              ),
              Ve && /* @__PURE__ */ e.jsxs(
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
                          ye(!1), X?.();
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
                          ye(!1), Z?.();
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
                          ye(!1), P?.();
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
                          ye(!1), ne?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    Pt && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Pt.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: Pt.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              ot && /* @__PURE__ */ e.jsxs(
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
                          _e(!1), ie("brand-15s-flagship");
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
                          _e(!1), ie("tech-unboxing-15s");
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
                          _e(!1), ie("mood-color-demo");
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
                          _e(!1), lt(), Be((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          S,
                          "）"
                        ]
                      }
                    ),
                    Ae && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          _e(!1), Ae();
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
        Fe,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            onClick: rt,
            children: [
              K && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: K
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
              b && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: b
                }
              ),
              !le && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Fe,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Wn.map((r) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      be ? be({ content: r }) : Oe(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              F.map((r) => {
                const _ = r.turnTrace, pe = w?.[r.messageId], Ce = !!nt[r.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${r.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${r.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: r.senderName }),
                        _ && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${_.state}`,
                            "data-testid": `turn-state-pill-${r.messageId}`,
                            children: Un[_.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: r.content }),
                      pe && /* @__PURE__ */ e.jsxs("div", { role: "error" in pe ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in pe ? `未能派单到 Orca：${pe.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${pe.messageId}`,
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: ne, children: "error" in pe ? "在 Orca 中打开" : "在 Orca 中打开查看" })
                      ] }),
                      r.attachments && r.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: r.attachments.map((et) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        et.displayName
                      ] }, et.attachmentId)) }),
                      _?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${r.messageId}`,
                          children: [
                            "💭 ",
                            _.thinkingSummary
                          ]
                        }
                      ),
                      _ && _.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": Ce,
                            onClick: () => Ut(r.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                _.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: Ce ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        Ce && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${r.messageId}`,
                            children: _.toolCalls.map((et) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: et.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(et.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                et.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                et.outputSummary
                              ] })
                            ] }, et.callId))
                          }
                        )
                      ] }),
                      _?.artifactLinks && _.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${r.messageId}`,
                          children: _.artifactLinks.map((et) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            et.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            et.labelZh
                          ] }, et.artifactId))
                        }
                      ),
                      _ && (_.state === "working" || _.state === "thinking" || _.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${r.messageId}`,
                          onClick: () => p?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
                );
              }),
              we && we.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        we.reduce((r, _) => r + _.estimatedCostUsd, 0).toFixed(2),
                        we.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: we.map((r, _) => {
                      const pe = r.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${_ + 1}`,
                          "data-channel": r.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              _ + 1,
                              " 镜 ·",
                              " ",
                              r.shotSemanticClass === "title_typography" ? "标题字卡" : r.shotSemanticClass === "infographic_motion" ? "数据动效" : r.shotSemanticClass === "brand_endcard" ? "品牌落版" : r.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: pe ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: pe ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((Ce) => Rt(Ce)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        r.shotId
                      );
                    }) })
                  ]
                }
              ),
              f.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: f.map((r) => {
                const _ = r.conflictId ? N.find(
                  (Ce) => Ce.conflictId === r.conflictId
                ) ?? null : null, pe = (r.planId && v?.planId === r.planId, v);
                return /* @__PURE__ */ e.jsx(
                  fs,
                  {
                    locale: t,
                    card: r,
                    activePlan: pe,
                    conflictSession: _,
                    autoApprovePolicy: M,
                    conflictAuditLog: R,
                    rolledBackAuditIds: H,
                    activeCompareCandidateId: c,
                    onSelectOption: (Ce, et, gt) => Ie?.(Ce, et, gt),
                    onFreeformReply: (Ce, et) => G?.(Ce, et),
                    onToggleSplitComparePatch: me,
                    onToggleAutoApprovePolicy: Y,
                    onRollbackConflictAudit: xe
                  },
                  r.decisionId
                );
              }) }),
              z && xe && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      z.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      z.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => xe(z.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              le && re && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + n.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((r) => {
                    const _ = Vn(r.authorBotId), pe = l === r.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${r.patchId}`,
                        style: { borderLeftColor: _.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${_.colorHex}26`,
                                  color: _.colorHex,
                                  borderColor: `${_.colorHex}66`
                                },
                                children: _.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: r.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${r.patchId}`,
                                onClick: () => at(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${pe ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => Ze(r.patchId),
                                children: pe ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => Xe(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => je(r.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      r.patchId
                    );
                  }),
                  n.slice(0, 3).map((r) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${r.takeId}`,
                      style: {
                        borderLeftColor: Ot["director-bot"].colorHex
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
                              children: Ot["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: r.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${r.takeId}`,
                            onClick: () => ge(r.clipId, r.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    r.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: Qe,
            className: `ovs-composer-dock${se ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: At,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), ae(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && ae(!1);
            },
            onDrop: De,
            children: [
              Ke && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        u.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        S
                      ] })
                    ] }),
                    ct && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((r) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${u.runCostCapUsd === r.run ? "aio-btn-active" : ""}`,
                          onClick: () => ct(r.run, r.proj),
                          children: r.label
                        },
                        r.label
                      )),
                      Ae && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Ae,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    x.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: x.slice(-6).map((r) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Rt(r.stepId),
                        " ·",
                        " ",
                        Rt(r.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (r.actualCostUsd ?? r.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, r.entryId)) })
                  ]
                }
              ),
              !te && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: y,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    V(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              He && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                He
              ] }),
              Se && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Te.map((r) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${r.botId}`,
                      onClick: () => Wt(r),
                      children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "@",
                          r.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { children: r.specialtySummary })
                      ]
                    },
                    r.botId
                  ))
                }
              ),
              fe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: D.slashCommands.map((r) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        ze(`${r.command} `), ke(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: r.command }),
                          /* @__PURE__ */ e.jsx("span", { children: r.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: r.available ? r.descriptionZh : r.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    r.command
                  ))
                }
              ),
              ee && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: D.installedSkills.map((r) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${r.skillId}`,
                      onClick: () => {
                        ze(r.triggerPromptZh), Je(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: r.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: r.descriptionZh })
                      ]
                    },
                    r.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                $e.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: $e.map((r) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${r.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            r.kind === "image" ? "🖼️" : r.kind === "video" ? "🎞️" : r.kind === "audio" ? "🎵" : "📄",
                            " ",
                            r.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${r.displayName}`,
                              onClick: () => Ge(
                                (_) => _.filter(
                                  (pe) => pe.attachmentId !== r.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      r.attachmentId
                    ))
                  }
                ),
                j.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      j.length,
                      "）：",
                      j[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: pt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${St}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Pe,
                    onChange: (r) => {
                      h(r.target.value), wt(r.target);
                    },
                    onKeyDown: sa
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
                            className: "ovs-composer-icon-btn",
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              lt(), te ? k(te) : y.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Se ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const r = !Se;
                              lt(), mt(r);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${fe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const r = !fe;
                              lt(), ke(r);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${ee ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const r = !ee;
                              lt(), Je(r);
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
                            onClick: Vt,
                            children: g === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Ke ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Ke,
                            title: `点击展开费用账本（单次上限 $${u.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const r = !Ke;
                              lt(), Be(r);
                            },
                            children: S
                          }
                        ),
                        dt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => p?.(dt.messageId),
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
                              onClick: () => ut(!0),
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
function Yt(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function Za(t, a, s, i, n, l, c, b, g) {
  const u = Yt(t) ? t.mediaRef.uri : void 0, x = t?.mediaRef.kind === "image", v = u ? c?.[u] : void 0, [f, N] = o.useState(), M = v ?? (f?.uri === u && f?.projectFilePath === g ? f?.url : void 0), [R, H] = o.useState(), B = o.useRef(null), q = t ? Re(t.sourceRange.startTime) + Math.min(Math.max(0, Re(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, E = o.useRef({ sourceTime: q, playing: s, muted: i });
  return E.current = { sourceTime: q, playing: s, muted: i }, o.useEffect(() => {
    if (!u || v || !b) return;
    let L = !0;
    return b(u).then(($) => {
      L && N({ uri: u, url: $, projectFilePath: g });
    }).catch(() => {
    }), () => {
      L = !1;
    };
  }, [u, v, b, g]), o.useEffect(() => {
    if (!M || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(M)) return;
    const L = document.createElement("canvas");
    L.width = n, L.height = l;
    const $ = L.getContext("2d", { willReadFrequently: !0 });
    if (!$) return;
    const O = (j, W, oe) => {
      if (!W || !oe) return;
      const A = Math.min(n / W, l / oe);
      $.fillStyle = "#000", $.fillRect(0, 0, n, l), $.drawImage(j, (n - W * A) / 2, (l - oe * A) / 2, W * A, oe * A), H({ url: M, frame: $.getImageData(0, 0, n, l) });
    };
    if (x) {
      const j = new Image();
      return j.crossOrigin = "anonymous", j.onload = () => O(j, j.naturalWidth, j.naturalHeight), j.src = M, () => {
        j.onload = null, j.removeAttribute("src");
      };
    }
    const F = document.createElement("video");
    B.current = F, F.playsInline = !0, F.crossOrigin = "anonymous", F.preload = "auto";
    let Q;
    const K = () => {
      !F.seeking && F.readyState >= 2 && O(F, F.videoWidth, F.videoHeight);
    }, w = () => {
      B.current === F && (K(), Q = F.requestVideoFrameCallback(w));
    };
    return F.onloadedmetadata = () => Ga(F, E.current, !0), F.onloadeddata = K, F.onseeked = K, F.requestVideoFrameCallback ? Q = F.requestVideoFrameCallback(w) : F.ontimeupdate = K, F.src = M, () => {
      B.current = null, Q !== void 0 && F.cancelVideoFrameCallback(Q), F.pause(), F.onloadedmetadata = F.onloadeddata = F.onseeked = F.ontimeupdate = null, F.removeAttribute("src"), F.load();
    };
  }, [M, x, n, l]), o.useEffect(() => {
    B.current && Ga(B.current, E.current);
  }, [M, t?.id, q, s, i]), R?.url === M ? R?.frame : void 0;
}
function Ga(t, { sourceTime: a, playing: s, muted: i }, n = !1) {
  if (t.muted = i, s || t.pause(), !t.readyState) return;
  const l = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(l) && Math.abs(t.currentTime - l) > (s && !n ? 0.15 : 2e-3) && (t.currentTime = l), s && t.paused && t.play().catch(() => {
  });
}
const ka = 0.25, Ca = 4, pa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ka = [0.5, 1, 1.5, 2, 3], ht = 480, bt = 270;
function qa(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(ka, Math.min(Ca, t));
  return Math.round(a * 100) / 100;
}
function Xa(t, a) {
  if (a === "in")
    return pa.find((i) => i > t + 1e-4) ?? Ca;
  for (let s = pa.length - 1; s >= 0; s -= 1) {
    const i = pa[s];
    if (i < t - 1e-4)
      return i;
  }
  return ka;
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
function ha(t, a) {
  const s = Qt(t.rate), i = Qt(a);
  return s.num === i.num && s.den === i.den ? t.value : ts(t, a, "nearest").value;
}
function Kn(t, a, s) {
  const i = Number.isFinite(s) && s > 0 ? s : 24, n = Math.max(0, ha(a, i)), l = t.filter((u) => u.kind === "subtitle");
  if (l.length === 0) return [];
  const c = l.some((u) => u.solo), b = l.filter(
    (u) => !u.muted && (!c || u.solo)
  ), g = [];
  for (const u of b)
    for (const x of u.clips)
      if (x.enabled)
        for (const v of x.subtitleCues) {
          if (!v.text || v.text.trim().length === 0) continue;
          const f = Math.max(0, ha(v.range.startTime, i)), N = Math.max(1, ha(v.range.duration, i)), M = f + N;
          f <= n && n < M && g.push(v);
        }
  return g;
}
function qn(t, a, s) {
  const i = Math.max(0, Re(s));
  let n = null;
  for (const N of t.tracks)
    if (!(N.kind !== "video" || N.muted)) {
      for (const M of N.clips) {
        if (!M.enabled) continue;
        const R = Re(M.timelineStart), H = R + Math.max(0.04, Re(M.sourceRange.duration));
        if (i >= R - 1e-4 && i <= H + 1e-4) {
          if (M.transitionIn || M.transitionOut) {
            n = M;
            break;
          }
          n || (n = M);
        }
      }
      if (n && (n.transitionIn || n.transitionOut))
        break;
    }
  if (n || (n = a), !n || !n.transitionIn && !n.transitionOut)
    return null;
  const l = Re(n.timelineStart), c = Math.max(0.04, Re(n.sourceRange.duration)), b = l + c;
  if (i < l - 1e-4 || i > b + 1e-4)
    return null;
  const g = t.tracks.find(
    (N) => N.clips.some((M) => M.id === n.id)
  ), u = g ? [...g.clips].sort(
    (N, M) => Re(N.timelineStart) - Re(M.timelineStart)
  ) : [], x = u.findIndex((N) => N.id === n.id), v = x > 0 ? u[x - 1] ?? null : null, f = x >= 0 && x < u.length - 1 ? u[x + 1] ?? null : null;
  if (n.transitionIn) {
    const N = n.transitionIn, M = Math.max(0.04, Math.min(N.durationSec, c * 0.5)), R = i - l;
    if (R >= -1e-4 && R <= M + 1e-4) {
      const H = Math.max(0.02, Math.min(0.98, R / M)), B = _a(N.presetId);
      return {
        edge: "in",
        clipId: n.id,
        transition: N,
        progress: H,
        displayNameZh: B.displayNameZh,
        displayNameEn: B.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: H,
          easing: N.easing,
          smoothness: N.params?.smoothness,
          strength: N.params?.strength,
          squaresX: N.params?.squaresX,
          squaresY: N.params?.squaresY,
          fromSeed: v?.id,
          toSeed: n.id,
          fadeFromBlack: v === null
        }
      };
    }
  }
  if (n.transitionOut) {
    const N = n.transitionOut, M = Math.max(0.04, Math.min(N.durationSec, c * 0.5)), R = b - M;
    if (i >= R - 1e-4 && i <= b + 1e-4) {
      const H = Math.max(0.02, Math.min(0.98, (i - R) / M)), B = _a(N.presetId);
      return {
        edge: "out",
        clipId: n.id,
        transition: N,
        progress: H,
        displayNameZh: B.displayNameZh,
        displayNameEn: B.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: H,
          easing: N.easing,
          smoothness: N.params?.smoothness,
          strength: N.params?.strength,
          squaresX: N.params?.squaresX,
          squaresY: N.params?.squaresY,
          fromSeed: n.id,
          toSeed: f?.id,
          fadeToBlack: f === null
        }
      };
    }
  }
  return null;
}
function Ya(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, i = tn.safeParse(s.templateId);
  if (!i.success) return null;
  const n = rs(i.data), l = an.safeParse({
    ...n.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: i.data,
    nameZh: n.nameZh,
    nameEn: n.nameEn,
    params: l.success ? l.data : n.defaultParams
  };
}
function Xn(t, a, s, i) {
  const n = Math.max(0, Re(s));
  let l = null, c = null;
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted)) {
      for (const x of u.clips) {
        if (!x.enabled) continue;
        const v = Re(x.timelineStart), f = Math.max(0.04, Re(x.sourceRange.duration)), N = v + f;
        if (n >= v - 1e-4 && n <= N + 1e-4) {
          const M = Ya(x);
          if (M) {
            l = x, c = M;
            break;
          }
        }
      }
      if (l && c)
        break;
    }
  if (l && c) {
    const u = Re(l.timelineStart), x = Math.max(0, n - u), v = Math.min(c.params.durationSec, x);
    return {
      ...c,
      clipId: l.id,
      mode: i ? "playback" : "scrub",
      localTimeSec: v
    };
  }
  if (i)
    return null;
  const b = Ya(a);
  if (!a || !b)
    return null;
  const g = Math.min(
    b.params.durationSec,
    Math.max(0.35, b.params.durationSec * 0.35)
  );
  return {
    ...b,
    clipId: a.id,
    mode: "audition",
    localTimeSec: g
  };
}
function Ja(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, i = Rs.safeParse(s.templateId);
  if (!i.success) return null;
  const n = ls(i.data), l = Os.safeParse({
    ...n.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: i.data,
    titleZh: n.title,
    titleEn: n.titleEn,
    params: l.success ? l.data : n.defaultParams
  };
}
function Yn(t, a, s, i) {
  const n = Math.max(0, Re(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled || !b.mathExplainer) continue;
        const g = Re(b.timelineStart), u = Math.max(0.04, Re(b.sourceRange.duration));
        if (n >= g - 1e-4 && n <= g + u + 1e-4) {
          const x = ea(b.mathExplainer.templateId);
          return {
            clipId: b.id,
            scene: b.mathExplainer,
            titleZh: x.title,
            titleEn: x.titleEn,
            mode: i ? "playback" : "scrub",
            localTimeSec: Math.min(
              b.mathExplainer.durationSec,
              Math.max(0, n - g)
            )
          };
        }
      }
  if (i || !a?.mathExplainer) return null;
  const l = ea(a.mathExplainer.templateId);
  return {
    clipId: a.id,
    scene: a.mathExplainer,
    titleZh: l.title,
    titleEn: l.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.mathExplainer.durationSec,
      Math.max(0.45, a.mathExplainer.durationSec * 0.45)
    )
  };
}
function Jn(t, a, s, i) {
  const n = Math.max(0, Re(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled || !b.motion3D) continue;
        const g = Re(b.timelineStart), u = Math.max(0.04, Re(b.sourceRange.duration));
        if (n >= g - 1e-4 && n <= g + u + 1e-4) {
          const x = ta(b.motion3D.presetId);
          return {
            clipId: b.id,
            scene: b.motion3D,
            titleZh: x.title,
            titleEn: x.titleEn,
            mode: i ? "playback" : "scrub",
            localTimeSec: Math.min(b.motion3D.durationSec, Math.max(0, n - g))
          };
        }
      }
  if (i || !a?.motion3D) return null;
  const l = ta(a.motion3D.presetId);
  return {
    clipId: a.id,
    scene: a.motion3D,
    titleZh: l.title,
    titleEn: l.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.motion3D.durationSec,
      Math.max(0.4, a.motion3D.durationSec * 0.4)
    )
  };
}
function Qn(t, a, s, i) {
  const n = Math.max(0, Re(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled) continue;
        const g = Re(b.timelineStart), u = Math.max(0.04, Re(b.sourceRange.duration));
        if (n >= g - 1e-4 && n <= g + u + 1e-4) {
          const x = Ja(b);
          if (x)
            return {
              clipId: b.id,
              ...x,
              mode: i ? "playback" : "scrub",
              localTimeSec: Math.min(x.params.durationSec, Math.max(0, n - g))
            };
        }
      }
  if (i) return null;
  const l = Ja(a);
  return !a || !l ? null : {
    clipId: a.id,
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
  project: a,
  activeClip: s,
  activeGraph: i,
  playbackUrls: n,
  resolveMediaPlaybackUrl: l,
  projectFilePath: c,
  luts: b,
  playhead: g,
  isPlaying: u,
  canUndo: x,
  canRedo: v,
  cursorsHidden: f,
  splitCompareOpen: N,
  splitPositionPct: M,
  comparePatch: R,
  isExpanded: H = !1,
  onToggleExpand: B,
  onTogglePlay: q,
  onUndo: E,
  onRedo: L,
  onToggleCursorsHidden: $,
  onToggleSplitCompare: O,
  onChangeSplitPosition: F
}) {
  const [Q, K] = o.useState("16:9"), [w, j] = o.useState(!1), [W, oe] = o.useState("fit"), [A, U] = o.useState(1), [P, X] = o.useState({
    x: 0,
    y: 0
  }), [Z, ne] = o.useState(!1), [te, ve] = o.useState({ width: 0, height: 0 }), be = o.useRef(null), p = o.useRef(null), de = o.useRef(null), ie = o.useRef(null), Oe = o.useRef(null), at = o.useRef(null), Xe = o.useRef(null), je = o.useRef(null), Ze = o.useRef(null), ge = o.useRef(null), [st, ct] = o.useState(!1);
  o.useEffect(() => {
    const y = be.current;
    if (!y) return;
    (() => {
      const ue = y.getBoundingClientRect();
      if (ue.width > 0 && ue.height > 0) {
        const Te = Math.floor(ue.width), We = Math.floor(ue.height);
        ve(
          (Ee) => Ee.width === Te && Ee.height === We ? Ee : { width: Te, height: We }
        );
      }
    })();
    let he = null;
    return typeof ResizeObserver < "u" && (he = new ResizeObserver((ue) => {
      const Te = ue[0];
      if (!Te) return;
      const We = Math.floor(Te.contentRect.width), Ee = Math.floor(Te.contentRect.height);
      We > 0 && Ee > 0 && ve(
        (Fe) => Fe.width === We && Fe.height === Ee ? Fe : { width: We, height: Ee }
      );
    }), he.observe(y)), () => {
      he?.disconnect();
    };
  }, []);
  const Ie = o.useMemo(() => {
    if (te.width <= 0 || te.height <= 0) return null;
    const y = Gn(Q), J = Math.max(1, te.width - 4), he = Math.max(1, te.height - 4), ue = Math.max(1, Math.floor(Math.min(J, he * y))), Te = Math.max(1, Math.floor(ue / y));
    return { width: ue, height: Te };
  }, [te.width, te.height, Q]), G = W === "fit" ? 1 : A, me = W === "custom" && A > 1, Y = o.useMemo(() => {
    if (!me) return { maxX: 0, maxY: 0 };
    const y = Ie?.width ?? ht, J = Ie?.height ?? bt, he = te.width > 0 ? te.width : y, ue = te.height > 0 ? te.height : J;
    return {
      maxX: Math.max(0, Math.round((y * A - he) / 2)),
      maxY: Math.max(0, Math.round((J * A - ue) / 2))
    };
  }, [me, Ie, te.width, te.height, A]), xe = o.useCallback(
    (y, J) => ({
      x: Math.max(-Y.maxX, Math.min(Y.maxX, Math.round(y))),
      y: Math.max(-Y.maxY, Math.min(Y.maxY, Math.round(J)))
    }),
    [Y.maxX, Y.maxY]
  ), we = o.useMemo(
    () => me ? xe(P.x, P.y) : { x: 0, y: 0 },
    [me, xe, P.x, P.y]
  ), Ae = o.useCallback(() => {
    oe("fit"), U(1), X({ x: 0, y: 0 });
  }, []), Pe = o.useCallback((y) => {
    const J = qa(y);
    oe("custom"), U(J), J <= 1 && X({ x: 0, y: 0 });
  }, []);
  o.useEffect(() => {
    const y = be.current;
    if (!y) return;
    const J = (he) => {
      if (!(he.ctrlKey || he.metaKey)) return;
      he.preventDefault();
      const ue = he.deltaY < 0 ? 1.2 : 1 / 1.2;
      oe("custom"), U((Te) => {
        const We = qa(Te * ue);
        return We <= 1 && X({ x: 0, y: 0 }), We;
      });
    };
    return y.addEventListener("wheel", J, { passive: !1 }), () => {
      y.removeEventListener("wheel", J);
    };
  }, []), o.useEffect(() => () => {
    je.current?.(), je.current = null;
  }, []);
  const ze = o.useMemo(() => aa(b), [b]), Ve = o.useMemo(
    () => Kn(
      a.tracks,
      g,
      a.settings.fps
    ),
    [a.tracks, g, a.settings.fps]
  ), ye = o.useMemo(
    () => qn(a, s, g),
    [a, s, g]
  ), ot = Re(g), _e = (y) => y ? a.tracks.flatMap((J) => J.clips).find((J) => J.id === y && J.enabled) : void 0, Ye = a.tracks.filter((y) => y.kind === "video" && !y.muted).flatMap((y) => y.clips).find((y) => {
    const J = ot - Re(y.timelineStart);
    return y.enabled && J >= 0 && J < Re(y.sourceRange.duration);
  }), Le = !u && Yt(s) ? s : Yt(Ye) || u && Yt(s) ? Ye : s, Ke = ye?.edge === "in" ? _e(ye.blendOptions.fromSeed) : _e(ye?.blendOptions.toSeed), Be = Za(
    Le,
    Le ? ot - Re(Le.timelineStart) : 0,
    u,
    !1,
    ht,
    bt,
    n,
    l,
    c
  ), $e = ye?.transition.durationSec ?? 0, Ge = Ke ? Re(Ke.sourceRange.duration) : 0, He = (ye?.edge === "in" ? Ge - $e : 0) + $e * (ye?.progress ?? 0), C = Za(
    Ke?.id !== Le?.id ? Ke : null,
    He,
    !1,
    !0,
    ht,
    bt,
    n,
    l,
    c
  ), se = o.useMemo(
    () => Xn(
      a,
      s,
      g,
      u
    ),
    [a, s, g, u]
  ), ae = o.useMemo(
    () => Jn(a, s, g, u),
    [a, s, g, u]
  ), fe = o.useMemo(
    () => Yn(
      a,
      s,
      g,
      u
    ),
    [a, s, g, u]
  ), ke = o.useMemo(
    () => Qn(
      a,
      s,
      g,
      u
    ),
    [a, s, g, u]
  ), ee = o.useMemo(() => {
    if (!N || !i)
      return null;
    const y = R ?? {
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
      const J = Ds(a, {
        ...y,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: J.nodeGraphs.find((ue) => ue.id === i.id) ?? J.nodeGraphs[0] ?? i,
        luts: aa(J.luts),
        label: y.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: ze,
        label: y.summaryZh ?? "Bot 新方案"
      };
    }
  }, [N, i, R, a, ze]);
  o.useEffect(() => {
    let y = !1;
    const J = Pa(), he = Pa();
    return at.current = J, Xe.current = he, Promise.all([
      J.initialize(de.current),
      he.initialize(Oe.current)
    ]).then(() => {
      y || ct(!0);
    }), () => {
      y = !0, J.dispose(), he.dispose(), at.current = null, Xe.current = null;
    };
  }, []), o.useEffect(() => {
    const y = a.nodeGraphs.find((ue) => ue.id === Le?.nodeGraphId) ?? i;
    if (!st || !y || !Aa(y)?.ok) return;
    const he = {
      ...Le && Be ? { [Le.id]: Be } : {},
      ...Ke && C ? { [Ke.id]: C } : {}
    };
    za({
      graph: y,
      luts: ze,
      activeClip: Le ?? null,
      playhead: g,
      width: ht,
      height: bt,
      renderer: at.current ?? void 0,
      transitionBlend: ye?.blendOptions ?? null,
      decodedFrames: he
    }), N && ee && Oe.current && (Xe.current?.attachFallbackCanvas(Oe.current), Aa(ee.graph)?.ok && za({
      graph: ee.graph,
      luts: ee.luts,
      activeClip: Le ?? null,
      playhead: g,
      width: ht,
      height: bt,
      renderer: Xe.current ?? void 0,
      transitionBlend: ye?.blendOptions ?? null,
      decodedFrames: he
    }));
  }, [
    st,
    i,
    ze,
    Le,
    a.nodeGraphs,
    Be,
    Ke,
    C,
    g,
    N,
    ee,
    ye
  ]), o.useEffect(() => {
    const y = ie.current;
    if (!y) return;
    const J = y.getContext("2d");
    if (!J) return;
    if (fe) {
      const ue = sn({
        scene: fe.scene,
        timeSec: fe.localTimeSec,
        width: ht,
        height: bt
      });
      Gt(J, ue);
      return;
    }
    if (ae) {
      const ue = nn({
        scene: ae.scene,
        timeSec: ae.localTimeSec,
        width: ht,
        height: bt
      });
      Gt(J, ue);
      return;
    }
    if (ke) {
      const ue = on({
        templateId: ke.templateId,
        timeSec: ke.localTimeSec,
        params: ke.params,
        width: ht,
        height: bt
      });
      Gt(J, ue);
      return;
    }
    if (!se) {
      J.clearRect(0, 0, ht, bt);
      return;
    }
    const he = rn({
      templateId: se.templateId,
      timeSec: se.localTimeSec,
      params: se.params,
      width: ht,
      height: bt
    });
    Gt(J, he);
  }, [fe, ae, ke, se]);
  const Je = (y) => {
    const J = p.current;
    if (!J) return;
    const he = J.getBoundingClientRect();
    if (he.width <= 0) return;
    const ue = Math.round(
      Math.max(0, Math.min(100, (y - he.left) / he.width * 100))
    );
    F(ue);
  }, Se = (y) => {
    if (y.stopPropagation(), y.preventDefault(), ge.current = y.pointerId, j(!0), typeof y.currentTarget.setPointerCapture == "function")
      try {
        y.currentTarget.setPointerCapture(y.pointerId);
      } catch {
      }
    Je(y.clientX);
  }, mt = (y) => {
    w && (ge.current !== null && typeof y.pointerId == "number" && y.pointerId !== ge.current || (y.stopPropagation(), Je(y.clientX)));
  }, nt = (y) => {
    if (w && !(ge.current !== null && typeof y.pointerId == "number" && y.pointerId !== ge.current) && (y.stopPropagation(), ge.current = null, j(!1), typeof y.currentTarget.releasePointerCapture == "function"))
      try {
        y.currentTarget.releasePointerCapture(y.pointerId);
      } catch {
      }
  }, ft = (y) => {
    if (!me || typeof y.button == "number" && y.button !== 0 || y.target instanceof Element && y.target.closest('[data-testid="split-compare-divider"]'))
      return;
    y.preventDefault(), je.current?.(), je.current = null;
    const J = y.currentTarget, he = y.pointerId;
    if (Ze.current = he, typeof J.setPointerCapture == "function")
      try {
        J.setPointerCapture(he);
      } catch {
      }
    const ue = y.clientX, Te = y.clientY, We = we.x, Ee = we.y, Fe = (dt) => {
      const rt = dt;
      if (Ze.current !== null && typeof rt.pointerId == "number" && rt.pointerId !== Ze.current || !Number.isFinite(rt.clientX) || !Number.isFinite(rt.clientY))
        return;
      const lt = rt.clientX - ue, kt = rt.clientY - Te;
      X(xe(We + lt, Ee + kt));
    }, m = () => {
      if (Ze.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Fe), window.removeEventListener("pointerup", D), window.removeEventListener("pointercancel", D), window.removeEventListener("blur", D)), typeof J.releasePointerCapture == "function")
        try {
          J.releasePointerCapture(he);
        } catch {
        }
    }, D = (dt) => {
      dt.type !== "blur" && Ze.current !== null && typeof dt.pointerId == "number" && dt.pointerId !== Ze.current || (je.current = null, m(), ne(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Fe), window.addEventListener("pointerup", D), window.addEventListener("pointercancel", D), window.addEventListener("blur", D)), je.current = m, ne(!0);
  }, qe = Math.max(0, Math.min(100, M)), it = W === "custom" && Ka.some((y) => Math.abs(y - A) < 1e-4), Qe = W === "fit" ? "fit" : String(A), pt = {
    ...Ie ? {
      width: `${Ie.width}px`,
      height: `${Ie.height}px`
    } : {},
    ...W === "custom" ? {
      transform: `translate3d(${we.x}px, ${we.y}px, 0) scale(${G})`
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
                  disabled: W === "custom" && A <= ka,
                  onClick: () => Pe(Xa(G, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Qe,
                  onChange: (y) => {
                    const J = y.target.value;
                    J === "fit" ? Ae() : Pe(Number(J));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    W === "custom" && !it && /* @__PURE__ */ e.jsxs("option", { value: String(A), children: [
                      Math.round(A * 100),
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
                  disabled: W === "custom" && A >= Ca,
                  onClick: () => Pe(Xa(G, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${W === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Ae,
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
                "aria-pressed": !f,
                onClick: $,
                children: f ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${H ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": H,
                title: H ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => B?.(),
                children: H ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: be,
              className: `aio-viewport-stage-box ${me ? "aio-viewport-pannable" : ""} ${Z ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: p,
                  className: `aio-viewport-frame aio-aspect-${Q.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": W,
                  "data-preview-zoom-scale": G.toFixed(2),
                  "data-preview-pan-x": String(we.x),
                  "data-preview-pan-y": String(we.y),
                  style: pt,
                  onPointerDown: ft,
                  onDoubleClick: (y) => {
                    y.target instanceof Element && y.target.closest('[data-testid="split-compare-divider"]') || Ae();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: de,
                        width: ht,
                        height: bt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-decoded-media": Be ? "true" : void 0,
                        "data-active-transition-preset": ye?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ie,
                        width: ht,
                        height: bt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": se?.templateId ?? "",
                        "data-motion-window-mode": se?.mode ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    ye && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${ye.displayNameZh} ${Math.round(ye.progress * 100)}%` : `Transition · ${ye.displayNameEn} ${Math.round(ye.progress * 100)}%`
                      }
                    ),
                    !ye && fe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${fe.titleZh}` : `Math Motion · ${fe.titleEn}`
                      }
                    ),
                    !ye && !fe && ae && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${ae.titleZh}` : `3D · ${ae.titleEn}`
                      }
                    ),
                    !ye && !fe && !ae && ke && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${ke.titleZh}` : `Motion Canvas · ${ke.titleEn}`
                      }
                    ),
                    !ye && !fe && !ae && !ke && se && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${se.nameZh}` : `Motion · ${se.nameEn}`
                      }
                    ),
                    Ve.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: Ve.map((y) => /* @__PURE__ */ e.jsx(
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
                              style: { clipPath: `inset(0 0 0 ${qe}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: Oe,
                                  width: ht,
                                  height: bt,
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
                              "aria-valuenow": qe,
                              tabIndex: 0,
                              style: { left: `${qe}%` },
                              onMouseDown: (y) => y.stopPropagation(),
                              onDoubleClick: (y) => y.stopPropagation(),
                              onPointerDown: Se,
                              onPointerMove: mt,
                              onPointerUp: nt,
                              onPointerCancel: nt,
                              onKeyDown: (y) => {
                                y.key === "ArrowLeft" ? (y.preventDefault(), F(Math.max(0, qe - 5))) : y.key === "ArrowRight" && (y.preventDefault(), F(Math.min(100, qe + 5)));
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
                value: qe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (y) => F(Number(y.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              qe,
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
                onClick: q,
                children: u ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Jt(g) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((y) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${Q === y ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${y}`,
              onClick: () => K(y),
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
  locale: a,
  open: s,
  project: i,
  activeClip: n,
  activeGraph: l,
  luts: c,
  onToggleOpen: b,
  onUpdateColorGrade: g,
  onUpdateLut3d: u,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: v,
  onApplyMotionTemplate: f,
  onSetClipTransition: N,
  onApplyCommercialMotion: M,
  onClearCommercialMotion: R,
  onApplyMotion3D: H,
  onClearMotion3D: B,
  onApplyProgrammaticMotion: q,
  onClearProgrammaticMotion: E,
  manimProbe: L = null,
  onApplyMathExplainer: $,
  onClearMathExplainer: O,
  onUpdateSubtitleCue: F
}) {
  const [Q, K] = o.useState(
    Ha[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [w, j] = o.useState("in"), [W, oe] = o.useState("circleopen"), [A, U] = o.useState(0.6), [P, X] = o.useState("kinetic_title"), [Z, ne] = o.useState(
    da[0].defaultParams.title
  ), [te, ve] = o.useState(
    da[0].defaultParams.subtitle
  ), [be, p] = o.useState(320), [de, ie] = o.useState("#38BDF8"), Oe = Ra[0], [at, Xe] = o.useState(Oe.id), [je, Ze] = o.useState(
    Oe.defaultScene.headline
  ), [ge, st] = o.useState(
    Oe.defaultScene.subtitle
  ), [ct, Ie] = o.useState(
    Oe.defaultScene.accentColor
  ), [G, me] = o.useState(
    Oe.defaultScene.cameraOrbitDeg
  ), [Y, xe] = o.useState(
    Oe.defaultPostprocessing
  ), we = Oa[0], [Ae, Pe] = o.useState(we.id), [ze, Ve] = o.useState(
    we.defaultParams.title
  ), [ye, ot] = o.useState(
    we.defaultParams.subtitle
  ), [_e, Ye] = o.useState(we.defaultParams.bpm), [Le, Ke] = o.useState(
    we.defaultParams.accentColor
  ), Be = Ta[0], [$e, Ge] = o.useState(Be.id), [He, C] = o.useState(
    Be.defaultScene.title
  ), [se, ae] = o.useState(
    Be.defaultScene.subtitle
  ), [fe, ke] = o.useState(
    Be.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [ee, Je] = o.useState(
    Be.defaultScene.accentColor
  ), Se = (m) => {
    Ge(m);
    const D = ea(m);
    C(D.defaultScene.title), ae(D.defaultScene.subtitle), ke(
      D.defaultScene.equations[0] ?? D.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Je(D.defaultScene.accentColor);
  }, mt = (m) => {
    Xe(m);
    const D = ta(m);
    Ze(D.defaultScene.headline), st(D.defaultScene.subtitle), Ie(D.defaultScene.accentColor), me(D.defaultScene.cameraOrbitDeg), xe(D.defaultPostprocessing);
  }, nt = (m) => {
    Pe(m);
    const D = ls(m);
    Ve(D.defaultParams.title), ot(D.defaultParams.subtitle), Ye(D.defaultParams.bpm), Ke(D.defaultParams.accentColor);
  }, ft = (m) => {
    X(m);
    const D = rs(m);
    ne(D.defaultParams.title), ve(D.defaultParams.subtitle), p(D.defaultParams.kpiValue), ie(D.defaultParams.accentColor);
  }, qe = l?.nodes.find((m) => m.kind === "color_grade"), it = l?.nodes.find((m) => m.kind === "lut_3d"), Qe = qe && qe.kind === "color_grade" ? qe.params : As, pt = aa(c), y = i.audioMixSpec, J = y && y.targetLufs <= -15 ? -16 : -14, he = y?.ducking.enabled ?? !0, ue = y?.ducking.attenuationDb ?? -8, Te = i.tracks.find((m) => m.kind === "subtitle"), We = Te?.clips[0] ?? null, Ee = We?.subtitleCues[0] ?? null, Fe = (m) => {
    !l || !qe || qe.kind !== "color_grade" || g(l.id, qe.id, {
      ...Qe,
      ...m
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
            onClick: b,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: s ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: a === "zh-CN" ? "Pro 检查器（Bots 托管中）" : "Pro Inspector (Bots)" })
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: a === "zh-CN" ? "默认由 4 位 Bot 全权代管参数，你也可以随时在此手动微调。" : "Managed by Bots by default — adjust any parameter manually below." }),
              t,
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Qe.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Qe.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (m) => Fe({ exposure: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Qe.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Qe.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (m) => Fe({ contrast: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Qe.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Qe.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (m) => Fe({ saturation: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Qe.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Qe.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (m) => Fe({ temperature: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Qe.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Qe.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (m) => {
                        const D = Number(m.target.value);
                        Fe({ lift: [D, D, D] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Qe.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Qe.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (m) => {
                        const D = Number(m.target.value);
                        Fe({ gamma: [D, D, D] });
                      }
                    }
                  )
                ] }),
                it && it.kind === "lut_3d" && l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: it.params.lutId ?? "__none__",
                        onChange: (m) => u(
                          l.id,
                          it.id,
                          m.target.value === "__none__" ? null : m.target.value,
                          it.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          pt.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.title }, m.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(it.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: it.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (m) => u(
                          l.id,
                          it.id,
                          it.params.lutId,
                          Number(m.target.value)
                        )
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "音频响度与节拍" : "Audio & Beats" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${J === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-14, he, ue),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${J === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, he, ue),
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
                      onChange: (m) => x(
                        J,
                        m.target.checked,
                        ue
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    ue,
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
                    /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "动效与转场" : "Motion & Transitions" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${w === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => j("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${w === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => j("out"),
                            children: a === "zh-CN" ? "出场转场" : "Transition Out"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "转场预设（14 种）" : "Transition Preset (14)" }),
                        /* @__PURE__ */ e.jsx(
                          "select",
                          {
                            className: "aio-text-input",
                            "data-testid": "pro-transition-preset-select",
                            value: W,
                            onChange: (m) => oe(
                              m.target.value
                            ),
                            children: Ps.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.presetId, children: a === "zh-CN" ? `${m.displayNameZh} (${m.presetId})` : m.displayNameEn }, m.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          A.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: A,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (m) => U(Number(m.target.value))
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
                            disabled: !n,
                            onClick: () => {
                              n && N?.(n.id, w, {
                                id: `tr_${n.id}_${w}`,
                                presetId: W,
                                durationSec: A,
                                easing: "easeInOut"
                              });
                            },
                            children: a === "zh-CN" ? "应用转场" : "Apply"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-transition-clear-btn",
                            disabled: !n || !(w === "in" ? n.transitionIn : n.transitionOut),
                            onClick: () => {
                              n && N?.(n.id, w, null);
                            },
                            children: a === "zh-CN" ? "清除转场" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: a === "zh-CN" ? "商业动效模板库（8 套）" : "Commercial Motion Templates (8)" }),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-pro-motion-gallery",
                          "data-testid": "pro-motion-template-gallery",
                          children: da.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${P === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${m.id}`,
                              onClick: () => ft(m.id),
                              children: a === "zh-CN" ? m.nameZh : m.nameEn
                            },
                            m.id
                          ))
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主标题 / 文案" : "Headline" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-title",
                            value: Z,
                            onChange: (m) => ne(m.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "副标题 / 说明" : "Subtitle" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-subtitle",
                            value: te,
                            onChange: (m) => ve(m.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "KPI 数值" : "KPI Value" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "number",
                              className: "aio-text-input",
                              "data-testid": "pro-motion-param-kpi",
                              min: 0,
                              max: 1e6,
                              value: be,
                              onChange: (m) => p(Math.max(0, Number(m.target.value) || 0))
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "78px" }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "强调色" : "Accent" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "color",
                              className: "aio-color-input",
                              "data-testid": "pro-motion-param-accent",
                              value: de,
                              onChange: (m) => ie(m.target.value)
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
                            disabled: !n,
                            onClick: () => {
                              n && M?.(n.id, P, {
                                title: Z.trim() || "ORCA VIDEO STUDIO",
                                subtitle: te,
                                kpiValue: be,
                                accentColor: de
                              });
                            },
                            children: a === "zh-CN" ? "应用商业动效" : "Apply Motion"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-motion-clear-btn",
                            disabled: !n || !n.metadata?.commercialMotion,
                            onClick: () => {
                              n && R?.(n.id);
                            },
                            children: a === "zh-CN" ? "移除动效" : "Clear"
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
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: a === "zh-CN" ? "3D 动效与后处理（4 套）" : "3D Motion & Postprocessing (4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ra.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${at === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${m.id}`,
                              onClick: () => mt(m.id),
                              children: a === "zh-CN" ? m.title : m.titleEn
                            },
                            m.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: je,
                                onChange: (m) => Ze(m.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "3D 副标题" : "3D Subtitle" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-3d-subtitle",
                                  value: ge,
                                  onChange: (m) => st(m.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "光色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-3d-accent",
                                  value: ct,
                                  onChange: (m) => Ie(m.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              G,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: G,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (m) => me(Number(m.target.value))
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
                                  checked: Y.bloom.enabled,
                                  onChange: (m) => xe((D) => ({
                                    ...D,
                                    bloom: { ...D.bloom, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                Y.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            Y.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: Y.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (m) => xe((D) => ({
                                  ...D,
                                  bloom: { ...D.bloom, intensity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: Y.glitch.enabled,
                                  onChange: (m) => xe((D) => ({
                                    ...D,
                                    glitch: { ...D.glitch, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(Y.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            Y.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: Y.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (m) => xe((D) => ({
                                  ...D,
                                  glitch: { ...D.glitch, intensity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: Y.noise.enabled,
                                  onChange: (m) => xe((D) => ({
                                    ...D,
                                    noise: { ...D.noise, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(Y.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            Y.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: Y.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (m) => xe((D) => ({
                                  ...D,
                                  noise: { ...D.noise, opacity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: Y.depthOfField.enabled,
                                  onChange: (m) => xe((D) => ({
                                    ...D,
                                    depthOfField: {
                                      ...D.depthOfField,
                                      enabled: m.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                Y.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            Y.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: Y.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (m) => xe((D) => ({
                                  ...D,
                                  depthOfField: {
                                    ...D.depthOfField,
                                    bokehScale: Number(m.target.value)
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
                                  checked: Y.vignette.enabled,
                                  onChange: (m) => xe((D) => ({
                                    ...D,
                                    vignette: { ...D.vignette, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(Y.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            Y.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: Y.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (m) => xe((D) => ({
                                  ...D,
                                  vignette: { ...D.vignette, darkness: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: Y.godRays.enabled,
                                  onChange: (m) => xe((D) => ({
                                    ...D,
                                    godRays: { ...D.godRays, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                Y.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            Y.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: Y.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (m) => xe((D) => ({
                                  ...D,
                                  godRays: { ...D.godRays, exposure: Number(m.target.value) }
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
                                disabled: !n,
                                onClick: () => {
                                  if (!n) return;
                                  const m = ta(at);
                                  H?.(n.id, {
                                    ...m.defaultScene,
                                    presetId: at,
                                    headline: je.trim() || "ORCA STUDIO 3D",
                                    subtitle: ge,
                                    accentColor: ct,
                                    cameraOrbitDeg: G,
                                    postprocessing: Y
                                  });
                                },
                                children: a === "zh-CN" ? "应用 3D 动效" : "Apply 3D Motion"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-3d-clear-btn",
                                disabled: !n || !n.motion3D,
                                onClick: () => {
                                  n && B?.(n.id);
                                },
                                children: a === "zh-CN" ? "移除 3D" : "Clear 3D"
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
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: a === "zh-CN" ? "编程动效 (Motion Canvas · 4 套)" : "Programmatic Motion (Motion Canvas · 4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Oa.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ae === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${m.id}`,
                              onClick: () => nt(m.id),
                              children: a === "zh-CN" ? m.title : m.titleEn
                            },
                            m.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: ze,
                                onChange: (m) => Ve(m.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "节拍 BPM" : "Beat BPM" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "number",
                                  className: "aio-text-input",
                                  "data-testid": "pro-programmatic-bpm",
                                  min: 40,
                                  max: 240,
                                  value: _e,
                                  onChange: (m) => Ye(Math.max(40, Math.min(240, Number(m.target.value) || 120)))
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-programmatic-accent",
                                  value: Le,
                                  onChange: (m) => Ke(m.target.value)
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
                                disabled: !n,
                                onClick: () => {
                                  n && q?.(n.id, Ae, {
                                    title: ze.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: ye,
                                    bpm: _e,
                                    accentColor: Le
                                  });
                                },
                                children: a === "zh-CN" ? "应用编程动效" : "Apply Programmatic"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-programmatic-clear-btn",
                                disabled: !n || !n.metadata?.programmaticMotion,
                                onClick: () => {
                                  n && E?.(n.id);
                                },
                                children: a === "zh-CN" ? "移除" : "Clear"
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
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: a === "zh-CN" ? "公式与架构动效（4 套）" : "Formula & Architecture Motion (4)" }),
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: `aio-manim-readiness-badge ${L?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": L?.healthy ? "true" : "false",
                              title: L?.healthy ? `Manim ${L.version ?? ""} (${L.binaryPath ?? "manim"})` : L?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: L?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ta.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${$e === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${m.id}`,
                              onClick: () => Se(m.id),
                              children: a === "zh-CN" ? m.title : m.titleEn
                            },
                            m.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: He,
                                onChange: (m) => C(m.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "核心公式 / 节点说明" : "Equation / Note" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-math-explainer-equation",
                                  value: fe,
                                  onChange: (m) => ke(m.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-math-explainer-accent",
                                  value: ee,
                                  onChange: (m) => Je(m.target.value)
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
                                disabled: !n,
                                onClick: () => {
                                  if (!n) return;
                                  const m = ea($e), D = fe.trim(), dt = D ? [D, ...m.defaultScene.equations.slice(1)] : [...m.defaultScene.equations];
                                  $?.(n.id, {
                                    ...m.defaultScene,
                                    templateId: $e,
                                    title: He.trim() || m.defaultScene.title,
                                    subtitle: se,
                                    equations: dt,
                                    accentColor: ee,
                                    preferManim: !0
                                  });
                                },
                                children: a === "zh-CN" ? "应用公式/架构动效" : "Apply Formula Motion"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-math-explainer-clear-btn",
                                disabled: !n || !n.mathExplainer,
                                onClick: () => {
                                  n && O?.(n.id);
                                },
                                children: a === "zh-CN" ? "移除" : "Clear"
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
                          value: Q,
                          onChange: (m) => K(m.target.value),
                          children: Ha.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.name }, m.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !n,
                          onClick: () => {
                            n && f(n.id, Q);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Te && We && Ee && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Ee.text,
                          onChange: (m) => F(Te.id, We.id, {
                            ...Ee,
                            text: m.target.value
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
function Oi({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: i,
  orcaConnection: n,
  discoveredBots: l,
  boundProjectPath: c,
  probing: b,
  onClose: g,
  onRecheckHost: u,
  onOpenOrcaApp: x,
  onImportTeam: v,
  onBindAndWatchProject: f,
  onCopyText: N
}) {
  const [M, R] = o.useState(null), [H, B] = o.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const q = i?.status ?? "not_installed", E = i?.installPluginCommand ?? zs, L = c ?? n?.boundProjectPath ?? null, $ = n?.liveSyncPhase ?? (L ? "watching" : "unbound"), O = l.filter((j) => j.origin === "orca_real_bot"), F = O.filter((j) => j.signals.explicitProjectBinding || j.linkState === "linked_ready"), Q = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void x().then(R),
      children: "在 Orca 中打开"
    }
  ), K = async () => {
    const j = await N(E);
    R(
      j ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${E}`
    );
  }, w = async () => {
    let j = L;
    if (j || (j = await f()), !j) return;
    const W = j, oe = Ls({
      projectFilePath: W,
      projectName: s,
      userIntentZh: H.trim() || "请四位 Bot 协同优化当前视频工程"
    }), A = await N(oe);
    R(
      A ? `已复制多 Bot 协作指令（已嵌入工程路径：${W}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": q,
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
              onClick: g,
              children: "×"
            }
          )
        ] }),
        q === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: E }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void K(),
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
              disabled: b,
              onClick: u,
              children: b ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        q === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            Q,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: b,
                onClick: u,
                children: b ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        q === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: E }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void K(),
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
              disabled: b,
              onClick: u,
              children: b ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        q === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: F.length > 0 ? ei[$] ?? $ : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${O.length} 位本机/远端真实 Bot` }),
          F.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: F.map((j) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: j.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: j.isRemoteHost ? `远端 · ${j.hostLabel ?? j.server?.name ?? j.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: j.paused ? "暂停" : j.linkState === "linked_ready" && i?.runtimeReachable ? "在线" : "待命" })
          ] }, j.botId)) }),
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
                value: H,
                onChange: (j) => B(j.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            Q,
            F.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "导入 Orca 团队" }),
            !L && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  f().then((j) => {
                    j && R(`已绑定并开启 Live Sync：${j}`);
                  });
                },
                children: "保存并监听工程文件"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void w(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        M && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: M })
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
}, vs = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function ai(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), n = i.toUpperCase(), l = i.toLowerCase();
  if (n.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (n.includes("UNTRUSTED_REPO_PATH") || n.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (n.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (n.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (n.includes("AUTH_REQUIRED") || l.includes("not logged into any github hosts") || l.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (n.includes("REMOTE_CONFLICT") || l.includes("non-fast-forward") || l.includes("fetch first") || l.includes("updates were rejected") || l.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (n.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (n.includes("INVALID_BRANCH_NAME"))
    return l.includes("directly from") || l.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (n.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (n.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (n.includes("ETIMEDOUT") || n.includes("ECONNREFUSED") || l.includes("timed out") || l.includes("timeout") || l.includes("could not resolve host") || l.includes("failed to connect") || l.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (n.includes("GH_COMMAND_FAILED") || n.includes("GIT_COMMAND_FAILED"))
    return l.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const c = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || vs.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function Bt(t, a) {
  const s = a.repoSlug.trim(), i = a.commitMessage.trim(), n = a.branchName.trim();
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
        branchName: n || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: i || "剪辑方案评审 PR"
      };
  }
}
function Ai({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: i,
  busy: n,
  statusMessage: l,
  onClose: c,
  onBindProject: b,
  onRunAction: g
}) {
  const [u, x] = o.useState(s?.repoFullName ?? ""), [v, f] = o.useState("variant/warm-cut"), [N, M] = o.useState("保存 15s 品牌大片剪辑版本"), R = o.useRef(s?.repoFullName);
  if (o.useEffect(() => {
    const $ = s?.repoFullName;
    $ && $ !== R.current && (R.current = $, x((O) => O.trim().length === 0 ? $ : O));
  }, [s?.repoFullName]), !t) return null;
  const H = s?.status ?? "not_connected", B = s?.pendingChangeSummary ?? [], q = {
    repoSlug: u,
    commitMessage: N,
    branchName: v
  }, E = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, L = l ? vs.test(l) ? ai(l) : l.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": H,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: ti[H] ?? H })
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
        H === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                b && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: n,
                    onClick: () => void b(),
                    children: n ? "正在打开保存框…" : "保存独立工程目录"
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
          E && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: E })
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
                value: u,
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
                onChange: ($) => M($.target.value)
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
              disabled: n,
              onClick: () => g(
                "init_backup",
                Bt("init_backup", q)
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
              disabled: n,
              onClick: () => g(
                "connect_repo",
                Bt("connect_repo", q)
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
              disabled: n,
              onClick: () => g(
                "commit_version",
                Bt("commit_version", q)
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
              disabled: n,
              onClick: () => g(
                "create_variant_branch",
                Bt("create_variant_branch", q)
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
              disabled: n,
              onClick: () => g(
                "open_review_pr",
                Bt("open_review_pr", q)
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
function Pi({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: i,
  boundProjectPath: n,
  diagnostics: l,
  statusNote: c,
  onClose: b,
  onOpenProjectFile: g,
  onSaveProjectFile: u,
  onOpenModelSettings: x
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
              onClick: b,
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
          u && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: u,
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
                b(), x();
              },
              children: "模型与密钥设置"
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
              s
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: i ? "正常" : "需要修复" })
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
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: c })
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
  open: a,
  initialFormat: s = "otio",
  manifests: i = t.exportManifests,
  outputDir: n = ".work/renders",
  overlayAssets: l,
  captureOverlayAssets: c,
  provider: b,
  onClose: g,
  onPlanExport: u,
  hostAdapter: x
}) {
  const [v, f] = o.useState(s), [N, M] = o.useState(!0), [R, H] = o.useState(!0), [B, q] = o.useState(
    "relative"
  ), [E, L] = o.useState("h264_videotoolbox"), [$, O] = o.useState(!1), [F, Q] = o.useState("mp4"), [K, w] = o.useState(null), [j, W] = o.useState(!1), [oe, A] = o.useState(!1), [U, P] = o.useState(""), [X, Z] = o.useState(), ne = o.useRef(), te = v === "local-render", ve = !!x?.runLocalFfmpegExport, be = te ? x?.runLocalFfmpegExport : void 0, p = E === "prores_ks" ? "mov" : F, de = o.useMemo(() => ({
    videoCodec: E,
    container: p,
    audioCodec: E === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${p}`
  }), [p, t.revision, E]), ie = E === "prores_ks" && $, Oe = o.useMemo(
    () => Xt(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: R, mediaPathMode: B },
      localRender: de,
      alphaMode: ie ? "straight" : "none",
      outputDir: n,
      overlayAssets: l,
      provider: b
    }),
    [
      t,
      v,
      N,
      R,
      B,
      de,
      ie,
      n,
      l,
      b
    ]
  ), [at, Xe] = o.useState(
    null
  ), [je, Ze] = o.useState(!1);
  o.useEffect(() => {
    if (!a || be || v !== "local-render" || !c || l) {
      Xe(null), Ze(!1);
      return;
    }
    let G = !1;
    const me = typeof AbortController < "u" ? new AbortController() : null;
    return Xe(null), Ze(!0), un(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: R, mediaPathMode: B },
      localRender: de,
      alphaMode: ie ? "straight" : "none",
      outputDir: n,
      captureOverlayAssets: c,
      ...me ? { signal: me.signal } : {},
      provider: b
    }).then((Y) => {
      G || me?.signal.aborted || Xe(Y);
    }).catch(() => {
      G || me?.signal.aborted || Xe(null);
    }).finally(() => {
      G || me?.signal.aborted || Ze(!1);
    }), () => {
      G = !0, me?.abort();
    };
  }, [
    a,
    t,
    v,
    N,
    R,
    B,
    de,
    be,
    ie,
    n,
    l,
    c,
    b
  ]);
  const ge = at ?? Oe;
  o.useEffect(() => x?.onLocalFfmpegExportProgress?.(({ jobId: G, percent: me }) => {
    ne.current?.id === G && Number.isFinite(me) && w((Y) => Y === null ? null : Math.max(Y, Math.min(me, 100)));
  }), [x]);
  const st = async () => {
    if (!(!u || oe)) {
      A(!0), P("");
      try {
        te ? (await u(v, {
          localRender: de,
          alphaMode: ie ? "straight" : "none",
          outputDir: n,
          overlayAssets: l
        }), P("已生成离线导出方案。")) : await u(v);
      } catch {
        P("无法保存导出方案，请重试。");
      } finally {
        A(!1);
      }
    }
  }, ct = () => {
    ne.current && (W(!0), ne.current.abort.abort(), x?.cancelLocalFfmpegExport?.(ne.current.id).catch(() => {
    }));
  }, Ie = async () => {
    if (!be || ne.current) return;
    const G = crypto.randomUUID(), me = new AbortController();
    ne.current = { id: G, abort: me }, w(0), Z(void 0);
    try {
      const Y = {
        ...de,
        container: p,
        videoCodec: E,
        outputFileName: de.outputFileName,
        audioCodec: de.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, xe = l ?? await c?.(t, Y, { outputDir: n, signal: me.signal });
      me.signal.throwIfAborted(), Z(await be({
        jobId: G,
        project: t,
        spec: Y,
        overlayAssets: xe,
        alphaMode: ie ? "straight" : "none"
      }));
    } catch (Y) {
      Z(me.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: Y instanceof Error ? Y.message : "导出失败。" });
    } finally {
      ne.current = void 0, w(null), W(!1);
    }
  };
  return a ? /* @__PURE__ */ e.jsx(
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
                      i.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    je && /* @__PURE__ */ e.jsx(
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
                        disabled: K !== null,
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
                children: dn.map((G) => {
                  const me = G.format === v;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": me,
                      className: `btn ${me ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        f(G.format), P("");
                      },
                      disabled: K !== null || oe,
                      children: G.format === "local-render" ? "MP4 / MOV" : G.label
                    },
                    G.format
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
                        onChange: (G) => M(G.target.checked)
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
                          onChange: (G) => H(G.target.checked)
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
                          value: B,
                          onChange: (G) => q(
                            G.target.value === "absolute" ? "absolute" : "relative"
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
                  te && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ba,
                          value: p,
                          disabled: E === "prores_ks" || K !== null,
                          onChange: (G) => Q(G.target.value === "mov" ? "mov" : "mp4"),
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
                          disabled: K !== null,
                          onChange: (G) => L(
                            G.target.value
                          ),
                          children: si.map((G) => /* @__PURE__ */ e.jsx("option", { value: G.value, children: G.label }, G.value))
                        }
                      )
                    ] }),
                    E === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: $,
                          disabled: K !== null,
                          onChange: (G) => O(G.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !te && ge.metrics.map((G) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                G.label,
                ": ",
                G.value
              ] }, G.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ge.fileName
              ] })
            ] }),
            (te ? !ve : ge.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: te ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : ge.warnings.map((G, me) => /* @__PURE__ */ e.jsx("div", { children: G }, me))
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
                children: te ? "导出参数无效，请检查项目和所选格式。" : ge.validationIssues.map((G, me) => /* @__PURE__ */ e.jsx("div", { children: G }, me))
              }
            ),
            !te && /* @__PURE__ */ e.jsx(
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
            be && K !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: K, max: 100 }),
              " ",
              K,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: j, onClick: ct, children: j ? "正在取消…" : "取消导出" })
            ] }),
            be && X && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: X.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: X.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (X.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                X.durationSeconds.toFixed(2),
                " 秒 · ",
                X.width,
                " × ",
                X.height
              ] }),
              x?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                x?.revealExportedFile?.(X.outputPath).catch((G) => {
                  Z({ ok: !1, code: "REVEAL_FAILED", message: G instanceof Error ? G.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : X.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: U ? /* @__PURE__ */ e.jsx("span", { role: "status", children: U }) : te ? ve ? "桌面端视频导出" : "离线导出方案" : `${ge.title} (${ge.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: be ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ge.validationValid || K !== null,
                      onClick: () => void Ie(),
                      children: [
                        "导出 ",
                        p.toUpperCase()
                      ]
                    }
                  ) : u && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ge.validationValid || oe || je,
                      onClick: () => void st(),
                      children: te ? "生成离线导出方案" : `生成 ${v.toUpperCase()} 导出方案`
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
}, Qa = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function gs(t, a) {
  const s = a && Object.hasOwn(Qa, a) ? Qa[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const ni = [void 0, "video", "image", "audio", "3d"], Kt = { limit: 5, includePricing: !0 }, ii = Object.entries(Bs).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function Ns({ endpointId: t }) {
  const a = Na(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: ii }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Hs,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function oi(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((l) => l !== s),
      customFalEndpoints: t.customFalEndpoints.filter((l) => l.modelId !== s)
    };
  const i = ns.some((l) => l.modelId === s) || t.customFalEndpoints.some((l) => l.modelId === s), n = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Ws(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: i ? t.customFalEndpoints : [...t.customFalEndpoints, n]
  };
}
function ri({ search: t, modelPool: a, updateModelPool: s }) {
  const [i, n] = o.useState(""), [l, c] = o.useState(Kt), [b, g] = o.useState(() => ({
    result: ra(Kt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: u } = b, [x, v] = o.useState(!1);
  return o.useEffect(() => {
    let f = !0;
    const N = t ?? ra;
    return v(!0), Promise.resolve().then(() => N(l)).catch(() => ra(l)).then((M) => {
      f && (g((R) => {
        const H = !!l.cursor && R.result.source === M.source, B = new Set(H ? R.visitedCursors : []);
        l.cursor && B.add(l.cursor);
        const q = new Map(H ? R.result.models.map((L) => [L.endpointId, L]) : []);
        for (const L of M.models.slice(0, l.limit ?? 10)) q.set(L.endpointId, L);
        const E = M.hasMore && M.nextCursor && !B.has(M.nextCursor) ? M.nextCursor : null;
        return {
          result: { ...M, models: [...q.values()], nextCursor: E, hasMore: E !== null },
          visitedCursors: B
        };
      }), v(!1));
    }), () => {
      f = !1;
    };
  }, [l, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (f) => {
      f.preventDefault(), c({ ...Kt, q: i.trim(), modality: l.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: ni.map((f) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${l.modality === f ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": l.modality === f,
          onClick: () => c({ ...Kt, q: i.trim(), modality: f }),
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
          value: i,
          onChange: (f) => n(f.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: x ? "正在搜索…" : u.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      u.models.map((f) => {
        const N = a.enabledModelIds.includes(f.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${f.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: f.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: f.endpointId, children: f.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ga[f.modality] }),
            f.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: f.licenseType }),
            !Na(f.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: gs(f.unitPriceUsd, f.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Ns, { endpointId: f.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(oi(a, f)),
              children: N ? "移出" : "加入并启用"
            }
          )
        ] }) }, f.endpointId);
      }),
      !x && u.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    u.hasMore && u.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: x,
        onClick: () => c({ ...l, cursor: u.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function li(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function di({ probe: t, copyText: a }) {
  const [s, i] = o.useState(0), [n, l] = o.useState(), [c, b] = o.useState();
  o.useEffect(() => {
    if (!t) return;
    let u = !0;
    return l(void 0), Promise.resolve().then(() => t()).then(
      (x) => {
        u && l(x.engines);
      },
      () => {
        u && l(null);
      }
    ), () => {
      u = !1;
    };
  }, [t, s]), o.useEffect(() => {
    if (!c) return;
    const u = setTimeout(() => b(void 0), 2e3);
    return () => clearTimeout(u);
  }, [c]);
  const g = async (u) => {
    let x = !1;
    try {
      a ? x = await a(u) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(u), x = !0);
    } catch {
    }
    b({ copied: x });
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
          disabled: n === void 0,
          onClick: () => i((u) => u + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !t && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    t && n === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Us.map((u) => {
      const x = t ? n?.find(({ engineId: v }) => v === u.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: u.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: u.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${x?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: x ? li(x) : n === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: u.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: u.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${u.engineId}`,
              "aria-label": `复制 ${u.displayName} 安装命令`,
              onClick: () => void g(u.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, u.engineId);
    }),
    !n?.some(({ ready: u }) => u) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Vs }),
    c && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${c.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: c.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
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
  locale: a,
  modelPoolConfig: s = os,
  budgetGuard: i = ss,
  costLedger: n = [],
  cycleSpentUsd: l,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: b,
  initialEncryptionAvailable: g = !1,
  onClose: u,
  onUpdateModelPool: x,
  onUpdateBudgetGuard: v,
  onListVaultSecrets: f,
  onSearchFalModels: N,
  onProbeExternalCodeVideoEngines: M,
  onCopyText: R,
  onUpsertVaultSecret: H,
  onDeleteVaultSecret: B,
  onVerifyVaultSecret: q
}) {
  const [E, L] = o.useState("fal"), [$, O] = o.useState(b ?? []), [F, Q] = o.useState(
    g
  ), [K, w] = o.useState(""), [j, W] = o.useState(!1), [oe, A] = o.useState(null), U = !!(f && H), P = U && F, [X, Z] = o.useState(!1), [ne, te] = o.useState(""), [ve, be] = o.useState(""), [p, de] = o.useState(
    "video"
  ), [ie, Oe] = o.useState("0.28"), [at, Xe] = o.useState(
    null
  ), [je, Ze] = o.useState(
    i.runCostCapUsd.toFixed(2)
  ), [ge, st] = o.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [ct, Ie] = o.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [G, me] = o.useState(
    i.cyclePeriod
  ), [Y, xe] = o.useState(null);
  o.useEffect(() => {
    Ze(i.runCostCapUsd.toFixed(2)), st(i.projectCostCapUsd.toFixed(2)), Ie(i.cycleCostCapUsd.toFixed(2)), me(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), o.useEffect(() => {
    if (!t || !f) return;
    let C = !0;
    return f().then((se) => {
      C && (Q(se.encryptionAvailable), O(se.records));
    }).catch(() => {
    }), () => {
      C = !1;
    };
  }, [t, f]);
  const we = o.useMemo(
    () => is(
      s.customFalEndpoints,
      ns
    ),
    [s.customFalEndpoints]
  ), Ae = o.useMemo(
    () => as(n),
    [n]
  ), Pe = Math.max(l ?? 0, Ae), ze = o.useMemo(
    () => Zs({
      budgetGuard: i,
      runSpentUsd: c,
      projectSpentUsd: Ae,
      cycleSpentUsd: Pe
    }),
    [i, c, Ae, Pe]
  );
  if (!t) return null;
  const Ve = $.find((C) => C.providerId === E) ?? null, ye = async () => {
    if (!f) return;
    const C = await f();
    Q(C.encryptionAvailable), O(C.records);
  }, ot = async () => {
    if (!P || !H) return;
    const C = K.trim();
    if (!C) {
      A("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    W(!0), A(null);
    try {
      const se = await H({
        providerId: E,
        rawApiKey: C
      });
      w(""), A(se.messageZh), se.ok && se.record ? O((ae) => [
        ...ae.filter((fe) => fe.providerId !== se.record.providerId),
        se.record
      ]) : await ye();
    } finally {
      W(!1);
    }
  }, _e = async () => {
    if (!q) {
      A("当前预览环境未连接连通性测试通道。");
      return;
    }
    W(!0), A(null);
    try {
      const C = await q(E);
      A(C.messageZh), C.record ? O((se) => [
        ...se.filter((ae) => ae.providerId !== C.record.providerId),
        C.record
      ]) : await ye();
    } finally {
      W(!1);
    }
  }, Ye = async () => {
    if (B) {
      W(!0), A(null);
      try {
        await B(E), O(
          (C) => C.filter((se) => se.providerId !== E)
        ), w(""), A(`已清除 ${E} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        W(!1);
      }
    }
  }, Le = (C) => {
    const ae = s.enabledModelIds.includes(C) ? s.enabledModelIds.filter((fe) => fe !== C) : [...s.enabledModelIds, C];
    x({ enabledModelIds: ae });
  }, Ke = () => {
    Xe(null);
    const C = ne.trim().toLowerCase();
    if (!Gs(C)) {
      Xe(
        `端点 ID 格式需为 ${fa}。`
      );
      return;
    }
    const se = Number(ie);
    if (!Number.isFinite(se) || se < 0 || se > 100) {
      Xe("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const ae = Ks.parse({
      modelId: C,
      displayName: ve.trim() || `自定义 · ${C}`,
      modality: p,
      isCustomEndpoint: !0,
      supportsImageToVideo: p === "video",
      estimatedUnitCostUsd: se,
      typicalLatencySec: p === "video" ? 30 : 6,
      strengthTags: p === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), fe = [
      ...s.customFalEndpoints.filter(
        (ee) => ee.modelId !== ae.modelId
      ),
      ae
    ], ke = s.enabledModelIds.includes(ae.modelId) ? s.enabledModelIds : [...s.enabledModelIds, ae.modelId];
    x({
      customFalEndpoints: fe,
      enabledModelIds: ke
    }), te(""), be(""), Z(!1);
  }, Be = (C) => {
    x(C === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : C === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, $e = () => {
    const C = Number(je), se = Number(ge), ae = Number(ct), fe = qs.safeParse({
      ...i,
      runCostCapUsd: C,
      projectCostCapUsd: se,
      cycleCostCapUsd: ae,
      cyclePeriod: G,
      autoFallbackToAskOnCap: !0
    });
    if (!fe.success) {
      xe({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    v(fe.data), xe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${fe.data.runCostCapUsd.toFixed(2)} / 工程 $${fe.data.projectCostCapUsd.toFixed(2)} / ${xa[fe.data.cyclePeriod]} $${fe.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Ge = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", He = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: ze.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: ze.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${xa[ze.cyclePeriod]}）`,
      usage: ze.cycle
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
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: u,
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
                      className: `ovs-vault-hw-badge ${P ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: U ? F ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                U && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ci.map((C) => {
                    const se = $.find((ae) => ae.providerId === C.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": E === C.id,
                        "data-testid": `vault-provider-tab-${C.id}`,
                        className: `ovs-provider-tab ${E === C.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          L(C.id), w(""), A(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: C.labelZh }),
                          se && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      C.id
                    );
                  }) }),
                  Ve ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${Ve.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: Ve.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Ve.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const C = ui(
                            Ve.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${C.tone}`,
                              "data-testid": "vault-verify-status",
                              children: C.text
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
                        value: K,
                        disabled: !P || j,
                        onChange: (C) => w(C.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !P || j,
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
                        disabled: !q || j,
                        onClick: () => void _e(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !B || j || !Ve,
                        onClick: () => void Ye(),
                        children: "清除"
                      }
                    )
                  ] }),
                  oe && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: oe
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
                        checked: s.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (C) => x({
                          preferMotionGraphicForGraphics: C.target.checked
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
                      ].map((C) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${C.id}`,
                          className: `ovs-mode-pill ${Ge === C.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Be(C.id),
                          children: C.label
                        },
                        C.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: we.map((C) => {
                  const se = Na(C.modelId), ae = s.enabledModelIds.includes(
                    C.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${ae ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${C.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ae,
                            onChange: () => Le(C.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: C.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              ga[C.modality],
                              C.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: C.modelId,
                                children: C.modelId
                              }
                            ),
                            !se && /* @__PURE__ */ e.jsxs("span", { children: [
                              gs(
                                C.unitPriceUsd ?? C.estimatedUnitCostUsd ?? void 0,
                                C.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              C.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(Ns, { endpointId: C.modelId })
                        ] })
                      ]
                    },
                    C.modelId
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
                        Z((C) => !C), Xe(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    s.enabledModelIds.length,
                    " 个云端模型（Agent 严禁越权调用未勾选模型）"
                  ] })
                ] }),
                X && /* @__PURE__ */ e.jsxs(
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
                          value: ne,
                          onChange: (C) => te(C.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ve,
                          onChange: (C) => be(C.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: p,
                          onChange: (C) => de(C.target.value),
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
                          value: ie,
                          onChange: (C) => Oe(C.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ke,
                          children: "确认添加"
                        }
                      ),
                      at && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: at })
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
              modelPool: s,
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
                      children: ["daily", "weekly", "monthly"].map((C) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${C}`,
                          className: `ovs-mode-pill ${G === C ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => me(C),
                          children: xa[C]
                        },
                        C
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
                        onChange: (C) => Ze(C.target.value)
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
                        onChange: (C) => st(C.target.value)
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
                        value: ct,
                        onChange: (C) => Ie(C.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: $e,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Y && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Y.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Y.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: He.map(({ key: C, labelZh: se, usage: ae }) => {
                  const fe = Math.min(100, Math.round(ae.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${C}`,
                      "data-tone": ae.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: se }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            ae.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            ae.capUsd.toFixed(2),
                            " · 剩余 $",
                            ae.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${ae.tone}`,
                            style: { width: `${fe}%` }
                          }
                        ) })
                      ]
                    },
                    C
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(di, { probe: M, copyText: R })
        ] })
      ] })
    }
  );
}
function Bi({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: i,
  probeDurationMs: n,
  refreshing: l = !1,
  statusMessage: c = null,
  statusTone: b = "info",
  handoffPromptText: g = null,
  autoExpandPrompt: u = !1,
  onClose: x,
  onRefresh: v,
  onAuthorizeBot: f,
  onSetDefaultLead: N,
  onProposeNewBot: M,
  onCopyPrompt: R
}) {
  const [H, B] = o.useState(!1), [q, E] = o.useState(!1), [L, $] = o.useState(u), [O, F] = o.useState(u);
  u && !O ? (F(!0), $(!0)) : !u && O && F(!1);
  const [Q, K] = o.useState("idle"), [w, j] = o.useState("VideoDirectorBot"), [W, oe] = o.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (o.useEffect(() => {
    K("idle");
  }, [g]), !t) return null;
  const A = Array.isArray(s) ? s : [], U = A.filter((p) => p.origin === "orca_real_bot"), P = U.filter(
    (p) => p.linkState === "linked_ready" || p.linkState === "needs_mcp_setup"
  ), X = U.filter(
    (p) => p.linkState === "capable_unbound"
  ), Z = U.filter(
    (p) => p.linkState === "unrelated_hidden"
  ), ne = A.filter(
    (p) => p.origin === "builtin_local_perspective"
  ), te = (p) => {
    p.preventDefault();
    const de = w.trim(), ie = W.trim();
    !de || !ie || (K("idle"), M(de, ie));
  }, ve = async () => {
    if (!g || !R) return;
    let p = !1;
    try {
      p = !!await R(g);
    } catch {
      p = !1;
    }
    p ? K("copied") : (K("failed"), $(!0));
  }, be = (p) => {
    const de = p.hostLabel ?? (p.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${p.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${p.botId}`,
        children: de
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
            n !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(n),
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
        c && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${b}`,
            role: b === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": b,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              g && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": L,
                    onClick: () => $((p) => !p),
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
                      className: Q === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": Q,
                      onClick: () => {
                        ve();
                      },
                      children: Q === "copied" ? "已重新复制 ✓" : Q === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: P.length })
                ] }),
                P.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ne.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: P.map((p) => {
                  const de = p.botId === i, ie = p.linkState === "linked_ready" && !p.paused;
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
                              className: `aio-status-dot ${ie ? "dot-ok" : p.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
                              be(p),
                              de && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              p.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              p.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: p.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          p.linkState === "linked_ready" && !de && /* @__PURE__ */ e.jsx(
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: X.length })
                ] }),
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((p) => /* @__PURE__ */ e.jsxs(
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
                            be(p),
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
                    "aria-expanded": H,
                    onClick: () => B((p) => !p),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Z.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: H ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                H && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: Z.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Z.map((p) => /* @__PURE__ */ e.jsxs(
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
                                be(p),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: q ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: te,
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
                    onChange: (p) => j(p.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: W,
                    onChange: (p) => oe(p.target.value)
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
const mi = Object.freeze([]), es = Object.freeze({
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
function Ct(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const i = new Set(a), n = t.filter((l) => i.has(l.botId));
  return n.find((l) => l.hasVideoStudioMcp)?.botId ?? n[0]?.botId ?? a[0] ?? "";
}
function qt(t) {
  return t.filter((a) => !a.isRemoteHost && pi(a)).map((a) => a.botId);
}
function Hi({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: i,
  existingGroups: n,
  discoveredBots: l = mi,
  loadingGroups: c = !1,
  busy: b = !1,
  provisioningResult: g = null,
  statusMessage: u = null,
  statusTone: x = "info",
  errorMessage: v = null,
  autoExpandPrompt: f = !1,
  onClose: N,
  onRefreshGroups: M,
  onImportGroup: R,
  onProvisionTemplate: H,
  onRefreshTemplateStatus: B,
  onCopyGuidedSetup: q
}) {
  const E = o.useMemo(
    () => n.filter((h) => h.groupKind !== "custom_bots"),
    [n]
  ), L = o.useMemo(() => {
    const h = /* @__PURE__ */ new Map();
    for (const k of l)
      k.origin === "orca_real_bot" && !h.has(k.botId) && h.set(k.botId, hi(k));
    for (const k of n)
      for (const V of k.members)
        h.has(V.botId) || h.set(V.botId, V);
    return Array.from(h.values());
  }, [l, n]), $ = E.length > 0, O = E.find((h) => h.isVideoStudioCapable !== !1) ?? E[0] ?? null, [F, Q] = o.useState(a), [K, w] = o.useState(
    () => $ ? "orca-group" : "custom-bots"
  ), [j, W] = o.useState(!1), [oe, A] = o.useState("all"), [U, P] = o.useState(
    () => O?.groupId ?? ""
  ), [X, Z] = o.useState(
    () => $ && O ? O.members.map((h) => h.botId) : qt(L)
  ), [ne, te] = o.useState(() => {
    const h = $ && O ? O.members.map((V) => V.botId) : qt(L), k = $ && O ? O.members : L;
    return Ct(k, h, "");
  }), [ve, be] = o.useState(!0), [p, de] = o.useState(!1), [ie, Oe] = o.useState(""), [at, Xe] = o.useState("ai-ad-4bot-crew"), je = o.useMemo(
    () => Zt.find(
      (h) => h.templateId === at
    ) ?? Zt[0],
    [at]
  ), [Ze, ge] = o.useState(
    je.defaultGroupName
  ), [st, ct] = o.useState(""), [Ie, G] = o.useState(
    () => je.members.map((h) => h.roleKey)
  ), [me, Y] = o.useState(
    () => Object.fromEntries(
      je.members.map((h) => [h.roleKey, h.defaultName])
    )
  ), [xe, we] = o.useState(
    () => je.members.find((h) => h.isDefaultLead)?.roleKey ?? je.members[0].roleKey
  ), [Ae, Pe] = o.useState(!1), [ze, Ve] = o.useState(f), [ye, ot] = o.useState(f);
  f && !ye ? (ot(!0), Ve(!0)) : !f && ye && ot(!1);
  const [_e, Ye] = o.useState(
    "idle"
  );
  o.useEffect(() => {
    t && (Q(a), W(!1));
  }, [t, a]);
  const Le = o.useMemo(() => {
    const h = E.map((V) => `${V.groupId}:${V.members.map((De) => De.botId).join(",")}`).join("|"), k = L.map((V) => V.botId).join(",");
    return `${h}::${k}`;
  }, [E, L]);
  o.useEffect(() => {
    if (!j) {
      const h = E.length > 0 ? "orca-group" : "custom-bots";
      if (w(h), h === "orca-group") {
        const k = E.find((V) => V.groupId === U) ?? E.find((V) => V.isVideoStudioCapable !== !1) ?? E[0];
        if (k) {
          P(k.groupId);
          const V = k.members.map((De) => De.botId);
          Z(V), te(
            (De) => Ct(k.members, V, De)
          );
        }
      } else {
        const k = qt(L);
        Z(k), te(
          (V) => Ct(L, k, V)
        );
      }
    }
  }, [Le, j]);
  const Ke = (h) => {
    const k = Zt.find(
      (V) => V.templateId === h
    );
    k && (Xe(k.templateId), ge(k.defaultGroupName), G(k.members.map((V) => V.roleKey)), Y(
      Object.fromEntries(k.members.map((V) => [V.roleKey, V.defaultName]))
    ), we(
      k.members.find((V) => V.isDefaultLead)?.roleKey ?? k.members[0].roleKey
    ), Ye("idle"));
  }, Be = (h) => {
    G((k) => {
      if (k.includes(h)) {
        if (k.length <= 1) return k;
        const V = k.filter((De) => De !== h);
        return xe === h && V[0] && we(V[0]), V;
      }
      return [...k, h];
    });
  };
  if (!t) return null;
  const $e = E.filter(
    (h) => h.isVideoStudioCapable !== !1
  ), Ge = E.filter(
    (h) => h.isVideoStudioCapable === !1
  ), He = ie.trim().toLowerCase(), C = He ? Ge.map((h) => ({
    ...h,
    members: h.members.filter(
      (k) => k.displayName.toLowerCase().includes(He) || k.specialtySummary.toLowerCase().includes(He)
    )
  })).filter(
    (h) => h.name.toLowerCase().includes(He) || h.members.length > 0
  ) : Ge, se = $e.length > 0 ? p ? [...$e, ...C] : $e : p ? C : [], ae = se.find((h) => h.groupId === U) ?? se[0] ?? null, fe = (h) => {
    if (W(!0), w(h), h === "custom-bots") {
      const k = qt(L);
      Z(k), te(Ct(L, k, ""));
    } else if (ae) {
      const k = ae.members.map((V) => V.botId);
      Z(k), te(Ct(ae.members, k, ""));
    }
  }, ke = (h) => {
    P(h.groupId);
    const k = h.members.map((V) => V.botId);
    Z(k), te(Ct(h.members, k, ""));
  }, ee = K === "orca-group" ? ae?.members ?? [] : L, Je = K === "custom-bots" && oe === "local" ? L.filter((h) => !h.isRemoteHost) : ee, Se = new Set(X), mt = ee.filter(
    (h) => Se.has(h.botId)
  ), nt = mt.length, ft = ee.length, qe = ee.some((h) => !h.isRemoteHost), it = ee.some((h) => h.isRemoteHost === !0), Qe = qe && it, pt = (h) => {
    Z((k) => {
      const V = k.includes(h), De = V ? k.filter((ut) => ut !== h) : [...k, h];
      return V && ne === h ? te(Ct(ee, De, "")) : !V && !ne && te(h), De;
    });
  }, y = (h) => {
    Z((k) => k.includes(h) ? k : [...k, h]), te(h);
  }, J = () => {
    const h = Je.map((k) => k.botId);
    Z((k) => {
      const V = Array.from(/* @__PURE__ */ new Set([...k, ...h]));
      return te(
        (De) => Ct(ee, V, De)
      ), V;
    });
  }, he = () => {
    Z([]), te("");
  }, ue = () => {
    const h = ee.filter((k) => !k.isRemoteHost).map((k) => k.botId);
    Z(h), te(
      (k) => Ct(ee, h, k)
    );
  }, Te = () => {
    if (nt === 0) return;
    const h = mt.map((V) => V.botId), k = ne && h.includes(ne) ? ne : h[0] ?? null;
    if (K === "orca-group" && ae) {
      R({
        groupId: ae.groupId,
        groupName: ae.name,
        memberBotIds: h,
        defaultResponderBotId: k,
        attachMissingMcp: ve
      });
      return;
    }
    R({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: h,
      defaultResponderBotId: k,
      attachMissingMcp: ve
    });
  }, We = () => {
    const h = {};
    for (const V of Ie) {
      const De = (me[V] ?? "").trim();
      De && (h[V] = De);
    }
    const k = st.trim();
    Ye("idle"), H({
      templateId: je.templateId,
      groupName: Ze.trim() || je.defaultGroupName,
      selectedRoleKeys: [...Ie],
      memberNameOverrides: h,
      defaultLeadRoleKey: xe,
      ...k ? { worktreeSelector: k } : {},
      attachMissingMcp: !0
    });
  }, Ee = () => {
    const h = je.members.filter((k) => Ie.includes(k.roleKey)).map((k) => ({
      roleKey: k.roleKey,
      requestedName: (me[k.roleKey] ?? k.defaultName).trim(),
      isDefaultLead: k.roleKey === xe
    }));
    B({
      templateId: je.templateId,
      groupName: Ze.trim() || je.defaultGroupName,
      memberRequests: h,
      attachMissingMcp: !0
    });
  }, Fe = g?.botPromptText ?? g?.guidedGroupSetupPayload?.starterPromptZh ?? null, m = async () => {
    if (!Fe || !q) return;
    let h = !1;
    try {
      h = !!await q(Fe);
    } catch {
      h = !1;
    }
    h ? Ye("copied") : (Ye("failed"), Ve(!0));
  }, D = g?.memberStatuses ?? [], dt = D.filter(
    (h) => h.state === "ready_linked"
  ).length, rt = D.length, lt = E.length === 0 && L.length === 0, kt = b ? "正在接入本工程…" : K === "orca-group" && ae ? `导入「${ae.name}」（${nt} 位成员）` : `接入已选 ${nt} 位 Bot`, wt = (h) => /* @__PURE__ */ e.jsxs(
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
                onClick: J,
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
            Qe && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: ue,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            nt,
            " / ",
            ft,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Je.map((k) => {
          const V = Se.has(k.botId), De = V && k.botId === ne, ut = k.hostLabel ?? (k.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${V ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${k.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${k.botId}`,
                      "aria-label": `选择 ${k.displayName}`,
                      checked: V,
                      onChange: () => pt(k.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${k.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: k.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${k.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${k.botId}`,
                          children: ut
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${k.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: k.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: k.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${De ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${k.botId}`,
                    "aria-pressed": De,
                    onClick: () => y(k.botId),
                    children: De ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            k.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: ve,
              onChange: (k) => be(k.target.checked)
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
              "aria-selected": F === "import-group",
              className: `ovs-wizard-tab-btn ${F === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => Q("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": F === "create-template",
              className: `ovs-wizard-tab-btn ${F === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => Q("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        u && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${x}`,
            role: x === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": x,
            children: u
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
        F === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${K === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": K === "orca-group",
                          onClick: () => fe("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${K === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": K === "custom-bots",
                          onClick: () => fe("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  K === "orca-group" && Ge.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    p && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: ie,
                        onChange: (h) => Oe(h.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": p,
                        onClick: () => de((h) => !h),
                        children: p ? "收起其他项目群组" : `展开其他项目群组 (${Ge.length})`
                      }
                    )
                  ] }),
                  K === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${oe === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": oe === "local",
                            onClick: () => A("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${oe === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": oe === "all",
                            onClick: () => A("all"),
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
                      onClick: M,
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
                        onClick: () => Q("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : K === "orca-group" ? se.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => fe("custom-bots"),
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
                    children: se.map((h) => {
                      const k = ae?.groupId === h.groupId, V = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${k ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${h.groupId}`,
                          "aria-pressed": k,
                          onClick: () => ke(h),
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
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.members.map((De) => De.displayName).join(" · ") })
                          ]
                        },
                        h.groupId
                      );
                    })
                  }
                ),
                ae && wt(`成员勾选：${ae.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || !ae || nt === 0,
                    onClick: Te,
                    children: kt
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                wt("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || nt === 0,
                    onClick: Te,
                    children: kt
                  }
                ) })
              ] })
            ]
          }
        ),
        F === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Zt.map((h) => {
                    const k = h.templateId === je.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${k ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${h.templateId}`,
                        "aria-pressed": k,
                        onClick: () => Ke(h.templateId),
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
                  "aria-expanded": Ae,
                  onClick: () => Pe((h) => !h),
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
                            value: Ze,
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
                            value: st,
                            onChange: (h) => ct(h.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: je.members.map((h) => {
                      const k = Ie.includes(h.roleKey), V = h.roleKey === xe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${k ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${h.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${h.roleKey}`,
                                checked: k,
                                onChange: () => Be(h.roleKey)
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
                                    disabled: !k,
                                    value: me[h.roleKey] ?? h.defaultName,
                                    onChange: (De) => Y((ut) => ({
                                      ...ut,
                                      [h.roleKey]: De.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !k,
                                    className: `ovs-crown-btn ${V ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${h.roleKey}`,
                                    onClick: () => we(h.roleKey),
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
                    disabled: b || Ie.length === 0,
                    onClick: We,
                    children: b ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: b,
                    onClick: Ee,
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
                            dt,
                            " / ",
                            rt
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: D.map((h) => {
                      const k = es[h.state] ?? es.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${h.roleKey}`,
                          "data-approval-state": h.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: h.isDefaultLead ? `★ ${h.displayName}` : h.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${k.cls}`, children: k.label })
                          ]
                        },
                        h.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Fe && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": ze,
                    onClick: () => Ve((h) => !h),
                    children: ze ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                ze && /* @__PURE__ */ e.jsxs(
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
                          children: Fe
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: _e === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": _e,
                          onClick: () => {
                            m();
                          },
                          children: _e === "copied" ? "已重新复制 ✓" : _e === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
  return Ot[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Wi({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: i,
  activeExecutionPlan: n,
  conflictSessions: l,
  autoApprovePolicy: c,
  conflictAuditLog: b,
  rolledBackAuditIds: g,
  activeComparePatchId: u,
  activeCompareCandidateId: x,
  onClose: v,
  onAcceptPatch: f,
  onRejectPatch: N,
  onToggleComparePatch: M,
  onSelectNeedsMeOption: R,
  onFreeformNeedsMeReply: H,
  onToggleSplitCompareCandidate: B,
  onToggleAutoApprovePolicy: q,
  onRollbackConflictAudit: E
}) {
  if (!t) return null;
  const L = new Set(g), $ = [...b].reverse().find((O) => !L.has(O.auditId));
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
              onClick: v,
              children: "×"
            }
          )
        ] }),
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map((O) => {
              const F = O.conflictId ? l.find((Q) => Q.conflictId === O.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                fs,
                {
                  locale: a,
                  card: O,
                  activePlan: n,
                  conflictSession: F,
                  autoApprovePolicy: c,
                  conflictAuditLog: b,
                  rolledBackAuditIds: g,
                  activeCompareCandidateId: x,
                  onSelectOption: R,
                  onFreeformReply: H,
                  onToggleSplitComparePatch: B,
                  onToggleAutoApprovePolicy: q,
                  onRollbackConflictAudit: E
                },
                O.decisionId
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
                  onClick: () => E($.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((O) => {
          const F = bi(O.authorBotId), Q = u === O.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${O.patchId}`,
              style: { borderLeftColor: F.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${F.colorHex}26`,
                        color: F.colorHex,
                        borderColor: `${F.colorHex}66`
                      },
                      children: F.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: O.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${O.patchId}`,
                      onClick: () => f(O.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Q ? "aio-btn-active" : ""}`,
                      onClick: () => M(O.patchId),
                      children: Q ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => N(O.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            O.patchId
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
function Ui({ project: t, clip: a, queueAvailable: s, ready: i, quote: n, run: l, adopt: c, audition: b, openSettings: g }) {
  const [u, x] = o.useState(!1), [v, f] = o.useState([]), [N, M] = o.useState(""), [R, H] = o.useState(5), [B, q] = o.useState("480p"), [E, L] = o.useState("16:9"), [$, O] = o.useState(!1), [F, Q] = o.useState({}), [K, w] = o.useState(), [j, W] = o.useState(!1), [oe, A] = o.useState(), U = t.modelPoolConfig ?? os, P = o.useMemo(() => is(U.customFalEndpoints).filter((p) => p.modality === "video" && U.enabledModelIds.includes(p.modelId)), [U]), X = a?.id ?? "new-shot", Z = o.useMemo(() => {
    const p = v.filter((ie) => P.some((Oe) => Oe.modelId === ie)), de = (ie) => F[ie]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: X,
      prompt: N.trim(),
      endpointIds: (p.length ? p : P.slice(0, 1).map((ie) => ie.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: R,
      resolution: B,
      aspectRatio: E,
      audio: $,
      startImageUrl: F.startImageUrl?.trim() || void 0,
      endImageUrl: F.endImageUrl?.trim() || void 0,
      videoUrl: F.videoUrl?.trim() || void 0,
      referenceImageUrls: de("referenceImageUrls"),
      referenceVideoUrls: de("referenceVideoUrls"),
      referenceAudioUrls: de("referenceAudioUrls")
    };
  }, [N, P, v, u, X, t.id, R, B, E, $, F]);
  o.useEffect(() => {
    if (!s || !i || !n || !Z.prompt || !Z.endpointIds.length || !Z.durationSec || Z.durationSec < 2 || Z.durationSec > 45) return;
    let p = !0;
    const de = setTimeout(() => {
      n(Z).then((ie) => {
        p && w({ request: Z, quote: ie });
      }).catch(() => {
        p && w({ request: Z, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      p = !1, clearTimeout(de);
    };
  }, [s, i, n, Z, t.costLedger, t.budgetGuard]);
  const ne = K?.request === Z ? K.quote : void 0, te = ne?.ok ? ne.reservedCostUsd : ne?.estimatedCostUsd, ve = t.tracks.filter((p) => p.kind === "take-candidates").flatMap((p) => p.clips.flatMap((de) => de.takes.filter((ie) => ie.mediaRef.metadata?.gatewayProviderId === "fal").map((ie) => ({ carrier: de, take: ie })))), be = async () => {
    if (!(j || !ne?.ok)) {
      W(!0), A(void 0);
      try {
        A(await l({ ...Z, confirmedMaxCostUsd: ne.reservedCostUsd }));
      } catch {
        A({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        W(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    s ? i ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: j, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: u, onChange: (p) => x(p.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: u,
            value: u ? [...Z.endpointIds] : Z.endpointIds[0] ?? "",
            onChange: (p) => f(Array.from(p.target.selectedOptions, (de) => de.value).slice(0, 3)),
            children: [
              !P.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              P.map((p) => /* @__PURE__ */ e.jsx("option", { value: p.modelId, children: p.displayName }, p.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面描述",
        /* @__PURE__ */ e.jsx("textarea", { value: N, maxLength: 4e3, onChange: (p) => M(p.target.value) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: R, onChange: (p) => H(Number(p.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: B, onChange: (p) => q(Ea.parse(p.target.value)), children: Ea.options.map((p) => /* @__PURE__ */ e.jsx("option", { children: p }, p)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: E, onChange: (p) => L(Fa.parse(p.target.value)), children: Fa.options.map((p) => /* @__PURE__ */ e.jsx("option", { children: p }, p)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: $, onChange: (p) => O(p.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        xi.map(([p, de]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          de,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: F[p] ?? "",
              placeholder: p.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ie) => Q({ ...F, [p]: ie.target.value })
            }
          )
        ] }, p))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        te !== void 0 && `预占 $${te.toFixed(2)} · `,
        ne?.ok ? "预算充足" : ne?.messageZh ?? "填写生成参数后显示预算与费用。",
        ne?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void be(), disabled: !ne?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头直出仅在桌面端可用。当前处于离线演示模式，不会发起外部请求或产生费用。" }),
    (j || oe) && /* @__PURE__ */ e.jsx("p", { role: "status", children: j ? "正在生成并下载候选镜头…" : oe?.messageZh }),
    oe?.lanes?.filter((p) => !p.ok).map((p) => /* @__PURE__ */ e.jsxs("small", { children: [
      p.endpointId,
      "：",
      p.errorMessage ?? "生成失败"
    ] }, p.endpointId)),
    ve.map(({ carrier: p, take: de }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: de.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => b(p.id, de.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => c(de.id), children: "采用到主轨 V1" })
    ] }, de.id))
  ] });
}
export {
  Ti as A,
  ln as B,
  Si as D,
  zi as E,
  Ui as F,
  Ai as G,
  wi as I,
  Ei as M,
  Oi as O,
  Wi as P,
  Pi as S,
  Hi as T,
  Ha as W,
  ki as a,
  Xt as b,
  La as c,
  pn as d,
  Ci as e,
  ji as f,
  $i as g,
  _i as h,
  xs as i,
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
  Ya as t,
  Ii as u
};
