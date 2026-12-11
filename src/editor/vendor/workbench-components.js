/* Bundled offline from IcestoneTech/video-studio-core@505db1f2df2362e809a532ab435d36825d5f1134 (@ovs/workbench-ui) */
import { a0 as oa, w as ws, B as Ss, a1 as Jt, i as Nt, K as as, D as Qt, a2 as Ms, a3 as Is, a4 as _s, a5 as Ts, h as Sa, a6 as Ot, a7 as At, a8 as Ma, a9 as Ia, aa as Es, ab as ss, ac as _a, ad as Fs, ae as $s, af as ns, ag as Ds, ah as Rs, I as Oe, J as Ta, ai as As, getMathExplainerTemplate as ea, e as Os, d as Ps, MATH_EXPLAINER_TEMPLATES as Ea, aj as zs, E as Ls, ak as Bs, al as Hs, am as Ws, an as Na, ao as Us, ap as ra, aq as is, ar as Vs, as as Zs, at as Gs, au as os, av as rs, aw as Ks, ax as qs, ay as Xs, az as Ys, aA as Zt, H as Fa, k as $a } from "./core-schema.js";
import { r as i, j as e } from "./react-vendor.js";
import { c as Js, e as Qs, N as en, g as la, a as Da, r as Ra, W as tn, p as an, C as sn, b as ls, d as nn, f as on, h as Gt, i as rn, j as ln, k as dn, l as ta, m as ds, n as da, M as Aa, P as Oa } from "./ovs-engines.js";
const cn = Js();
function aa(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const o of [...t, ...cn])
    a.has(o.id) || (a.add(o.id), s.push(o));
  return s;
}
function Pa(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Qs(t) };
  } catch (a) {
    return a instanceof en ? {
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
function za() {
  return new tn();
}
function Ci(t) {
  return an(t);
}
function La(t) {
  const a = t.width ?? 320, s = t.height ?? 180, o = t.decodedFrames?.[t.activeClip?.id ?? ""] ?? la(a, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), n = aa(t.luts), r = t.transitionBlend;
  if (r) {
    const c = r.fadeFromBlack ? Da(a, s, [10, 14, 24, 255]) : (r.fromSeed ? t.decodedFrames?.[r.fromSeed] : void 0) ?? (r.fromSeed && r.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(a, s, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: r.fromSeed
    }) : o), b = r.fadeToBlack ? Da(a, s, [10, 14, 24, 255]) : (r.toSeed ? t.decodedFrames?.[r.toSeed] : void 0) ?? (r.toSeed && r.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? la(a, s, {
      frameIndex: t.playhead.value + 8,
      clipSeed: r.toSeed,
      includeChromaPatch: !0
    }) : o), g = t.graph.nodes.find((x) => x.kind === "output"), u = g ? t.graph.edges.find((x) => x.toNodeId === g.id) : void 0;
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
            label: `Transition (${r.presetId})`,
            position: { x: g.position.x - 120, y: g.position.y },
            enabled: !0,
            params: {
              presetId: r.presetId,
              progress: Math.max(0, Math.min(1, r.progress)),
              easing: r.easing ?? "easeInOut",
              smoothness: r.smoothness ?? 0.25,
              strength: r.strength ?? 0.4,
              squaresX: r.squaresX ?? 16,
              squaresY: r.squaresY ?? 10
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
      }) : Ra(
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
    sourceFrame: o,
    luts: n
  }) : Ra(
    {
      graph: t.graph,
      sourceFrame: o,
      luts: n
    },
    t.capability
  );
}
const un = [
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
  const s = a.videoCodec ?? "h264_videotoolbox", o = a.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: o,
    videoCodec: s,
    audioCodec: a.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: a.width ?? t.settings.width,
    height: a.height ?? t.settings.height,
    fps: a.fps ?? t.settings.fps,
    bitrateKbps: a.bitrateKbps ?? 18e3,
    pixelFormat: a.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: a.outputFileName ?? `${t.id}-rev${t.revision}.${o}`
  };
}
function mn(t, a, s) {
  const o = `${t.id}-rev${t.revision}`, n = t.tracks.filter(
    (v) => v.kind !== "take-candidates"
  ), r = t.tracks.length - n.length, c = n.reduce(
    (v, f) => v + f.clips.length,
    0
  ), b = t.tracks.reduce((v, f) => v + f.clips.length, 0);
  if (a === "otio") {
    const v = Ba(t, "otio", s);
    return {
      format: a,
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
    const v = Ba(t, "fcpxml", s);
    return {
      format: a,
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
            committedTracks: n.length,
            committedClips: c,
            excludedTakeCandidateTracks: r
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
          value: String(r)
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
  const o = s.provider !== void 0 ? s.provider : ya;
  if (!o)
    return mn(t, a, s);
  const n = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const v = o.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), f = o.validateOtioDocument(v.json);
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
    const v = o.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), f = o.validateFcpxmlDocument(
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
  const r = o.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), c = s.outputDir ?? ".work/renders";
  let b = s.overlayAssets;
  if (!b && s.captureOverlayAssets) {
    const v = s.captureOverlayAssets(t, r, { outputDir: c });
    v && typeof v == "object" && !("then" in v && typeof v.then == "function") && (b = v);
  }
  const g = b !== void 0 && Object.keys(b).length > 0, u = o.planFfmpegRender(t, r, {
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
    fileName: r.outputFileName,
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
async function pn(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Xt(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const o = s.provider !== void 0 ? s.provider : ya, n = o ? o.createDefaultLocalRenderSpec(t, s.localRender) : ja(t, s.localRender), r = s.outputDir ?? ".work/renders", b = {
      ...await s.captureOverlayAssets(t, n, {
        outputDir: r,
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
function Ba(t, a, s = {}) {
  const o = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, n = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return oa.parse({
      id: o,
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
      id: o,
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
  const r = s.provider !== void 0 ? s.provider : ya, c = r ? r.createDefaultLocalRenderSpec(t, s.localRender) : ja(t, s.localRender);
  return oa.parse({
    id: o,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: n
  });
}
const Dt = 0.25, Rt = 8, ca = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function hn(t, a) {
  const s = Qt(t), o = Qt(a);
  return s.num === o.num && s.den === o.den;
}
function va(t, a) {
  return hn(t.rate, a) ? { value: t.value, rate: a } : as(t, a, "nearest");
}
function ki(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((o) => o.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Mt(t, a) {
  return va(t.sourceRange.duration, a).value;
}
function bn(t, a = 15) {
  const s = t.settings.fps, o = Math.max(1, Math.round(s));
  let n = o * a;
  for (const r of t.tracks)
    for (const c of r.clips) {
      const b = c.timelineStart.value + Mt(c, s);
      b > n && (n = b);
    }
  return Math.max(o, n);
}
function Ha(t, a) {
  if (a === "in")
    return ca.find((o) => o > t + 1e-6) ?? Rt;
  for (let s = ca.length - 1; s >= 0; s--) {
    const o = ca[s];
    if (o < t - 1e-6)
      return o;
  }
  return Dt;
}
function xn(t) {
  const a = t.settings.fps, s = [];
  for (const o of t.tracks)
    if (o.kind === "audio") {
      for (const n of o.markers)
        if (n.kind === "beat" && n.beat) {
          const r = va(n.time, a);
          r.value >= 0 && s.push({
            id: n.beat.id,
            frame: r.value,
            time: r,
            isDownbeat: n.beat.isDownbeat,
            strength: n.beat.strength,
            barIndex: n.beat.barIndex,
            beatIndex: n.beat.beatIndex,
            trackId: o.id,
            clipId: null
          });
        }
      for (const n of o.clips) {
        if (!n.enabled) continue;
        const r = va(n.sourceRange.duration, a);
        for (const c of n.beatMarkers) {
          if (c.time.value < 0 || ws(c.time, r) > 0) continue;
          const b = Ss(n.timelineStart, c.time, a);
          b.value >= 0 && s.push({
            id: c.id,
            frame: b.value,
            time: b,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: o.id,
            clipId: n.id
          });
        }
      }
    }
  return s.sort((o, n) => o.frame !== n.frame ? o.frame - n.frame : o.isDownbeat !== n.isDownbeat ? o.isDownbeat ? -1 : 1 : o.strength !== n.strength ? n.strength - o.strength : o.id.localeCompare(n.id)), s;
}
function fn(t, a, s) {
  const o = Math.max(0, Math.floor(t)), n = Math.max(1, o), r = Math.max(1, Math.round(a)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, b = Math.max(1, Math.round(r * c)), g = [4, 5, 3, 2].find(
    (f) => b >= f && b % f === 0
  ), u = g ?? (b >= 4 ? 4 : Math.max(1, b)), x = [];
  let v = -1;
  for (let f = 0; f <= o; f += b) {
    f !== v && (x.push({
      frame: f,
      pct: Math.min(100, f / n * 100),
      label: Jt(Nt(f, a)),
      isMajor: !0
    }), v = f);
    for (let N = 1; N < u; N += 1) {
      const I = g ? f + b / g * N : f + Math.round(b * N / u);
      I <= v || I >= f + b || I > o || (x.push({
        frame: I,
        pct: Math.min(100, I / n * 100),
        label: "",
        isMajor: !1
      }), v = I);
    }
  }
  return x;
}
function vn(t, a = 48) {
  let s = 2166136261;
  for (let r = 0; r < t.length; r++)
    s ^= t.charCodeAt(r), s = Math.imul(s, 16777619);
  const o = [], n = Math.max(8, a);
  for (let r = 0; r < n; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, b = 0.5 + 0.5 * Math.sin(r / n * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * b);
    o.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return o;
}
function wi(t) {
  return Ms(t);
}
function Si(t, a) {
  return Is(t, a);
}
const Wa = Object.freeze([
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
]), Mi = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Ii = Object.freeze([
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
function _i(t, a = 120, s = 48e3) {
  const o = Math.max(1, Math.min(30, t)), n = Math.max(60, Math.min(200, a)), r = Math.round(o * s), c = new Float32Array(r), b = Math.round(60 / n * s), g = Math.round(0.025 * s);
  for (let u = 0; u < r; u += b) {
    const x = Math.min(r, u + g);
    for (let v = u; v < x; v += 1) {
      const f = 1 - (v - u) / g, N = (v - u) / s;
      c[v] = 0.85 * f * Math.sin(2 * Math.PI * 120 * N);
    }
  }
  return c;
}
const cs = "ovs.workbench.layout.v1", us = 356, Et = 304, gn = 580, ms = 312, Ft = 240, Nn = 540, ps = 260, ua = 168, yn = 52, Bt = 8, hs = 42, jn = 360, Cn = 260, kn = 300, bs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function ft(t, a, s) {
  const o = Math.max(a, s), n = Math.round(t);
  return Math.max(a, Math.min(o, n));
}
function xs(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function wn(t, a, s) {
  const o = (a ? Bt : 0) + (s ? Bt : 0), c = (a ? Et : 0) + (s ? Ft : hs) + o, b = Math.min(
    jn,
    Math.max(Cn, t - c)
  );
  return t < 480 ? Math.min(b, Math.max(180, Math.floor(t * 0.45))) : b;
}
function ma(t, a, s, o) {
  const n = Number.isFinite(t) && t > 0 ? t : 1440, r = Number.isFinite(a) && a > 0 ? a : 900, c = o?.leftHubActive ?? !0, b = o?.rightDrawerOpen ?? !0, g = (c ? Bt : 0) + (b ? Bt : 0), u = wn(
    n,
    c,
    b
  ), x = Math.max(
    180,
    Math.min(gn, Math.floor(n * 0.45))
  ), v = Math.max(
    180,
    Math.min(Nn, Math.floor(n * 0.4))
  );
  let f, N, I, D, H, B;
  if (c && b) {
    const ee = Math.max(
      0,
      Math.floor(n - g - u)
    ), q = Math.min(Et, x), w = Math.min(Ft, v);
    f = ft(s.leftHubWidth, q, x), N = ft(
      s.rightDrawerWidth,
      w,
      v
    );
    let C = f + N - ee;
    if (C > 0) {
      const O = Math.max(0, N - w), U = Math.min(C, O);
      N -= U, C -= U;
    }
    if (C > 0) {
      const O = Math.max(0, f - q), U = Math.min(C, O);
      f -= U, C -= U;
    }
    if (C > 0) {
      const O = Math.min(C, Math.max(0, N - 160));
      N -= O, C -= O;
    }
    if (C > 0) {
      const O = Math.min(C, Math.max(0, f - 180));
      f -= O, C -= O;
    }
    if (C > 0) {
      const O = Math.min(C, N);
      N -= O, C -= O, f = Math.max(0, f - C);
    }
    const W = Math.max(
      0,
      Math.floor(n - N - g - u)
    ), re = Math.max(
      0,
      Math.floor(n - f - g - u)
    );
    D = Math.max(f, Math.min(x, W)), I = Math.min(Et, D), B = Math.max(N, Math.min(v, re)), H = Math.min(Ft, B);
  } else if (c) {
    const ee = Math.max(
      0,
      Math.floor(
        n - hs - g - u
      )
    );
    D = Math.max(
      Math.min(Et, ee),
      Math.min(x, ee)
    ), I = Math.min(Et, D), f = ft(s.leftHubWidth, I, D), B = v, H = Math.min(Ft, B), N = ft(s.rightDrawerWidth, H, B);
  } else if (b) {
    const ee = Math.max(
      0,
      Math.floor(n - g - u)
    );
    B = Math.max(
      Math.min(Ft, ee),
      Math.min(v, ee)
    ), H = Math.min(Ft, B), N = ft(s.rightDrawerWidth, H, B), D = x, I = Math.min(Et, D), f = ft(s.leftHubWidth, I, D);
  } else
    D = x, I = Math.min(Et, D), f = ft(s.leftHubWidth, I, D), B = v, H = Math.min(Ft, B), N = ft(s.rightDrawerWidth, H, B);
  const Y = yn + Bt, E = Math.max(
    0,
    Math.floor(r - Y - ua)
  ), L = Math.min(
    kn,
    E
  ), $ = Math.max(
    ua,
    Math.floor(r - Y - L)
  ), R = Math.min(ua, $), _ = ft(
    s.timelineHeight,
    R,
    $
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: N,
    timelineHeight: _,
    bounds: {
      leftMin: I,
      leftMax: D,
      rightMin: H,
      rightMax: B,
      timelineMin: R,
      timelineMax: $
    }
  };
}
function Sn() {
  const t = {
    leftHubWidth: us,
    rightDrawerWidth: ms,
    timelineHeight: ps,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(cs);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const o = s, n = typeof o.leftHubWidth == "number" && Number.isFinite(o.leftHubWidth) && o.leftHubWidth > 0 ? Math.round(o.leftHubWidth) : t.leftHubWidth, r = typeof o.rightDrawerWidth == "number" && Number.isFinite(o.rightDrawerWidth) && o.rightDrawerWidth > 0 ? Math.round(o.rightDrawerWidth) : t.rightDrawerWidth, c = typeof o.timelineHeight == "number" && Number.isFinite(o.timelineHeight) && o.timelineHeight > 0 ? Math.round(o.timelineHeight) : t.timelineHeight, b = xs(o.trackDensity) ? o.trackDensity : t.trackDensity;
    return {
      leftHubWidth: n,
      rightDrawerWidth: r,
      timelineHeight: c,
      trackDensity: b
    };
  } catch {
    return t;
  }
}
function Mn(t) {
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
function Ua() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function Ti(t, a) {
  const s = a?.leftHubActive ?? !0, o = a?.rightDrawerOpen ?? !0, [n, r] = i.useState(
    () => Sn()
  ), [c, b] = i.useState(() => Ua()), [g, u] = i.useState("none"), [x, v] = i.useState(!1);
  i.useEffect(() => {
    if (typeof window > "u") return;
    const U = () => {
      const G = t.current?.getBoundingClientRect(), ne = Ua(), ie = G && Number.isFinite(G.width) && G.width > 0 ? Math.round(G.width) : ne.width, ye = G && Number.isFinite(G.height) && G.height > 0 ? Math.round(G.height) : ne.height;
      b(
        (fe) => fe.width === ie && fe.height === ye ? fe : { width: ie, height: ye }
      );
    };
    U(), window.addEventListener("resize", U);
    let P = null;
    return typeof ResizeObserver < "u" && t.current && (P = new ResizeObserver((X) => {
      const G = X[0];
      if (!G) return;
      const { width: ne, height: ie } = G.contentRect;
      if (ne > 0 && ie > 0) {
        const ye = Math.round(ne), fe = Math.round(ie);
        b(
          (p) => p.width === ye && p.height === fe ? p : { width: ye, height: fe }
        );
      }
    }), P.observe(t.current)), () => {
      window.removeEventListener("resize", U), P?.disconnect();
    };
  }, [t]);
  const f = i.useMemo(
    () => ma(
      c.width,
      c.height,
      {
        leftHubWidth: n.leftHubWidth,
        rightDrawerWidth: n.rightDrawerWidth,
        timelineHeight: n.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: o }
    ),
    [
      c.width,
      c.height,
      n.leftHubWidth,
      n.rightDrawerWidth,
      n.timelineHeight,
      s,
      o
    ]
  ), { bounds: N, leftHubWidth: I, rightDrawerWidth: D, timelineHeight: H } = f, B = n.trackDensity, Y = bs[B], E = i.useCallback(
    (U) => {
      r((P) => {
        const X = U(P);
        return Mn(X), X;
      });
    },
    []
  ), L = i.useCallback(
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
          { leftHubActive: s, rightDrawerOpen: o }
        ), G = ft(
          U,
          X.bounds.leftMin,
          X.bounds.leftMax
        ), ne = s && o && P.rightDrawerWidth > X.rightDrawerWidth ? X.rightDrawerWidth : P.rightDrawerWidth;
        return P.leftHubWidth === G && P.rightDrawerWidth === ne ? P : { ...P, leftHubWidth: G, rightDrawerWidth: ne };
      });
    },
    [c.width, c.height, s, o, E]
  ), $ = i.useCallback(() => {
    L(us);
  }, [L]), R = i.useCallback(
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
          { leftHubActive: s, rightDrawerOpen: o }
        ), G = ft(
          U,
          X.bounds.rightMin,
          X.bounds.rightMax
        ), ne = s && o && P.leftHubWidth > X.leftHubWidth ? X.leftHubWidth : P.leftHubWidth;
        return P.rightDrawerWidth === G && P.leftHubWidth === ne ? P : { ...P, leftHubWidth: ne, rightDrawerWidth: G };
      });
    },
    [c.width, c.height, s, o, E]
  ), _ = i.useCallback(() => {
    R(ms);
  }, [R]), ee = i.useCallback(
    (U) => {
      if (!Number.isFinite(U)) return;
      const P = ft(
        U,
        N.timelineMin,
        N.timelineMax
      );
      E(
        (X) => X.timelineHeight === P ? X : { ...X, timelineHeight: P }
      );
    },
    [N.timelineMin, N.timelineMax, E]
  ), q = i.useCallback(() => {
    const U = ft(
      ps,
      N.timelineMin,
      N.timelineMax
    );
    E((P) => ({ ...P, timelineHeight: U }));
  }, [N.timelineMin, N.timelineMax, E]), w = i.useCallback(
    (U) => {
      xs(U) && E(
        (P) => P.trackDensity === U ? P : { ...P, trackDensity: U }
      );
    },
    [E]
  ), C = i.useCallback(() => {
    u((U) => U === "preview" ? "none" : "preview");
  }, []), W = i.useCallback(() => {
    u((U) => U === "timeline" ? "none" : "timeline");
  }, []), re = i.useCallback(() => {
    u("none");
  }, []), O = i.useMemo(
    () => ({
      "--aio-left-hub-width": `${I}px`,
      "--aio-right-drawer-width": `${D}px`,
      "--aio-timeline-height": `${H}px`,
      "--aio-track-row-height": `${Y}px`
    }),
    [I, D, H, Y]
  );
  return {
    leftHubWidth: I,
    rightDrawerWidth: D,
    timelineHeight: H,
    trackDensity: B,
    trackRowHeight: Y,
    bounds: N,
    expandedZone: g,
    isResizing: x,
    layoutStyle: O,
    setLeftHubWidth: L,
    resetLeftHubWidth: $,
    setRightDrawerWidth: R,
    resetRightDrawerWidth: _,
    setTimelineHeight: ee,
    resetTimelineHeight: q,
    setTrackDensity: w,
    toggleExpandPreview: C,
    toggleExpandTimeline: W,
    restoreExpandedZone: re,
    setIsResizing: v
  };
}
const In = 16;
function Ei({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: o,
  min: n,
  max: r,
  reverseDelta: c = !1,
  stepPx: b = In,
  title: g,
  onResizeStart: u,
  onResize: x,
  onResizeEnd: v,
  onReset: f
}) {
  const [N, I] = i.useState(!1), D = i.useRef(null), H = i.useRef(null), B = i.useRef({
    min: n,
    max: r,
    reverseDelta: c,
    orientation: a,
    onResize: x,
    onResizeEnd: v
  });
  B.current = {
    min: n,
    max: r,
    reverseDelta: c,
    orientation: a,
    onResize: x,
    onResizeEnd: v
  };
  const Y = i.useCallback(() => {
    const $ = D.current;
    if ($) {
      if (D.current = null, H.current = null, $.cleanup(), $.captureElement && typeof $.captureElement.releasePointerCapture == "function")
        try {
          $.captureElement.releasePointerCapture($.pointerId);
        } catch {
        }
      I(!1), B.current.onResizeEnd?.();
    }
  }, []);
  i.useEffect(() => () => {
    Y();
  }, [Y]);
  const E = ($) => {
    if (typeof $.button == "number" && $.button !== 0) return;
    $.preventDefault(), $.stopPropagation(), Y();
    const R = $.currentTarget, _ = $.pointerId;
    if (H.current = _, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(_);
      } catch {
      }
    const ee = a === "vertical" ? $.clientX : $.clientY, q = o, w = (W) => {
      const re = W;
      if (H.current !== null && typeof re.pointerId == "number" && re.pointerId !== H.current)
        return;
      const O = B.current, U = O.orientation === "vertical" ? re.clientX : re.clientY;
      if (!Number.isFinite(U)) return;
      const P = U - ee, X = O.reverseDelta ? -P : P, G = Math.max(
        O.min,
        Math.min(Math.max(O.min, O.max), Math.round(q + X))
      );
      O.onResize(G);
    }, C = (W) => {
      W.type !== "blur" && H.current !== null && typeof W.pointerId == "number" && W.pointerId !== H.current || Y();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", C), window.addEventListener("pointercancel", C), window.addEventListener("blur", C)), D.current = {
      startPos: ee,
      startValue: q,
      pointerId: $.pointerId,
      captureElement: R,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", C), window.removeEventListener("pointercancel", C), window.removeEventListener("blur", C));
      }
    }, I(!0), u?.();
  }, L = ($) => {
    let R = 0;
    if (a === "vertical" ? $.key === "ArrowRight" ? R = 1 : $.key === "ArrowLeft" && (R = -1) : $.key === "ArrowDown" ? R = 1 : $.key === "ArrowUp" && (R = -1), R === 0) return;
    $.preventDefault();
    const _ = (c ? -R : R) * b, ee = Math.max(
      n,
      Math.min(Math.max(n, r), Math.round(o + _))
    );
    x(ee);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": n,
      "aria-valuemax": Math.max(n, r),
      "aria-valuenow": Math.round(o),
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
function _n(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Tn(t, a, s, o, n, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (n > 0)
    return t === "zh-CN" ? `Orca Bots · ${n} 条待采纳` : `Orca Bots · ${n} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || o > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(o, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(o, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function En(t, a) {
  const s = a?.status ?? "not_connected", o = a?.branch ? ` · ${a.branch}` : "", n = a?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${o || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: n > 0 ? `GitHub${o} · ${n}` : `GitHub${o || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function Fi({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: o = null,
  defaultResponderName: n = null,
  splitCompareOpen: r = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: b,
  orcaHostProbe: g,
  activeBotCount: u,
  pendingProposalCount: x,
  pendingNeedsMeCount: v = 0,
  githubBinding: f,
  orcaPopoverOpen: N,
  githubPopoverOpen: I,
  systemPopoverOpen: D,
  onRenameProject: H,
  onToggleOrcaPopover: B,
  onToggleGitHubPopover: Y,
  onToggleSplitCompare: E,
  onTogglePluginProposals: L,
  onOpenExportModal: $,
  onToggleLocale: R,
  onToggleSystemPopover: _
}) {
  const [ee, q] = i.useState(!1), [w, C] = i.useState(t), W = () => {
    q(!1);
    const X = w.trim();
    X && X !== t ? H(X) : C(t);
  }, re = _n(g, b), O = Tn(
    a,
    g,
    b,
    u,
    x,
    v
  ), U = En(a, f), P = x + v;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          ee ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: w,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (X) => C(X.target.value),
              onBlur: W,
              onKeyDown: (X) => {
                X.key === "Enter" && W(), X.key === "Escape" && (C(t), q(!1));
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
                C(t), q(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${re}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  o ?? "Orca 原生协作群",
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
              className: `aio-pill-btn ${r ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": r,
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
              className: `aio-icon-btn ${D ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": D,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: _,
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${re}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: O })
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
              onClick: Y,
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
              onClick: R,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${D ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": D,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: _,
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
const Fn = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function $n(t, a, s) {
  const o = s?.x ?? 0.5, n = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + o * 80),
      y: Math.round(555 + n * 24)
    };
  const r = Fn[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(r.x + (o - 0.5) * 90),
    y: Math.round(r.y + (n - 0.5) * 40)
  };
}
function Dn(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const o = a.targetAnchor.replace(/"/g, '\\"'), n = t.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (n) {
      const r = t.getBoundingClientRect(), c = n.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const b = a.relativeOffset?.x ?? 0.5, g = a.relativeOffset?.y ?? 0.5, u = c.left - r.left + c.width * b, x = c.top - r.top + c.height * g, v = Math.max(24, r.width - 320), f = Math.max(24, r.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(v, u))),
          y: Math.round(Math.max(12, Math.min(f, x)))
        };
      }
    }
  }
  return $n(a.targetAnchor, s, a.relativeOffset);
}
function fs(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const o = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= o;
}
function $i({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: o
}) {
  const [n, r] = i.useState(
    () => o ?? Date.now()
  ), [c, b] = i.useState(0), g = o ?? n;
  i.useEffect(() => {
    if (o !== void 0 || t.length === 0) return;
    r(Date.now());
    const x = setInterval(() => {
      r(Date.now());
    }, 1e3);
    return () => clearInterval(x);
  }, [o, t]), i.useEffect(() => {
    if (typeof window > "u") return;
    const x = () => b((f) => f + 1);
    window.addEventListener("resize", x);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(x) : null;
    return () => {
      window.removeEventListener("resize", x), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [t, s]);
  const u = i.useMemo(
    () => t.filter((x) => fs(x, g)).map((x, v) => ({
      bot: x,
      point: Dn(a?.current, x, v)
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
const Rn = 8, zt = 0.05, An = 184;
function Va(t) {
  let a = !0, s = !1;
  const o = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, n = (g) => {
    a && t.onMove(g);
  }, r = () => {
    t.windowTarget.removeEventListener("pointermove", n), t.windowTarget.removeEventListener("pointerup", b), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (a) {
      a = !1, r();
      try {
        t.onAbort();
      } finally {
        o();
      }
    }
  }, b = () => {
    if (a) {
      a = !1, r();
      try {
        t.onCommit();
      } catch (g) {
        t.onCommitError?.(g);
      } finally {
        o();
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
function On() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (a, s, o) => a === "Enter" ? t ? !1 : (t = !0, s(), !0) : a === "Escape" ? t ? !1 : (t = !0, o(), !0) : !1,
    handleExplicitSave: (a) => t ? !1 : (t = !0, a(), !0),
    handleBlur: (a, s) => t || a ? !1 : (t = !0, s(), !0)
  };
}
function Pn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function zn(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, o = /* @__PURE__ */ new Map();
  for (const n of t) {
    s[n.kind] += 1;
    const r = s[n.kind];
    if (n.kind === "video") {
      const c = `V${r}`;
      o.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? r === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (n.kind === "take-candidates") {
      const c = `T${r}`;
      o.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (n.kind === "audio") {
      const c = `A${r}`;
      o.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? r === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${r}`;
      o.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return o;
}
function Ln(t) {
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
function Bn(t, a) {
  const s = Math.max(1, Mt(t, a)), n = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(n, c);
  }
  const r = t.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(n, Math.round(r)) : n;
}
function Hn(t, a) {
  const s = t >= 0 ? "+" : "", o = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${o}s`;
}
function Za(t) {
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
function Di({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: o,
  tracks: n,
  playhead: r,
  selectedClipId: c,
  botPresence: b,
  botActions: g,
  canUndo: u = !1,
  canRedo: x = !1,
  lastTimelineError: v = null,
  nowMs: f,
  onSelectClip: N,
  onScrubPlayhead: I,
  onSplitAtPlayhead: D,
  onSplitClipAtFrame: H,
  onMoveClip: B,
  onTrimClip: Y,
  onRippleDeleteClip: E,
  onCloseTrackGaps: L,
  onSnapCutsToBeats: $,
  onToggleTrackSolo: R,
  onToggleTrackMute: _,
  onToggleTrackLock: ee,
  onAddVideoTrack: q,
  onAddAudioTrack: w,
  onInsertMediaClip: C,
  onUpsertSubtitleCue: W,
  onUndo: re,
  onRedo: O,
  onBeginTimelineTransaction: U,
  onEndTimelineTransaction: P,
  trackDensity: X,
  onChangeTrackDensity: G,
  isExpanded: ne = !1,
  onToggleExpand: ie
}) {
  const [ye, fe] = i.useState("select"), [p, de] = i.useState(!0), [le, Pe] = i.useState(1), [at, Ke] = i.useState("standard"), ke = X ?? at, Ve = i.useCallback(
    (d) => {
      G ? G(d) : Ke(d);
    },
    [G]
  ), Ne = i.useCallback((d) => {
    if (!Number.isFinite(d)) return 1;
    const T = Math.max(Dt, Math.min(Rt, d)), M = Math.round(T / zt) * zt, z = Math.max(Dt, Math.min(Rt, M));
    return Number(z.toFixed(2));
  }, []), [st, dt] = i.useState(!1), [Ie, K] = i.useState(null), [pe, Q] = i.useState(
    null
  ), [ge, De] = i.useState(null), [ze, Fe] = i.useState(null), [Ze, He] = i.useState(null), [je, it] = i.useState(
    () => f ?? Date.now()
  ), $e = i.useRef(null), qe = i.useRef(null), _e = i.useRef(null), Xe = i.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ge = i.useRef(null), Re = i.useRef(null), Le = i.useRef(null);
  Le.current = ge;
  const Ee = i.useRef(null);
  Ee.current = ze;
  const k = i.useRef(
    On()
  ), ae = i.useRef(null), se = i.useRef(null), Ce = f ?? je;
  i.useEffect(() => {
    if (f !== void 0 || b.length === 0) return;
    it(Date.now());
    const d = setInterval(() => {
      it(Date.now());
    }, 1e3);
    return () => clearInterval(d);
  }, [f, b]), i.useEffect(() => () => {
    ae.current?.dispose(), ae.current = null, Ge.current && clearTimeout(Ge.current), Re.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Re.current);
  }, []);
  const Se = i.useCallback((d) => {
    He(d), Ge.current && clearTimeout(Ge.current), Ge.current = setTimeout(() => {
      He(null);
    }, 3200);
  }, []);
  i.useEffect(() => {
    if (!v) {
      se.current = null;
      return;
    }
    v !== se.current && (se.current = v, Se(v));
  }, [v, Se]);
  const te = o.settings.fps, Ye = bn(o, 15), we = le < 1 ? Math.max(Ye, Math.round(Ye / le)) : Ye, Je = i.useMemo(
    () => n.reduce((d, T) => d + T.clips.length, 0),
    [n]
  ) === 0, lt = i.useMemo(
    () => zn(n, s),
    [n, s]
  ), Qe = i.useMemo(() => xn(o), [o]), ot = i.useMemo(
    () => Qe.filter((d) => d.isDownbeat).map((d) => d.frame),
    [Qe]
  ), et = i.useMemo(
    () => _s(o),
    [o]
  ), yt = i.useMemo(
    () => fn(we, te, le),
    [we, te, le]
  ), j = Math.min(
    100,
    Math.max(0, r.value / Math.max(1, we) * 100)
  );
  Xe.current = { zoom: le, displayTotalFrames: we, playheadPct: j };
  const J = i.useCallback(
    (d, T) => {
      const M = d.getBoundingClientRect(), z = $e.current?.getBoundingClientRect() ?? null, oe = d.scrollLeft, ce = d.clientWidth > 0 ? d.clientWidth : M.width, S = z && z.width > 0 ? Math.max(0, z.left - M.left + oe) : An, ve = z && z.width > 0 ? z.width : d.scrollWidth > S ? d.scrollWidth - S : ce > S ? Math.max(
        1,
        (T > 1 ? ce * T : ce) - S
      ) : 0, Ue = d.scrollWidth > ce ? d.scrollWidth - ce : T > 1 && ce > 0 ? Math.max(0, Math.round(ce * T) - ce) : 0;
      return {
        scrollRect: M,
        rulerRect: z,
        oldScrollLeft: oe,
        viewportWidth: ce,
        gutterWidth: S,
        trackWidth: ve,
        maxScrollLeft: Ue
      };
    },
    []
  ), xe = i.useCallback(
    (d) => {
      const T = qe.current;
      if (!T) return;
      const M = Xe.current, z = J(T, M.zoom);
      if (z.trackWidth <= 0) return;
      let oe;
      if (typeof d == "number" && Number.isFinite(d))
        oe = d;
      else {
        const Ue = z.scrollRect.left + z.gutterWidth - z.oldScrollLeft + M.playheadPct / 100 * z.trackWidth, rt = z.scrollRect.left + z.gutterWidth, ct = z.scrollRect.left + z.viewportWidth;
        Ue >= rt && Ue <= ct ? oe = Ue : oe = rt + Math.max(0, ct - rt) / 2;
      }
      const ce = oe - z.scrollRect.left - z.gutterWidth, ve = (z.oldScrollLeft + ce) / z.trackWidth * Math.max(1, M.displayTotalFrames);
      _e.current = {
        anchorFrame: ve,
        anchorViewportOffset: ce,
        gutterWidth: z.gutterWidth
      };
    },
    [J]
  ), me = i.useCallback(
    (d, T) => {
      _e.current || xe(T), Pe((M) => {
        const z = typeof d == "function" ? d(M) : d;
        return Ne(z);
      });
    },
    [xe, Ne]
  );
  i.useLayoutEffect(() => {
    const d = _e.current;
    if (!d) return;
    _e.current = null;
    const T = qe.current;
    if (!T) return;
    const M = J(T, le);
    if (M.trackWidth <= 0) return;
    const oe = d.anchorFrame / Math.max(1, we) * M.trackWidth - d.anchorViewportOffset, ce = Math.max(
      0,
      Math.min(M.maxScrollLeft, Math.round(oe))
    );
    T.scrollLeft = ce;
  }, [le, we, J]), i.useEffect(() => {
    const d = qe.current;
    if (!d) return;
    const T = (M) => {
      if (!(M.ctrlKey || M.metaKey)) return;
      M.preventDefault();
      const z = M.deltaY < 0, oe = z ? 1.2 : 1 / 1.2;
      me((ce) => {
        let S = Ne(ce * oe);
        return z && S <= ce && ce < Rt ? S = Ne(ce + zt) : !z && S >= ce && ce > Dt && (S = Ne(ce - zt)), S;
      }, M.clientX);
    };
    return d.addEventListener("wheel", T, { passive: !1 }), () => {
      d.removeEventListener("wheel", T);
    };
  }, [Ne, me]);
  const We = i.useCallback(
    (d) => {
      const T = d && d > 0 ? d : $e.current?.getBoundingClientRect().width || 960, M = Math.max(1, we / Math.max(1, te));
      return Math.max(10, T / M);
    },
    [we, te]
  ), tt = i.useCallback(
    (d) => {
      const T = [];
      for (const M of n)
        for (const z of M.clips) {
          if (d && z.id === d) continue;
          const oe = z.timelineStart.value, ce = oe + Mt(z, te);
          T.push(oe, ce);
        }
      return T;
    },
    [n, te]
  ), Be = i.useCallback(
    (d, T) => Ts({
      rawFrame: d,
      snappingEnabled: p,
      snapTolerancePx: Rn,
      zoomPxPerSec: We(T?.laneWidthPx),
      fps: te,
      playheadFrame: T?.excludePlayhead ? -1 : r.value,
      clipEdgeFrames: tt(T?.excludeClipId),
      downbeatFrames: ot
    }),
    [
      p,
      We,
      te,
      r.value,
      tt,
      ot
    ]
  ), Te = i.useCallback(
    (d) => d ? n.find((T) => T.clips.some((M) => M.id === d)) ?? null : null,
    [n]
  ), m = i.useCallback(
    (d) => {
      if (!d || !d.locked) return !1;
      const M = lt.get(d.id)?.shortLabel ?? d.name;
      return Se(
        s === "zh-CN" ? `「${M}」轨道已锁定，请先解锁后再编辑` : `Track "${M}" is locked. Unlock it before editing.`
      ), !0;
    },
    [lt, Se, s]
  ), F = i.useCallback(() => {
    if (!c) return;
    const d = Te(c);
    m(d) || D(c);
  }, [c, Te, m, D]), nt = i.useCallback(() => {
    if (!c || !E) return;
    const d = Te(c);
    m(d) || (E(c), Se(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    E,
    Te,
    m,
    Se,
    s
  ]), pt = i.useCallback(() => {
    const d = Te(c), T = d && d.kind === "video" ? d : n.find((M) => M.kind === "video") ?? n[0];
    T && (m(T) || L(T.id));
  }, [c, Te, n, m, L]);
  i.useEffect(() => {
    if (typeof window > "u") return;
    const d = (T) => {
      if (Pn(T.target)) return;
      const M = T.key.toLowerCase();
      if ((T.metaKey || T.ctrlKey) && M === "b") {
        T.preventDefault(), F();
        return;
      }
      if (!(T.metaKey || T.ctrlKey || T.altKey)) {
        if (T.shiftKey && M === "z") {
          T.preventDefault(), Pe(1);
          return;
        }
        if (M === "a" || M === "v") {
          T.preventDefault(), fe("select"), K(null);
          return;
        }
        if (M === "b") {
          T.preventDefault(), fe("blade");
          return;
        }
        if (M === "n") {
          T.preventDefault(), de((z) => !z);
          return;
        }
        (T.key === "Delete" || T.key === "Backspace") && c && E && (T.preventDefault(), nt());
      }
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [
    F,
    nt,
    c,
    E
  ]);
  const vt = i.useCallback(
    (d, T) => {
      const M = Math.max(1, T.width), z = Math.min(1, Math.max(0, (d - T.left) / M)), oe = Math.min(Ye, Math.round(z * we)), ce = Be(oe, {
        excludePlayhead: !0,
        laneWidthPx: M
      });
      Q(ce.guideFrame), I(Nt(ce.frame, te));
    },
    [Ye, we, Be, I, te]
  ), jt = (d) => {
    if (d.button !== 0) return;
    const T = $e.current;
    if (!T) return;
    d.preventDefault(), ae.current?.dispose(), ae.current = null;
    let M = null;
    const z = () => {
      Re.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Re.current), Re.current = null), M = null;
    }, oe = () => {
      Re.current = null, !(M === null || !$e.current) && (vt(M, $e.current.getBoundingClientRect()), M = null);
    }, ce = Va({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: U,
      onEndTransaction: () => {
        ae.current = null, P?.();
      },
      onMove: (S) => {
        M = S.clientX, typeof requestAnimationFrame == "function" ? Re.current === null && (Re.current = requestAnimationFrame(oe)) : oe();
      },
      onCommit: () => {
        const S = M;
        z(), S !== null && $e.current && vt(S, $e.current.getBoundingClientRect()), Q(null);
      },
      onAbort: () => {
        z(), Q(null);
      },
      onCommitError: (S) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", S);
      }
    });
    ae.current = ce;
    try {
      const S = T.getBoundingClientRect();
      vt(d.clientX, S);
    } catch (S) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", S), ce.dispose();
    }
  }, Ct = (d, T, M, z) => {
    if (d.button !== 0 || ye === "blade" && T === "move" || (d.stopPropagation(), m(M))) return;
    ae.current?.dispose(), ae.current = null;
    const ce = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), S = Math.max(1, ce?.width ?? 960), ve = z.timelineStart.value, Ue = Math.max(1, Mt(z, te)), rt = ve + Ue, ct = Math.max(0, z.sourceRange.startTime.value), l = Bn(z, te);
    let A = 0, Z;
    if (M.kind === "video" || M.kind === "subtitle")
      for (const Me of M.clips) {
        if (Me.id === z.id) continue;
        const ue = Me.timelineStart.value, _t = ue + Mt(Me, te);
        _t <= ve && _t > A && (A = _t), ue >= rt && (Z === void 0 || ue < Z) && (Z = ue);
      }
    N(z.id);
    const he = {
      kind: T,
      clipId: z.id,
      sourceTrackId: M.id,
      sourceTrackKind: M.kind,
      startClientX: d.clientX,
      origStartFrame: ve,
      origDurationFrames: Ue,
      origSourceInFrame: ct,
      mediaDurationFrames: l,
      minNeighborStartFrame: A,
      maxNeighborEndFrame: Z,
      laneWidthPx: S,
      currentStartFrame: ve,
      currentDurationFrames: Ue,
      targetTrackId: M.id,
      targetTrackKind: M.kind,
      deltaFrames: 0
    };
    De(he), Le.current = he;
    const be = (Me) => {
      const ue = Le.current;
      if (!ue) return;
      const _t = Me.clientX - ue.startClientX, na = Math.round(_t / ue.laneWidthPx * we);
      if (ue.kind === "move") {
        const Tt = Math.max(0, ue.origStartFrame + na), St = Be(Tt, {
          excludeClipId: ue.clipId,
          laneWidthPx: ue.laneWidthPx
        });
        Q(St.guideFrame);
        let gt = ue.targetTrackId, kt = ue.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const js = document.elementsFromPoint(
            Me.clientX,
            Me.clientY
          );
          for (const Cs of js) {
            const wa = Cs.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (wa) {
              const ia = n.find((ks) => ks.id === wa);
              ia && (gt = ia.id, kt = ia.kind);
              break;
            }
          }
        }
        const Pt = {
          ...ue,
          currentStartFrame: St.frame,
          targetTrackId: gt,
          targetTrackKind: kt,
          deltaFrames: St.frame - ue.origStartFrame
        };
        Le.current = Pt, De(Pt);
      } else if (ue.kind === "trim-in") {
        const Tt = ue.origStartFrame + na, St = Be(Tt, {
          excludeClipId: ue.clipId,
          laneWidthPx: ue.laneWidthPx
        }), gt = Ia({
          edge: "in",
          currentStartFrame: ue.origStartFrame,
          currentEndFrame: ue.origStartFrame + ue.origDurationFrames,
          currentSourceInFrame: ue.origSourceInFrame,
          currentSourceOutFrame: ue.origSourceInFrame + ue.origDurationFrames,
          mediaDurationFrames: ue.mediaDurationFrames,
          requestedFrame: St.frame,
          fps: te,
          minStartFrame: ue.minNeighborStartFrame
        });
        Q(St.snapped ? gt.clampedFrame : null);
        const kt = {
          ...ue,
          currentStartFrame: gt.nextStartFrame,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextStartFrame - ue.origStartFrame
        };
        Le.current = kt, De(kt);
      } else {
        const Tt = ue.origStartFrame + ue.origDurationFrames, St = Tt + na, gt = Be(St, {
          excludeClipId: ue.clipId,
          laneWidthPx: ue.laneWidthPx
        }), kt = Ia({
          edge: "out",
          currentStartFrame: ue.origStartFrame,
          currentEndFrame: Tt,
          currentSourceInFrame: ue.origSourceInFrame,
          currentSourceOutFrame: ue.origSourceInFrame + ue.origDurationFrames,
          mediaDurationFrames: ue.mediaDurationFrames,
          requestedFrame: gt.frame,
          fps: te,
          maxEndFrame: ue.maxNeighborEndFrame
        });
        Q(gt.snapped ? kt.clampedFrame : null);
        const Pt = {
          ...ue,
          currentDurationFrames: kt.nextEndFrame - kt.nextStartFrame,
          deltaFrames: kt.nextEndFrame - Tt
        };
        Le.current = Pt, De(Pt);
      }
    }, ut = Va({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: U,
      onEndTransaction: () => {
        ae.current = null, P?.();
      },
      onMove: be,
      onAbort: () => {
        Le.current = null, De(null), Q(null);
      },
      onCommit: () => {
        const Me = Le.current;
        if (Le.current = null, De(null), Q(null), !!Me)
          if (Me.kind === "move") {
            const ue = n.find(
              (_t) => _t.id === Me.targetTrackId
            );
            ue && ue.kind !== Me.sourceTrackKind ? Se(
              s === "zh-CN" ? `「${Za(Me.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${Me.sourceTrackKind} clip onto ${ue.kind} track`
            ) : ue && ue.locked ? m(ue) : B && (Me.currentStartFrame !== Me.origStartFrame || Me.targetTrackId !== Me.sourceTrackId) && B(
              Me.clipId,
              Me.targetTrackId,
              Nt(Me.currentStartFrame, te)
            );
          } else Me.kind === "trim-in" && Y ? Me.deltaFrames !== 0 && Y(
            Me.clipId,
            "in",
            Nt(Me.deltaFrames, te)
          ) : Me.kind === "trim-out" && Y && Me.deltaFrames !== 0 && Y(
            Me.clipId,
            "out",
            Nt(Me.deltaFrames, te)
          );
      },
      onCommitError: (Me) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", Me), Se(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ae.current = ut;
  }, h = (d, T) => {
    const M = T.timelineStart.value, z = Math.max(1, Mt(T, te)), oe = M + z, S = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ve;
    if (S && S.width > 0) {
      const ct = Math.min(
        1,
        Math.max(0, (d.clientX - S.left) / S.width)
      );
      ve = Math.round(ct * we);
    } else
      ve = Math.round(M + z / 2);
    const Ue = Be(ve, {
      excludeClipId: T.id,
      laneWidthPx: S?.width
    }), rt = Ma(te);
    return z >= rt * 2 ? Math.min(oe - rt, Math.max(M + rt, Ue.frame)) : Math.min(oe - 1, Math.max(M + 1, Ue.frame));
  }, y = (d, T, M) => {
    if (ye === "blade") {
      if (d.stopPropagation(), m(T)) return;
      const z = M.timelineStart.value, oe = Math.max(1, Mt(M, te)), ce = z + oe, S = Ma(te), ve = Ie && Ie.clipId === M.id ? Ie.frame : h(d, M);
      if (oe < S * 2 || ve - z < S || ce - ve < S) {
        Se(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${S} 帧` : `Cannot split: both resulting segments must be at least ${S} frames`
        ), K(null);
        return;
      }
      H ? H(M.id, ve) : (I(Nt(ve, te)), D(M.id)), K(null);
      return;
    }
    N(M.id);
  }, V = (d, T, M) => {
    if (!C) return;
    const z = d.kind === "audio" ? "audio" : "video", oe = T ? n.find((S) => S.id === T) : (() => {
      const S = n.filter((Ue) => Ue.kind === z);
      return S.find((Ue) => !Ue.locked) ?? S[0];
    })();
    if (!oe) return;
    if (oe.kind !== z) {
      Se(
        s === "zh-CN" ? `「${d.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Za(oe.kind)}」轨道` : `Incompatible track kind for ${d.label}`
      );
      return;
    }
    if (m(oe)) return;
    C(oe.id, {
      mediaAssetId: d.mediaAssetId,
      label: d.label,
      kind: d.kind,
      atFrame: M ?? r.value,
      durationFrames: Math.min(d.durationFrames, Math.round(te * 4)),
      mode: "insert"
    });
    const ce = lt.get(oe.id);
    Se(
      s === "zh-CN" ? `已将素材插入到 ${ce?.shortLabel ?? oe.name}` : `Inserted media onto ${ce?.shortLabel ?? oe.name}`
    );
  }, Ae = (d, T) => {
    d.preventDefault();
    const M = d.dataTransfer?.getData("application/x-ovs-media");
    if (M)
      try {
        const z = JSON.parse(M), oe = d.currentTarget.getBoundingClientRect(), ce = oe.width > 0 ? Math.min(1, Math.max(0, (d.clientX - oe.left) / oe.width)) : 0, S = Math.round(ce * we);
        V(z, T.id, S);
      } catch {
      }
  }, ht = i.useCallback(() => {
    const d = Ee.current;
    if (!d || !W) {
      Ee.current = null, Fe(null);
      return;
    }
    const T = d.text.trim();
    if (!T) {
      Ee.current = null, Fe(null);
      return;
    }
    const M = Math.max(0, Math.round(d.startFrame)), z = Math.max(M + 1, Math.round(d.endFrame));
    Ee.current = null, Fe(null), W(d.trackId, d.clipId, {
      id: d.cueId,
      range: Sa(
        Nt(M, te),
        Nt(z - M, te)
      ),
      text: T
    });
  }, [W, te]), It = i.useCallback(() => {
    Ee.current = null, Fe(null);
  }, []), Ht = (d) => {
    if (m(d) || !W) return;
    const T = d.clips[0];
    if (!T) return;
    const M = Math.max(0, r.value), z = Math.max(12, Math.round(te * 2)), oe = `cue_custom_${Date.now().toString(36).slice(-5)}`, ce = {
      id: oe,
      range: Sa(
        Nt(M, te),
        Nt(z, te)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    W(d.id, T.id, ce), k.current.open();
    const S = {
      trackId: d.id,
      clipId: T.id,
      cueId: oe,
      text: ce.text,
      startFrame: M,
      endFrame: M + z
    };
    Ee.current = S, Fe(S);
  }, Wt = b.filter(
    (d) => fs(d, Ce)
  ), $t = g.slice(-3).reverse(), Ut = $t.length > 0 ? $t.map((d) => ({
    id: d.id,
    name: Ot[d.role].displayNameZh,
    color: Ot[d.role].colorHex,
    text: d.summaryZh
  })) : Wt.map((d) => ({
    id: d.botId,
    name: d.displayNameZh,
    color: d.colorHex,
    text: d.actionBubbleZh
  })), Vt = (d) => Wt.find((T) => T.targetAnchor === d) ?? null, sa = (d) => {
    const T = vn(d.id, 36), M = T.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${M} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: T.map((z, oe) => {
          const ce = Math.max(2, z * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: oe * 4 + 0.5,
              y: (14 - ce) / 2,
              width: 2.5,
              height: ce,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            oe
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${ye === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ye,
      "data-snapping-enabled": p ? "true" : "false",
      "data-track-density": ke,
      style: {
        "--aio-track-row-height": `${bs[ke]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Ut.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Ut.map((d) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Ze && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ze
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
                  className: `aio-tool-btn ${ye === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ye === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    fe("select"), K(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ye === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ye === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => fe("blade"),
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
                disabled: Je || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: F,
                children: s === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Je || !c || !E,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: nt,
                children: s === "zh-CN" ? "波纹删除" : "Ripple Del"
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
                children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Je,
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
                disabled: !u || !re,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => re?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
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
                onClick: () => dt((d) => !d),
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
                children: Jt(r)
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
                max: Ye,
                step: 1,
                value: r.value,
                onChange: (d) => I(Nt(Number(d.target.value), te))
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
                    className: `aio-density-btn ${ke === d.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${d.id}`,
                    "aria-pressed": ke === d.id,
                    title: `${s === "zh-CN" ? d.zh : d.en} (${d.px}px)`,
                    onClick: () => Ve(d.id),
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
                  disabled: le <= Dt,
                  onClick: () => me((d) => Ha(d, "out")),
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
                  step: zt,
                  value: le,
                  onChange: (d) => me(Number(d.target.value))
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
                  disabled: le >= Rt,
                  onClick: () => me((d) => Ha(d, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(le * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Pe(1),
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
                onClick: () => ie?.(),
                children: ne ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        st && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: et.map((d) => {
            const T = At(d.label), M = (d.durationFrames / Math.max(1, te)).toFixed(1);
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
                    M,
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
        Je && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: qe, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: le > 1 ? `${Math.round(le * 100)}%` : "100%" },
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
                      disabled: !q,
                      onClick: () => q?.(),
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
                    "aria-valuemax": Ye,
                    "aria-valuenow": r.value,
                    tabIndex: 0,
                    onPointerDown: jt,
                    children: [
                      yt.map((d) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${d.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${d.pct}%` },
                          children: d.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: d.label })
                        },
                        d.frame
                      )),
                      pe !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, pe / Math.max(1, we) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${j}%` },
                          title: Jt(r)
                        }
                      )
                    ]
                  }
                )
              ] }),
              n.map((d) => {
                const T = lt.get(d.id), M = T?.anchor ?? `track:${d.id}`, z = T?.shortLabel ?? d.name, oe = Vt(M), ce = ge !== null && ge.kind === "move" && ge.targetTrackId === d.id && ge.sourceTrackId !== d.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${d.locked ? "aio-track-locked" : ""} ${ce ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${d.id}`,
                    "data-track-id": d.id,
                    "data-track-kind": d.kind,
                    "data-track-locked": d.locked ? "true" : "false",
                    "data-ovs-target": M,
                    style: oe ? {
                      boxShadow: `inset 0 0 0 1.5px ${oe.colorHex}`,
                      background: `${oe.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: z }),
                          oe && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${M}`,
                              style: { background: oe.colorHex },
                              children: oe.displayNameZh.split(" ")[0]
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
                              onClick: () => Ht(d),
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
                              onClick: () => R?.(d.id),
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
                              onClick: () => _(d.id),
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
                              onClick: () => ee(d.id),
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
                          onDrop: (S) => Ae(S, d),
                          onMouseLeave: () => {
                            Ie?.trackId === d.id && K(null);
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
                            Qe.filter((S) => S.isDownbeat).map((S) => {
                              const ve = Math.min(
                                100,
                                S.frame / Math.max(1, we) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ve}%` },
                                  "aria-hidden": "true"
                                },
                                `${d.id}-${S.id}`
                              );
                            }),
                            pe !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, pe / Math.max(1, we) * 100)}%`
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
                                  left: `${Math.min(100, Ie.frame / Math.max(1, we) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${j}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            d.kind === "subtitle" ? d.clips.flatMap(
                              (S) => S.subtitleCues.map((ve) => {
                                const Ue = ve.range.startTime.value, rt = Math.max(1, ve.range.duration.value), ct = Ue / Math.max(1, we) * 100, l = Math.max(
                                  8,
                                  rt / Math.max(1, we) * 100
                                ), A = ze !== null && ze.cueId === ve.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${A ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${ve.id}`,
                                    style: {
                                      left: `${ct}%`,
                                      width: `${l}%`,
                                      opacity: d.muted ? 0.45 : 1
                                    },
                                    onClick: () => N(S.id),
                                    onDoubleClick: (Z) => {
                                      if (Z.stopPropagation(), m(d)) return;
                                      k.current.open();
                                      const he = {
                                        trackId: d.id,
                                        clipId: S.id,
                                        cueId: ve.id,
                                        text: ve.text,
                                        startFrame: Ue,
                                        endFrame: Ue + rt
                                      };
                                      Ee.current = he, Fe(he);
                                    },
                                    children: A ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (Z) => Z.stopPropagation(),
                                        onPointerDown: (Z) => Z.stopPropagation(),
                                        onBlur: (Z) => {
                                          const he = Z.relatedTarget, be = !!(he && Z.currentTarget.contains(he));
                                          k.current.handleBlur(
                                            be,
                                            ht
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
                                              value: ze.text,
                                              onChange: (Z) => {
                                                const he = Z.target.value;
                                                Fe((be) => {
                                                  const ut = be ? { ...be, text: he } : null;
                                                  return Ee.current = ut, ut;
                                                });
                                              },
                                              onKeyDown: (Z) => {
                                                (Z.key === "Enter" || Z.key === "Escape") && (Z.preventDefault(), k.current.handleKeyDown(
                                                  Z.key,
                                                  ht,
                                                  It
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
                                              value: ze.startFrame,
                                              onChange: (Z) => {
                                                const he = Number(Z.target.value);
                                                Fe((be) => {
                                                  const ut = be ? { ...be, startFrame: he } : null;
                                                  return Ee.current = ut, ut;
                                                });
                                              },
                                              onKeyDown: (Z) => {
                                                (Z.key === "Enter" || Z.key === "Escape") && (Z.preventDefault(), k.current.handleKeyDown(
                                                  Z.key,
                                                  ht,
                                                  It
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
                                              value: ze.endFrame,
                                              onChange: (Z) => {
                                                const he = Number(Z.target.value);
                                                Fe((be) => {
                                                  const ut = be ? { ...be, endFrame: he } : null;
                                                  return Ee.current = ut, ut;
                                                });
                                              },
                                              onKeyDown: (Z) => {
                                                (Z.key === "Enter" || Z.key === "Escape") && (Z.preventDefault(), k.current.handleKeyDown(
                                                  Z.key,
                                                  ht,
                                                  It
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
                                                  ht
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
                                        children: ve.text
                                      }
                                    )
                                  },
                                  ve.id
                                );
                              })
                            ) : d.clips.map((S) => {
                              const ve = ge?.clipId === S.id, Ue = ve ? ge.currentStartFrame : S.timelineStart.value, rt = ve ? ge.currentDurationFrames : Math.max(1, Mt(S, te)), ct = Ue / Math.max(1, we) * 100, l = Math.max(
                                4,
                                rt / Math.max(1, we) * 100
                              ), A = S.id === c, Z = `clip:${S.id}`, he = Vt(Z);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": A,
                                  "data-testid": `timeline-clip-${S.id}`,
                                  "data-clip-start-frame": Ue,
                                  "data-clip-duration-frames": rt,
                                  "data-ovs-target": Z,
                                  className: `timeline-clip ${Ln(d.kind)} ${A ? "clip-selected" : ""} ${ve ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${ct}%`,
                                    width: `${l}%`,
                                    opacity: d.muted ? 0.45 : 1,
                                    ...he ? {
                                      borderColor: he.colorHex,
                                      boxShadow: `0 0 0 1.5px ${he.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (be) => Ct(be, "move", d, S),
                                  onMouseMove: (be) => {
                                    if (ye !== "blade" || d.locked) return;
                                    const ut = h(be, S);
                                    K({
                                      trackId: d.id,
                                      clipId: S.id,
                                      frame: ut
                                    });
                                  },
                                  onClick: (be) => y(be, d, S),
                                  onKeyDown: (be) => {
                                    (be.key === "Enter" || be.key === " ") && (be.preventDefault(), N(S.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${S.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (be) => Ct(be, "trim-in", d, S)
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
                                      he && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${S.id}`,
                                          style: { background: he.colorHex },
                                          children: he.displayNameZh
                                        }
                                      )
                                    ] }),
                                    d.kind === "audio" && sa(S),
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
                                    ve && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Hn(ge.deltaFrames, te)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${S.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (be) => Ct(be, "trim-out", d, S)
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
const Wn = {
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
function Un(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function vs({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: o,
  autoApprovePolicy: n,
  conflictAuditLog: r,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: b,
  onSelectOption: g,
  onFreeformReply: u,
  onToggleSplitComparePatch: x,
  onToggleAutoApprovePolicy: v,
  onRollbackConflictAudit: f
}) {
  const [N, I] = i.useState(""), [D, H] = i.useState({}), B = Wn[a.triggerKind], Y = n ?? Es, E = [...a.options].sort((w, C) => w.recommended && !C.recommended ? -1 : !w.recommended && C.recommended ? 1 : 0), L = s ? Math.round(
    s.steps.reduce((w, C) => {
      const W = D[C.stepId], re = W?.enabledByUser ?? C.enabledByUser, O = !!W?.downgradeToLocal;
      return !re || O || C.routeTier !== "external_paid_hero" ? w : w + C.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (w) => {
    w.preventDefault();
    const C = N.trim();
    C && (u(a, C), I(""));
  }, R = o?.candidates[0] ?? null, _ = At(a.pausedNodeId), ee = new Set(c), q = (r ?? []).filter(
    (w) => !ee.has(w.auditId)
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
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${_}` : `Paused: ${_}` })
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
                const C = D[w.stepId], W = C?.enabledByUser ?? w.enabledByUser, re = !!C?.downgradeToLocal, O = Un(w, re);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${W ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": re ? "local_zero_cost" : w.routeTier,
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
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${O.cls}`, children: O.label }),
                        w.routeTier === "external_paid_hero" && !re && /* @__PURE__ */ e.jsx(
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
        a.triggerKind === "multi_bot_conflict_decision" && o && /* @__PURE__ */ e.jsxs(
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
              R && o.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    R.score.weightedTotal,
                    " 分"
                  ] }),
                  x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${b === R.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => x(
                        R.candidateId,
                        R.patchPayload
                      ),
                      children: b === R.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: R.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: R.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: R.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: R.score.narrativeIntegrityScore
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: o.candidates.map((w, C) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      C + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((W) => At(W)).join(" + "),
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
                        checked: Y.mode === "authorized_bot_auto",
                        onChange: (w) => v(w.target.checked)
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
              q.length > 0 && f && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: q.slice(-2).map((w, C) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  C + 1,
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
            onClick: () => g(a, w, D),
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
              onChange: (w) => I(w.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Vn = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], Zn = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Gn(t) {
  return Ot[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Kn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function Ri({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: o,
  takeProposals: n,
  activeComparePatchId: r,
  activeCompareCandidateId: c = null,
  guardrailMessage: b,
  permissionMode: g = "ask_before_generating",
  budgetGuard: u = ns,
  costLedger: x = [],
  activeExecutionPlan: v = null,
  pendingNeedsMeCards: f = [],
  conflictSessions: N = [],
  autoApprovePolicy: I,
  conflictAuditLog: D = [],
  rolledBackAuditIds: H = [],
  initialCostLedgerOpen: B = !1,
  roomTitle: Y = null,
  roomMode: E = "local_builtin_studio",
  orcaConnected: L = !1,
  discoveredBots: $,
  defaultResponderBotId: R = "director-bot",
  roomMessages: _ = [],
  harnessManifest: ee,
  continueInOrcaNote: q = null,
  orcaDispatchFeedback: w,
  queuedFollowUps: C = [],
  initialTeamMenuOpen: W = !1,
  initialMoreMenuOpen: re = !1,
  initialMembersPopoverOpen: O = !1,
  onSetDefaultResponderBotId: U,
  onOpenManageBotsDrawer: P,
  onOpenImportOrcaGroupWizard: X,
  onOpenCreateTeamTemplateWizard: G,
  onContinueInOrca: ne,
  onRefreshOrcaReplies: ie,
  onRetryOrcaDispatch: ye,
  onPickAttachments: fe,
  onDropAttachments: p,
  onSendRoomMessage: de,
  onInterruptTurn: le,
  onQueueFollowUp: Pe,
  onRunFourBotDemo: at,
  onSendInstruction: Ke,
  onAcceptPatch: ke,
  onRetryPatch: Ve,
  onRejectPatch: Ne,
  onToggleComparePatch: st,
  onPromoteTakeProposal: dt,
  onChangePermissionMode: Ie,
  onUpdateBudgetCap: K,
  onSelectNeedsMeOption: pe,
  onFreeformNeedsMeReply: Q,
  onToggleSplitCompareCandidate: ge,
  onToggleAutoApprovePolicy: De,
  onRollbackConflictAudit: ze,
  shotRoutingPreview: Fe = null,
  onOpenModelSettings: Ze
}) {
  const [He, je] = i.useState(""), [it, $e] = i.useState(W), [qe, _e] = i.useState(re), [Xe, Ge] = i.useState(
    O
  ), [Re, Le] = i.useState(B), [Ee, k] = i.useState([]), [ae, se] = i.useState(null), [Ce, Se] = i.useState(!1), [te, Ye] = i.useState(!1), [we, mt] = i.useState(!1), [Je, lt] = i.useState(!1), [Qe, ot] = i.useState({}), et = i.useRef(null), yt = i.useRef(null), j = i.useRef(null), J = i.useRef(null), xe = i.useRef(!0), me = i.useRef(null), We = i.useRef(null), tt = ss(x);
  i.useEffect(() => {
    const l = J.current;
    l && xe.current && (l.scrollTop = l.scrollHeight);
  }, [_]);
  const Be = $?.filter((l) => l.origin === "orca_real_bot") ?? [], Te = E === "orca_linked_group" ? Be.filter(_a) : [], m = Te.length > 0 ? Te : Fs(R), F = Te.filter((l) => !l.paused).length, nt = Te.length > 0 ? "orca_linked_group" : "local_builtin_studio", pt = nt === "local_builtin_studio" && Be.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Be.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: X, children: "导入已有团队" })
  ] }), vt = m.find((l) => l.botId === R) ?? m[0] ?? null, jt = ee ?? $s({
    roomMode: nt,
    orcaConnected: L,
    linkedBotCount: F
  }), Ct = [..._].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), h = () => {
    $e(!1), _e(!1), Ge(!1);
  }, y = () => {
    lt(!1), Ye(!1), mt(!1), Le(!1);
  }, V = it || qe || Xe || Je || te || we || Re;
  i.useEffect(() => {
    if (!V) return;
    const l = (Z) => {
      Z.key === "Escape" && (h(), y());
    }, A = (Z) => {
      const he = Z.target;
      if (he instanceof Node) {
        if (!et.current?.contains(he)) {
          h(), y();
          return;
        }
        yt.current?.contains(he) || h(), j.current?.contains(he) || y();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", A), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", A);
    };
  }, [V]);
  const Ae = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, ht = (l) => {
    je(l), l.startsWith("/") ? (Ye(!0), lt(!1), mt(!1), Le(!1)) : Ye(!1), /(?:^|\s)@[^\s"]*$/.test(l) ? (lt(!0), mt(!1), Le(!1)) : lt(!1);
  }, It = async (l) => {
    se(null);
    try {
      const A = await l();
      k((Z) => [...new Map(
        [...Z, ...A].map((he) => [he.filePath, he])
      ).values()].slice(0, 16));
    } catch (A) {
      se(A instanceof Error ? A.message : String(A));
    }
  }, Ht = (l) => It(
    async () => l.map((A) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Rs(A.name),
      filePath: A.name,
      displayName: A.name,
      ...A.type ? { mimeType: A.type } : {},
      sizeBytes: A.size
    }))
  ), Wt = (l) => {
    l.preventDefault(), Se(!1);
    const A = Array.from(l.dataTransfer.files);
    A.length && (p ? It(() => p(A)) : Ht(A));
  }, $t = (l = !1) => {
    const A = He.trim();
    if (!(!A && Ee.length === 0)) {
      if (l && Pe) {
        Pe(A), je(""), me.current && (me.current.style.height = "auto");
        return;
      }
      de ? de({
        content: A,
        ...Ee.length > 0 ? { attachments: Ee } : {}
      }) : Ke(A), je(""), k([]), y(), me.current && (me.current.style.height = "auto");
    }
  }, Ut = (l) => {
    l.preventDefault(), $t(!1);
  }, Vt = (l) => {
    l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), $t(!!Ct));
  }, sa = (l) => {
    const A = l.displayName.replace(/\s+/g, ""), Z = He.replace(
      /(?:^|\s)@[^\s"]*$/,
      (he) => he.startsWith(" ") ? ` @${A} ` : `@${A} `
    );
    je(
      Z === He ? `${He}@${A} ` : Z
    ), lt(!1);
  }, d = (l) => {
    ot((A) => ({
      ...A,
      [l]: !A[l]
    }));
  }, T = () => {
    Ie?.(g === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, M = vt ? vt.displayName : "分镜导演", z = jt.mcpServers[0], oe = Y?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ce = nt === "orca_linked_group" ? `${F} 位真实 Bot 已连接 · 默认负责人：${M}` : `本地协作模式 · 默认负责人：${M}（连接 Orca 后可切换真实团队）`, S = new Set(H), ve = [...D].reverse().find((l) => !S.has(l.auditId)), Ue = o.length > 0 || n.length > 0, rt = _.length > 0 || f.length > 0 || !!(Fe && Fe.length > 0) || !!(ve && ze), ct = `$${tt.toFixed(2)}/$${Kn(
    u.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: et,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": nt,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: yt,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${F > 0 && L ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": F > 0 && L ? "green" : "muted",
                    title: ce,
                    "aria-label": ce
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: oe, children: oe }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Xe,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${M}）`,
                    onClick: () => {
                      const l = !Xe;
                      h(), Ge(l);
                    },
                    children: [
                      m.length,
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
                    className: `ovs-header-icon-btn ${it ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": it,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !it;
                      h(), $e(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${qe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": qe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !qe;
                      h(), _e(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              Xe && /* @__PURE__ */ e.jsxs(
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
                        M,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: nt === "orca_linked_group" ? `${F} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    m.map((l) => {
                      const A = l.botId === vt?.botId, Z = L && l.origin === "orca_real_bot" && _a(l) && !l.paused, he = Z ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${A ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(A),
                          "data-online-dot": Z ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${he}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : Z ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${A ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${l.botId}`,
                                title: A ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${l.displayName}）`,
                                "aria-label": `设 ${l.displayName} 为默认负责人`,
                                "aria-pressed": A,
                                onClick: () => {
                                  U?.(l.botId), Ge(!1);
                                },
                                children: A ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        l.botId
                      );
                    })
                  ]
                }
              ),
              it && /* @__PURE__ */ e.jsxs(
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
                          $e(!1), X?.();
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
                          $e(!1), G?.();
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
                          $e(!1), P?.();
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
                          $e(!1), ne?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    z && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${z.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: z.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              qe && /* @__PURE__ */ e.jsxs(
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
                          _e(!1), at("brand-15s-flagship");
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
                          _e(!1), at("tech-unboxing-15s");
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
                          _e(!1), at("mood-color-demo");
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
                          _e(!1), y(), Le((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          ct,
                          "）"
                        ]
                      }
                    ),
                    Ze && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          _e(!1), Ze();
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
        pt,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: J,
            onScroll: ({ currentTarget: l }) => {
              xe.current = l.scrollHeight - l.scrollTop - l.clientHeight < 48;
            },
            onClick: h,
            children: [
              q && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: q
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
              !rt && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                pt,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Vn.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      de ? de({ content: l }) : Ke(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              _.map((l) => {
                const A = l.turnTrace, Z = w?.[l.messageId], he = !!Qe[l.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${l.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${l.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: l.senderName }),
                        A && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${A.state}`,
                            "data-testid": `turn-state-pill-${l.messageId}`,
                            children: Zn[A.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content }),
                      l.senderType === "system" && l.content === Ds && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: X,
                          children: "导入已有团队"
                        }
                      ),
                      A?.orcaChatId && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => ne?.({
                          botId: l.senderId,
                          chatId: A.orcaChatId,
                          environment: A.orcaChatEnvironment
                        }), children: "在 Orca 中打开" }),
                        A.state === "working" && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: ie, children: "刷新回复" })
                      ] }),
                      Z && /* @__PURE__ */ e.jsxs("div", { role: "error" in Z ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in Z ? `未能派单到 Orca：${Z.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${Z.messageId}`,
                        "error" in Z && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => ye?.(l), children: "重试" }),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => ne?.(), children: "error" in Z ? "在 Orca 中打开" : "在 Orca 中打开查看" })
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map((be) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        be.displayName
                      ] }, be.attachmentId)) }),
                      A?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${l.messageId}`,
                          children: [
                            "💭 ",
                            A.thinkingSummary
                          ]
                        }
                      ),
                      A && A.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": he,
                            onClick: () => d(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                A.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: he ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        he && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${l.messageId}`,
                            children: A.toolCalls.map((be) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: be.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(be.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                be.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                be.outputSummary
                              ] })
                            ] }, be.callId))
                          }
                        )
                      ] }),
                      A?.artifactLinks && A.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${l.messageId}`,
                          children: A.artifactLinks.map((be) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            be.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            be.labelZh
                          ] }, be.artifactId))
                        }
                      ),
                      A && !A.orcaChatId && (A.state === "working" || A.state === "thinking" || A.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${l.messageId}`,
                          onClick: () => le?.(l.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  l.messageId
                );
              }),
              Fe && Fe.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Fe.reduce((l, A) => l + A.estimatedCostUsd, 0).toFixed(2),
                        Fe.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Fe.map((l, A) => {
                      const Z = l.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${A + 1}`,
                          "data-channel": l.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              A + 1,
                              " 镜 ·",
                              " ",
                              l.shotSemanticClass === "title_typography" ? "标题字卡" : l.shotSemanticClass === "infographic_motion" ? "数据动效" : l.shotSemanticClass === "brand_endcard" ? "品牌落版" : l.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: Z ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: Z ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((he) => At(he)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        l.shotId
                      );
                    }) })
                  ]
                }
              ),
              f.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: f.map((l) => {
                const A = l.conflictId ? N.find(
                  (he) => he.conflictId === l.conflictId
                ) ?? null : null, Z = (l.planId && v?.planId === l.planId, v);
                return /* @__PURE__ */ e.jsx(
                  vs,
                  {
                    locale: t,
                    card: l,
                    activePlan: Z,
                    conflictSession: A,
                    autoApprovePolicy: I,
                    conflictAuditLog: D,
                    rolledBackAuditIds: H,
                    activeCompareCandidateId: c,
                    onSelectOption: (he, be, ut) => pe?.(he, be, ut),
                    onFreeformReply: (he, be) => Q?.(he, be),
                    onToggleSplitComparePatch: ge,
                    onToggleAutoApprovePolicy: De,
                    onRollbackConflictAudit: ze
                  },
                  l.decisionId
                );
              }) }),
              ve && ze && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ve.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ve.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => ze(ve.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              rt && Ue && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: o.length + n.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  o.map((l) => {
                    const A = Gn(l.authorBotId), Z = r === l.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${l.patchId}`,
                        style: { borderLeftColor: A.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${A.colorHex}26`,
                                  color: A.colorHex,
                                  borderColor: `${A.colorHex}66`
                                },
                                children: A.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: l.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${l.patchId}`,
                                onClick: () => ke(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${Z ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => st(l.patchId),
                                children: Z ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => Ve(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => Ne(l.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      l.patchId
                    );
                  }),
                  n.slice(0, 3).map((l) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${l.takeId}`,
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
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: l.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${l.takeId}`,
                            onClick: () => dt(l.clipId, l.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    l.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: j,
            className: `ovs-composer-dock${Ce ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Ut,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Se(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Se(!1);
            },
            onDrop: Wt,
            children: [
              Re && /* @__PURE__ */ e.jsxs(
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
                        ct
                      ] })
                    ] }),
                    K && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${u.runCostCapUsd === l.run ? "aio-btn-active" : ""}`,
                          onClick: () => K(l.run, l.proj),
                          children: l.label
                        },
                        l.label
                      )),
                      Ze && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Ze,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    x.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: x.slice(-6).map((l) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        At(l.stepId),
                        " ·",
                        " ",
                        At(l.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (l.actualCostUsd ?? l.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, l.entryId)) })
                  ]
                }
              ),
              !fe && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: We,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Ht(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              ae && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                ae
              ] }),
              Je && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: m.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${l.botId}`,
                      onClick: () => sa(l),
                      children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "@",
                          l.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { children: l.specialtySummary })
                      ]
                    },
                    l.botId
                  ))
                }
              ),
              te && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: jt.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        je(`${l.command} `), Ye(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: l.command }),
                          /* @__PURE__ */ e.jsx("span", { children: l.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: l.available ? l.descriptionZh : l.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    l.command
                  ))
                }
              ),
              we && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: jt.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${l.skillId}`,
                      onClick: () => {
                        je(l.triggerPromptZh), mt(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: l.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: l.descriptionZh })
                      ]
                    },
                    l.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                Ee.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Ee.map((l) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${l.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            l.kind === "image" ? "🖼️" : l.kind === "video" ? "🎞️" : l.kind === "audio" ? "🎵" : "📄",
                            " ",
                            l.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${l.displayName}`,
                              onClick: () => k(
                                (A) => A.filter(
                                  (Z) => Z.attachmentId !== l.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      l.attachmentId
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
                    ref: me,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${M}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: He,
                    onChange: (l) => {
                      ht(l.target.value), Ae(l.target);
                    },
                    onKeyDown: Vt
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
                              y(), fe ? It(fe) : We.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Je ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const l = !Je;
                              y(), lt(l);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${te ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const l = !te;
                              y(), Ye(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${we ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !we;
                              y(), mt(l);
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
                            onClick: T,
                            children: g === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Re ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Re,
                            title: `点击展开费用账本（单次上限 $${u.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const l = !Re;
                              y(), Le(l);
                            },
                            children: ct
                          }
                        ),
                        Ct ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => le?.(Ct.messageId),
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
                              onClick: () => $t(!0),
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
function Ga(t, a, s, o, n, r, c, b, g) {
  const u = Yt(t) ? t.mediaRef.uri : void 0, x = t?.mediaRef.kind === "image", v = u ? c?.[u] : void 0, [f, N] = i.useState(), I = v ?? (f?.uri === u && f?.projectFilePath === g ? f?.url : void 0), [D, H] = i.useState(), B = i.useRef(null), Y = t ? Oe(t.sourceRange.startTime) + Math.min(Math.max(0, Oe(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, E = i.useRef({ sourceTime: Y, playing: s, muted: o });
  return E.current = { sourceTime: Y, playing: s, muted: o }, i.useEffect(() => {
    if (!u || v || !b) return;
    let L = !0;
    return b(u).then(($) => {
      L && N({ uri: u, url: $, projectFilePath: g });
    }).catch(() => {
    }), () => {
      L = !1;
    };
  }, [u, v, b, g]), i.useEffect(() => {
    if (!I || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(I)) return;
    const L = document.createElement("canvas");
    L.width = n, L.height = r;
    const $ = L.getContext("2d", { willReadFrequently: !0 });
    if (!$) return;
    const R = (C, W, re) => {
      if (!W || !re) return;
      const O = Math.min(n / W, r / re);
      $.fillStyle = "#000", $.fillRect(0, 0, n, r), $.drawImage(C, (n - W * O) / 2, (r - re * O) / 2, W * O, re * O), H({ url: I, frame: $.getImageData(0, 0, n, r) });
    };
    if (x) {
      const C = new Image();
      return C.crossOrigin = "anonymous", C.onload = () => R(C, C.naturalWidth, C.naturalHeight), C.src = I, () => {
        C.onload = null, C.removeAttribute("src");
      };
    }
    const _ = document.createElement("video");
    B.current = _, _.playsInline = !0, _.crossOrigin = "anonymous", _.preload = "auto";
    let ee;
    const q = () => {
      !_.seeking && _.readyState >= 2 && R(_, _.videoWidth, _.videoHeight);
    }, w = () => {
      B.current === _ && (q(), ee = _.requestVideoFrameCallback(w));
    };
    return _.onloadedmetadata = () => Ka(_, E.current, !0), _.onloadeddata = q, _.onseeked = q, _.requestVideoFrameCallback ? ee = _.requestVideoFrameCallback(w) : _.ontimeupdate = q, _.src = I, () => {
      B.current = null, ee !== void 0 && _.cancelVideoFrameCallback(ee), _.pause(), _.onloadedmetadata = _.onloadeddata = _.onseeked = _.ontimeupdate = null, _.removeAttribute("src"), _.load();
    };
  }, [I, x, n, r]), i.useEffect(() => {
    B.current && Ka(B.current, E.current);
  }, [I, t?.id, Y, s, o]), D?.url === I ? D?.frame : void 0;
}
function Ka(t, { sourceTime: a, playing: s, muted: o }, n = !1) {
  if (t.muted = o, s || t.pause(), !t.readyState) return;
  const r = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(r) && Math.abs(t.currentTime - r) > (s && !n ? 0.15 : 2e-3) && (t.currentTime = r), s && t.paused && t.play().catch(() => {
  });
}
const Ca = 0.25, ka = 4, pa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], qa = [0.5, 1, 1.5, 2, 3], bt = 480, xt = 270;
function Xa(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(Ca, Math.min(ka, t));
  return Math.round(a * 100) / 100;
}
function Ya(t, a) {
  if (a === "in")
    return pa.find((o) => o > t + 1e-4) ?? ka;
  for (let s = pa.length - 1; s >= 0; s -= 1) {
    const o = pa[s];
    if (o < t - 1e-4)
      return o;
  }
  return Ca;
}
function qn(t) {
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
  const s = Qt(t.rate), o = Qt(a);
  return s.num === o.num && s.den === o.den ? t.value : as(t, a, "nearest").value;
}
function Xn(t, a, s) {
  const o = Number.isFinite(s) && s > 0 ? s : 24, n = Math.max(0, ha(a, o)), r = t.filter((u) => u.kind === "subtitle");
  if (r.length === 0) return [];
  const c = r.some((u) => u.solo), b = r.filter(
    (u) => !u.muted && (!c || u.solo)
  ), g = [];
  for (const u of b)
    for (const x of u.clips)
      if (x.enabled)
        for (const v of x.subtitleCues) {
          if (!v.text || v.text.trim().length === 0) continue;
          const f = Math.max(0, ha(v.range.startTime, o)), N = Math.max(1, ha(v.range.duration, o)), I = f + N;
          f <= n && n < I && g.push(v);
        }
  return g;
}
function Yn(t, a, s) {
  const o = Math.max(0, Oe(s));
  let n = null;
  for (const N of t.tracks)
    if (!(N.kind !== "video" || N.muted)) {
      for (const I of N.clips) {
        if (!I.enabled) continue;
        const D = Oe(I.timelineStart), H = D + Math.max(0.04, Oe(I.sourceRange.duration));
        if (o >= D - 1e-4 && o <= H + 1e-4) {
          if (I.transitionIn || I.transitionOut) {
            n = I;
            break;
          }
          n || (n = I);
        }
      }
      if (n && (n.transitionIn || n.transitionOut))
        break;
    }
  if (n || (n = a), !n || !n.transitionIn && !n.transitionOut)
    return null;
  const r = Oe(n.timelineStart), c = Math.max(0.04, Oe(n.sourceRange.duration)), b = r + c;
  if (o < r - 1e-4 || o > b + 1e-4)
    return null;
  const g = t.tracks.find(
    (N) => N.clips.some((I) => I.id === n.id)
  ), u = g ? [...g.clips].sort(
    (N, I) => Oe(N.timelineStart) - Oe(I.timelineStart)
  ) : [], x = u.findIndex((N) => N.id === n.id), v = x > 0 ? u[x - 1] ?? null : null, f = x >= 0 && x < u.length - 1 ? u[x + 1] ?? null : null;
  if (n.transitionIn) {
    const N = n.transitionIn, I = Math.max(0.04, Math.min(N.durationSec, c * 0.5)), D = o - r;
    if (D >= -1e-4 && D <= I + 1e-4) {
      const H = Math.max(0.02, Math.min(0.98, D / I)), B = Ta(N.presetId);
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
    const N = n.transitionOut, I = Math.max(0.04, Math.min(N.durationSec, c * 0.5)), D = b - I;
    if (o >= D - 1e-4 && o <= b + 1e-4) {
      const H = Math.max(0.02, Math.min(0.98, (o - D) / I)), B = Ta(N.presetId);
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
function Ja(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, o = sn.safeParse(s.templateId);
  if (!o.success) return null;
  const n = ls(o.data), r = nn.safeParse({
    ...n.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: o.data,
    nameZh: n.nameZh,
    nameEn: n.nameEn,
    params: r.success ? r.data : n.defaultParams
  };
}
function Jn(t, a, s, o) {
  const n = Math.max(0, Oe(s));
  let r = null, c = null;
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted)) {
      for (const x of u.clips) {
        if (!x.enabled) continue;
        const v = Oe(x.timelineStart), f = Math.max(0.04, Oe(x.sourceRange.duration)), N = v + f;
        if (n >= v - 1e-4 && n <= N + 1e-4) {
          const I = Ja(x);
          if (I) {
            r = x, c = I;
            break;
          }
        }
      }
      if (r && c)
        break;
    }
  if (r && c) {
    const u = Oe(r.timelineStart), x = Math.max(0, n - u), v = Math.min(c.params.durationSec, x);
    return {
      ...c,
      clipId: r.id,
      mode: o ? "playback" : "scrub",
      localTimeSec: v
    };
  }
  if (o)
    return null;
  const b = Ja(a);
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
function Qa(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, o = Os.safeParse(s.templateId);
  if (!o.success) return null;
  const n = ds(o.data), r = Ps.safeParse({
    ...n.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: o.data,
    titleZh: n.title,
    titleEn: n.titleEn,
    params: r.success ? r.data : n.defaultParams
  };
}
function Qn(t, a, s, o) {
  const n = Math.max(0, Oe(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled || !b.mathExplainer) continue;
        const g = Oe(b.timelineStart), u = Math.max(0.04, Oe(b.sourceRange.duration));
        if (n >= g - 1e-4 && n <= g + u + 1e-4) {
          const x = ea(b.mathExplainer.templateId);
          return {
            clipId: b.id,
            scene: b.mathExplainer,
            titleZh: x.title,
            titleEn: x.titleEn,
            mode: o ? "playback" : "scrub",
            localTimeSec: Math.min(
              b.mathExplainer.durationSec,
              Math.max(0, n - g)
            )
          };
        }
      }
  if (o || !a?.mathExplainer) return null;
  const r = ea(a.mathExplainer.templateId);
  return {
    clipId: a.id,
    scene: a.mathExplainer,
    titleZh: r.title,
    titleEn: r.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.mathExplainer.durationSec,
      Math.max(0.45, a.mathExplainer.durationSec * 0.45)
    )
  };
}
function ei(t, a, s, o) {
  const n = Math.max(0, Oe(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled || !b.motion3D) continue;
        const g = Oe(b.timelineStart), u = Math.max(0.04, Oe(b.sourceRange.duration));
        if (n >= g - 1e-4 && n <= g + u + 1e-4) {
          const x = ta(b.motion3D.presetId);
          return {
            clipId: b.id,
            scene: b.motion3D,
            titleZh: x.title,
            titleEn: x.titleEn,
            mode: o ? "playback" : "scrub",
            localTimeSec: Math.min(b.motion3D.durationSec, Math.max(0, n - g))
          };
        }
      }
  if (o || !a?.motion3D) return null;
  const r = ta(a.motion3D.presetId);
  return {
    clipId: a.id,
    scene: a.motion3D,
    titleZh: r.title,
    titleEn: r.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.motion3D.durationSec,
      Math.max(0.4, a.motion3D.durationSec * 0.4)
    )
  };
}
function ti(t, a, s, o) {
  const n = Math.max(0, Oe(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled) continue;
        const g = Oe(b.timelineStart), u = Math.max(0.04, Oe(b.sourceRange.duration));
        if (n >= g - 1e-4 && n <= g + u + 1e-4) {
          const x = Qa(b);
          if (x)
            return {
              clipId: b.id,
              ...x,
              mode: o ? "playback" : "scrub",
              localTimeSec: Math.min(x.params.durationSec, Math.max(0, n - g))
            };
        }
      }
  if (o) return null;
  const r = Qa(a);
  return !a || !r ? null : {
    clipId: a.id,
    ...r,
    mode: "audition",
    localTimeSec: Math.min(
      r.params.durationSec,
      Math.max(0.45, r.params.durationSec * 0.45)
    )
  };
}
function Ai({
  locale: t,
  project: a,
  activeClip: s,
  activeGraph: o,
  playbackUrls: n,
  resolveMediaPlaybackUrl: r,
  projectFilePath: c,
  luts: b,
  playhead: g,
  isPlaying: u,
  canUndo: x,
  canRedo: v,
  cursorsHidden: f,
  splitCompareOpen: N,
  splitPositionPct: I,
  comparePatch: D,
  isExpanded: H = !1,
  onToggleExpand: B,
  onTogglePlay: Y,
  onUndo: E,
  onRedo: L,
  onToggleCursorsHidden: $,
  onToggleSplitCompare: R,
  onChangeSplitPosition: _
}) {
  const [ee, q] = i.useState("16:9"), [w, C] = i.useState(!1), [W, re] = i.useState("fit"), [O, U] = i.useState(1), [P, X] = i.useState({
    x: 0,
    y: 0
  }), [G, ne] = i.useState(!1), [ie, ye] = i.useState({ width: 0, height: 0 }), fe = i.useRef(null), p = i.useRef(null), de = i.useRef(null), le = i.useRef(null), Pe = i.useRef(null), at = i.useRef(null), Ke = i.useRef(null), ke = i.useRef(null), Ve = i.useRef(null), Ne = i.useRef(null), [st, dt] = i.useState(!1);
  i.useEffect(() => {
    const j = fe.current;
    if (!j) return;
    (() => {
      const me = j.getBoundingClientRect();
      if (me.width > 0 && me.height > 0) {
        const We = Math.floor(me.width), tt = Math.floor(me.height);
        ye(
          (Be) => Be.width === We && Be.height === tt ? Be : { width: We, height: tt }
        );
      }
    })();
    let xe = null;
    return typeof ResizeObserver < "u" && (xe = new ResizeObserver((me) => {
      const We = me[0];
      if (!We) return;
      const tt = Math.floor(We.contentRect.width), Be = Math.floor(We.contentRect.height);
      tt > 0 && Be > 0 && ye(
        (Te) => Te.width === tt && Te.height === Be ? Te : { width: tt, height: Be }
      );
    }), xe.observe(j)), () => {
      xe?.disconnect();
    };
  }, []);
  const Ie = i.useMemo(() => {
    if (ie.width <= 0 || ie.height <= 0) return null;
    const j = qn(ee), J = Math.max(1, ie.width - 4), xe = Math.max(1, ie.height - 4), me = Math.max(1, Math.floor(Math.min(J, xe * j))), We = Math.max(1, Math.floor(me / j));
    return { width: me, height: We };
  }, [ie.width, ie.height, ee]), K = W === "fit" ? 1 : O, pe = W === "custom" && O > 1, Q = i.useMemo(() => {
    if (!pe) return { maxX: 0, maxY: 0 };
    const j = Ie?.width ?? bt, J = Ie?.height ?? xt, xe = ie.width > 0 ? ie.width : j, me = ie.height > 0 ? ie.height : J;
    return {
      maxX: Math.max(0, Math.round((j * O - xe) / 2)),
      maxY: Math.max(0, Math.round((J * O - me) / 2))
    };
  }, [pe, Ie, ie.width, ie.height, O]), ge = i.useCallback(
    (j, J) => ({
      x: Math.max(-Q.maxX, Math.min(Q.maxX, Math.round(j))),
      y: Math.max(-Q.maxY, Math.min(Q.maxY, Math.round(J)))
    }),
    [Q.maxX, Q.maxY]
  ), De = i.useMemo(
    () => pe ? ge(P.x, P.y) : { x: 0, y: 0 },
    [pe, ge, P.x, P.y]
  ), ze = i.useCallback(() => {
    re("fit"), U(1), X({ x: 0, y: 0 });
  }, []), Fe = i.useCallback((j) => {
    const J = Xa(j);
    re("custom"), U(J), J <= 1 && X({ x: 0, y: 0 });
  }, []);
  i.useEffect(() => {
    const j = fe.current;
    if (!j) return;
    const J = (xe) => {
      if (!(xe.ctrlKey || xe.metaKey)) return;
      xe.preventDefault();
      const me = xe.deltaY < 0 ? 1.2 : 1 / 1.2;
      re("custom"), U((We) => {
        const tt = Xa(We * me);
        return tt <= 1 && X({ x: 0, y: 0 }), tt;
      });
    };
    return j.addEventListener("wheel", J, { passive: !1 }), () => {
      j.removeEventListener("wheel", J);
    };
  }, []), i.useEffect(() => () => {
    ke.current?.(), ke.current = null;
  }, []);
  const Ze = i.useMemo(() => aa(b), [b]), He = i.useMemo(
    () => Xn(
      a.tracks,
      g,
      a.settings.fps
    ),
    [a.tracks, g, a.settings.fps]
  ), je = i.useMemo(
    () => Yn(a, s, g),
    [a, s, g]
  ), it = Oe(g), $e = (j) => j ? a.tracks.flatMap((J) => J.clips).find((J) => J.id === j && J.enabled) : void 0, qe = a.tracks.filter((j) => j.kind === "video" && !j.muted).flatMap((j) => j.clips).find((j) => {
    const J = it - Oe(j.timelineStart);
    return j.enabled && J >= 0 && J < Oe(j.sourceRange.duration);
  }), _e = !u && Yt(s) ? s : Yt(qe) || u && Yt(s) ? qe : s, Xe = je?.edge === "in" ? $e(je.blendOptions.fromSeed) : $e(je?.blendOptions.toSeed), Ge = Ga(
    _e,
    _e ? it - Oe(_e.timelineStart) : 0,
    u,
    !1,
    bt,
    xt,
    n,
    r,
    c
  ), Re = je?.transition.durationSec ?? 0, Le = Xe ? Oe(Xe.sourceRange.duration) : 0, Ee = (je?.edge === "in" ? Le - Re : 0) + Re * (je?.progress ?? 0), k = Ga(
    Xe?.id !== _e?.id ? Xe : null,
    Ee,
    !1,
    !0,
    bt,
    xt,
    n,
    r,
    c
  ), ae = i.useMemo(
    () => Jn(
      a,
      s,
      g,
      u
    ),
    [a, s, g, u]
  ), se = i.useMemo(
    () => ei(a, s, g, u),
    [a, s, g, u]
  ), Ce = i.useMemo(
    () => Qn(
      a,
      s,
      g,
      u
    ),
    [a, s, g, u]
  ), Se = i.useMemo(
    () => ti(
      a,
      s,
      g,
      u
    ),
    [a, s, g, u]
  ), te = i.useMemo(() => {
    if (!N || !o)
      return null;
    const j = D ?? {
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
      const J = As(a, {
        ...j,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: J.nodeGraphs.find((me) => me.id === o.id) ?? J.nodeGraphs[0] ?? o,
        luts: aa(J.luts),
        label: j.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Ze,
        label: j.summaryZh ?? "Bot 新方案"
      };
    }
  }, [N, o, D, a, Ze]);
  i.useEffect(() => {
    let j = !1;
    const J = za(), xe = za();
    return at.current = J, Ke.current = xe, Promise.all([
      J.initialize(de.current),
      xe.initialize(Pe.current)
    ]).then(() => {
      j || dt(!0);
    }), () => {
      j = !0, J.dispose(), xe.dispose(), at.current = null, Ke.current = null;
    };
  }, []), i.useEffect(() => {
    const j = a.nodeGraphs.find((me) => me.id === _e?.nodeGraphId) ?? o;
    if (!st || !j || !Pa(j)?.ok) return;
    const xe = {
      ..._e && Ge ? { [_e.id]: Ge } : {},
      ...Xe && k ? { [Xe.id]: k } : {}
    };
    La({
      graph: j,
      luts: Ze,
      activeClip: _e ?? null,
      playhead: g,
      width: bt,
      height: xt,
      renderer: at.current ?? void 0,
      transitionBlend: je?.blendOptions ?? null,
      decodedFrames: xe
    }), N && te && Pe.current && (Ke.current?.attachFallbackCanvas(Pe.current), Pa(te.graph)?.ok && La({
      graph: te.graph,
      luts: te.luts,
      activeClip: _e ?? null,
      playhead: g,
      width: bt,
      height: xt,
      renderer: Ke.current ?? void 0,
      transitionBlend: je?.blendOptions ?? null,
      decodedFrames: xe
    }));
  }, [
    st,
    o,
    Ze,
    _e,
    a.nodeGraphs,
    Ge,
    Xe,
    k,
    g,
    N,
    te,
    je
  ]), i.useEffect(() => {
    const j = le.current;
    if (!j) return;
    const J = j.getContext("2d");
    if (!J) return;
    if (Ce) {
      const me = on({
        scene: Ce.scene,
        timeSec: Ce.localTimeSec,
        width: bt,
        height: xt
      });
      Gt(J, me);
      return;
    }
    if (se) {
      const me = rn({
        scene: se.scene,
        timeSec: se.localTimeSec,
        width: bt,
        height: xt
      });
      Gt(J, me);
      return;
    }
    if (Se) {
      const me = ln({
        templateId: Se.templateId,
        timeSec: Se.localTimeSec,
        params: Se.params,
        width: bt,
        height: xt
      });
      Gt(J, me);
      return;
    }
    if (!ae) {
      J.clearRect(0, 0, bt, xt);
      return;
    }
    const xe = dn({
      templateId: ae.templateId,
      timeSec: ae.localTimeSec,
      params: ae.params,
      width: bt,
      height: xt
    });
    Gt(J, xe);
  }, [Ce, se, Se, ae]);
  const Ye = (j) => {
    const J = p.current;
    if (!J) return;
    const xe = J.getBoundingClientRect();
    if (xe.width <= 0) return;
    const me = Math.round(
      Math.max(0, Math.min(100, (j - xe.left) / xe.width * 100))
    );
    _(me);
  }, we = (j) => {
    if (j.stopPropagation(), j.preventDefault(), Ne.current = j.pointerId, C(!0), typeof j.currentTarget.setPointerCapture == "function")
      try {
        j.currentTarget.setPointerCapture(j.pointerId);
      } catch {
      }
    Ye(j.clientX);
  }, mt = (j) => {
    w && (Ne.current !== null && typeof j.pointerId == "number" && j.pointerId !== Ne.current || (j.stopPropagation(), Ye(j.clientX)));
  }, Je = (j) => {
    if (w && !(Ne.current !== null && typeof j.pointerId == "number" && j.pointerId !== Ne.current) && (j.stopPropagation(), Ne.current = null, C(!1), typeof j.currentTarget.releasePointerCapture == "function"))
      try {
        j.currentTarget.releasePointerCapture(j.pointerId);
      } catch {
      }
  }, lt = (j) => {
    if (!pe || typeof j.button == "number" && j.button !== 0 || j.target instanceof Element && j.target.closest('[data-testid="split-compare-divider"]'))
      return;
    j.preventDefault(), ke.current?.(), ke.current = null;
    const J = j.currentTarget, xe = j.pointerId;
    if (Ve.current = xe, typeof J.setPointerCapture == "function")
      try {
        J.setPointerCapture(xe);
      } catch {
      }
    const me = j.clientX, We = j.clientY, tt = De.x, Be = De.y, Te = (nt) => {
      const pt = nt;
      if (Ve.current !== null && typeof pt.pointerId == "number" && pt.pointerId !== Ve.current || !Number.isFinite(pt.clientX) || !Number.isFinite(pt.clientY))
        return;
      const vt = pt.clientX - me, jt = pt.clientY - We;
      X(ge(tt + vt, Be + jt));
    }, m = () => {
      if (Ve.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Te), window.removeEventListener("pointerup", F), window.removeEventListener("pointercancel", F), window.removeEventListener("blur", F)), typeof J.releasePointerCapture == "function")
        try {
          J.releasePointerCapture(xe);
        } catch {
        }
    }, F = (nt) => {
      nt.type !== "blur" && Ve.current !== null && typeof nt.pointerId == "number" && nt.pointerId !== Ve.current || (ke.current = null, m(), ne(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Te), window.addEventListener("pointerup", F), window.addEventListener("pointercancel", F), window.addEventListener("blur", F)), ke.current = m, ne(!0);
  }, Qe = Math.max(0, Math.min(100, I)), ot = W === "custom" && qa.some((j) => Math.abs(j - O) < 1e-4), et = W === "fit" ? "fit" : String(O), yt = {
    ...Ie ? {
      width: `${Ie.width}px`,
      height: `${Ie.height}px`
    } : {},
    ...W === "custom" ? {
      transform: `translate3d(${De.x}px, ${De.y}px, 0) scale(${K})`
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
                  disabled: W === "custom" && O <= Ca,
                  onClick: () => Fe(Ya(K, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: et,
                  onChange: (j) => {
                    const J = j.target.value;
                    J === "fit" ? ze() : Fe(Number(J));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    W === "custom" && !ot && /* @__PURE__ */ e.jsxs("option", { value: String(O), children: [
                      Math.round(O * 100),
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
                  disabled: W === "custom" && O >= ka,
                  onClick: () => Fe(Ya(K, "in")),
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
                  onClick: ze,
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
                onClick: R,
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
              ref: fe,
              className: `aio-viewport-stage-box ${pe ? "aio-viewport-pannable" : ""} ${G ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: p,
                  className: `aio-viewport-frame aio-aspect-${ee.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": W,
                  "data-preview-zoom-scale": K.toFixed(2),
                  "data-preview-pan-x": String(De.x),
                  "data-preview-pan-y": String(De.y),
                  style: yt,
                  onPointerDown: lt,
                  onDoubleClick: (j) => {
                    j.target instanceof Element && j.target.closest('[data-testid="split-compare-divider"]') || ze();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: de,
                        width: bt,
                        height: xt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-decoded-media": Ge ? "true" : void 0,
                        "data-active-transition-preset": je?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: le,
                        width: bt,
                        height: xt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": ae?.templateId ?? "",
                        "data-motion-window-mode": ae?.mode ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    je && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${je.displayNameZh} ${Math.round(je.progress * 100)}%` : `Transition · ${je.displayNameEn} ${Math.round(je.progress * 100)}%`
                      }
                    ),
                    !je && Ce && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ce.titleZh}` : `Math Motion · ${Ce.titleEn}`
                      }
                    ),
                    !je && !Ce && se && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${se.titleZh}` : `3D · ${se.titleEn}`
                      }
                    ),
                    !je && !Ce && !se && Se && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Se.titleZh}` : `Motion Canvas · ${Se.titleEn}`
                      }
                    ),
                    !je && !Ce && !se && !Se && ae && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${ae.nameZh}` : `Motion · ${ae.nameEn}`
                      }
                    ),
                    He.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: He.map((j) => /* @__PURE__ */ e.jsx(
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
                              style: { clipPath: `inset(0 0 0 ${Qe}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: Pe,
                                  width: bt,
                                  height: xt,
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
                              "aria-valuenow": Qe,
                              tabIndex: 0,
                              style: { left: `${Qe}%` },
                              onMouseDown: (j) => j.stopPropagation(),
                              onDoubleClick: (j) => j.stopPropagation(),
                              onPointerDown: we,
                              onPointerMove: mt,
                              onPointerUp: Je,
                              onPointerCancel: Je,
                              onKeyDown: (j) => {
                                j.key === "ArrowLeft" ? (j.preventDefault(), _(Math.max(0, Qe - 5))) : j.key === "ArrowRight" && (j.preventDefault(), _(Math.min(100, Qe + 5)));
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
                value: Qe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (j) => _(Number(j.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Qe,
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
                onClick: Y,
                children: u ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Jt(g) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((j) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${ee === j ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${j}`,
              onClick: () => q(j),
              children: j
            },
            j
          )) })
        ] })
      ]
    }
  );
}
function Oi({
  generationCard: t,
  locale: a,
  open: s,
  project: o,
  activeClip: n,
  activeGraph: r,
  luts: c,
  onToggleOpen: b,
  onUpdateColorGrade: g,
  onUpdateLut3d: u,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: v,
  onApplyMotionTemplate: f,
  onSetClipTransition: N,
  onApplyCommercialMotion: I,
  onClearCommercialMotion: D,
  onApplyMotion3D: H,
  onClearMotion3D: B,
  onApplyProgrammaticMotion: Y,
  onClearProgrammaticMotion: E,
  manimProbe: L = null,
  onApplyMathExplainer: $,
  onClearMathExplainer: R,
  onUpdateSubtitleCue: _
}) {
  const [ee, q] = i.useState(
    Wa[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [w, C] = i.useState("in"), [W, re] = i.useState("circleopen"), [O, U] = i.useState(0.6), [P, X] = i.useState("kinetic_title"), [G, ne] = i.useState(
    da[0].defaultParams.title
  ), [ie, ye] = i.useState(
    da[0].defaultParams.subtitle
  ), [fe, p] = i.useState(320), [de, le] = i.useState("#38BDF8"), Pe = Aa[0], [at, Ke] = i.useState(Pe.id), [ke, Ve] = i.useState(
    Pe.defaultScene.headline
  ), [Ne, st] = i.useState(
    Pe.defaultScene.subtitle
  ), [dt, Ie] = i.useState(
    Pe.defaultScene.accentColor
  ), [K, pe] = i.useState(
    Pe.defaultScene.cameraOrbitDeg
  ), [Q, ge] = i.useState(
    Pe.defaultPostprocessing
  ), De = Oa[0], [ze, Fe] = i.useState(De.id), [Ze, He] = i.useState(
    De.defaultParams.title
  ), [je, it] = i.useState(
    De.defaultParams.subtitle
  ), [$e, qe] = i.useState(De.defaultParams.bpm), [_e, Xe] = i.useState(
    De.defaultParams.accentColor
  ), Ge = Ea[0], [Re, Le] = i.useState(Ge.id), [Ee, k] = i.useState(
    Ge.defaultScene.title
  ), [ae, se] = i.useState(
    Ge.defaultScene.subtitle
  ), [Ce, Se] = i.useState(
    Ge.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [te, Ye] = i.useState(
    Ge.defaultScene.accentColor
  ), we = (m) => {
    Le(m);
    const F = ea(m);
    k(F.defaultScene.title), se(F.defaultScene.subtitle), Se(
      F.defaultScene.equations[0] ?? F.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Ye(F.defaultScene.accentColor);
  }, mt = (m) => {
    Ke(m);
    const F = ta(m);
    Ve(F.defaultScene.headline), st(F.defaultScene.subtitle), Ie(F.defaultScene.accentColor), pe(F.defaultScene.cameraOrbitDeg), ge(F.defaultPostprocessing);
  }, Je = (m) => {
    Fe(m);
    const F = ds(m);
    He(F.defaultParams.title), it(F.defaultParams.subtitle), qe(F.defaultParams.bpm), Xe(F.defaultParams.accentColor);
  }, lt = (m) => {
    X(m);
    const F = ls(m);
    ne(F.defaultParams.title), ye(F.defaultParams.subtitle), p(F.defaultParams.kpiValue), le(F.defaultParams.accentColor);
  }, Qe = r?.nodes.find((m) => m.kind === "color_grade"), ot = r?.nodes.find((m) => m.kind === "lut_3d"), et = Qe && Qe.kind === "color_grade" ? Qe.params : zs, yt = aa(c), j = o.audioMixSpec, J = j && j.targetLufs <= -15 ? -16 : -14, xe = j?.ducking.enabled ?? !0, me = j?.ducking.attenuationDb ?? -8, We = o.tracks.find((m) => m.kind === "subtitle"), tt = We?.clips[0] ?? null, Be = tt?.subtitleCues[0] ?? null, Te = (m) => {
    !r || !Qe || Qe.kind !== "color_grade" || g(r.id, Qe.id, {
      ...et,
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
                    et.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: et.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (m) => Te({ exposure: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    et.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: et.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (m) => Te({ contrast: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    et.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: et.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (m) => Te({ saturation: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    et.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: et.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (m) => Te({ temperature: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    et.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: et.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (m) => {
                        const F = Number(m.target.value);
                        Te({ lift: [F, F, F] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    et.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: et.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (m) => {
                        const F = Number(m.target.value);
                        Te({ gamma: [F, F, F] });
                      }
                    }
                  )
                ] }),
                ot && ot.kind === "lut_3d" && r && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: ot.params.lutId ?? "__none__",
                        onChange: (m) => u(
                          r.id,
                          ot.id,
                          m.target.value === "__none__" ? null : m.target.value,
                          ot.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          yt.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.title }, m.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(ot.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: ot.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (m) => u(
                          r.id,
                          ot.id,
                          ot.params.lutId,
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
                      onClick: () => x(-14, xe, me),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${J === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, xe, me),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: xe,
                      onChange: (m) => x(
                        J,
                        m.target.checked,
                        me
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    me,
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
                            onClick: () => C("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${w === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => C("out"),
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
                            onChange: (m) => re(
                              m.target.value
                            ),
                            children: Ls.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.presetId, children: a === "zh-CN" ? `${m.displayNameZh} (${m.presetId})` : m.displayNameEn }, m.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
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
                                durationSec: O,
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
                              onClick: () => lt(m.id),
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
                            value: G,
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
                            value: ie,
                            onChange: (m) => ye(m.target.value)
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
                              value: fe,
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
                              onChange: (m) => le(m.target.value)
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
                              n && I?.(n.id, P, {
                                title: G.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ie,
                                kpiValue: fe,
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
                              n && D?.(n.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Aa.map((m) => /* @__PURE__ */ e.jsx(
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
                                value: ke,
                                onChange: (m) => Ve(m.target.value)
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
                                  value: Ne,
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
                                  value: dt,
                                  onChange: (m) => Ie(m.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              K,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: K,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (m) => pe(Number(m.target.value))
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
                                  checked: Q.bloom.enabled,
                                  onChange: (m) => ge((F) => ({
                                    ...F,
                                    bloom: { ...F.bloom, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                Q.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            Q.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: Q.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (m) => ge((F) => ({
                                  ...F,
                                  bloom: { ...F.bloom, intensity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: Q.glitch.enabled,
                                  onChange: (m) => ge((F) => ({
                                    ...F,
                                    glitch: { ...F.glitch, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(Q.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            Q.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: Q.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (m) => ge((F) => ({
                                  ...F,
                                  glitch: { ...F.glitch, intensity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: Q.noise.enabled,
                                  onChange: (m) => ge((F) => ({
                                    ...F,
                                    noise: { ...F.noise, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(Q.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            Q.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: Q.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (m) => ge((F) => ({
                                  ...F,
                                  noise: { ...F.noise, opacity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: Q.depthOfField.enabled,
                                  onChange: (m) => ge((F) => ({
                                    ...F,
                                    depthOfField: {
                                      ...F.depthOfField,
                                      enabled: m.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                Q.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            Q.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: Q.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (m) => ge((F) => ({
                                  ...F,
                                  depthOfField: {
                                    ...F.depthOfField,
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
                                  checked: Q.vignette.enabled,
                                  onChange: (m) => ge((F) => ({
                                    ...F,
                                    vignette: { ...F.vignette, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(Q.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            Q.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: Q.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (m) => ge((F) => ({
                                  ...F,
                                  vignette: { ...F.vignette, darkness: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: Q.godRays.enabled,
                                  onChange: (m) => ge((F) => ({
                                    ...F,
                                    godRays: { ...F.godRays, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                Q.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            Q.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: Q.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (m) => ge((F) => ({
                                  ...F,
                                  godRays: { ...F.godRays, exposure: Number(m.target.value) }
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
                                    headline: ke.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ne,
                                    accentColor: dt,
                                    cameraOrbitDeg: K,
                                    postprocessing: Q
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
                              className: `aio-pro-motion-chip ${ze === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${m.id}`,
                              onClick: () => Je(m.id),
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
                                value: Ze,
                                onChange: (m) => He(m.target.value)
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
                                  value: $e,
                                  onChange: (m) => qe(Math.max(40, Math.min(240, Number(m.target.value) || 120)))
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
                                  value: _e,
                                  onChange: (m) => Xe(m.target.value)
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
                                  n && Y?.(n.id, ze, {
                                    title: Ze.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: je,
                                    bpm: $e,
                                    accentColor: _e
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ea.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Re === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${m.id}`,
                              onClick: () => we(m.id),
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
                                value: Ee,
                                onChange: (m) => k(m.target.value)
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
                                  value: Ce,
                                  onChange: (m) => Se(m.target.value)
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
                                  value: te,
                                  onChange: (m) => Ye(m.target.value)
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
                                  const m = ea(Re), F = Ce.trim(), nt = F ? [F, ...m.defaultScene.equations.slice(1)] : [...m.defaultScene.equations];
                                  $?.(n.id, {
                                    ...m.defaultScene,
                                    templateId: Re,
                                    title: Ee.trim() || m.defaultScene.title,
                                    subtitle: ae,
                                    equations: nt,
                                    accentColor: te,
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
                                  n && R?.(n.id);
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
                          value: ee,
                          onChange: (m) => q(m.target.value),
                          children: Wa.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.name }, m.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !n,
                          onClick: () => {
                            n && f(n.id, ee);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    We && tt && Be && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Be.text,
                          onChange: (m) => _(We.id, tt.id, {
                            ...Be,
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
const ai = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Pi({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: o,
  orcaConnection: n,
  discoveredBots: r,
  boundProjectPath: c,
  probing: b,
  onClose: g,
  onRecheckHost: u,
  onOpenOrcaApp: x,
  onImportTeam: v,
  onBindAndWatchProject: f,
  onCopyText: N
}) {
  const [I, D] = i.useState(null), [H, B] = i.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const Y = o?.status ?? "not_installed", E = o?.installPluginCommand ?? Bs, L = c ?? n?.boundProjectPath ?? null, $ = n?.liveSyncPhase ?? (L ? "watching" : "unbound"), R = r.filter((C) => C.origin === "orca_real_bot"), _ = R.filter((C) => C.signals.explicitProjectBinding || C.linkState === "linked_ready"), ee = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void x().then(D),
      children: "在 Orca 中打开"
    }
  ), q = async () => {
    const C = await N(E);
    D(
      C ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${E}`
    );
  }, w = async () => {
    let C = L;
    if (C || (C = await f()), !C) return;
    const W = C, re = Hs({
      projectFilePath: W,
      projectName: s,
      userIntentZh: H.trim() || "请四位 Bot 协同优化当前视频工程"
    }), O = await N(re);
    D(
      O ? `已复制多 Bot 协作指令（已嵌入工程路径：${W}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": Y,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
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
        Y === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
                onClick: () => void q(),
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
        Y === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            ee,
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
        Y === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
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
                onClick: () => void q(),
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
        Y === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: _.length > 0 ? ai[$] ?? $ : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${R.length} 位本机/远端真实 Bot` }),
          _.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: _.map((C) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: C.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: C.isRemoteHost ? `远端 · ${C.hostLabel ?? C.server?.name ?? C.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: C.paused ? "暂停" : C.linkState === "linked_ready" && o?.runtimeReachable ? "在线" : "待命" })
          ] }, C.botId)) }),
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
                onChange: (C) => B(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            ee,
            _.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "导入 Orca 团队" }),
            !L && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  f().then((C) => {
                    C && D(`已绑定并开启 Live Sync：${C}`);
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
        I && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: I })
      ]
    }
  );
}
const si = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, gs = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function ni(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", o = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), n = o.toUpperCase(), r = o.toLowerCase();
  if (n.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (n.includes("UNTRUSTED_REPO_PATH") || n.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (n.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (n.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (n.includes("AUTH_REQUIRED") || r.includes("not logged into any github hosts") || r.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (n.includes("REMOTE_CONFLICT") || r.includes("non-fast-forward") || r.includes("fetch first") || r.includes("updates were rejected") || r.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (n.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (n.includes("INVALID_BRANCH_NAME"))
    return r.includes("directly from") || r.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (n.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (n.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (n.includes("ETIMEDOUT") || n.includes("ECONNREFUSED") || r.includes("timed out") || r.includes("timeout") || r.includes("could not resolve host") || r.includes("failed to connect") || r.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (n.includes("GH_COMMAND_FAILED") || n.includes("GIT_COMMAND_FAILED"))
    return r.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const c = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || gs.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function Lt(t, a) {
  const s = a.repoSlug.trim(), o = a.commitMessage.trim(), n = a.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...o ? { commitMessage: o } : {},
        ...s ? { repoFullName: s } : {}
      };
    case "connect_repo":
      return {
        ...s ? { repoFullName: s } : {},
        ...o ? { commitMessage: o } : {}
      };
    case "commit_version":
      return {
        ...o ? { commitMessage: o } : {}
      };
    case "create_variant_branch":
      return {
        branchName: n || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: o || "剪辑方案评审 PR"
      };
  }
}
function zi({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: o,
  busy: n,
  statusMessage: r,
  onClose: c,
  onBindProject: b,
  onRunAction: g
}) {
  const [u, x] = i.useState(s?.repoFullName ?? ""), [v, f] = i.useState("variant/warm-cut"), [N, I] = i.useState("保存 15s 品牌大片剪辑版本"), D = i.useRef(s?.repoFullName);
  if (i.useEffect(() => {
    const $ = s?.repoFullName;
    $ && $ !== D.current && (D.current = $, x((R) => R.trim().length === 0 ? $ : R));
  }, [s?.repoFullName]), !t) return null;
  const H = s?.status ?? "not_connected", B = s?.pendingChangeSummary ?? [], Y = {
    repoSlug: u,
    commitMessage: N,
    branchName: v
  }, E = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, L = r ? gs.test(r) ? ni(r) : r.replace(/`/g, "") : null;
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: si[H] ?? H })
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
                onChange: ($) => I($.target.value)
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
                Lt("init_backup", Y)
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
                Lt("connect_repo", Y)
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
                Lt("commit_version", Y)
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
                Lt("create_variant_branch", Y)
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
                Lt("open_review_pr", Y)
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
function Li({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: o,
  boundProjectPath: n,
  diagnostics: r,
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
            /* @__PURE__ */ e.jsx("span", { children: o ? "正常" : "需要修复" })
          ] }),
          r && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: r.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: r.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                r.platform,
                " / ",
                r.arch
              ] })
            ] })
          ] })
        ] }),
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: c })
      ]
    }
  ) : null;
}
const ii = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], ba = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Bi({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: o = t.exportManifests,
  outputDir: n = ".work/renders",
  overlayAssets: r,
  captureOverlayAssets: c,
  provider: b,
  onClose: g,
  onPlanExport: u,
  hostAdapter: x
}) {
  const [v, f] = i.useState(s), [N, I] = i.useState(!0), [D, H] = i.useState(!0), [B, Y] = i.useState(
    "relative"
  ), [E, L] = i.useState("h264_videotoolbox"), [$, R] = i.useState(!1), [_, ee] = i.useState("mp4"), [q, w] = i.useState(null), [C, W] = i.useState(!1), [re, O] = i.useState(!1), [U, P] = i.useState(""), [X, G] = i.useState(), ne = i.useRef(), ie = v === "local-render", ye = !!x?.runLocalFfmpegExport, fe = ie ? x?.runLocalFfmpegExport : void 0, p = E === "prores_ks" ? "mov" : _, de = i.useMemo(() => ({
    videoCodec: E,
    container: p,
    audioCodec: E === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${p}`
  }), [p, t.revision, E]), le = E === "prores_ks" && $, Pe = i.useMemo(
    () => Xt(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: D, mediaPathMode: B },
      localRender: de,
      alphaMode: le ? "straight" : "none",
      outputDir: n,
      overlayAssets: r,
      provider: b
    }),
    [
      t,
      v,
      N,
      D,
      B,
      de,
      le,
      n,
      r,
      b
    ]
  ), [at, Ke] = i.useState(
    null
  ), [ke, Ve] = i.useState(!1);
  i.useEffect(() => {
    if (!a || fe || v !== "local-render" || !c || r) {
      Ke(null), Ve(!1);
      return;
    }
    let K = !1;
    const pe = typeof AbortController < "u" ? new AbortController() : null;
    return Ke(null), Ve(!0), pn(t, v, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: D, mediaPathMode: B },
      localRender: de,
      alphaMode: le ? "straight" : "none",
      outputDir: n,
      captureOverlayAssets: c,
      ...pe ? { signal: pe.signal } : {},
      provider: b
    }).then((Q) => {
      K || pe?.signal.aborted || Ke(Q);
    }).catch(() => {
      K || pe?.signal.aborted || Ke(null);
    }).finally(() => {
      K || pe?.signal.aborted || Ve(!1);
    }), () => {
      K = !0, pe?.abort();
    };
  }, [
    a,
    t,
    v,
    N,
    D,
    B,
    de,
    fe,
    le,
    n,
    r,
    c,
    b
  ]);
  const Ne = at ?? Pe;
  i.useEffect(() => x?.onLocalFfmpegExportProgress?.(({ jobId: K, percent: pe }) => {
    ne.current?.id === K && Number.isFinite(pe) && w((Q) => Q === null ? null : Math.max(Q, Math.min(pe, 100)));
  }), [x]);
  const st = async () => {
    if (!(!u || re)) {
      O(!0), P("");
      try {
        ie ? (await u(v, {
          localRender: de,
          alphaMode: le ? "straight" : "none",
          outputDir: n,
          overlayAssets: r
        }), P("已生成离线导出方案。")) : await u(v);
      } catch {
        P("无法保存导出方案，请重试。");
      } finally {
        O(!1);
      }
    }
  }, dt = () => {
    ne.current && (W(!0), ne.current.abort.abort(), x?.cancelLocalFfmpegExport?.(ne.current.id).catch(() => {
    }));
  }, Ie = async () => {
    if (!fe || ne.current) return;
    const K = crypto.randomUUID(), pe = new AbortController();
    ne.current = { id: K, abort: pe }, w(0), G(void 0);
    try {
      const Q = {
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
      }, ge = r ?? await c?.(t, Q, { outputDir: n, signal: pe.signal });
      pe.signal.throwIfAborted(), G(await fe({
        jobId: K,
        project: t,
        spec: Q,
        overlayAssets: ge,
        alphaMode: le ? "straight" : "none"
      }));
    } catch (Q) {
      G(pe.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: Q instanceof Error ? Q.message : "导出失败。" });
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
                      o.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    ke && /* @__PURE__ */ e.jsx(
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
                        disabled: q !== null,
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
                children: un.map((K) => {
                  const pe = K.format === v;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": pe,
                      className: `btn ${pe ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        f(K.format), P("");
                      },
                      disabled: q !== null || re,
                      children: K.format === "local-render" ? "MP4 / MOV" : K.label
                    },
                    K.format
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
                        onChange: (K) => I(K.target.checked)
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
                          checked: D,
                          onChange: (K) => H(K.target.checked)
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
                          onChange: (K) => Y(
                            K.target.value === "absolute" ? "absolute" : "relative"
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
                  ie && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: ba,
                          value: p,
                          disabled: E === "prores_ks" || q !== null,
                          onChange: (K) => ee(K.target.value === "mov" ? "mov" : "mp4"),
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
                          disabled: q !== null,
                          onChange: (K) => L(
                            K.target.value
                          ),
                          children: ii.map((K) => /* @__PURE__ */ e.jsx("option", { value: K.value, children: K.label }, K.value))
                        }
                      )
                    ] }),
                    E === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: $,
                          disabled: q !== null,
                          onChange: (K) => R(K.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !ie && Ne.metrics.map((K) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                K.label,
                ": ",
                K.value
              ] }, K.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                Ne.fileName
              ] })
            ] }),
            (ie ? !ye : Ne.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: ie ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : Ne.warnings.map((K, pe) => /* @__PURE__ */ e.jsx("div", { children: K }, pe))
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
                children: ie ? "导出参数无效，请检查项目和所选格式。" : Ne.validationIssues.map((K, pe) => /* @__PURE__ */ e.jsx("div", { children: K }, pe))
              }
            ),
            !ie && /* @__PURE__ */ e.jsx(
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
            fe && q !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: q, max: 100 }),
              " ",
              q,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: C, onClick: dt, children: C ? "正在取消…" : "取消导出" })
            ] }),
            fe && X && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: X.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
                x?.revealExportedFile?.(X.outputPath).catch((K) => {
                  G({ ok: !1, code: "REVEAL_FAILED", message: K instanceof Error ? K.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: U ? /* @__PURE__ */ e.jsx("span", { role: "status", children: U }) : ie ? ye ? "桌面端视频导出" : "离线导出方案" : `${Ne.title} (${Ne.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: fe ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Ne.validationValid || q !== null,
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
                      disabled: !Ne.validationValid || re || ke,
                      onClick: () => void st(),
                      children: ie ? "生成离线导出方案" : `生成 ${v.toUpperCase()} 导出方案`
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
function Ns(t, a) {
  const s = a && Object.hasOwn(es, a) ? es[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const oi = [void 0, "video", "image", "audio", "3d"], Kt = { limit: 5, includePricing: !0 }, ri = Object.entries(Ws).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function ys({ endpointId: t }) {
  const a = Na(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: ri }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Us,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function li(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((r) => r !== s),
      customFalEndpoints: t.customFalEndpoints.filter((r) => r.modelId !== s)
    };
  const o = is.some((r) => r.modelId === s) || t.customFalEndpoints.some((r) => r.modelId === s), n = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Vs(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: o ? t.customFalEndpoints : [...t.customFalEndpoints, n]
  };
}
function di({ search: t, modelPool: a, updateModelPool: s }) {
  const [o, n] = i.useState(""), [r, c] = i.useState(Kt), [b, g] = i.useState(() => ({
    result: ra(Kt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: u } = b, [x, v] = i.useState(!1);
  return i.useEffect(() => {
    let f = !0;
    const N = t ?? ra;
    return v(!0), Promise.resolve().then(() => N(r)).catch(() => ra(r)).then((I) => {
      f && (g((D) => {
        const H = !!r.cursor && D.result.source === I.source, B = new Set(H ? D.visitedCursors : []);
        r.cursor && B.add(r.cursor);
        const Y = new Map(H ? D.result.models.map((L) => [L.endpointId, L]) : []);
        for (const L of I.models.slice(0, r.limit ?? 10)) Y.set(L.endpointId, L);
        const E = I.hasMore && I.nextCursor && !B.has(I.nextCursor) ? I.nextCursor : null;
        return {
          result: { ...I, models: [...Y.values()], nextCursor: E, hasMore: E !== null },
          visitedCursors: B
        };
      }), v(!1));
    }), () => {
      f = !1;
    };
  }, [r, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (f) => {
      f.preventDefault(), c({ ...Kt, q: o.trim(), modality: r.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: oi.map((f) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${r.modality === f ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": r.modality === f,
          onClick: () => c({ ...Kt, q: o.trim(), modality: f }),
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
            !Na(f.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ns(f.unitPriceUsd, f.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(ys, { endpointId: f.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(li(a, f)),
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
        onClick: () => c({ ...r, cursor: u.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function ci(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function ui({ probe: t, copyText: a }) {
  const [s, o] = i.useState(0), [n, r] = i.useState(), [c, b] = i.useState();
  i.useEffect(() => {
    if (!t) return;
    let u = !0;
    return r(void 0), Promise.resolve().then(() => t()).then(
      (x) => {
        u && r(x.engines);
      },
      () => {
        u && r(null);
      }
    ), () => {
      u = !1;
    };
  }, [t, s]), i.useEffect(() => {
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
          onClick: () => o((u) => u + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !t && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    t && n === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Zs.map((u) => {
      const x = t ? n?.find(({ engineId: v }) => v === u.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: u.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: u.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${x?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: x ? ci(x) : n === void 0 ? "检测中…" : "未检测" })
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
    !n?.some(({ ready: u }) => u) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Gs }),
    c && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${c.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: c.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const mi = [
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
function pi(t) {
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
function Hi({
  open: t,
  locale: a,
  modelPoolConfig: s = rs,
  budgetGuard: o = ns,
  costLedger: n = [],
  cycleSpentUsd: r,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: b,
  initialEncryptionAvailable: g = !1,
  onClose: u,
  onUpdateModelPool: x,
  onUpdateBudgetGuard: v,
  onListVaultSecrets: f,
  onSearchFalModels: N,
  onProbeExternalCodeVideoEngines: I,
  onCopyText: D,
  onUpsertVaultSecret: H,
  onDeleteVaultSecret: B,
  onVerifyVaultSecret: Y
}) {
  const [E, L] = i.useState("fal"), [$, R] = i.useState(b ?? []), [_, ee] = i.useState(
    g
  ), [q, w] = i.useState(""), [C, W] = i.useState(!1), [re, O] = i.useState(null), U = !!(f && H), P = U && _, [X, G] = i.useState(!1), [ne, ie] = i.useState(""), [ye, fe] = i.useState(""), [p, de] = i.useState(
    "video"
  ), [le, Pe] = i.useState("0.28"), [at, Ke] = i.useState(
    null
  ), [ke, Ve] = i.useState(
    o.runCostCapUsd.toFixed(2)
  ), [Ne, st] = i.useState(
    o.projectCostCapUsd.toFixed(2)
  ), [dt, Ie] = i.useState(
    o.cycleCostCapUsd.toFixed(2)
  ), [K, pe] = i.useState(
    o.cyclePeriod
  ), [Q, ge] = i.useState(null);
  i.useEffect(() => {
    Ve(o.runCostCapUsd.toFixed(2)), st(o.projectCostCapUsd.toFixed(2)), Ie(o.cycleCostCapUsd.toFixed(2)), pe(o.cyclePeriod);
  }, [
    o.runCostCapUsd,
    o.projectCostCapUsd,
    o.cycleCostCapUsd,
    o.cyclePeriod
  ]), i.useEffect(() => {
    if (!t || !f) return;
    let k = !0;
    return f().then((ae) => {
      k && (ee(ae.encryptionAvailable), R(ae.records));
    }).catch(() => {
    }), () => {
      k = !1;
    };
  }, [t, f]);
  const De = i.useMemo(
    () => os(
      s.customFalEndpoints,
      is
    ),
    [s.customFalEndpoints]
  ), ze = i.useMemo(
    () => ss(n),
    [n]
  ), Fe = Math.max(r ?? 0, ze), Ze = i.useMemo(
    () => Ks({
      budgetGuard: o,
      runSpentUsd: c,
      projectSpentUsd: ze,
      cycleSpentUsd: Fe
    }),
    [o, c, ze, Fe]
  );
  if (!t) return null;
  const He = $.find((k) => k.providerId === E) ?? null, je = async () => {
    if (!f) return;
    const k = await f();
    ee(k.encryptionAvailable), R(k.records);
  }, it = async () => {
    if (!P || !H) return;
    const k = q.trim();
    if (!k) {
      O("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    W(!0), O(null);
    try {
      const ae = await H({
        providerId: E,
        rawApiKey: k
      });
      w(""), O(ae.messageZh), ae.ok && ae.record ? R((se) => [
        ...se.filter((Ce) => Ce.providerId !== ae.record.providerId),
        ae.record
      ]) : await je();
    } finally {
      W(!1);
    }
  }, $e = async () => {
    if (!Y) {
      O("当前预览环境未连接连通性测试通道。");
      return;
    }
    W(!0), O(null);
    try {
      const k = await Y(E);
      O(k.messageZh), k.record ? R((ae) => [
        ...ae.filter((se) => se.providerId !== k.record.providerId),
        k.record
      ]) : await je();
    } finally {
      W(!1);
    }
  }, qe = async () => {
    if (B) {
      W(!0), O(null);
      try {
        await B(E), R(
          (k) => k.filter((ae) => ae.providerId !== E)
        ), w(""), O(`已清除 ${E} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        W(!1);
      }
    }
  }, _e = (k) => {
    const se = s.enabledModelIds.includes(k) ? s.enabledModelIds.filter((Ce) => Ce !== k) : [...s.enabledModelIds, k];
    x({ enabledModelIds: se });
  }, Xe = () => {
    Ke(null);
    const k = ne.trim().toLowerCase();
    if (!qs(k)) {
      Ke(
        `端点 ID 格式需为 ${fa}。`
      );
      return;
    }
    const ae = Number(le);
    if (!Number.isFinite(ae) || ae < 0 || ae > 100) {
      Ke("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const se = Xs.parse({
      modelId: k,
      displayName: ye.trim() || `自定义 · ${k}`,
      modality: p,
      isCustomEndpoint: !0,
      supportsImageToVideo: p === "video",
      estimatedUnitCostUsd: ae,
      typicalLatencySec: p === "video" ? 30 : 6,
      strengthTags: p === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), Ce = [
      ...s.customFalEndpoints.filter(
        (te) => te.modelId !== se.modelId
      ),
      se
    ], Se = s.enabledModelIds.includes(se.modelId) ? s.enabledModelIds : [...s.enabledModelIds, se.modelId];
    x({
      customFalEndpoints: Ce,
      enabledModelIds: Se
    }), ie(""), fe(""), G(!1);
  }, Ge = (k) => {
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
  }, Re = () => {
    const k = Number(ke), ae = Number(Ne), se = Number(dt), Ce = Ys.safeParse({
      ...o,
      runCostCapUsd: k,
      projectCostCapUsd: ae,
      cycleCostCapUsd: se,
      cyclePeriod: K,
      autoFallbackToAskOnCap: !0
    });
    if (!Ce.success) {
      ge({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    v(Ce.data), ge({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${Ce.data.runCostCapUsd.toFixed(2)} / 工程 $${Ce.data.projectCostCapUsd.toFixed(2)} / ${xa[Ce.data.cyclePeriod]} $${Ce.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Le = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ee = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ze.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ze.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${xa[Ze.cyclePeriod]}）`,
      usage: Ze.cycle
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
                      children: U ? _ ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                U && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: mi.map((k) => {
                    const ae = $.find((se) => se.providerId === k.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": E === k.id,
                        "data-testid": `vault-provider-tab-${k.id}`,
                        className: `ovs-provider-tab ${E === k.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          L(k.id), w(""), O(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: k.labelZh }),
                          ae && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      k.id
                    );
                  }) }),
                  He ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${He.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: He.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: He.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const k = pi(
                            He.verifyStatus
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
                        value: q,
                        disabled: !P || C,
                        onChange: (k) => w(k.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !P || C,
                        onClick: () => void it(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !Y || C,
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
                        disabled: !B || C || !He,
                        onClick: () => void qe(),
                        children: "清除"
                      }
                    )
                  ] }),
                  re && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: re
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
                          className: `ovs-mode-pill ${Le === k.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ge(k.id),
                          children: k.label
                        },
                        k.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: De.map((k) => {
                  const ae = Na(k.modelId), se = s.enabledModelIds.includes(
                    k.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${se ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${k.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: se,
                            onChange: () => _e(k.modelId)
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
                            !ae && /* @__PURE__ */ e.jsxs("span", { children: [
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
                        G((k) => !k), Ke(null);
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
                          onChange: (k) => ie(k.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ye,
                          onChange: (k) => fe(k.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: p,
                          onChange: (k) => de(k.target.value),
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
                          value: le,
                          onChange: (k) => Pe(k.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Xe,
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
            di,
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
                      children: ["daily", "weekly", "monthly"].map((k) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${k}`,
                          className: `ovs-mode-pill ${K === k ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => pe(k),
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
                        value: ke,
                        onChange: (k) => Ve(k.target.value)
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
                        value: Ne,
                        onChange: (k) => st(k.target.value)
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
                        value: dt,
                        onChange: (k) => Ie(k.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Re,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Q && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Q.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Q.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ee.map(({ key: k, labelZh: ae, usage: se }) => {
                  const Ce = Math.min(100, Math.round(se.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${k}`,
                      "data-tone": se.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: ae }),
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
                            style: { width: `${Ce}%` }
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
          /* @__PURE__ */ e.jsx(ui, { probe: I, copyText: D })
        ] })
      ] })
    }
  );
}
function Wi({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: o,
  probeDurationMs: n,
  refreshing: r = !1,
  statusMessage: c = null,
  statusTone: b = "info",
  handoffPromptText: g = null,
  autoExpandPrompt: u = !1,
  onClose: x,
  onRefresh: v,
  onAuthorizeBot: f,
  onSetDefaultLead: N,
  onProposeNewBot: I,
  onCopyPrompt: D
}) {
  const [H, B] = i.useState(!1), [Y, E] = i.useState(!1), [L, $] = i.useState(u), [R, _] = i.useState(u);
  u && !R ? (_(!0), $(!0)) : !u && R && _(!1);
  const [ee, q] = i.useState("idle"), [w, C] = i.useState("VideoDirectorBot"), [W, re] = i.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (i.useEffect(() => {
    q("idle");
  }, [g]), !t) return null;
  const O = Array.isArray(s) ? s : [], U = O.filter((p) => p.origin === "orca_real_bot"), P = U.filter(
    (p) => p.linkState === "linked_ready" || p.linkState === "needs_mcp_setup"
  ), X = U.filter(
    (p) => p.linkState === "capable_unbound"
  ), G = U.filter(
    (p) => p.linkState === "unrelated_hidden"
  ), ne = O.filter(
    (p) => p.origin === "builtin_local_perspective"
  ), ie = (p) => {
    p.preventDefault();
    const de = w.trim(), le = W.trim();
    !de || !le || (q("idle"), I(de, le));
  }, ye = async () => {
    if (!g || !D) return;
    let p = !1;
    try {
      p = !!await D(g);
    } catch {
      p = !1;
    }
    p ? q("copied") : (q("failed"), $(!0));
  }, fe = (p) => {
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
                disabled: r,
                onClick: v,
                children: r ? "刷新中…" : "刷新发现"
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
                  D && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: ee === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": ee,
                      onClick: () => {
                        ye();
                      },
                      children: ee === "copied" ? "已重新复制 ✓" : ee === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  const de = p.botId === o, le = p.linkState === "linked_ready" && !p.paused;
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
                              className: `aio-status-dot ${le ? "dot-ok" : p.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
                              fe(p),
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
                            fe(p),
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
                        G.length,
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
                    children: G.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : G.map((p) => /* @__PURE__ */ e.jsxs(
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
                                fe(p),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: Y ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: ie,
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
                    onChange: (p) => C(p.target.value)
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
                    onChange: (p) => re(p.target.value)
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
const hi = Object.freeze([]), ts = Object.freeze({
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
function bi(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function xi(t) {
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
function wt(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const o = new Set(a), n = t.filter((r) => o.has(r.botId));
  return n.find((r) => r.hasVideoStudioMcp)?.botId ?? n[0]?.botId ?? a[0] ?? "";
}
function qt(t) {
  return t.filter((a) => !a.isRemoteHost && bi(a)).map((a) => a.botId);
}
function Ui({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: o,
  existingGroups: n,
  discoveredBots: r = hi,
  loadingGroups: c = !1,
  busy: b = !1,
  provisioningResult: g = null,
  statusMessage: u = null,
  statusTone: x = "info",
  errorMessage: v = null,
  autoExpandPrompt: f = !1,
  onClose: N,
  onRefreshGroups: I,
  onImportGroup: D,
  onProvisionTemplate: H,
  onRefreshTemplateStatus: B,
  onCopyGuidedSetup: Y
}) {
  const E = i.useMemo(
    () => n.filter((h) => h.groupKind !== "custom_bots"),
    [n]
  ), L = i.useMemo(() => {
    const h = /* @__PURE__ */ new Map();
    for (const y of r)
      y.origin === "orca_real_bot" && !h.has(y.botId) && h.set(y.botId, xi(y));
    for (const y of n)
      for (const V of y.members)
        h.has(V.botId) || h.set(V.botId, V);
    return Array.from(h.values());
  }, [r, n]), $ = E.length > 0, R = E.find((h) => h.isVideoStudioCapable !== !1) ?? E[0] ?? null, [_, ee] = i.useState(a), [q, w] = i.useState(
    () => $ ? "orca-group" : "custom-bots"
  ), [C, W] = i.useState(!1), [re, O] = i.useState("all"), [U, P] = i.useState(
    () => R?.groupId ?? ""
  ), [X, G] = i.useState(
    () => $ && R ? R.members.map((h) => h.botId) : qt(L)
  ), [ne, ie] = i.useState(() => {
    const h = $ && R ? R.members.map((V) => V.botId) : qt(L), y = $ && R ? R.members : L;
    return wt(y, h, "");
  }), [ye, fe] = i.useState(!0), [p, de] = i.useState(!1), [le, Pe] = i.useState(""), [at, Ke] = i.useState("ai-ad-4bot-crew"), ke = i.useMemo(
    () => Zt.find(
      (h) => h.templateId === at
    ) ?? Zt[0],
    [at]
  ), [Ve, Ne] = i.useState(
    ke.defaultGroupName
  ), [st, dt] = i.useState(""), [Ie, K] = i.useState(
    () => ke.members.map((h) => h.roleKey)
  ), [pe, Q] = i.useState(
    () => Object.fromEntries(
      ke.members.map((h) => [h.roleKey, h.defaultName])
    )
  ), [ge, De] = i.useState(
    () => ke.members.find((h) => h.isDefaultLead)?.roleKey ?? ke.members[0].roleKey
  ), [ze, Fe] = i.useState(!1), [Ze, He] = i.useState(f), [je, it] = i.useState(f);
  f && !je ? (it(!0), He(!0)) : !f && je && it(!1);
  const [$e, qe] = i.useState(
    "idle"
  );
  i.useEffect(() => {
    t && (ee(a), W(!1));
  }, [t, a]);
  const _e = i.useMemo(() => {
    const h = E.map((V) => `${V.groupId}:${V.members.map((Ae) => Ae.botId).join(",")}`).join("|"), y = L.map((V) => V.botId).join(",");
    return `${h}::${y}`;
  }, [E, L]);
  i.useEffect(() => {
    if (!C) {
      const h = E.length > 0 ? "orca-group" : "custom-bots";
      if (w(h), h === "orca-group") {
        const y = E.find((V) => V.groupId === U) ?? E.find((V) => V.isVideoStudioCapable !== !1) ?? E[0];
        if (y) {
          P(y.groupId);
          const V = y.members.map((Ae) => Ae.botId);
          G(V), ie(
            (Ae) => wt(y.members, V, Ae)
          );
        }
      } else {
        const y = qt(L);
        G(y), ie(
          (V) => wt(L, y, V)
        );
      }
    }
  }, [_e, C]);
  const Xe = (h) => {
    const y = Zt.find(
      (V) => V.templateId === h
    );
    y && (Ke(y.templateId), Ne(y.defaultGroupName), K(y.members.map((V) => V.roleKey)), Q(
      Object.fromEntries(y.members.map((V) => [V.roleKey, V.defaultName]))
    ), De(
      y.members.find((V) => V.isDefaultLead)?.roleKey ?? y.members[0].roleKey
    ), qe("idle"));
  }, Ge = (h) => {
    K((y) => {
      if (y.includes(h)) {
        if (y.length <= 1) return y;
        const V = y.filter((Ae) => Ae !== h);
        return ge === h && V[0] && De(V[0]), V;
      }
      return [...y, h];
    });
  };
  if (!t) return null;
  const Re = E.filter(
    (h) => h.isVideoStudioCapable !== !1
  ), Le = E.filter(
    (h) => h.isVideoStudioCapable === !1
  ), Ee = le.trim().toLowerCase(), k = Ee ? Le.map((h) => ({
    ...h,
    members: h.members.filter(
      (y) => y.displayName.toLowerCase().includes(Ee) || y.specialtySummary.toLowerCase().includes(Ee)
    )
  })).filter(
    (h) => h.name.toLowerCase().includes(Ee) || h.members.length > 0
  ) : Le, ae = Re.length > 0 ? p ? [...Re, ...k] : Re : p ? k : [], se = ae.find((h) => h.groupId === U) ?? ae[0] ?? null, Ce = (h) => {
    if (W(!0), w(h), h === "custom-bots") {
      const y = qt(L);
      G(y), ie(wt(L, y, ""));
    } else if (se) {
      const y = se.members.map((V) => V.botId);
      G(y), ie(wt(se.members, y, ""));
    }
  }, Se = (h) => {
    P(h.groupId);
    const y = h.members.map((V) => V.botId);
    G(y), ie(wt(h.members, y, ""));
  }, te = q === "orca-group" ? se?.members ?? [] : L, Ye = q === "custom-bots" && re === "local" ? L.filter((h) => !h.isRemoteHost) : te, we = new Set(X), mt = te.filter(
    (h) => we.has(h.botId)
  ), Je = mt.length, lt = te.length, Qe = te.some((h) => !h.isRemoteHost), ot = te.some((h) => h.isRemoteHost === !0), et = Qe && ot, yt = (h) => {
    G((y) => {
      const V = y.includes(h), Ae = V ? y.filter((ht) => ht !== h) : [...y, h];
      return V && ne === h ? ie(wt(te, Ae, "")) : !V && !ne && ie(h), Ae;
    });
  }, j = (h) => {
    G((y) => y.includes(h) ? y : [...y, h]), ie(h);
  }, J = () => {
    const h = Ye.map((y) => y.botId);
    G((y) => {
      const V = Array.from(/* @__PURE__ */ new Set([...y, ...h]));
      return ie(
        (Ae) => wt(te, V, Ae)
      ), V;
    });
  }, xe = () => {
    G([]), ie("");
  }, me = () => {
    const h = te.filter((y) => !y.isRemoteHost).map((y) => y.botId);
    G(h), ie(
      (y) => wt(te, h, y)
    );
  }, We = () => {
    if (Je === 0) return;
    const h = mt.map((V) => V.botId), y = ne && h.includes(ne) ? ne : h[0] ?? null;
    if (q === "orca-group" && se) {
      D({
        groupId: se.groupId,
        groupName: se.name,
        memberBotIds: h,
        defaultResponderBotId: y,
        attachMissingMcp: ye
      });
      return;
    }
    D({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: h,
      defaultResponderBotId: y,
      attachMissingMcp: ye
    });
  }, tt = () => {
    const h = {};
    for (const V of Ie) {
      const Ae = (pe[V] ?? "").trim();
      Ae && (h[V] = Ae);
    }
    const y = st.trim();
    qe("idle"), H({
      templateId: ke.templateId,
      groupName: Ve.trim() || ke.defaultGroupName,
      selectedRoleKeys: [...Ie],
      memberNameOverrides: h,
      defaultLeadRoleKey: ge,
      ...y ? { worktreeSelector: y } : {},
      attachMissingMcp: !0
    });
  }, Be = () => {
    const h = ke.members.filter((y) => Ie.includes(y.roleKey)).map((y) => ({
      roleKey: y.roleKey,
      requestedName: (pe[y.roleKey] ?? y.defaultName).trim(),
      isDefaultLead: y.roleKey === ge
    }));
    B({
      templateId: ke.templateId,
      groupName: Ve.trim() || ke.defaultGroupName,
      memberRequests: h,
      attachMissingMcp: !0
    });
  }, Te = g?.botPromptText ?? g?.guidedGroupSetupPayload?.starterPromptZh ?? null, m = async () => {
    if (!Te || !Y) return;
    let h = !1;
    try {
      h = !!await Y(Te);
    } catch {
      h = !1;
    }
    h ? qe("copied") : (qe("failed"), He(!0));
  }, F = g?.memberStatuses ?? [], nt = F.filter(
    (h) => h.state === "ready_linked"
  ).length, pt = F.length, vt = E.length === 0 && L.length === 0, jt = b ? "正在接入本工程…" : q === "orca-group" && se ? `导入「${se.name}」（${Je} 位成员）` : `接入已选 ${Je} 位 Bot`, Ct = (h) => /* @__PURE__ */ e.jsxs(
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
                onClick: xe,
                children: "清空"
              }
            ),
            et && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: me,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Je,
            " / ",
            lt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ye.map((y) => {
          const V = we.has(y.botId), Ae = V && y.botId === ne, ht = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${V ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${y.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${y.botId}`,
                      "aria-label": `选择 ${y.displayName}`,
                      checked: V,
                      onChange: () => yt(y.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${y.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${y.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${y.botId}`,
                          children: ht
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${y.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: y.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${Ae ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${y.botId}`,
                    "aria-pressed": Ae,
                    onClick: () => j(y.botId),
                    children: Ae ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            y.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: ye,
              onChange: (y) => fe(y.target.checked)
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
      "data-provisioning-mode": o,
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
              "aria-selected": _ === "import-group",
              className: `ovs-wizard-tab-btn ${_ === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => ee("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": _ === "create-template",
              className: `ovs-wizard-tab-btn ${_ === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => ee("create-template"),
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
        _ === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${q === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": q === "orca-group",
                          onClick: () => Ce("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${q === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": q === "custom-bots",
                          onClick: () => Ce("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  q === "orca-group" && Le.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    p && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: le,
                        onChange: (h) => Pe(h.target.value)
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
                        children: p ? "收起其他项目群组" : `展开其他项目群组 (${Le.length})`
                      }
                    )
                  ] }),
                  q === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${re === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": re === "local",
                            onClick: () => O("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${re === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": re === "all",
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
                      disabled: c,
                      onClick: I,
                      children: c ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              vt ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => ee("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : q === "orca-group" ? ae.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => Ce("custom-bots"),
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
                    children: ae.map((h) => {
                      const y = se?.groupId === h.groupId, V = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${y ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${h.groupId}`,
                          "aria-pressed": y,
                          onClick: () => Se(h),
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
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.members.map((Ae) => Ae.displayName).join(" · ") })
                          ]
                        },
                        h.groupId
                      );
                    })
                  }
                ),
                se && Ct(`成员勾选：${se.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || !se || Je === 0,
                    onClick: We,
                    children: jt
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Ct("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || Je === 0,
                    onClick: We,
                    children: jt
                  }
                ) })
              ] })
            ]
          }
        ),
        _ === "create-template" && /* @__PURE__ */ e.jsxs(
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
                    const y = h.templateId === ke.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${y ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${h.templateId}`,
                        "aria-pressed": y,
                        onClick: () => Xe(h.templateId),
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
                  "aria-expanded": ze,
                  onClick: () => Fe((h) => !h),
                  children: ze ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ze && /* @__PURE__ */ e.jsxs(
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
                            value: Ve,
                            onChange: (h) => Ne(h.target.value),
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
                            onChange: (h) => dt(h.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ke.members.map((h) => {
                      const y = Ie.includes(h.roleKey), V = h.roleKey === ge;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${y ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${h.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${h.roleKey}`,
                                checked: y,
                                onChange: () => Ge(h.roleKey)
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
                                    disabled: !y,
                                    value: pe[h.roleKey] ?? h.defaultName,
                                    onChange: (Ae) => Q((ht) => ({
                                      ...ht,
                                      [h.roleKey]: Ae.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !y,
                                    className: `ovs-crown-btn ${V ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${h.roleKey}`,
                                    onClick: () => De(h.roleKey),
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
                    onClick: tt,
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
                    onClick: Be,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              F.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            nt,
                            " / ",
                            pt
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: F.map((h) => {
                      const y = ts[h.state] ?? ts.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${h.roleKey}`,
                          "data-approval-state": h.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: h.isDefaultLead ? `★ ${h.displayName}` : h.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${y.cls}`, children: y.label })
                          ]
                        },
                        h.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Te && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Ze,
                    onClick: () => He((h) => !h),
                    children: Ze ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Ze && /* @__PURE__ */ e.jsxs(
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
                          children: Te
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
                            m();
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
function fi(t) {
  return Ot[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Vi({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: o,
  activeExecutionPlan: n,
  conflictSessions: r,
  autoApprovePolicy: c,
  conflictAuditLog: b,
  rolledBackAuditIds: g,
  activeComparePatchId: u,
  activeCompareCandidateId: x,
  onClose: v,
  onAcceptPatch: f,
  onRejectPatch: N,
  onToggleComparePatch: I,
  onSelectNeedsMeOption: D,
  onFreeformNeedsMeReply: H,
  onToggleSplitCompareCandidate: B,
  onToggleAutoApprovePolicy: Y,
  onRollbackConflictAudit: E
}) {
  if (!t) return null;
  const L = new Set(g), $ = [...b].reverse().find((R) => !L.has(R.auditId));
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
        o.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: o.map((R) => {
              const _ = R.conflictId ? r.find((ee) => ee.conflictId === R.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                vs,
                {
                  locale: a,
                  card: R,
                  activePlan: n,
                  conflictSession: _,
                  autoApprovePolicy: c,
                  conflictAuditLog: b,
                  rolledBackAuditIds: g,
                  activeCompareCandidateId: x,
                  onSelectOption: D,
                  onFreeformReply: H,
                  onToggleSplitComparePatch: B,
                  onToggleAutoApprovePolicy: Y,
                  onRollbackConflictAudit: E
                },
                R.decisionId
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
        s.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((R) => {
          const _ = fi(R.authorBotId), ee = u === R.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${R.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: R.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${R.patchId}`,
                      onClick: () => f(R.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ee ? "aio-btn-active" : ""}`,
                      onClick: () => I(R.patchId),
                      children: ee ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => N(R.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            R.patchId
          );
        }) })
      ]
    }
  );
}
const vi = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Zi({ project: t, clip: a, queueAvailable: s, ready: o, quote: n, run: r, adopt: c, audition: b, openSettings: g }) {
  const [u, x] = i.useState(!1), [v, f] = i.useState([]), [N, I] = i.useState(""), [D, H] = i.useState(5), [B, Y] = i.useState("480p"), [E, L] = i.useState("16:9"), [$, R] = i.useState(!1), [_, ee] = i.useState({}), [q, w] = i.useState(), [C, W] = i.useState(!1), [re, O] = i.useState(), U = t.modelPoolConfig ?? rs, P = i.useMemo(() => os(U.customFalEndpoints).filter((p) => p.modality === "video" && U.enabledModelIds.includes(p.modelId)), [U]), X = a?.id ?? "new-shot", G = i.useMemo(() => {
    const p = v.filter((le) => P.some((Pe) => Pe.modelId === le)), de = (le) => _[le]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: X,
      prompt: N.trim(),
      endpointIds: (p.length ? p : P.slice(0, 1).map((le) => le.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: D,
      resolution: B,
      aspectRatio: E,
      audio: $,
      startImageUrl: _.startImageUrl?.trim() || void 0,
      endImageUrl: _.endImageUrl?.trim() || void 0,
      videoUrl: _.videoUrl?.trim() || void 0,
      referenceImageUrls: de("referenceImageUrls"),
      referenceVideoUrls: de("referenceVideoUrls"),
      referenceAudioUrls: de("referenceAudioUrls")
    };
  }, [N, P, v, u, X, t.id, D, B, E, $, _]);
  i.useEffect(() => {
    if (!s || !o || !n || !G.prompt || !G.endpointIds.length || !G.durationSec || G.durationSec < 2 || G.durationSec > 45) return;
    let p = !0;
    const de = setTimeout(() => {
      n(G).then((le) => {
        p && w({ request: G, quote: le });
      }).catch(() => {
        p && w({ request: G, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      p = !1, clearTimeout(de);
    };
  }, [s, o, n, G, t.costLedger, t.budgetGuard]);
  const ne = q?.request === G ? q.quote : void 0, ie = ne?.ok ? ne.reservedCostUsd : ne?.estimatedCostUsd, ye = t.tracks.filter((p) => p.kind === "take-candidates").flatMap((p) => p.clips.flatMap((de) => de.takes.filter((le) => le.mediaRef.metadata?.gatewayProviderId === "fal").map((le) => ({ carrier: de, take: le })))), fe = async () => {
    if (!(C || !ne?.ok)) {
      W(!0), O(void 0);
      try {
        O(await r({ ...G, confirmedMaxCostUsd: ne.reservedCostUsd }));
      } catch {
        O({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        W(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    s ? o ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: C, children: [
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
            value: u ? [...G.endpointIds] : G.endpointIds[0] ?? "",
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
        /* @__PURE__ */ e.jsx("textarea", { value: N, maxLength: 4e3, onChange: (p) => I(p.target.value) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: D, onChange: (p) => H(Number(p.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: B, onChange: (p) => Y(Fa.parse(p.target.value)), children: Fa.options.map((p) => /* @__PURE__ */ e.jsx("option", { children: p }, p)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: E, onChange: (p) => L($a.parse(p.target.value)), children: $a.options.map((p) => /* @__PURE__ */ e.jsx("option", { children: p }, p)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: $, onChange: (p) => R(p.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        vi.map(([p, de]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          de,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: _[p] ?? "",
              placeholder: p.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (le) => ee({ ..._, [p]: le.target.value })
            }
          )
        ] }, p))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        ie !== void 0 && `预占 $${ie.toFixed(2)} · `,
        ne?.ok ? "预算充足" : ne?.messageZh ?? "填写生成参数后显示预算与费用。",
        ne?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void fe(), disabled: !ne?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头直出仅在桌面端可用。当前处于离线演示模式，不会发起外部请求或产生费用。" }),
    (C || re) && /* @__PURE__ */ e.jsx("p", { role: "status", children: C ? "正在生成并下载候选镜头…" : re?.messageZh }),
    re?.lanes?.filter((p) => !p.ok).map((p) => /* @__PURE__ */ e.jsxs("small", { children: [
      p.endpointId,
      "：",
      p.errorMessage ?? "生成失败"
    ] }, p.endpointId)),
    ye.map(({ carrier: p, take: de }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: de.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => b(p.id, de.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => c(de.id), children: "采用到主轨 V1" })
    ] }, de.id))
  ] });
}
export {
  Fi as A,
  cn as B,
  Ii as D,
  Bi as E,
  Zi as F,
  zi as G,
  Mi as I,
  $i as M,
  Pi as O,
  Vi as P,
  Li as S,
  Ui as T,
  Wa as W,
  wi as a,
  Xt as b,
  Ba as c,
  bn as d,
  Si as e,
  ki as f,
  Ri as g,
  Ei as h,
  fs as i,
  Ai as j,
  Oi as k,
  Di as l,
  Hi as m,
  Wi as n,
  ni as o,
  Ci as p,
  Yn as q,
  La as r,
  _i as s,
  Ja as t,
  Ti as u
};
