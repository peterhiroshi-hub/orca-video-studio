/* Bundled offline from IcestoneTech/video-studio-core@ccbe1aa355228cef5e305edfe389d5c769928311 (@ovs/workbench-ui) */
import { $ as ja, u as Us, z as Vs, a0 as ha, i as _t, J as Ns, B as ba, a1 as Zs, a2 as Gs, a3 as Ks, a4 as qs, h as Wa, a5 as Kt, a6 as Gt, a7 as Ua, a8 as Va, a9 as Xs, aa as ys, ab as Za, ac as Ys, BROADCAST_MENTION_ALIASES as Js, ad as Qs, ae as js, af as en, ag as tn, E as He, I as Ga, ah as an, getMathExplainerTemplate as fa, e as sn, d as nn, MATH_EXPLAINER_TEMPLATES as Ka, ai as on, D as rn, aj as ln, ak as dn, al as cn, am as Oa, an as un, ao as ka, ap as ks, aq as mn, ar as pn, as as hn, at as Cs, au as ws, av as bn, aw as fn, ax as xn, ay as vn, az as da, H as qa, k as Xa } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as gn, e as Nn, N as yn, g as Ca, a as Ya, r as Ja, W as jn, p as kn, C as Cn, b as Ss, d as wn, f as Sn, h as ca, i as In, j as Mn, k as _n, l as xa, m as Is, n as wa, M as Qa, P as es } from "./ovs-engines.js";
const Tn = gn();
function va(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const i of [...t, ...Tn])
    a.has(i.id) || (a.add(i.id), s.push(i));
  return s;
}
function ts(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Nn(t) };
  } catch (a) {
    return a instanceof yn ? {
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
function as() {
  return new jn();
}
function qi(t) {
  return kn(t);
}
function ss(t) {
  const a = t.width ?? 320, s = t.height ?? 180, i = t.decodedFrames?.[t.activeClip?.id ?? ""] ?? Ca(a, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), n = va(t.luts), o = t.transitionBlend;
  if (o) {
    const c = o.fadeFromBlack ? Ya(a, s, [10, 14, 24, 255]) : (o.fromSeed ? t.decodedFrames?.[o.fromSeed] : void 0) ?? (o.fromSeed && o.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? Ca(a, s, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: o.fromSeed
    }) : i), h = o.fadeToBlack ? Ya(a, s, [10, 14, 24, 255]) : (o.toSeed ? t.decodedFrames?.[o.toSeed] : void 0) ?? (o.toSeed && o.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? Ca(a, s, {
      frameIndex: t.playhead.value + 8,
      clipSeed: o.toSeed,
      includeChromaPatch: !0
    }) : i), v = t.graph.nodes.find((p) => p.kind === "output"), u = v ? t.graph.edges.find((p) => p.toNodeId === v.id) : void 0;
    if (v && u) {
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
            label: `Transition (${o.presetId})`,
            position: { x: v.position.x - 120, y: v.position.y },
            enabled: !0,
            params: {
              presetId: o.presetId,
              progress: Math.max(0, Math.min(1, o.progress)),
              easing: o.easing ?? "easeInOut",
              smoothness: o.smoothness ?? 0.25,
              strength: o.strength ?? 0.4,
              squaresX: o.squaresX ?? 16,
              squaresY: o.squaresY ?? 10
            }
          }
        ],
        edges: [
          ...t.graph.edges.filter((f) => f.id !== u.id),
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
            toNodeId: v.id,
            toPort: u.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: p,
        sourceFrame: c,
        secondarySources: { secondary: h },
        luts: n
      }) : Ja(
        {
          graph: p,
          sourceFrame: c,
          secondarySources: { secondary: h },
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
  }) : Ja(
    {
      graph: t.graph,
      sourceFrame: i,
      luts: n
    },
    t.capability
  );
}
const En = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Pa = null;
function za(t, a = {}) {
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
function $n(t, a, s) {
  const i = `${t.id}-rev${t.revision}`, n = t.tracks.filter(
    (f) => f.kind !== "take-candidates"
  ), o = t.tracks.length - n.length, c = n.reduce(
    (f, x) => f + x.clips.length,
    0
  ), h = t.tracks.reduce((f, x) => f + x.clips.length, 0);
  if (a === "otio") {
    const f = ns(t, "otio", s);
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
          manifest: f,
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
        { label: "Schema", value: `OTIO ${f.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const f = ns(t, "fcpxml", s);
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
          manifest: f,
          nonLeakagePolicy: {
            committedTracks: n.length,
            committedClips: c,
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
        { label: "Committed Clips", value: String(c) },
        {
          label: "Excluded Take Tracks",
          value: String(o)
        }
      ]
    };
  }
  const v = za(t, s.localRender), u = s.alphaMode ?? "none", p = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: v.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: p,
        alphaMode: u,
        localRender: v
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
      { label: "Codec", value: v.videoCodec },
      { label: "Container", value: v.container },
      { label: "Alpha", value: u }
    ]
  };
}
function pa(t, a, s = {}) {
  const i = s.provider !== void 0 ? s.provider : Pa;
  if (!i)
    return $n(t, a, s);
  const n = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const f = i.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), x = i.validateOtioDocument(f.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${n}.otio`,
      mimeType: "application/json",
      content: f.json,
      validationValid: x.valid,
      validationIssues: x.issues.map((j) => `${j.path}: ${j.message}`),
      warnings: f.warnings,
      metrics: [
        { label: "Tracks", value: String(x.summary.trackCount) },
        { label: "Clips", value: String(x.summary.clipCount) },
        { label: "Gaps", value: String(x.summary.gapCount) },
        { label: "Markers", value: String(x.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const f = i.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), x = i.validateFcpxmlDocument(
      f.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${n}.fcpxml`,
      mimeType: "application/xml",
      content: f.xml,
      validationValid: x.valid,
      validationIssues: x.issues.map((j) => `${j.path}: ${j.message}`),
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
  const o = i.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), c = s.outputDir ?? ".work/renders";
  let h = s.overlayAssets;
  if (!h && s.captureOverlayAssets) {
    const f = s.captureOverlayAssets(t, o, { outputDir: c });
    f && typeof f == "object" && !("then" in f && typeof f.then == "function") && (h = f);
  }
  const v = h !== void 0 && Object.keys(h).length > 0, u = i.planFfmpegRender(t, o, {
    outputDir: c,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...v ? { commercialMotionOverlayMap: h } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), p = [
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
    fileName: o.outputFileName,
    mimeType: "text/plain",
    content: p.join(`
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
async function Fn(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return pa(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const i = s.provider !== void 0 ? s.provider : Pa, n = i ? i.createDefaultLocalRenderSpec(t, s.localRender) : za(t, s.localRender), o = s.outputDir ?? ".work/renders", h = {
      ...await s.captureOverlayAssets(t, n, {
        outputDir: o,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return pa(t, a, {
      ...s,
      overlayAssets: h
    });
  }
  return pa(t, a, s);
}
function ns(t, a, s = {}) {
  const i = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, n = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return ja.parse({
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
    return ja.parse({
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
  const o = s.provider !== void 0 ? s.provider : Pa, c = o ? o.createDefaultLocalRenderSpec(t, s.localRender) : za(t, s.localRender);
  return ja.parse({
    id: i,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: n
  });
}
const Vt = 0.25, Zt = 8, Sa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Dn(t, a) {
  const s = ba(t), i = ba(a);
  return s.num === i.num && s.den === i.den;
}
function Da(t, a) {
  return Dn(t.rate, a) ? { value: t.value, rate: a } : Ns(t, a, "nearest");
}
function Xi(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((i) => i.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Pt(t, a) {
  return Da(t.sourceRange.duration, a).value;
}
function Rn(t, a = 15) {
  const s = t.settings.fps, i = Math.max(1, Math.round(s));
  let n = i * a;
  for (const o of t.tracks)
    for (const c of o.clips) {
      const h = c.timelineStart.value + Pt(c, s);
      h > n && (n = h);
    }
  return Math.max(i, n);
}
function is(t, a) {
  if (a === "in")
    return Sa.find((i) => i > t + 1e-6) ?? Zt;
  for (let s = Sa.length - 1; s >= 0; s--) {
    const i = Sa[s];
    if (i < t - 1e-6)
      return i;
  }
  return Vt;
}
function An(t) {
  const a = t.settings.fps, s = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const n of i.markers)
        if (n.kind === "beat" && n.beat) {
          const o = Da(n.time, a);
          o.value >= 0 && s.push({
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
        const o = Da(n.sourceRange.duration, a);
        for (const c of n.beatMarkers) {
          if (c.time.value < 0 || Us(c.time, o) > 0) continue;
          const h = Vs(n.timelineStart, c.time, a);
          h.value >= 0 && s.push({
            id: c.id,
            frame: h.value,
            time: h,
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
function On(t, a, s) {
  const i = Math.max(0, Math.floor(t)), n = Math.max(1, i), o = Math.max(1, Math.round(a)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(o * c)), v = [4, 5, 3, 2].find(
    (x) => h >= x && h % x === 0
  ), u = v ?? (h >= 4 ? 4 : Math.max(1, h)), p = [];
  let f = -1;
  for (let x = 0; x <= i; x += h) {
    x !== f && (p.push({
      frame: x,
      pct: Math.min(100, x / n * 100),
      label: ha(_t(x, a)),
      isMajor: !0
    }), f = x);
    for (let j = 1; j < u; j += 1) {
      const w = v ? x + h / v * j : x + Math.round(h * j / u);
      w <= f || w >= x + h || w > i || (p.push({
        frame: w,
        pct: Math.min(100, w / n * 100),
        label: "",
        isMajor: !1
      }), f = w);
    }
  }
  return p;
}
function Pn(t, a = 48) {
  let s = 2166136261;
  for (let o = 0; o < t.length; o++)
    s ^= t.charCodeAt(o), s = Math.imul(s, 16777619);
  const i = [], n = Math.max(8, a);
  for (let o = 0; o < n; o++) {
    s = Math.imul(s ^ o + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(o / n * Math.PI * 6), v = 0.2 + (0.45 * c + 0.3 * h);
    i.push(Number(Math.min(0.95, Math.max(0.18, v)).toFixed(3)));
  }
  return i;
}
function Yi(t) {
  return Zs(t);
}
function Ji(t, a) {
  return Gs(t, a);
}
const os = Object.freeze([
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
]), Qi = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), eo = Object.freeze([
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
function to(t, a = 120, s = 48e3) {
  const i = Math.max(1, Math.min(30, t)), n = Math.max(60, Math.min(200, a)), o = Math.round(i * s), c = new Float32Array(o), h = Math.round(60 / n * s), v = Math.round(0.025 * s);
  for (let u = 0; u < o; u += h) {
    const p = Math.min(o, u + v);
    for (let f = u; f < p; f += 1) {
      const x = 1 - (f - u) / v, j = (f - u) / s;
      c[f] = 0.85 * x * Math.sin(2 * Math.PI * 120 * j);
    }
  }
  return c;
}
const Ms = "ovs.workbench.layout.v1", _s = 356, Bt = 304, zn = 580, Ts = 312, Ht = 240, Ln = 540, Es = 260, Ia = 168, Bn = 52, ia = 8, $s = 42, Hn = 360, Wn = 260, Un = 300, Fs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Ct(t, a, s) {
  const i = Math.max(a, s), n = Math.round(t);
  return Math.max(a, Math.min(i, n));
}
function Ds(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Vn(t, a, s) {
  const i = (a ? ia : 0) + (s ? ia : 0), c = (a ? Bt : 0) + (s ? Ht : $s) + i, h = Math.min(
    Hn,
    Math.max(Wn, t - c)
  );
  return t < 480 ? Math.min(h, Math.max(180, Math.floor(t * 0.45))) : h;
}
function Ma(t, a, s, i) {
  const n = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(a) && a > 0 ? a : 900, c = i?.leftHubActive ?? !0, h = i?.rightDrawerOpen ?? !0, v = (c ? ia : 0) + (h ? ia : 0), u = Vn(
    n,
    c,
    h
  ), p = Math.max(
    180,
    Math.min(zn, Math.floor(n * 0.45))
  ), f = Math.max(
    180,
    Math.min(Ln, Math.floor(n * 0.4))
  );
  let x, j, w, O, H, z;
  if (c && h) {
    const ee = Math.max(
      0,
      Math.floor(n - v - u)
    ), U = Math.min(Bt, p), _ = Math.min(Ht, f);
    x = Ct(s.leftHubWidth, U, p), j = Ct(
      s.rightDrawerWidth,
      _,
      f
    );
    let k = x + j - ee;
    if (k > 0) {
      const G = Math.max(0, j - _), V = Math.min(k, G);
      j -= V, k -= V;
    }
    if (k > 0) {
      const G = Math.max(0, x - U), V = Math.min(k, G);
      x -= V, k -= V;
    }
    if (k > 0) {
      const G = Math.min(k, Math.max(0, j - 160));
      j -= G, k -= G;
    }
    if (k > 0) {
      const G = Math.min(k, Math.max(0, x - 180));
      x -= G, k -= G;
    }
    if (k > 0) {
      const G = Math.min(k, j);
      j -= G, k -= G, x = Math.max(0, x - k);
    }
    const q = Math.max(
      0,
      Math.floor(n - j - v - u)
    ), ae = Math.max(
      0,
      Math.floor(n - x - v - u)
    );
    O = Math.max(x, Math.min(p, q)), w = Math.min(Bt, O), z = Math.max(j, Math.min(f, ae)), H = Math.min(Ht, z);
  } else if (c) {
    const ee = Math.max(
      0,
      Math.floor(
        n - $s - v - u
      )
    );
    O = Math.max(
      Math.min(Bt, ee),
      Math.min(p, ee)
    ), w = Math.min(Bt, O), x = Ct(s.leftHubWidth, w, O), z = f, H = Math.min(Ht, z), j = Ct(s.rightDrawerWidth, H, z);
  } else if (h) {
    const ee = Math.max(
      0,
      Math.floor(n - v - u)
    );
    z = Math.max(
      Math.min(Ht, ee),
      Math.min(f, ee)
    ), H = Math.min(Ht, z), j = Ct(s.rightDrawerWidth, H, z), O = p, w = Math.min(Bt, O), x = Ct(s.leftHubWidth, w, O);
  } else
    O = p, w = Math.min(Bt, O), x = Ct(s.leftHubWidth, w, O), z = f, H = Math.min(Ht, z), j = Ct(s.rightDrawerWidth, H, z);
  const Y = Bn + ia, E = Math.max(
    0,
    Math.floor(o - Y - Ia)
  ), W = Math.min(
    Un,
    E
  ), $ = Math.max(
    Ia,
    Math.floor(o - Y - W)
  ), R = Math.min(Ia, $), A = Ct(
    s.timelineHeight,
    R,
    $
  );
  return {
    leftHubWidth: x,
    rightDrawerWidth: j,
    timelineHeight: A,
    bounds: {
      leftMin: w,
      leftMax: O,
      rightMin: H,
      rightMax: z,
      timelineMin: R,
      timelineMax: $
    }
  };
}
function Zn() {
  const t = {
    leftHubWidth: _s,
    rightDrawerWidth: Ts,
    timelineHeight: Es,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(Ms);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const i = s, n = typeof i.leftHubWidth == "number" && Number.isFinite(i.leftHubWidth) && i.leftHubWidth > 0 ? Math.round(i.leftHubWidth) : t.leftHubWidth, o = typeof i.rightDrawerWidth == "number" && Number.isFinite(i.rightDrawerWidth) && i.rightDrawerWidth > 0 ? Math.round(i.rightDrawerWidth) : t.rightDrawerWidth, c = typeof i.timelineHeight == "number" && Number.isFinite(i.timelineHeight) && i.timelineHeight > 0 ? Math.round(i.timelineHeight) : t.timelineHeight, h = Ds(i.trackDensity) ? i.trackDensity : t.trackDensity;
    return {
      leftHubWidth: n,
      rightDrawerWidth: o,
      timelineHeight: c,
      trackDensity: h
    };
  } catch {
    return t;
  }
}
function Gn(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Ms,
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
function rs() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function ao(t, a) {
  const s = a?.leftHubActive ?? !0, i = a?.rightDrawerOpen ?? !0, [n, o] = r.useState(
    () => Zn()
  ), [c, h] = r.useState(() => rs()), [v, u] = r.useState("none"), [p, f] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const V = () => {
      const Z = t.current?.getBoundingClientRect(), ce = rs(), Q = Z && Number.isFinite(Z.width) && Z.width > 0 ? Math.round(Z.width) : ce.width, le = Z && Number.isFinite(Z.height) && Z.height > 0 ? Math.round(Z.height) : ce.height;
      h(
        (ge) => ge.width === Q && ge.height === le ? ge : { width: Q, height: le }
      );
    };
    V(), window.addEventListener("resize", V);
    let P = null;
    return typeof ResizeObserver < "u" && t.current && (P = new ResizeObserver((J) => {
      const Z = J[0];
      if (!Z) return;
      const { width: ce, height: Q } = Z.contentRect;
      if (ce > 0 && Q > 0) {
        const le = Math.round(ce), ge = Math.round(Q);
        h(
          (S) => S.width === le && S.height === ge ? S : { width: le, height: ge }
        );
      }
    }), P.observe(t.current)), () => {
      window.removeEventListener("resize", V), P?.disconnect();
    };
  }, [t]);
  const x = r.useMemo(
    () => Ma(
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
  ), { bounds: j, leftHubWidth: w, rightDrawerWidth: O, timelineHeight: H } = x, z = n.trackDensity, Y = Fs[z], E = r.useCallback(
    (V) => {
      o((P) => {
        const J = V(P);
        return Gn(J), J;
      });
    },
    []
  ), W = r.useCallback(
    (V) => {
      Number.isFinite(V) && E((P) => {
        const J = Ma(
          c.width,
          c.height,
          {
            leftHubWidth: P.leftHubWidth,
            rightDrawerWidth: P.rightDrawerWidth,
            timelineHeight: P.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: i }
        ), Z = Ct(
          V,
          J.bounds.leftMin,
          J.bounds.leftMax
        ), ce = s && i && P.rightDrawerWidth > J.rightDrawerWidth ? J.rightDrawerWidth : P.rightDrawerWidth;
        return P.leftHubWidth === Z && P.rightDrawerWidth === ce ? P : { ...P, leftHubWidth: Z, rightDrawerWidth: ce };
      });
    },
    [c.width, c.height, s, i, E]
  ), $ = r.useCallback(() => {
    W(_s);
  }, [W]), R = r.useCallback(
    (V) => {
      Number.isFinite(V) && E((P) => {
        const J = Ma(
          c.width,
          c.height,
          {
            leftHubWidth: P.leftHubWidth,
            rightDrawerWidth: P.rightDrawerWidth,
            timelineHeight: P.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: i }
        ), Z = Ct(
          V,
          J.bounds.rightMin,
          J.bounds.rightMax
        ), ce = s && i && P.leftHubWidth > J.leftHubWidth ? J.leftHubWidth : P.leftHubWidth;
        return P.rightDrawerWidth === Z && P.leftHubWidth === ce ? P : { ...P, leftHubWidth: ce, rightDrawerWidth: Z };
      });
    },
    [c.width, c.height, s, i, E]
  ), A = r.useCallback(() => {
    R(Ts);
  }, [R]), ee = r.useCallback(
    (V) => {
      if (!Number.isFinite(V)) return;
      const P = Ct(
        V,
        j.timelineMin,
        j.timelineMax
      );
      E(
        (J) => J.timelineHeight === P ? J : { ...J, timelineHeight: P }
      );
    },
    [j.timelineMin, j.timelineMax, E]
  ), U = r.useCallback(() => {
    const V = Ct(
      Es,
      j.timelineMin,
      j.timelineMax
    );
    E((P) => ({ ...P, timelineHeight: V }));
  }, [j.timelineMin, j.timelineMax, E]), _ = r.useCallback(
    (V) => {
      Ds(V) && E(
        (P) => P.trackDensity === V ? P : { ...P, trackDensity: V }
      );
    },
    [E]
  ), k = r.useCallback(() => {
    u((V) => V === "preview" ? "none" : "preview");
  }, []), q = r.useCallback(() => {
    u((V) => V === "timeline" ? "none" : "timeline");
  }, []), ae = r.useCallback(() => {
    u("none");
  }, []), G = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${w}px`,
      "--aio-right-drawer-width": `${O}px`,
      "--aio-timeline-height": `${H}px`,
      "--aio-track-row-height": `${Y}px`
    }),
    [w, O, H, Y]
  );
  return {
    leftHubWidth: w,
    rightDrawerWidth: O,
    timelineHeight: H,
    trackDensity: z,
    trackRowHeight: Y,
    bounds: j,
    expandedZone: v,
    isResizing: p,
    layoutStyle: G,
    setLeftHubWidth: W,
    resetLeftHubWidth: $,
    setRightDrawerWidth: R,
    resetRightDrawerWidth: A,
    setTimelineHeight: ee,
    resetTimelineHeight: U,
    setTrackDensity: _,
    toggleExpandPreview: k,
    toggleExpandTimeline: q,
    restoreExpandedZone: ae,
    setIsResizing: f
  };
}
const Kn = 16;
function so({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: i,
  min: n,
  max: o,
  reverseDelta: c = !1,
  stepPx: h = Kn,
  title: v,
  onResizeStart: u,
  onResize: p,
  onResizeEnd: f,
  onReset: x
}) {
  const [j, w] = r.useState(!1), O = r.useRef(null), H = r.useRef(null), z = r.useRef({
    min: n,
    max: o,
    reverseDelta: c,
    orientation: a,
    onResize: p,
    onResizeEnd: f
  });
  z.current = {
    min: n,
    max: o,
    reverseDelta: c,
    orientation: a,
    onResize: p,
    onResizeEnd: f
  };
  const Y = r.useCallback(() => {
    const $ = O.current;
    if ($) {
      if (O.current = null, H.current = null, $.cleanup(), $.captureElement && typeof $.captureElement.releasePointerCapture == "function")
        try {
          $.captureElement.releasePointerCapture($.pointerId);
        } catch {
        }
      w(!1), z.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    Y();
  }, [Y]);
  const E = ($) => {
    if (typeof $.button == "number" && $.button !== 0) return;
    $.preventDefault(), $.stopPropagation(), Y();
    const R = $.currentTarget, A = $.pointerId;
    if (H.current = A, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(A);
      } catch {
      }
    const ee = a === "vertical" ? $.clientX : $.clientY, U = i, _ = (q) => {
      const ae = q;
      if (H.current !== null && typeof ae.pointerId == "number" && ae.pointerId !== H.current)
        return;
      const G = z.current, V = G.orientation === "vertical" ? ae.clientX : ae.clientY;
      if (!Number.isFinite(V)) return;
      const P = V - ee, J = G.reverseDelta ? -P : P, Z = Math.max(
        G.min,
        Math.min(Math.max(G.min, G.max), Math.round(U + J))
      );
      G.onResize(Z);
    }, k = (q) => {
      q.type !== "blur" && H.current !== null && typeof q.pointerId == "number" && q.pointerId !== H.current || Y();
    };
    typeof window < "u" && (window.addEventListener("pointermove", _), window.addEventListener("pointerup", k), window.addEventListener("pointercancel", k), window.addEventListener("blur", k)), O.current = {
      startPos: ee,
      startValue: U,
      pointerId: $.pointerId,
      captureElement: R,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", k), window.removeEventListener("pointercancel", k), window.removeEventListener("blur", k));
      }
    }, w(!0), u?.();
  }, W = ($) => {
    let R = 0;
    if (a === "vertical" ? $.key === "ArrowRight" ? R = 1 : $.key === "ArrowLeft" && (R = -1) : $.key === "ArrowDown" ? R = 1 : $.key === "ArrowUp" && (R = -1), R === 0) return;
    $.preventDefault();
    const A = (c ? -R : R) * h, ee = Math.max(
      n,
      Math.min(Math.max(n, o), Math.round(i + A))
    );
    p(ee);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": n,
      "aria-valuemax": Math.max(n, o),
      "aria-valuenow": Math.round(i),
      tabIndex: 0,
      title: v ?? s,
      "data-testid": t,
      "data-dragging": j ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${j ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: E,
      onKeyDown: W,
      onDoubleClick: ($) => {
        $.preventDefault(), $.stopPropagation(), x();
      }
    }
  );
}
function qn(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Xn(t, a, s, i, n, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (n > 0)
    return t === "zh-CN" ? `Orca Bots · ${n} 条待采纳` : `Orca Bots · ${n} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Yn(t, a) {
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
function no({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: n = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: h,
  orcaHostProbe: v,
  activeBotCount: u,
  pendingProposalCount: p,
  pendingNeedsMeCount: f = 0,
  githubBinding: x,
  orcaPopoverOpen: j,
  githubPopoverOpen: w,
  systemPopoverOpen: O,
  onRenameProject: H,
  onToggleOrcaPopover: z,
  onToggleGitHubPopover: Y,
  onToggleSplitCompare: E,
  onTogglePluginProposals: W,
  onOpenExportModal: $,
  onToggleLocale: R,
  onToggleSystemPopover: A
}) {
  const [ee, U] = r.useState(!1), [_, k] = r.useState(t), q = () => {
    U(!1);
    const J = _.trim();
    J && J !== t ? H(J) : k(t);
  }, ae = qn(v, h), G = Xn(
    a,
    v,
    h,
    u,
    p,
    f
  ), V = Yn(a, x), P = p + f;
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
              value: _,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (J) => k(J.target.value),
              onBlur: q,
              onKeyDown: (J) => {
                J.key === "Enter" && q(), J.key === "Escape" && (k(t), U(!1));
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
                k(t), U(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ae}`, "aria-hidden": "true" }),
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
              onClick: W,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${P})` : `Proposals / Needs Me (${P})` })
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${o ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": o,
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
              className: `aio-icon-btn ${O ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": O,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: A,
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
              onClick: z,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ae}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: G })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${w ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": w,
              "aria-haspopup": "dialog",
              onClick: Y,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${V.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: V.label })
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
              className: `aio-icon-btn ${O ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": O,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: A,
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
const Jn = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Qn(t, a, s) {
  const i = s?.x ?? 0.5, n = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + i * 80),
      y: Math.round(555 + n * 24)
    };
  const o = Jn[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(o.x + (i - 0.5) * 90),
    y: Math.round(o.y + (n - 0.5) * 40)
  };
}
function ei(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const i = a.targetAnchor.replace(/"/g, '\\"'), n = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (n) {
      const o = t.getBoundingClientRect(), c = n.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const h = a.relativeOffset?.x ?? 0.5, v = a.relativeOffset?.y ?? 0.5, u = c.left - o.left + c.width * h, p = c.top - o.top + c.height * v, f = Math.max(24, o.width - 320), x = Math.max(24, o.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(f, u))),
          y: Math.round(Math.max(12, Math.min(x, p)))
        };
      }
    }
  }
  return Qn(a.targetAnchor, s, a.relativeOffset);
}
function Rs(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= i;
}
function io({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: i
}) {
  const [n, o] = r.useState(
    () => i ?? Date.now()
  ), [c, h] = r.useState(0), v = i ?? n;
  r.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    o(Date.now());
    const p = setInterval(() => {
      o(Date.now());
    }, 1e3);
    return () => clearInterval(p);
  }, [i, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const p = () => h((x) => x + 1);
    window.addEventListener("resize", p);
    const f = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), f !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(f);
    };
  }, [t, s]);
  const u = r.useMemo(
    () => t.filter((p) => Rs(p, v)).map((p, f) => ({
      bot: p,
      point: ei(a?.current, p, f)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, v, a, c]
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
      children: u.map(({ bot: p, point: f }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${f.x}px, ${f.y}px, 0)`,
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
const ti = 8, ta = 0.05, ai = 184;
function ls(t) {
  let a = !0, s = !1;
  const i = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, n = (v) => {
    a && t.onMove(v);
  }, o = () => {
    t.windowTarget.removeEventListener("pointermove", n), t.windowTarget.removeEventListener("pointerup", h), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (a) {
      a = !1, o();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, h = () => {
    if (a) {
      a = !1, o();
      try {
        t.onCommit();
      } catch (v) {
        t.onCommitError?.(v);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", n), t.windowTarget.addEventListener("pointerup", h), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => a,
    dispose: () => {
      c();
    }
  };
}
function si() {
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
function ni(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function ii(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, i = /* @__PURE__ */ new Map();
  for (const n of t) {
    s[n.kind] += 1;
    const o = s[n.kind];
    if (n.kind === "video") {
      const c = `V${o}`;
      i.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? o === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (n.kind === "take-candidates") {
      const c = `T${o}`;
      i.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (n.kind === "audio") {
      const c = `A${o}`;
      i.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? o === 1 ? n.markers.some((h) => h.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${o}`;
      i.set(n.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 字幕` : `${c} Captions`
      });
    }
  }
  return i;
}
function oi(t) {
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
function ri(t, a) {
  const s = Math.max(1, Pt(t, a)), n = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(n, c);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(n, Math.round(o)) : n;
}
function li(t, a) {
  const s = t >= 0 ? "+" : "", i = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${i}s`;
}
function ds(t) {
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
function oo({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: i,
  tracks: n,
  playhead: o,
  selectedClipId: c,
  botPresence: h,
  botActions: v,
  canUndo: u = !1,
  canRedo: p = !1,
  lastTimelineError: f = null,
  nowMs: x,
  onSelectClip: j,
  onScrubPlayhead: w,
  onSplitAtPlayhead: O,
  onSplitClipAtFrame: H,
  onMoveClip: z,
  onTrimClip: Y,
  onRippleDeleteClip: E,
  onCloseTrackGaps: W,
  onSnapCutsToBeats: $,
  onToggleTrackSolo: R,
  onToggleTrackMute: A,
  onToggleTrackLock: ee,
  onAddVideoTrack: U,
  onAddAudioTrack: _,
  onInsertMediaClip: k,
  onUpsertSubtitleCue: q,
  onUndo: ae,
  onRedo: G,
  onBeginTimelineTransaction: V,
  onEndTimelineTransaction: P,
  trackDensity: J,
  onChangeTrackDensity: Z,
  isExpanded: ce = !1,
  onToggleExpand: Q
}) {
  const [le, ge] = r.useState("select"), [S, be] = r.useState(!0), [F, Ne] = r.useState(1), [me, Le] = r.useState("standard"), Ye = J ?? me, Je = r.useCallback(
    (d) => {
      Z ? Z(d) : Le(d);
    },
    [Z]
  ), Se = r.useCallback((d) => {
    if (!Number.isFinite(d)) return 1;
    const T = Math.max(Vt, Math.min(Zt, d)), M = Math.round(T / ta) * ta, L = Math.max(Vt, Math.min(Zt, M));
    return Number(L.toFixed(2));
  }, []), [Ve, tt] = r.useState(!1), [Ae, K] = r.useState(null), [fe, we] = r.useState(
    null
  ), [ne, $e] = r.useState(null), [Re, Oe] = r.useState(null), [at, Fe] = r.useState(null), [st, qe] = r.useState(
    () => x ?? Date.now()
  ), Be = r.useRef(null), ot = r.useRef(null), ke = r.useRef(null), rt = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), We = r.useRef(null), De = r.useRef(null), ye = r.useRef(null);
  ye.current = ne;
  const Ce = r.useRef(null);
  Ce.current = Re;
  const g = r.useRef(
    si()
  ), se = r.useRef(null), je = r.useRef(null), _e = x ?? st;
  r.useEffect(() => {
    if (x !== void 0 || h.length === 0) return;
    qe(Date.now());
    const d = setInterval(() => {
      qe(Date.now());
    }, 1e3);
    return () => clearInterval(d);
  }, [x, h]), r.useEffect(() => () => {
    se.current?.dispose(), se.current = null, We.current && clearTimeout(We.current), De.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(De.current);
  }, []);
  const Ze = r.useCallback((d) => {
    Fe(d), We.current && clearTimeout(We.current), We.current = setTimeout(() => {
      Fe(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!f) {
      je.current = null;
      return;
    }
    f !== je.current && (je.current = f, Ze(f));
  }, [f, Ze]);
  const ue = i.settings.fps, Pe = Rn(i, 15), pe = F < 1 ? Math.max(Pe, Math.round(Pe / F)) : Pe, Ge = r.useMemo(
    () => n.reduce((d, T) => d + T.clips.length, 0),
    [n]
  ) === 0, lt = r.useMemo(
    () => ii(n, s),
    [n, s]
  ), dt = r.useMemo(() => An(i), [i]), Qe = r.useMemo(
    () => dt.filter((d) => d.isDownbeat).map((d) => d.frame),
    [dt]
  ), et = r.useMemo(
    () => Ks(i),
    [i]
  ), Xe = r.useMemo(
    () => On(pe, ue, F),
    [pe, ue, F]
  ), St = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, pe) * 100)
  );
  rt.current = { zoom: F, displayTotalFrames: pe, playheadPct: St };
  const it = r.useCallback(
    (d, T) => {
      const M = d.getBoundingClientRect(), L = Be.current?.getBoundingClientRect() ?? null, te = d.scrollLeft, oe = d.clientWidth > 0 ? d.clientWidth : M.width, I = L && L.width > 0 ? Math.max(0, L.left - M.left + te) : ai, xe = L && L.width > 0 ? L.width : d.scrollWidth > I ? d.scrollWidth - I : oe > I ? Math.max(
        1,
        (T > 1 ? oe * T : oe) - I
      ) : 0, Me = d.scrollWidth > oe ? d.scrollWidth - oe : T > 1 && oe > 0 ? Math.max(0, Math.round(oe * T) - oe) : 0;
      return {
        scrollRect: M,
        rulerRect: L,
        oldScrollLeft: te,
        viewportWidth: oe,
        gutterWidth: I,
        trackWidth: xe,
        maxScrollLeft: Me
      };
    },
    []
  ), mt = r.useCallback(
    (d) => {
      const T = ot.current;
      if (!T) return;
      const M = rt.current, L = it(T, M.zoom);
      if (L.trackWidth <= 0) return;
      let te;
      if (typeof d == "number" && Number.isFinite(d))
        te = d;
      else {
        const Me = L.scrollRect.left + L.gutterWidth - L.oldScrollLeft + M.playheadPct / 100 * L.trackWidth, ut = L.scrollRect.left + L.gutterWidth, wt = L.scrollRect.left + L.viewportWidth;
        Me >= ut && Me <= wt ? te = Me : te = ut + Math.max(0, wt - ut) / 2;
      }
      const oe = te - L.scrollRect.left - L.gutterWidth, xe = (L.oldScrollLeft + oe) / L.trackWidth * Math.max(1, M.displayTotalFrames);
      ke.current = {
        anchorFrame: xe,
        anchorViewportOffset: oe,
        gutterWidth: L.gutterWidth
      };
    },
    [it]
  ), bt = r.useCallback(
    (d, T) => {
      ke.current || mt(T), Ne((M) => {
        const L = typeof d == "function" ? d(M) : d;
        return Se(L);
      });
    },
    [mt, Se]
  );
  r.useLayoutEffect(() => {
    const d = ke.current;
    if (!d) return;
    ke.current = null;
    const T = ot.current;
    if (!T) return;
    const M = it(T, F);
    if (M.trackWidth <= 0) return;
    const te = d.anchorFrame / Math.max(1, pe) * M.trackWidth - d.anchorViewportOffset, oe = Math.max(
      0,
      Math.min(M.maxScrollLeft, Math.round(te))
    );
    T.scrollLeft = oe;
  }, [F, pe, it]), r.useEffect(() => {
    const d = ot.current;
    if (!d) return;
    const T = (M) => {
      if (!(M.ctrlKey || M.metaKey)) return;
      M.preventDefault();
      const L = M.deltaY < 0, te = L ? 1.2 : 1 / 1.2;
      bt((oe) => {
        let I = Se(oe * te);
        return L && I <= oe && oe < Zt ? I = Se(oe + ta) : !L && I >= oe && oe > Vt && (I = Se(oe - ta)), I;
      }, M.clientX);
    };
    return d.addEventListener("wheel", T, { passive: !1 }), () => {
      d.removeEventListener("wheel", T);
    };
  }, [Se, bt]);
  const Nt = r.useCallback(
    (d) => {
      const T = d && d > 0 ? d : Be.current?.getBoundingClientRect().width || 960, M = Math.max(1, pe / Math.max(1, ue));
      return Math.max(10, T / M);
    },
    [pe, ue]
  ), N = r.useCallback(
    (d) => {
      const T = [];
      for (const M of n)
        for (const L of M.clips) {
          if (d && L.id === d) continue;
          const te = L.timelineStart.value, oe = te + Pt(L, ue);
          T.push(te, oe);
        }
      return T;
    },
    [n, ue]
  ), X = r.useCallback(
    (d, T) => qs({
      rawFrame: d,
      snappingEnabled: S,
      snapTolerancePx: ti,
      zoomPxPerSec: Nt(T?.laneWidthPx),
      fps: ue,
      playheadFrame: T?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: N(T?.excludeClipId),
      downbeatFrames: Qe
    }),
    [
      S,
      Nt,
      ue,
      o.value,
      N,
      Qe
    ]
  ), de = r.useCallback(
    (d) => d ? n.find((T) => T.clips.some((M) => M.id === d)) ?? null : null,
    [n]
  ), ie = r.useCallback(
    (d) => {
      if (!d || !d.locked) return !1;
      const M = lt.get(d.id)?.shortLabel ?? d.name;
      return Ze(
        s === "zh-CN" ? `「${M}」轨道已锁定，请先解锁后再编辑` : `Track "${M}" is locked. Unlock it before editing.`
      ), !0;
    },
    [lt, Ze, s]
  ), m = r.useCallback(() => {
    if (!c) return;
    const d = de(c);
    ie(d) || O(c);
  }, [c, de, ie, O]), D = r.useCallback(() => {
    if (!c || !E) return;
    const d = de(c);
    ie(d) || (E(c), Ze(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    E,
    de,
    ie,
    Ze,
    s
  ]), ct = r.useCallback(() => {
    const d = de(c), T = d && d.kind === "video" ? d : n.find((M) => M.kind === "video") ?? n[0];
    T && (ie(T) || W(T.id));
  }, [c, de, n, ie, W]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const d = (T) => {
      if (ni(T.target)) return;
      const M = T.key.toLowerCase();
      if ((T.metaKey || T.ctrlKey) && M === "b") {
        T.preventDefault(), m();
        return;
      }
      if (!(T.metaKey || T.ctrlKey || T.altKey)) {
        if (T.shiftKey && M === "z") {
          T.preventDefault(), Ne(1);
          return;
        }
        if (M === "a" || M === "v") {
          T.preventDefault(), ge("select"), K(null);
          return;
        }
        if (M === "b") {
          T.preventDefault(), ge("blade");
          return;
        }
        if (M === "n") {
          T.preventDefault(), be((L) => !L);
          return;
        }
        (T.key === "Delete" || T.key === "Backspace") && c && E && (T.preventDefault(), D());
      }
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [
    m,
    D,
    c,
    E
  ]);
  const ft = r.useCallback(
    (d, T) => {
      const M = Math.max(1, T.width), L = Math.min(1, Math.max(0, (d - T.left) / M)), te = Math.min(Pe, Math.round(L * pe)), oe = X(te, {
        excludePlayhead: !0,
        laneWidthPx: M
      });
      we(oe.guideFrame), w(_t(oe.frame, ue));
    },
    [Pe, pe, X, w, ue]
  ), b = (d) => {
    if (d.button !== 0) return;
    const T = Be.current;
    if (!T) return;
    d.preventDefault(), se.current?.dispose(), se.current = null;
    let M = null;
    const L = () => {
      De.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(De.current), De.current = null), M = null;
    }, te = () => {
      De.current = null, !(M === null || !Be.current) && (ft(M, Be.current.getBoundingClientRect()), M = null);
    }, oe = ls({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: V,
      onEndTransaction: () => {
        se.current = null, P?.();
      },
      onMove: (I) => {
        M = I.clientX, typeof requestAnimationFrame == "function" ? De.current === null && (De.current = requestAnimationFrame(te)) : te();
      },
      onCommit: () => {
        const I = M;
        L(), I !== null && Be.current && ft(I, Be.current.getBoundingClientRect()), we(null);
      },
      onAbort: () => {
        L(), we(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    se.current = oe;
    try {
      const I = T.getBoundingClientRect();
      ft(d.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), oe.dispose();
    }
  }, y = (d, T, M, L) => {
    if (d.button !== 0 || le === "blade" && T === "move" || (d.stopPropagation(), ie(M))) return;
    se.current?.dispose(), se.current = null;
    const oe = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, oe?.width ?? 960), xe = L.timelineStart.value, Me = Math.max(1, Pt(L, ue)), ut = xe + Me, wt = Math.max(0, L.sourceRange.startTime.value), Ft = ri(L, ue);
    let It = 0, ve;
    if (M.kind === "video" || M.kind === "subtitle")
      for (const Te of M.clips) {
        if (Te.id === L.id) continue;
        const re = Te.timelineStart.value, $t = re + Pt(Te, ue);
        $t <= xe && $t > It && (It = $t), re >= ut && (ve === void 0 || re < ve) && (ve = re);
      }
    j(L.id);
    const Ke = {
      kind: T,
      clipId: L.id,
      sourceTrackId: M.id,
      sourceTrackKind: M.kind,
      startClientX: d.clientX,
      origStartFrame: xe,
      origDurationFrames: Me,
      origSourceInFrame: wt,
      mediaDurationFrames: Ft,
      minNeighborStartFrame: It,
      maxNeighborEndFrame: ve,
      laneWidthPx: I,
      currentStartFrame: xe,
      currentDurationFrames: Me,
      targetTrackId: M.id,
      targetTrackKind: M.kind,
      deltaFrames: 0
    };
    $e(Ke), ye.current = Ke;
    const ze = (Te) => {
      const re = ye.current;
      if (!re) return;
      const $t = Te.clientX - re.startClientX, Jt = Math.round($t / re.laneWidthPx * pe);
      if (re.kind === "move") {
        const Dt = Math.max(0, re.origStartFrame + Jt), gt = X(Dt, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        });
        we(gt.guideFrame);
        let xt = re.targetTrackId, yt = re.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Na = document.elementsFromPoint(
            Te.clientX,
            Te.clientY
          );
          for (const zt of Na) {
            const Qt = zt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Qt) {
              const Lt = n.find((l) => l.id === Qt);
              Lt && (xt = Lt.id, yt = Lt.kind);
              break;
            }
          }
        }
        const Ot = {
          ...re,
          currentStartFrame: gt.frame,
          targetTrackId: xt,
          targetTrackKind: yt,
          deltaFrames: gt.frame - re.origStartFrame
        };
        ye.current = Ot, $e(Ot);
      } else if (re.kind === "trim-in") {
        const Dt = re.origStartFrame + Jt, gt = X(Dt, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        }), xt = Va({
          edge: "in",
          currentStartFrame: re.origStartFrame,
          currentEndFrame: re.origStartFrame + re.origDurationFrames,
          currentSourceInFrame: re.origSourceInFrame,
          currentSourceOutFrame: re.origSourceInFrame + re.origDurationFrames,
          mediaDurationFrames: re.mediaDurationFrames,
          requestedFrame: gt.frame,
          fps: ue,
          minStartFrame: re.minNeighborStartFrame
        });
        we(gt.snapped ? xt.clampedFrame : null);
        const yt = {
          ...re,
          currentStartFrame: xt.nextStartFrame,
          currentDurationFrames: xt.nextEndFrame - xt.nextStartFrame,
          deltaFrames: xt.nextStartFrame - re.origStartFrame
        };
        ye.current = yt, $e(yt);
      } else {
        const Dt = re.origStartFrame + re.origDurationFrames, gt = Dt + Jt, xt = X(gt, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        }), yt = Va({
          edge: "out",
          currentStartFrame: re.origStartFrame,
          currentEndFrame: Dt,
          currentSourceInFrame: re.origSourceInFrame,
          currentSourceOutFrame: re.origSourceInFrame + re.origDurationFrames,
          mediaDurationFrames: re.mediaDurationFrames,
          requestedFrame: xt.frame,
          fps: ue,
          maxEndFrame: re.maxNeighborEndFrame
        });
        we(xt.snapped ? yt.clampedFrame : null);
        const Ot = {
          ...re,
          currentDurationFrames: yt.nextEndFrame - yt.nextStartFrame,
          deltaFrames: yt.nextEndFrame - Dt
        };
        ye.current = Ot, $e(Ot);
      }
    }, ht = ls({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: V,
      onEndTransaction: () => {
        se.current = null, P?.();
      },
      onMove: ze,
      onAbort: () => {
        ye.current = null, $e(null), we(null);
      },
      onCommit: () => {
        const Te = ye.current;
        if (ye.current = null, $e(null), we(null), !!Te)
          if (Te.kind === "move") {
            const re = n.find(
              ($t) => $t.id === Te.targetTrackId
            );
            re && re.kind !== Te.sourceTrackKind ? Ze(
              s === "zh-CN" ? `「${ds(Te.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${Te.sourceTrackKind} clip onto ${re.kind} track`
            ) : re && re.locked ? ie(re) : z && (Te.currentStartFrame !== Te.origStartFrame || Te.targetTrackId !== Te.sourceTrackId) && z(
              Te.clipId,
              Te.targetTrackId,
              _t(Te.currentStartFrame, ue)
            );
          } else Te.kind === "trim-in" && Y ? Te.deltaFrames !== 0 && Y(
            Te.clipId,
            "in",
            _t(Te.deltaFrames, ue)
          ) : Te.kind === "trim-out" && Y && Te.deltaFrames !== 0 && Y(
            Te.clipId,
            "out",
            _t(Te.deltaFrames, ue)
          );
      },
      onCommitError: (Te) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", Te), Ze(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    se.current = ht;
  }, B = (d, T) => {
    const M = T.timelineStart.value, L = Math.max(1, Pt(T, ue)), te = M + L, I = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let xe;
    if (I && I.width > 0) {
      const wt = Math.min(
        1,
        Math.max(0, (d.clientX - I.left) / I.width)
      );
      xe = Math.round(wt * pe);
    } else
      xe = Math.round(M + L / 2);
    const Me = X(xe, {
      excludeClipId: T.id,
      laneWidthPx: I?.width
    }), ut = Ua(ue);
    return L >= ut * 2 ? Math.min(te - ut, Math.max(M + ut, Me.frame)) : Math.min(te - 1, Math.max(M + 1, Me.frame));
  }, Ie = (d, T, M) => {
    if (le === "blade") {
      if (d.stopPropagation(), ie(T)) return;
      const L = M.timelineStart.value, te = Math.max(1, Pt(M, ue)), oe = L + te, I = Ua(ue), xe = Ae && Ae.clipId === M.id ? Ae.frame : B(d, M);
      if (te < I * 2 || xe - L < I || oe - xe < I) {
        Ze(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), K(null);
        return;
      }
      H ? H(M.id, xe) : (w(_t(xe, ue)), O(M.id)), K(null);
      return;
    }
    j(M.id);
  }, vt = (d, T, M) => {
    if (!k) return;
    const L = d.kind === "audio" ? "audio" : "video", te = T ? n.find((I) => I.id === T) : (() => {
      const I = n.filter((Me) => Me.kind === L);
      return I.find((Me) => !Me.locked) ?? I[0];
    })();
    if (!te) return;
    if (te.kind !== L) {
      Ze(
        s === "zh-CN" ? `「${d.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ds(te.kind)}」轨道` : `Incompatible track kind for ${d.label}`
      );
      return;
    }
    if (ie(te)) return;
    k(te.id, {
      mediaAssetId: d.mediaAssetId,
      label: d.label,
      kind: d.kind,
      atFrame: M ?? o.value,
      durationFrames: Math.min(d.durationFrames, Math.round(ue * 4)),
      mode: "insert"
    });
    const oe = lt.get(te.id);
    Ze(
      s === "zh-CN" ? `已将素材插入到 ${oe?.shortLabel ?? te.name}` : `Inserted media onto ${oe?.shortLabel ?? te.name}`
    );
  }, Tt = (d, T) => {
    d.preventDefault();
    const M = d.dataTransfer?.getData("application/x-ovs-media");
    if (M)
      try {
        const L = JSON.parse(M), te = d.currentTarget.getBoundingClientRect(), oe = te.width > 0 ? Math.min(1, Math.max(0, (d.clientX - te.left) / te.width)) : 0, I = Math.round(oe * pe);
        vt(L, T.id, I);
      } catch {
      }
  }, Et = r.useCallback(() => {
    const d = Ce.current;
    if (!d || !q) {
      Ce.current = null, Oe(null);
      return;
    }
    const T = d.text.trim();
    if (!T) {
      Ce.current = null, Oe(null);
      return;
    }
    const M = Math.max(0, Math.round(d.startFrame)), L = Math.max(M + 1, Math.round(d.endFrame));
    Ce.current = null, Oe(null), q(d.trackId, d.clipId, {
      id: d.cueId,
      range: Wa(
        _t(M, ue),
        _t(L - M, ue)
      ),
      text: T
    });
  }, [q, ue]), Ut = r.useCallback(() => {
    Ce.current = null, Oe(null);
  }, []), oa = (d) => {
    if (ie(d) || !q) return;
    const T = d.clips[0];
    if (!T) return;
    const M = Math.max(0, o.value), L = Math.max(12, Math.round(ue * 2)), te = `cue_custom_${Date.now().toString(36).slice(-5)}`, oe = {
      id: te,
      range: Wa(
        _t(M, ue),
        _t(L, ue)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    q(d.id, T.id, oe), g.current.open();
    const I = {
      trackId: d.id,
      clipId: T.id,
      cueId: te,
      text: oe.text,
      startFrame: M,
      endFrame: M + L
    };
    Ce.current = I, Oe(I);
  }, qt = h.filter(
    (d) => Rs(d, _e)
  ), ga = v.slice(-3).reverse(), Xt = ga.length > 0 ? ga.map((d) => ({
    id: d.id,
    name: Kt[d.role].displayNameZh,
    color: Kt[d.role].colorHex,
    text: d.summaryZh
  })) : qt.map((d) => ({
    id: d.botId,
    name: d.displayNameZh,
    color: d.colorHex,
    text: d.actionBubbleZh
  })), Yt = (d) => qt.find((T) => T.targetAnchor === d) ?? null, At = (d) => {
    const T = Pn(d.id, 36), M = T.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${M} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: T.map((L, te) => {
          const oe = Math.max(2, L * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: te * 4 + 0.5,
              y: (14 - oe) / 2,
              width: 2.5,
              height: oe,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            te
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${le === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": le,
      "data-snapping-enabled": S ? "true" : "false",
      "data-track-density": Ye,
      style: {
        "--aio-track-row-height": `${Fs[Ye]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Xt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Xt.map((d) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              at && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: at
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
                  className: `aio-tool-btn ${le === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": le === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ge("select"), K(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${le === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": le === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ge("blade"),
                  children: s === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${S ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": S,
                title: "磁吸对齐开关 (N)",
                onClick: () => be((d) => !d),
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
                disabled: Ge || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: m,
                children: s === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Ge || !c || !E,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: D,
                children: s === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Ge,
                onClick: ct,
                children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Ge,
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
                disabled: !u || !ae,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => ae?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !p || !G,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => G?.(),
                children: s === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ve ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Ve,
                onClick: () => tt((d) => !d),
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
                children: ha(o)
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
                max: Pe,
                step: 1,
                value: o.value,
                onChange: (d) => w(_t(Number(d.target.value), ue))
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
                    className: `aio-density-btn ${Ye === d.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${d.id}`,
                    "aria-pressed": Ye === d.id,
                    title: `${s === "zh-CN" ? d.zh : d.en} (${d.px}px)`,
                    onClick: () => Je(d.id),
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
                  disabled: F <= Vt,
                  onClick: () => bt((d) => is(d, "out")),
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
                  min: Vt,
                  max: Zt,
                  step: ta,
                  value: F,
                  onChange: (d) => bt(Number(d.target.value))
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
                  disabled: F >= Zt,
                  onClick: () => bt((d) => is(d, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(F * 100),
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
                  children: s === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ce ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ce,
                title: ce ? s === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Q?.(),
                children: ce ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ve && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: et.map((d) => {
            const T = Gt(d.label), M = (d.durationFrames / Math.max(1, ue)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (L) => {
                  L.dataTransfer?.setData(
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
                      onClick: () => vt(d),
                      children: s === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              d.mediaAssetId
            );
          }) })
        ] }),
        Ge && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: ot, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: F > 1 ? `${Math.round(F * 100)}%` : "100%" },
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
                      disabled: !U,
                      onClick: () => U?.(),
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
                      disabled: !_,
                      onClick: () => _?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: Be,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Pe,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: b,
                    children: [
                      Xe.map((d) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${d.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${d.pct}%` },
                          children: d.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: d.label })
                        },
                        d.frame
                      )),
                      fe !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, fe / Math.max(1, pe) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${St}%` },
                          title: ha(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              n.map((d) => {
                const T = lt.get(d.id), M = T?.anchor ?? `track:${d.id}`, L = T?.shortLabel ?? d.name, te = Yt(M), oe = ne !== null && ne.kind === "move" && ne.targetTrackId === d.id && ne.sourceTrackId !== d.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${d.locked ? "aio-track-locked" : ""} ${oe ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${d.id}`,
                    "data-track-id": d.id,
                    "data-track-kind": d.kind,
                    "data-track-locked": d.locked ? "true" : "false",
                    "data-ovs-target": M,
                    style: te ? {
                      boxShadow: `inset 0 0 0 1.5px ${te.colorHex}`,
                      background: `${te.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: L }),
                          te && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${M}`,
                              style: { background: te.colorHex },
                              children: te.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          d.kind === "subtitle" && q && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => oa(d),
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
                              onClick: () => A(d.id),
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
                          onDragOver: (I) => I.preventDefault(),
                          onDrop: (I) => Tt(I, d),
                          onMouseLeave: () => {
                            Ae?.trackId === d.id && K(null);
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
                            dt.filter((I) => I.isDownbeat).map((I) => {
                              const xe = Math.min(
                                100,
                                I.frame / Math.max(1, pe) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${xe}%` },
                                  "aria-hidden": "true"
                                },
                                `${d.id}-${I.id}`
                              );
                            }),
                            fe !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, fe / Math.max(1, pe) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ae && Ae.trackId === d.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ae.frame / Math.max(1, pe) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${St}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            d.kind === "subtitle" ? d.clips.flatMap(
                              (I) => I.subtitleCues.map((xe) => {
                                const Me = xe.range.startTime.value, ut = Math.max(1, xe.range.duration.value), wt = Me / Math.max(1, pe) * 100, Ft = Math.max(
                                  8,
                                  ut / Math.max(1, pe) * 100
                                ), It = Re !== null && Re.cueId === xe.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${It ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${xe.id}`,
                                    style: {
                                      left: `${wt}%`,
                                      width: `${Ft}%`,
                                      opacity: d.muted ? 0.45 : 1
                                    },
                                    onClick: () => j(I.id),
                                    onDoubleClick: (ve) => {
                                      if (ve.stopPropagation(), ie(d)) return;
                                      g.current.open();
                                      const Ke = {
                                        trackId: d.id,
                                        clipId: I.id,
                                        cueId: xe.id,
                                        text: xe.text,
                                        startFrame: Me,
                                        endFrame: Me + ut
                                      };
                                      Ce.current = Ke, Oe(Ke);
                                    },
                                    children: It ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (ve) => ve.stopPropagation(),
                                        onPointerDown: (ve) => ve.stopPropagation(),
                                        onBlur: (ve) => {
                                          const Ke = ve.relatedTarget, ze = !!(Ke && ve.currentTarget.contains(Ke));
                                          g.current.handleBlur(
                                            ze,
                                            Et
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
                                              value: Re.text,
                                              onChange: (ve) => {
                                                const Ke = ve.target.value;
                                                Oe((ze) => {
                                                  const ht = ze ? { ...ze, text: Ke } : null;
                                                  return Ce.current = ht, ht;
                                                });
                                              },
                                              onKeyDown: (ve) => {
                                                (ve.key === "Enter" || ve.key === "Escape") && (ve.preventDefault(), g.current.handleKeyDown(
                                                  ve.key,
                                                  Et,
                                                  Ut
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
                                              value: Re.startFrame,
                                              onChange: (ve) => {
                                                const Ke = Number(ve.target.value);
                                                Oe((ze) => {
                                                  const ht = ze ? { ...ze, startFrame: Ke } : null;
                                                  return Ce.current = ht, ht;
                                                });
                                              },
                                              onKeyDown: (ve) => {
                                                (ve.key === "Enter" || ve.key === "Escape") && (ve.preventDefault(), g.current.handleKeyDown(
                                                  ve.key,
                                                  Et,
                                                  Ut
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
                                              value: Re.endFrame,
                                              onChange: (ve) => {
                                                const Ke = Number(ve.target.value);
                                                Oe((ze) => {
                                                  const ht = ze ? { ...ze, endFrame: Ke } : null;
                                                  return Ce.current = ht, ht;
                                                });
                                              },
                                              onKeyDown: (ve) => {
                                                (ve.key === "Enter" || ve.key === "Escape") && (ve.preventDefault(), g.current.handleKeyDown(
                                                  ve.key,
                                                  Et,
                                                  Ut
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
                                                g.current.handleExplicitSave(
                                                  Et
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
                                        children: xe.text
                                      }
                                    )
                                  },
                                  xe.id
                                );
                              })
                            ) : d.clips.map((I) => {
                              const xe = ne?.clipId === I.id, Me = xe ? ne.currentStartFrame : I.timelineStart.value, ut = xe ? ne.currentDurationFrames : Math.max(1, Pt(I, ue)), wt = Me / Math.max(1, pe) * 100, Ft = Math.max(
                                4,
                                ut / Math.max(1, pe) * 100
                              ), It = I.id === c, ve = `clip:${I.id}`, Ke = Yt(ve);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": It,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Me,
                                  "data-clip-duration-frames": ut,
                                  "data-ovs-target": ve,
                                  className: `timeline-clip ${oi(d.kind)} ${It ? "clip-selected" : ""} ${xe ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${wt}%`,
                                    width: `${Ft}%`,
                                    opacity: d.muted ? 0.45 : 1,
                                    ...Ke ? {
                                      borderColor: Ke.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ke.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ze) => y(ze, "move", d, I),
                                  onMouseMove: (ze) => {
                                    if (le !== "blade" || d.locked) return;
                                    const ht = B(ze, I);
                                    K({
                                      trackId: d.id,
                                      clipId: I.id,
                                      frame: ht
                                    });
                                  },
                                  onClick: (ze) => Ie(ze, d, I),
                                  onKeyDown: (ze) => {
                                    (ze.key === "Enter" || ze.key === " ") && (ze.preventDefault(), j(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ze) => y(ze, "trim-in", d, I)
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
                                      Ke && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Ke.colorHex },
                                          children: Ke.displayNameZh
                                        }
                                      )
                                    ] }),
                                    d.kind === "audio" && At(I),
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
                                    xe && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: li(ne.deltaFrames, ue)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ze) => y(ze, "trim-out", d, I)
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
const di = {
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
function ci(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function As({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: i,
  autoApprovePolicy: n,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: h,
  onSelectOption: v,
  onFreeformReply: u,
  onToggleSplitComparePatch: p,
  onToggleAutoApprovePolicy: f,
  onRollbackConflictAudit: x
}) {
  const [j, w] = r.useState(""), [O, H] = r.useState({}), z = di[a.triggerKind], Y = n ?? Xs, E = [...a.options].sort((_, k) => _.recommended && !k.recommended ? -1 : !_.recommended && k.recommended ? 1 : 0), W = s ? Math.round(
    s.steps.reduce((_, k) => {
      const q = O[k.stepId], ae = q?.enabledByUser ?? k.enabledByUser, G = !!q?.downgradeToLocal;
      return !ae || G || k.routeTier !== "external_paid_hero" ? _ : _ + k.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (_) => {
    _.preventDefault();
    const k = j.trim();
    k && (u(a, k), w(""));
  }, R = i?.candidates[0] ?? null, A = Gt(a.pausedNodeId), ee = new Set(c), U = (o ?? []).filter(
    (_) => !ee.has(_.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${z.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": z.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? z.badgeZh : z.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${A}` : `Paused: ${A}` })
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
                    (W ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((_) => {
                const k = O[_.stepId], q = k?.enabledByUser ?? _.enabledByUser, ae = !!k?.downgradeToLocal, G = ci(_, ae);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${_.stepId}`,
                    "data-route-tier": ae ? "local_zero_cost" : _.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: q,
                            onChange: (V) => H((P) => ({
                              ...P,
                              [_.stepId]: {
                                ...P[_.stepId],
                                enabledByUser: V.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: _.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${G.cls}`, children: G.label }),
                        _.routeTier === "external_paid_hero" && !ae && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${_.stepId}`,
                            onClick: () => H((V) => ({
                              ...V,
                              [_.stepId]: {
                                ...V[_.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  _.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: i.failingQcItemsZh.map((_) => /* @__PURE__ */ e.jsx("li", { children: _ }, _)) })
              ] }),
              R && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    R.score.weightedTotal,
                    " 分"
                  ] }),
                  p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === R.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => p(
                        R.candidateId,
                        R.patchPayload
                      ),
                      children: h === R.candidateId ? "退出分屏对比" : "分屏对比"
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
                ].map((_) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: _.label }),
                    /* @__PURE__ */ e.jsx("span", { children: _.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${_.val}%` }
                    }
                  ) })
                ] }, _.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((_, k) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${_.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      k + 1,
                      " ",
                      _.origin === "hybrid_merged" ? "融合最优" : _.authorBotIds.map((q) => Gt(q)).join(" + "),
                      " · ",
                      _.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      _.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                _.candidateId
              )) }),
              f && /* @__PURE__ */ e.jsx(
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
                        onChange: (_) => f(_.target.checked)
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
              U.length > 0 && x && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: U.slice(-2).map((_, k) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  k + 1,
                  " · ",
                  _.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${_.auditId}`,
                    onClick: () => x(_.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, _.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: E.map((_) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${_.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${_.optionId}`,
            "data-action-type": _.actionType,
            onClick: () => v(a, _, O),
            children: _.labelZh
          },
          _.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: $, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: j,
              onChange: (_) => w(_.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function ui(t) {
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(t) || /[\s\\\u0000-\u001f\u007f]/u.test(t)))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function Wt(t, a = 0) {
  if (a >= 4) return [t];
  const s = /\\([\\`*_[\]()])|`([^`]+)`|\[([^\]]+)\]\(((?:[^\s()]|\([^()\s]*\))+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g, i = [];
  let n = 0;
  for (const o of t.matchAll(s)) {
    const [c, h, v, u, p, f, x] = o, j = o.index;
    if (i.push(t.slice(n, j)), n = j + c.length, h) i.push(h);
    else if (v) i.push(/* @__PURE__ */ e.jsx("code", { children: v }, j));
    else if (u && p) {
      const w = ui(p);
      i.push(w ? /* @__PURE__ */ e.jsx("a", { href: w, target: "_blank", rel: "noopener noreferrer", children: Wt(u, a + 1) }, j) : /* @__PURE__ */ e.jsx(r.Fragment, { children: Wt(u, a + 1) }, j));
    } else f ? i.push(/* @__PURE__ */ e.jsx("strong", { children: Wt(f, a + 1) }, j)) : x && i.push(/* @__PURE__ */ e.jsx("em", { children: Wt(x, a + 1) }, j));
  }
  return i.push(t.slice(n)), i;
}
const Os = /^\s*```/, Ps = /^\s*(#{1,6})\s+(.+)$/, Ra = /^\s*([-*]|(\d+)\.)\s+(.+)$/, sa = /^\s*>\s?/, mi = (t) => Os.test(t) || Ps.test(t) || Ra.test(t) || sa.test(t);
function cs(t) {
  return t.map((a, s) => /* @__PURE__ */ e.jsxs(r.Fragment, { children: [
    s > 0 && /* @__PURE__ */ e.jsx("br", {}),
    Wt(a)
  ] }, s));
}
function pi({ text: t }) {
  const a = t.split(/\r\n?|\n/), s = [];
  let i = 0;
  for (; i < a.length; ) {
    const n = i, o = a[i++];
    if (!o.trim()) continue;
    const c = o.match(Ps), h = o.match(Ra);
    if (Os.test(o)) {
      const v = [];
      for (; i < a.length && !/^\s*```\s*$/.test(a[i]); ) v.push(a[i++]);
      i < a.length && i++, s.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: v.join(`
`) }) }, n));
    } else if (c) {
      const v = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ e.jsx(v, { children: Wt(c[2]) }, n));
    } else if (h) {
      const v = h[2] !== void 0, u = [h[3]];
      for (; ; ) {
        const f = a[i]?.match(Ra);
        if (!f || v !== (f[2] !== void 0)) break;
        u.push(f[3]), i++;
      }
      const p = v ? "ol" : "ul";
      s.push(/* @__PURE__ */ e.jsx(p, { start: v ? Number(h[2]) : void 0, children: u.map((f, x) => /* @__PURE__ */ e.jsx("li", { children: Wt(f) }, x)) }, n));
    } else if (sa.test(o)) {
      const v = [o.replace(sa, "")];
      for (; i < a.length && sa.test(a[i]); ) v.push(a[i++].replace(sa, ""));
      s.push(/* @__PURE__ */ e.jsx("blockquote", { children: cs(v) }, n));
    } else {
      const v = [o];
      for (; i < a.length && a[i].trim() && !mi(a[i]); ) v.push(a[i++]);
      s.push(/* @__PURE__ */ e.jsx("p", { children: cs(v) }, n));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function hi(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function bi(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function fi({ messageId: t, steps: a, live: s }) {
  const i = r.useRef(null);
  return r.useEffect(() => {
    s && i.current && (i.current.scrollTop = i.current.scrollHeight);
  }, [s, a]), /* @__PURE__ */ e.jsx("ul", { ref: i, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${t}`, children: a.map((n) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ e.jsx("span", { className: `ovs-step-icon ovs-step-${n.state ?? "info"}`, "aria-label": n.state === "running" ? "执行中" : n.state === "completed" ? "已完成" : n.state === "failed" ? "失败" : void 0, children: n.state === "completed" ? "✓" : n.state === "failed" ? "×" : n.state === "running" ? "" : "·" }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      n.label,
      " ",
      n.toolName && n.toolName !== n.label && /* @__PURE__ */ e.jsx("code", { children: n.toolName }),
      n.detail && n.detail !== n.label && /* @__PURE__ */ e.jsx("div", { className: "ovs-tool-call-detail", children: n.detail })
    ] })
  ] }, n.stepId)) });
}
function xi(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && s.set(o.label, (s.get(o.label) ?? 0) + 1);
  const n = [Array.from(s, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${n ? `（${n}）` : ""}`;
}
const vi = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], gi = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Ni(t) {
  return Kt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function yi(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function ro({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: i,
  takeProposals: n,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: h,
  permissionMode: v = "ask_before_generating",
  budgetGuard: u = js,
  costLedger: p = [],
  activeExecutionPlan: f = null,
  pendingNeedsMeCards: x = [],
  conflictSessions: j = [],
  autoApprovePolicy: w,
  conflictAuditLog: O = [],
  rolledBackAuditIds: H = [],
  initialCostLedgerOpen: z = !1,
  roomTitle: Y = null,
  roomMode: E = "local_builtin_studio",
  orcaConnected: W = !1,
  discoveredBots: $,
  defaultResponderBotId: R = "director-bot",
  roomMessages: A = [],
  harnessManifest: ee,
  continueInOrcaNote: U = null,
  orcaDispatchFeedback: _,
  queuedFollowUps: k = [],
  nativeFollowUp: q = !1,
  canRetryOrcaReply: ae,
  onRetryOrcaReply: G,
  initialTeamMenuOpen: V = !1,
  initialMoreMenuOpen: P = !1,
  initialMembersPopoverOpen: J = !1,
  onSetDefaultResponderBotId: Z,
  onOpenManageBotsDrawer: ce,
  onOpenImportOrcaGroupWizard: Q,
  onOpenCreateTeamTemplateWizard: le,
  onContinueInOrca: ge,
  onRetryOrcaDispatch: S,
  onPickAttachments: be,
  onDropAttachments: F,
  onSendRoomMessage: Ne,
  onInterruptTurn: me,
  onQueueFollowUp: Le,
  onRunFourBotDemo: Ye,
  onSendInstruction: Je,
  onAcceptPatch: Se,
  onRetryPatch: Ve,
  onRejectPatch: tt,
  onToggleComparePatch: Ae,
  onPromoteTakeProposal: K,
  onChangePermissionMode: fe,
  onUpdateBudgetCap: we,
  onSelectNeedsMeOption: ne,
  onFreeformNeedsMeReply: $e,
  onToggleSplitCompareCandidate: Re,
  onToggleAutoApprovePolicy: Oe,
  onRollbackConflictAudit: at,
  shotRoutingPreview: Fe = null,
  onOpenModelSettings: st
}) {
  const [qe, Be] = r.useState(""), [ot, ke] = r.useState(V), [rt, We] = r.useState(P), [De, ye] = r.useState(
    J
  ), [Ce, g] = r.useState(z), [se, je] = r.useState([]), [_e, Ze] = r.useState(null), [ue, Pe] = r.useState(!1), [pe, nt] = r.useState(!1), [Ge, lt] = r.useState(!1), [dt, Qe] = r.useState(), [et, Xe] = r.useState(-1), [St, it] = r.useState([]), mt = r.useRef(), [bt, Nt] = r.useState({}), N = r.useRef(null), X = r.useRef(null), de = r.useRef(null), ie = r.useRef(null), m = r.useRef(!0), D = r.useRef(0), ct = A.some((l) => l.turnTrace?.state === "working"), [ft, b] = r.useState(Date.now), y = r.useRef(null), B = r.useRef(null), Ie = ys(p);
  r.useEffect(() => {
    const l = ie.current;
    l && m.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [A]), r.useEffect(() => {
    if (!ct) return;
    b(Date.now());
    const l = setInterval(() => b(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [ct]);
  const vt = $?.filter((l) => l.origin === "orca_real_bot") ?? [], Tt = E === "orca_linked_group" ? vt.filter(Za) : [], Et = Tt.length > 0 ? Tt : Ys(R), Ut = dt?.query ?? "", oa = Tt.filter(({ displayName: l }) => l.toLowerCase().includes(Ut)), qt = /* @__PURE__ */ new Set([...St, ...[...A].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), Xt = [
    ...Js.some((l) => l.includes(Ut)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(qt).flatMap((l) => oa.filter(({ botId: C }) => C === l))
  ], Yt = oa.filter(({ botId: l }) => !qt.has(l)), At = [...Xt, ...Yt], d = !!(dt && At.length);
  r.useEffect(() => {
    if (mt.current === void 0 || !y.current) return;
    const l = mt.current;
    mt.current = void 0, y.current.focus(), y.current.setSelectionRange(l, l);
  }, [qe]);
  const T = Tt.filter((l) => !l.paused).length, M = Tt.length > 0 ? "orca_linked_group" : "local_builtin_studio", L = M === "local_builtin_studio" && vt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    vt.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Q, children: "导入已有团队" })
  ] }), te = Et.find((l) => l.botId === R) ?? Et[0] ?? null, oe = ee ?? Qs({
    roomMode: M,
    orcaConnected: W,
    linkedBotCount: T
  }), I = [...A].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), xe = () => {
    ke(!1), We(!1), ye(!1);
  }, Me = () => {
    Qe(void 0), nt(!1), lt(!1), g(!1);
  }, ut = ot || rt || De || d || pe || Ge || Ce;
  r.useEffect(() => {
    if (!ut) return;
    const l = (he) => {
      he.key === "Escape" && (xe(), Me());
    }, C = (he) => {
      const Ee = he.target;
      if (Ee instanceof Node) {
        if (!N.current?.contains(Ee)) {
          xe(), Me();
          return;
        }
        X.current?.contains(Ee) || xe(), de.current?.contains(Ee) || Me();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", C), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", C);
    };
  }, [ut]);
  const wt = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Ft = (l, C) => {
    const he = l.slice(0, C), Ee = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(he), Ue = Ee?.[1]?.toLowerCase();
    if (Ue === void 0 || Ue.includes(" ") && !Tt.some(({ displayName: ra }) => ra.toLowerCase().startsWith(Ue))) {
      Qe(void 0);
      return;
    }
    const pt = C - (Ee?.[1]?.length ?? 0) - 1, ea = l[pt - 1];
    if (ea && /[._%+@-]/.test(ea)) {
      Qe(void 0);
      return;
    }
    dt?.start === pt && dt.end === C && dt.query === Ue || (Qe({ start: pt, end: C, query: Ue }), Xe(-1), lt(!1), g(!1));
  }, It = (l, C) => {
    Be(l), l.startsWith("/") ? (nt(!0), Qe(void 0), lt(!1), g(!1)) : (nt(!1), Ft(l, C));
  }, ve = async (l) => {
    Ze(null);
    try {
      const C = await l();
      je((he) => [...new Map(
        [...he, ...C].map((Ee) => [Ee.filePath, Ee])
      ).values()].slice(0, 16));
    } catch (C) {
      Ze(C instanceof Error ? C.message : String(C));
    }
  }, Ke = (l) => ve(
    async () => l.map((C) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: tn(C.name),
      filePath: C.name,
      displayName: C.name,
      ...C.type ? { mimeType: C.type } : {},
      sizeBytes: C.size
    }))
  ), ze = (l) => {
    l.preventDefault(), Pe(!1);
    const C = Array.from(l.dataTransfer.files);
    C.length && (F ? ve(() => F(C)) : Ke(C));
  }, ht = (l = !1) => {
    const C = qe.trim();
    if (!(!C && se.length === 0)) {
      if (l && !q && Le) {
        Le(C), Be(""), y.current && (y.current.style.height = "auto");
        return;
      }
      Ne ? Ne({
        content: C,
        ...se.length > 0 ? { attachments: se } : {}
      }) : Je(C), Be(""), je([]), Me(), y.current && (y.current.style.height = "auto");
    }
  }, Te = (l) => {
    l.preventDefault(), ht(!1);
  }, re = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (d) {
        if (l.key === "Escape") {
          l.preventDefault(), Qe(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const C = At.length, he = et < 0 ? l.key === "ArrowDown" ? 0 : C - 1 : (et + (l.key === "ArrowDown" ? 1 : -1) + C) % C;
          Xe(he), document.getElementById(`mention-option-${At[he]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const C = At[Math.max(et, 0)];
          C && $t(C);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), ht(!!I));
    }
  }, $t = (l) => {
    if (!dt) return;
    const C = `@${l.displayName} `, he = qe.slice(dt.end).replace(/^[\p{L}\p{M}\p{N}_-]*/u, "").replace(/^ +/, "");
    mt.current = dt.start + C.length, Be(qe.slice(0, dt.start) + C + he), l.botId !== "everyone" && it((Ee) => [l.botId, ...Ee.filter((Ue) => Ue !== l.botId)]), Qe(void 0);
  }, Jt = (l) => {
    Nt((C) => ({
      ...C,
      [l]: !C[l]
    }));
  }, Dt = () => {
    fe?.(v === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, gt = te ? te.displayName : "分镜导演", xt = oe.mcpServers[0], yt = Y?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ot = M === "orca_linked_group" ? `${T} 位真实 Bot 已连接 · 默认负责人：${gt}` : `本地协作模式 · 默认负责人：${gt}（连接 Orca 后可切换真实团队）`, Na = new Set(H), zt = [...O].reverse().find((l) => !Na.has(l.auditId)), Ha = i.length > 0 || n.length > 0, Qt = A.length > 0 || x.length > 0 || !!(Fe && Fe.length > 0) || !!(zt && at), Lt = `$${Ie.toFixed(2)}/$${yi(
    u.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: N,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": M,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: X,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${T > 0 && W ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": T > 0 && W ? "green" : "muted",
                    title: Ot,
                    "aria-label": Ot
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: yt, children: yt }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": De,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${gt}）`,
                    onClick: () => {
                      const l = !De;
                      xe(), ye(l);
                    },
                    children: [
                      M === "local_builtin_studio" ? "内置预览 · " : "",
                      Et.length,
                      " 人"
                    ]
                  }
                ),
                x.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      x.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${ot ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": ot,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !ot;
                      xe(), ke(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${rt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": rt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !rt;
                      xe(), We(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              De && /* @__PURE__ */ e.jsxs(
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
                        gt,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: M === "orca_linked_group" ? `${T} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Et.map((l) => {
                      const C = l.botId === te?.botId, he = W && l.origin === "orca_real_bot" && Za(l) && !l.paused, Ee = he ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${C ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(C),
                          "data-online-dot": he ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${Ee}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : he ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${C ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${l.botId}`,
                                title: C ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${l.displayName}）`,
                                "aria-label": `设 ${l.displayName} 为默认负责人`,
                                "aria-pressed": C,
                                onClick: () => {
                                  Z?.(l.botId), ye(!1);
                                },
                                children: C ? "★ 默认" : "☆ 设为默认"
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
              ot && /* @__PURE__ */ e.jsxs(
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
                          ke(!1), Q?.();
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
                          ke(!1), le?.();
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
                          ke(!1), ce?.();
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
                          ke(!1), ge?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    xt && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${xt.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: xt.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              rt && /* @__PURE__ */ e.jsxs(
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
                          We(!1), Ye("brand-15s-flagship");
                        },
                        children: "示例：品牌宣传片"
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
                          We(!1), Ye("tech-unboxing-15s");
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
                          We(!1), Ye("mood-color-demo");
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
                          We(!1), Me(), g((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          Lt,
                          "）"
                        ]
                      }
                    ),
                    st && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          We(!1), st();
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
        L,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: ie,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? m.current = !0 : l.scrollTop < D.current && (m.current = !1), D.current = l.scrollTop;
            },
            onClick: xe,
            children: [
              U && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: U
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
              h && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: h
                }
              ),
              !Qt && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                L,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: vi.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ne ? Ne({ content: l }) : Je(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              A.map((l) => {
                const C = l.turnTrace, he = _?.[l.messageId], Ee = !!bt[l.messageId], Ue = C?.state === "working", pt = C?.activitySteps?.length ? C.activitySteps : C ? hi(C) : [], ea = [...pt].reverse().find((Mt) => Mt.kind === "tool" && Mt.state === "running"), ra = [...pt].reverse().find((Mt) => Mt.kind === "assistant_note"), la = Ue && C.agentStatusDetail === "waiting_approval", ya = bi(C?.startedAtMs, Ue ? Math.max(ft, C.startedAtMs ?? 0) : C?.completedAtMs), Hs = la ? "等待确认中" : ea ? `正在执行：${ea.label}` : "思考中", Ws = !Ue || l.content !== ra?.label && l.content !== ra?.detail && !(C.orcaChatId && pt.length && l.content.startsWith("已发送给「"));
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${l.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${l.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: l.senderName }),
                        C && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${C.state}`,
                            "data-testid": `turn-state-pill-${l.messageId}`,
                            children: gi[C.state]
                          }
                        )
                      ] }),
                      Ue && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${l.messageId}`, title: C.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Hs,
                        pt.length > 0 && ` · ${pt.length} 步`,
                        ya !== void 0 && ` · ${ya}s`
                      ] }),
                      pt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Ue && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": Ee,
                            onClick: () => Jt(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: Ee ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: xi(pt, ya) })
                            ]
                          }
                        ),
                        (Ue || Ee) && /* @__PURE__ */ e.jsx(fi, { messageId: l.messageId, steps: pt, live: Ue })
                      ] }),
                      Ws && (C?.state === "done" && l.senderType === "bot" ? /* @__PURE__ */ e.jsx(pi, { text: l.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content })),
                      l.senderType === "system" && l.content === en && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Q,
                          children: "导入已有团队"
                        }
                      ),
                      C?.orcaChatId && (C.state === "blocked" || la) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        la && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        C.state === "blocked" && ae?.(l.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => G?.(l.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => ge?.({
                          botId: l.senderId,
                          chatId: C.orcaChatId,
                          environment: C.orcaChatEnvironment
                        }), children: la ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      he && /* @__PURE__ */ e.jsxs("div", { role: "error" in he ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in he ? `未能派单到 Orca：${he.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${he.messageId}`,
                        "error" in he && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => S?.(l), children: "重试" }),
                        "error" in he && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => ge?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map((Mt) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        Mt.displayName
                      ] }, Mt.attachmentId)) }),
                      C?.thinkingSummary && !Ue && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${l.messageId}`,
                          children: [
                            "💭 ",
                            C.thinkingSummary
                          ]
                        }
                      ),
                      C?.artifactLinks && C.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${l.messageId}`,
                          children: C.artifactLinks.map((Mt) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            Mt.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            Mt.labelZh
                          ] }, Mt.artifactId))
                        }
                      ),
                      C && !C.orcaChatId && (C.state === "working" || C.state === "thinking" || C.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${l.messageId}`,
                          onClick: () => me?.(l.messageId),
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
                        Fe.reduce((l, C) => l + C.estimatedCostUsd, 0).toFixed(2),
                        Fe.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Fe.map((l, C) => {
                      const he = l.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${C + 1}`,
                          "data-channel": l.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              C + 1,
                              " 镜 ·",
                              " ",
                              l.shotSemanticClass === "title_typography" ? "标题字卡" : l.shotSemanticClass === "infographic_motion" ? "数据动效" : l.shotSemanticClass === "brand_endcard" ? "品牌落版" : l.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: he ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: he ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((Ee) => Gt(Ee)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              x.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: x.map((l) => {
                const C = l.conflictId ? j.find(
                  (Ee) => Ee.conflictId === l.conflictId
                ) ?? null : null, he = (l.planId && f?.planId === l.planId, f);
                return /* @__PURE__ */ e.jsx(
                  As,
                  {
                    locale: t,
                    card: l,
                    activePlan: he,
                    conflictSession: C,
                    autoApprovePolicy: w,
                    conflictAuditLog: O,
                    rolledBackAuditIds: H,
                    activeCompareCandidateId: c,
                    onSelectOption: (Ee, Ue, pt) => ne?.(Ee, Ue, pt),
                    onFreeformReply: (Ee, Ue) => $e?.(Ee, Ue),
                    onToggleSplitComparePatch: Re,
                    onToggleAutoApprovePolicy: Oe,
                    onRollbackConflictAudit: at
                  },
                  l.decisionId
                );
              }) }),
              zt && at && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      zt.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      zt.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => at(zt.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Qt && Ha && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + n.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((l) => {
                    const C = Ni(l.authorBotId), he = o === l.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${l.patchId}`,
                        style: { borderLeftColor: C.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${C.colorHex}26`,
                                  color: C.colorHex,
                                  borderColor: `${C.colorHex}66`
                                },
                                children: C.displayNameZh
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
                                onClick: () => Se(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${he ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => Ae(l.patchId),
                                children: he ? "退出对比" : "分屏对比"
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
                                onClick: () => tt(l.patchId),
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
                        borderLeftColor: Kt["director-bot"].colorHex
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
                              children: Kt["director-bot"].displayNameZh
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
                            onClick: () => K(l.clipId, l.takeId),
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
            ref: de,
            className: `ovs-composer-dock${ue ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Te,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Pe(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Pe(!1);
            },
            onDrop: ze,
            children: [
              Ce && /* @__PURE__ */ e.jsxs(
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
                        Lt
                      ] })
                    ] }),
                    we && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${u.runCostCapUsd === l.run ? "aio-btn-active" : ""}`,
                          onClick: () => we(l.run, l.proj),
                          children: l.label
                        },
                        l.label
                      )),
                      st && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: st,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    p.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: p.slice(-6).map((l) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Gt(l.stepId),
                        " ·",
                        " ",
                        Gt(l.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (l.actualCostUsd ?? l.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, l.entryId)) })
                  ]
                }
              ),
              !be && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: B,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Ke(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              _e && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                _e
              ] }),
              d && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Xt], ["BOTS", Yt]].map(([l, C]) => C.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: l }),
                    C.map((he, Ee) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${he.botId}`,
                        "data-testid": `mention-option-${he.botId}`,
                        "aria-selected": At[Math.max(et, 0)]?.botId === he.botId,
                        onMouseDown: (Ue) => Ue.preventDefault(),
                        onClick: () => $t(he),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${Ee % 3}`, children: he.botId === "everyone" ? "👥" : he.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: he.displayName }),
                          he.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      he.botId
                    ))
                  ] }, l))
                }
              ),
              pe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: oe.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        Be(`${l.command} `), nt(!1);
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
              Ge && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: oe.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${l.skillId}`,
                      onClick: () => {
                        Be(l.triggerPromptZh), lt(!1);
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
                se.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: se.map((l) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => je(
                                (C) => C.filter(
                                  (he) => he.attachmentId !== l.attachmentId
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
                k.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      k.length,
                      "）：",
                      k[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: y,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${gt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: qe,
                    "aria-autocomplete": "list",
                    "aria-controls": d ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": d && et >= 0 ? `mention-option-${At[et]?.botId}` : void 0,
                    onChange: (l) => {
                      It(l.target.value, l.target.selectionStart), wt(l.target);
                    },
                    onSelect: (l) => {
                      const C = l.currentTarget;
                      C.selectionStart === C.selectionEnd && !C.value.startsWith("/") ? Ft(C.value, C.selectionStart) : Qe(void 0);
                    },
                    onKeyDown: re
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
                              Me(), be ? ve(be) : B.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${d ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const l = y.current;
                              if (!l || (l.focus(), d)) return;
                              Me();
                              const { selectionStart: C, selectionEnd: he } = l, Ee = qe.slice(0, C), Ue = Ee + (Ee && !/[\s\p{P}]$/u.test(Ee) ? " @" : "@"), pt = Ue + qe.slice(he);
                              mt.current = Ue.length, Be(pt), Ft(pt, Ue.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${pe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const l = !pe;
                              Me(), nt(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ge ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !Ge;
                              Me(), lt(l);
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
                            className: `ovs-composer-pill-btn ${v === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": v,
                            "aria-pressed": v === "generate_without_asking",
                            title: v === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: Dt,
                            children: v === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Ce ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Ce,
                            title: `点击展开费用账本（单次上限 $${u.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const l = !Ce;
                              Me(), g(l);
                            },
                            children: Lt
                          }
                        ),
                        I ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => me?.(I.messageId),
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
                              onClick: () => ht(!0),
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
function na(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function us(t, a, s, i, n, o, c, h, v) {
  const u = na(t) ? t.mediaRef.uri : void 0, p = t?.mediaRef.kind === "image", f = u ? c?.[u] : void 0, [x, j] = r.useState(), w = f ?? (x?.uri === u && x?.projectFilePath === v ? x?.url : void 0), [O, H] = r.useState(), z = r.useRef(null), Y = t ? He(t.sourceRange.startTime) + Math.min(Math.max(0, He(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, E = r.useRef({ sourceTime: Y, playing: s, muted: i });
  return E.current = { sourceTime: Y, playing: s, muted: i }, r.useEffect(() => {
    if (!u || f || !h) return;
    let W = !0;
    return h(u).then(($) => {
      W && j({ uri: u, url: $, projectFilePath: v });
    }).catch(() => {
    }), () => {
      W = !1;
    };
  }, [u, f, h, v]), r.useEffect(() => {
    if (!w || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(w)) return;
    const W = document.createElement("canvas");
    W.width = n, W.height = o;
    const $ = W.getContext("2d", { willReadFrequently: !0 });
    if (!$) return;
    const R = (k, q, ae) => {
      if (!q || !ae) return;
      const G = Math.min(n / q, o / ae);
      $.fillStyle = "#000", $.fillRect(0, 0, n, o), $.drawImage(k, (n - q * G) / 2, (o - ae * G) / 2, q * G, ae * G), H({ url: w, frame: $.getImageData(0, 0, n, o) });
    };
    if (p) {
      const k = new Image();
      return k.crossOrigin = "anonymous", k.onload = () => R(k, k.naturalWidth, k.naturalHeight), k.src = w, () => {
        k.onload = null, k.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    z.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let ee;
    const U = () => {
      !A.seeking && A.readyState >= 2 && R(A, A.videoWidth, A.videoHeight);
    }, _ = () => {
      z.current === A && (U(), ee = A.requestVideoFrameCallback(_));
    };
    return A.onloadedmetadata = () => ms(A, E.current, !0), A.onloadeddata = U, A.onseeked = U, A.requestVideoFrameCallback ? ee = A.requestVideoFrameCallback(_) : A.ontimeupdate = U, A.src = w, () => {
      z.current = null, ee !== void 0 && A.cancelVideoFrameCallback(ee), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [w, p, n, o]), r.useEffect(() => {
    z.current && ms(z.current, E.current);
  }, [w, t?.id, Y, s, i]), O?.url === w ? O?.frame : void 0;
}
function ms(t, { sourceTime: a, playing: s, muted: i }, n = !1) {
  if (t.muted = i, s || t.pause(), !t.readyState) return;
  const o = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (s && !n ? 0.15 : 2e-3) && (t.currentTime = o), s && t.paused && t.play().catch(() => {
  });
}
const La = 0.25, Ba = 4, _a = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], ps = [0.5, 1, 1.5, 2, 3], jt = 480, kt = 270;
function hs(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(La, Math.min(Ba, t));
  return Math.round(a * 100) / 100;
}
function bs(t, a) {
  if (a === "in")
    return _a.find((i) => i > t + 1e-4) ?? Ba;
  for (let s = _a.length - 1; s >= 0; s -= 1) {
    const i = _a[s];
    if (i < t - 1e-4)
      return i;
  }
  return La;
}
function ji(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Ta(t, a) {
  const s = ba(t.rate), i = ba(a);
  return s.num === i.num && s.den === i.den ? t.value : Ns(t, a, "nearest").value;
}
function ki(t, a, s) {
  const i = Number.isFinite(s) && s > 0 ? s : 24, n = Math.max(0, Ta(a, i)), o = t.filter((u) => u.kind === "subtitle");
  if (o.length === 0) return [];
  const c = o.some((u) => u.solo), h = o.filter(
    (u) => !u.muted && (!c || u.solo)
  ), v = [];
  for (const u of h)
    for (const p of u.clips)
      if (p.enabled)
        for (const f of p.subtitleCues) {
          if (!f.text || f.text.trim().length === 0) continue;
          const x = Math.max(0, Ta(f.range.startTime, i)), j = Math.max(1, Ta(f.range.duration, i)), w = x + j;
          x <= n && n < w && v.push(f);
        }
  return v;
}
function Ci(t, a, s) {
  const i = Math.max(0, He(s));
  let n = null;
  for (const j of t.tracks)
    if (!(j.kind !== "video" || j.muted)) {
      for (const w of j.clips) {
        if (!w.enabled) continue;
        const O = He(w.timelineStart), H = O + Math.max(0.04, He(w.sourceRange.duration));
        if (i >= O - 1e-4 && i <= H + 1e-4) {
          if (w.transitionIn || w.transitionOut) {
            n = w;
            break;
          }
          n || (n = w);
        }
      }
      if (n && (n.transitionIn || n.transitionOut))
        break;
    }
  if (n || (n = a), !n || !n.transitionIn && !n.transitionOut)
    return null;
  const o = He(n.timelineStart), c = Math.max(0.04, He(n.sourceRange.duration)), h = o + c;
  if (i < o - 1e-4 || i > h + 1e-4)
    return null;
  const v = t.tracks.find(
    (j) => j.clips.some((w) => w.id === n.id)
  ), u = v ? [...v.clips].sort(
    (j, w) => He(j.timelineStart) - He(w.timelineStart)
  ) : [], p = u.findIndex((j) => j.id === n.id), f = p > 0 ? u[p - 1] ?? null : null, x = p >= 0 && p < u.length - 1 ? u[p + 1] ?? null : null;
  if (n.transitionIn) {
    const j = n.transitionIn, w = Math.max(0.04, Math.min(j.durationSec, c * 0.5)), O = i - o;
    if (O >= -1e-4 && O <= w + 1e-4) {
      const H = Math.max(0.02, Math.min(0.98, O / w)), z = Ga(j.presetId);
      return {
        edge: "in",
        clipId: n.id,
        transition: j,
        progress: H,
        displayNameZh: z.displayNameZh,
        displayNameEn: z.displayNameEn,
        blendOptions: {
          presetId: j.presetId,
          progress: H,
          easing: j.easing,
          smoothness: j.params?.smoothness,
          strength: j.params?.strength,
          squaresX: j.params?.squaresX,
          squaresY: j.params?.squaresY,
          fromSeed: f?.id,
          toSeed: n.id,
          fadeFromBlack: f === null
        }
      };
    }
  }
  if (n.transitionOut) {
    const j = n.transitionOut, w = Math.max(0.04, Math.min(j.durationSec, c * 0.5)), O = h - w;
    if (i >= O - 1e-4 && i <= h + 1e-4) {
      const H = Math.max(0.02, Math.min(0.98, (i - O) / w)), z = Ga(j.presetId);
      return {
        edge: "out",
        clipId: n.id,
        transition: j,
        progress: H,
        displayNameZh: z.displayNameZh,
        displayNameEn: z.displayNameEn,
        blendOptions: {
          presetId: j.presetId,
          progress: H,
          easing: j.easing,
          smoothness: j.params?.smoothness,
          strength: j.params?.strength,
          squaresX: j.params?.squaresX,
          squaresY: j.params?.squaresY,
          fromSeed: n.id,
          toSeed: x?.id,
          fadeToBlack: x === null
        }
      };
    }
  }
  return null;
}
function fs(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, i = Cn.safeParse(s.templateId);
  if (!i.success) return null;
  const n = Ss(i.data), o = wn.safeParse({
    ...n.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: i.data,
    nameZh: n.nameZh,
    nameEn: n.nameEn,
    params: o.success ? o.data : n.defaultParams
  };
}
function wi(t, a, s, i) {
  const n = Math.max(0, He(s));
  let o = null, c = null;
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted)) {
      for (const p of u.clips) {
        if (!p.enabled) continue;
        const f = He(p.timelineStart), x = Math.max(0.04, He(p.sourceRange.duration)), j = f + x;
        if (n >= f - 1e-4 && n <= j + 1e-4) {
          const w = fs(p);
          if (w) {
            o = p, c = w;
            break;
          }
        }
      }
      if (o && c)
        break;
    }
  if (o && c) {
    const u = He(o.timelineStart), p = Math.max(0, n - u), f = Math.min(c.params.durationSec, p);
    return {
      ...c,
      clipId: o.id,
      mode: i ? "playback" : "scrub",
      localTimeSec: f
    };
  }
  if (i)
    return null;
  const h = fs(a);
  if (!a || !h)
    return null;
  const v = Math.min(
    h.params.durationSec,
    Math.max(0.35, h.params.durationSec * 0.35)
  );
  return {
    ...h,
    clipId: a.id,
    mode: "audition",
    localTimeSec: v
  };
}
function xs(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, i = sn.safeParse(s.templateId);
  if (!i.success) return null;
  const n = Is(i.data), o = nn.safeParse({
    ...n.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: i.data,
    titleZh: n.title,
    titleEn: n.titleEn,
    params: o.success ? o.data : n.defaultParams
  };
}
function Si(t, a, s, i) {
  const n = Math.max(0, He(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const h of c.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const v = He(h.timelineStart), u = Math.max(0.04, He(h.sourceRange.duration));
        if (n >= v - 1e-4 && n <= v + u + 1e-4) {
          const p = fa(h.mathExplainer.templateId);
          return {
            clipId: h.id,
            scene: h.mathExplainer,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: i ? "playback" : "scrub",
            localTimeSec: Math.min(
              h.mathExplainer.durationSec,
              Math.max(0, n - v)
            )
          };
        }
      }
  if (i || !a?.mathExplainer) return null;
  const o = fa(a.mathExplainer.templateId);
  return {
    clipId: a.id,
    scene: a.mathExplainer,
    titleZh: o.title,
    titleEn: o.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.mathExplainer.durationSec,
      Math.max(0.45, a.mathExplainer.durationSec * 0.45)
    )
  };
}
function Ii(t, a, s, i) {
  const n = Math.max(0, He(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const h of c.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const v = He(h.timelineStart), u = Math.max(0.04, He(h.sourceRange.duration));
        if (n >= v - 1e-4 && n <= v + u + 1e-4) {
          const p = xa(h.motion3D.presetId);
          return {
            clipId: h.id,
            scene: h.motion3D,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: i ? "playback" : "scrub",
            localTimeSec: Math.min(h.motion3D.durationSec, Math.max(0, n - v))
          };
        }
      }
  if (i || !a?.motion3D) return null;
  const o = xa(a.motion3D.presetId);
  return {
    clipId: a.id,
    scene: a.motion3D,
    titleZh: o.title,
    titleEn: o.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.motion3D.durationSec,
      Math.max(0.4, a.motion3D.durationSec * 0.4)
    )
  };
}
function Mi(t, a, s, i) {
  const n = Math.max(0, He(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const h of c.clips) {
        if (!h.enabled) continue;
        const v = He(h.timelineStart), u = Math.max(0.04, He(h.sourceRange.duration));
        if (n >= v - 1e-4 && n <= v + u + 1e-4) {
          const p = xs(h);
          if (p)
            return {
              clipId: h.id,
              ...p,
              mode: i ? "playback" : "scrub",
              localTimeSec: Math.min(p.params.durationSec, Math.max(0, n - v))
            };
        }
      }
  if (i) return null;
  const o = xs(a);
  return !a || !o ? null : {
    clipId: a.id,
    ...o,
    mode: "audition",
    localTimeSec: Math.min(
      o.params.durationSec,
      Math.max(0.45, o.params.durationSec * 0.45)
    )
  };
}
function lo({
  locale: t,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: n,
  playbackUrls: o,
  resolveMediaPlaybackUrl: c,
  projectFilePath: h,
  luts: v,
  playhead: u,
  isPlaying: p,
  canUndo: f,
  canRedo: x,
  cursorsHidden: j,
  splitCompareOpen: w,
  splitPositionPct: O,
  comparePatch: H,
  isExpanded: z = !1,
  onToggleExpand: Y,
  onImportMedia: E,
  onOpenProject: W,
  onGenerateFirstShot: $,
  onTogglePlay: R,
  onUndo: A,
  onRedo: ee,
  onToggleCursorsHidden: U,
  onToggleSplitCompare: _,
  onChangeSplitPosition: k
}) {
  const [q, ae] = r.useState("16:9"), [G, V] = r.useState(!1), [P, J] = r.useState("fit"), [Z, ce] = r.useState(1), [Q, le] = r.useState({
    x: 0,
    y: 0
  }), [ge, S] = r.useState(!1), [be, F] = r.useState({ width: 0, height: 0 }), Ne = r.useRef(null), me = r.useRef(null), Le = r.useRef(null), Ye = r.useRef(null), Je = r.useRef(null), Se = r.useRef(null), Ve = r.useRef(null), tt = r.useRef(null), Ae = r.useRef(null), K = r.useRef(null), [fe, we] = r.useState(!1);
  r.useEffect(() => {
    const N = Ne.current;
    if (!N) return;
    (() => {
      const ie = N.getBoundingClientRect();
      if (ie.width > 0 && ie.height > 0) {
        const m = Math.floor(ie.width), D = Math.floor(ie.height);
        F(
          (ct) => ct.width === m && ct.height === D ? ct : { width: m, height: D }
        );
      }
    })();
    let de = null;
    return typeof ResizeObserver < "u" && (de = new ResizeObserver((ie) => {
      const m = ie[0];
      if (!m) return;
      const D = Math.floor(m.contentRect.width), ct = Math.floor(m.contentRect.height);
      D > 0 && ct > 0 && F(
        (ft) => ft.width === D && ft.height === ct ? ft : { width: D, height: ct }
      );
    }), de.observe(N)), () => {
      de?.disconnect();
    };
  }, []);
  const ne = r.useMemo(() => {
    if (be.width <= 0 || be.height <= 0) return null;
    const N = ji(q), X = Math.max(1, be.width - 4), de = Math.max(1, be.height - 4), ie = Math.max(1, Math.floor(Math.min(X, de * N))), m = Math.max(1, Math.floor(ie / N));
    return { width: ie, height: m };
  }, [be.width, be.height, q]), $e = P === "fit" ? 1 : Z, Re = P === "custom" && Z > 1, Oe = r.useMemo(() => {
    if (!Re) return { maxX: 0, maxY: 0 };
    const N = ne?.width ?? jt, X = ne?.height ?? kt, de = be.width > 0 ? be.width : N, ie = be.height > 0 ? be.height : X;
    return {
      maxX: Math.max(0, Math.round((N * Z - de) / 2)),
      maxY: Math.max(0, Math.round((X * Z - ie) / 2))
    };
  }, [Re, ne, be.width, be.height, Z]), at = r.useCallback(
    (N, X) => ({
      x: Math.max(-Oe.maxX, Math.min(Oe.maxX, Math.round(N))),
      y: Math.max(-Oe.maxY, Math.min(Oe.maxY, Math.round(X)))
    }),
    [Oe.maxX, Oe.maxY]
  ), Fe = r.useMemo(
    () => Re ? at(Q.x, Q.y) : { x: 0, y: 0 },
    [Re, at, Q.x, Q.y]
  ), st = r.useCallback(() => {
    J("fit"), ce(1), le({ x: 0, y: 0 });
  }, []), qe = r.useCallback((N) => {
    const X = hs(N);
    J("custom"), ce(X), X <= 1 && le({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const N = Ne.current;
    if (!N) return;
    const X = (de) => {
      if (!(de.ctrlKey || de.metaKey)) return;
      de.preventDefault();
      const ie = de.deltaY < 0 ? 1.2 : 1 / 1.2;
      J("custom"), ce((m) => {
        const D = hs(m * ie);
        return D <= 1 && le({ x: 0, y: 0 }), D;
      });
    };
    return N.addEventListener("wheel", X, { passive: !1 }), () => {
      N.removeEventListener("wheel", X);
    };
  }, []), r.useEffect(() => () => {
    tt.current?.(), tt.current = null;
  }, []);
  const Be = r.useMemo(() => va(v), [v]), ot = r.useMemo(
    () => ki(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), ke = r.useMemo(
    () => Ci(a, s, u),
    [a, s, u]
  ), rt = He(u), We = (N) => N ? a.tracks.flatMap((X) => X.clips).find((X) => X.id === N && X.enabled) : void 0, De = a.tracks.filter((N) => N.kind === "video" && !N.muted).flatMap((N) => N.clips).find((N) => {
    const X = rt - He(N.timelineStart);
    return N.enabled && X >= 0 && X < He(N.sourceRange.duration);
  }), ye = !!(De || i && na(s)), Ce = ye ? !p && na(s) ? s : na(De) || p && na(s) ? De : s : null, g = ke?.edge === "in" ? We(ke.blendOptions.fromSeed) : We(ke?.blendOptions.toSeed), se = us(
    Ce,
    Ce ? rt - He(Ce.timelineStart) : 0,
    p,
    !1,
    jt,
    kt,
    o,
    c,
    h
  ), je = ke?.transition.durationSec ?? 0, _e = g ? He(g.sourceRange.duration) : 0, Ze = (ke?.edge === "in" ? _e - je : 0) + je * (ke?.progress ?? 0), ue = us(
    g?.id !== Ce?.id ? g : null,
    Ze,
    !1,
    !0,
    jt,
    kt,
    o,
    c,
    h
  ), Pe = r.useMemo(
    () => wi(
      a,
      s,
      u,
      p
    ),
    [a, s, u, p]
  ), pe = r.useMemo(
    () => Ii(a, s, u, p),
    [a, s, u, p]
  ), nt = r.useMemo(
    () => Si(
      a,
      s,
      u,
      p
    ),
    [a, s, u, p]
  ), Ge = r.useMemo(
    () => Mi(
      a,
      s,
      u,
      p
    ),
    [a, s, u, p]
  ), lt = r.useMemo(() => {
    if (!w || !n)
      return null;
    const N = H ?? {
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
      const X = an(a, {
        ...N,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: X.nodeGraphs.find((ie) => ie.id === n.id) ?? X.nodeGraphs[0] ?? n,
        luts: va(X.luts),
        label: N.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: n,
        luts: Be,
        label: N.summaryZh ?? "Bot 新方案"
      };
    }
  }, [w, n, H, a, Be]);
  r.useEffect(() => {
    let N = !1;
    const X = as(), de = as();
    return Se.current = X, Ve.current = de, Promise.all([
      X.initialize(Le.current),
      de.initialize(Je.current)
    ]).then(() => {
      N || we(!0);
    }), () => {
      N = !0, X.dispose(), de.dispose(), Se.current = null, Ve.current = null;
    };
  }, []), r.useEffect(() => {
    const N = a.nodeGraphs.find((ie) => ie.id === Ce?.nodeGraphId) ?? n;
    if (!fe || !N || !ye || !ts(N)?.ok) return;
    const de = {
      ...Ce && se ? { [Ce.id]: se } : {},
      ...g && ue ? { [g.id]: ue } : {}
    };
    ss({
      graph: N,
      luts: Be,
      activeClip: Ce ?? null,
      playhead: u,
      width: jt,
      height: kt,
      renderer: Se.current ?? void 0,
      transitionBlend: ke?.blendOptions ?? null,
      decodedFrames: de
    }), w && lt && Je.current && (Ve.current?.attachFallbackCanvas(Je.current), ts(lt.graph)?.ok && ss({
      graph: lt.graph,
      luts: lt.luts,
      activeClip: Ce ?? null,
      playhead: u,
      width: jt,
      height: kt,
      renderer: Ve.current ?? void 0,
      transitionBlend: ke?.blendOptions ?? null,
      decodedFrames: de
    }));
  }, [
    fe,
    ye,
    n,
    Be,
    Ce,
    a.nodeGraphs,
    se,
    g,
    ue,
    u,
    w,
    lt,
    ke
  ]), r.useEffect(() => {
    const N = Ye.current;
    if (!N) return;
    const X = N.getContext("2d");
    if (!X) return;
    if (nt) {
      const ie = Sn({
        scene: nt.scene,
        timeSec: nt.localTimeSec,
        width: jt,
        height: kt
      });
      ca(X, ie);
      return;
    }
    if (pe) {
      const ie = In({
        scene: pe.scene,
        timeSec: pe.localTimeSec,
        width: jt,
        height: kt
      });
      ca(X, ie);
      return;
    }
    if (Ge) {
      const ie = Mn({
        templateId: Ge.templateId,
        timeSec: Ge.localTimeSec,
        params: Ge.params,
        width: jt,
        height: kt
      });
      ca(X, ie);
      return;
    }
    if (!Pe) {
      X.clearRect(0, 0, jt, kt);
      return;
    }
    const de = _n({
      templateId: Pe.templateId,
      timeSec: Pe.localTimeSec,
      params: Pe.params,
      width: jt,
      height: kt
    });
    ca(X, de);
  }, [nt, pe, Ge, Pe]);
  const dt = (N) => {
    const X = me.current;
    if (!X) return;
    const de = X.getBoundingClientRect();
    if (de.width <= 0) return;
    const ie = Math.round(
      Math.max(0, Math.min(100, (N - de.left) / de.width * 100))
    );
    k(ie);
  }, Qe = (N) => {
    if (N.stopPropagation(), N.preventDefault(), K.current = N.pointerId, V(!0), typeof N.currentTarget.setPointerCapture == "function")
      try {
        N.currentTarget.setPointerCapture(N.pointerId);
      } catch {
      }
    dt(N.clientX);
  }, et = (N) => {
    G && (K.current !== null && typeof N.pointerId == "number" && N.pointerId !== K.current || (N.stopPropagation(), dt(N.clientX)));
  }, Xe = (N) => {
    if (G && !(K.current !== null && typeof N.pointerId == "number" && N.pointerId !== K.current) && (N.stopPropagation(), K.current = null, V(!1), typeof N.currentTarget.releasePointerCapture == "function"))
      try {
        N.currentTarget.releasePointerCapture(N.pointerId);
      } catch {
      }
  }, St = (N) => {
    if (!Re || typeof N.button == "number" && N.button !== 0 || N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]'))
      return;
    N.preventDefault(), tt.current?.(), tt.current = null;
    const X = N.currentTarget, de = N.pointerId;
    if (Ae.current = de, typeof X.setPointerCapture == "function")
      try {
        X.setPointerCapture(de);
      } catch {
      }
    const ie = N.clientX, m = N.clientY, D = Fe.x, ct = Fe.y, ft = (B) => {
      const Ie = B;
      if (Ae.current !== null && typeof Ie.pointerId == "number" && Ie.pointerId !== Ae.current || !Number.isFinite(Ie.clientX) || !Number.isFinite(Ie.clientY))
        return;
      const vt = Ie.clientX - ie, Tt = Ie.clientY - m;
      le(at(D + vt, ct + Tt));
    }, b = () => {
      if (Ae.current = null, typeof window < "u" && (window.removeEventListener("pointermove", ft), window.removeEventListener("pointerup", y), window.removeEventListener("pointercancel", y), window.removeEventListener("blur", y)), typeof X.releasePointerCapture == "function")
        try {
          X.releasePointerCapture(de);
        } catch {
        }
    }, y = (B) => {
      B.type !== "blur" && Ae.current !== null && typeof B.pointerId == "number" && B.pointerId !== Ae.current || (tt.current = null, b(), S(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", ft), window.addEventListener("pointerup", y), window.addEventListener("pointercancel", y), window.addEventListener("blur", y)), tt.current = b, S(!0);
  }, it = Math.max(0, Math.min(100, O)), mt = P === "custom" && ps.some((N) => Math.abs(N - Z) < 1e-4), bt = P === "fit" ? "fit" : String(Z), Nt = {
    ...ne ? {
      width: `${ne.width}px`,
      height: `${ne.height}px`
    } : {},
    ...P === "custom" ? {
      transform: `translate3d(${Fe.x}px, ${Fe.y}px, 0) scale(${$e})`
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
                  disabled: P === "custom" && Z <= La,
                  onClick: () => qe(bs($e, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: bt,
                  onChange: (N) => {
                    const X = N.target.value;
                    X === "fit" ? st() : qe(Number(X));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    P === "custom" && !mt && /* @__PURE__ */ e.jsxs("option", { value: String(Z), children: [
                      Math.round(Z * 100),
                      "%"
                    ] }),
                    ps.map((N) => /* @__PURE__ */ e.jsxs("option", { value: String(N), children: [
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
                  disabled: P === "custom" && Z >= Ba,
                  onClick: () => qe(bs($e, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${P === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: st,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${w ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": w,
                onClick: _,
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
                onClick: U,
                children: j ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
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
                onClick: () => Y?.(),
                children: z ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: Ne,
              className: `aio-viewport-stage-box ${Re ? "aio-viewport-pannable" : ""} ${ge ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: me,
                  className: `aio-viewport-frame aio-aspect-${q.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": P,
                  "data-preview-zoom-scale": $e.toFixed(2),
                  "data-preview-pan-x": String(Fe.x),
                  "data-preview-pan-y": String(Fe.y),
                  style: Nt,
                  onDragOver: (N) => {
                    !ye && E && N.dataTransfer.types.includes("Files") && N.preventDefault();
                  },
                  onDrop: (N) => {
                    !ye && E && N.dataTransfer.files.length && (N.preventDefault(), E(Array.from(N.dataTransfer.files)));
                  },
                  onPointerDown: St,
                  onDoubleClick: (N) => {
                    N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]') || st();
                  },
                  children: [
                    !ye && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !E,
                            onClick: () => E?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: $, children: "AI 生成首镜" }),
                        W && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: W, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" })
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Le,
                        width: jt,
                        height: kt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-decoded-media": se ? "true" : void 0,
                        "data-active-transition-preset": ke?.transition.presetId ?? "",
                        hidden: !ye,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Ye,
                        width: jt,
                        height: kt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Pe?.templateId ?? "",
                        "data-motion-window-mode": Pe?.mode ?? "",
                        hidden: !ye,
                        "aria-hidden": "true"
                      }
                    ),
                    ye && ke && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${ke.displayNameZh} ${Math.round(ke.progress * 100)}%` : `Transition · ${ke.displayNameEn} ${Math.round(ke.progress * 100)}%`
                      }
                    ),
                    ye && !ke && nt && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${nt.titleZh}` : `Math Motion · ${nt.titleEn}`
                      }
                    ),
                    ye && !ke && !nt && pe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${pe.titleZh}` : `3D · ${pe.titleEn}`
                      }
                    ),
                    ye && !ke && !nt && !pe && Ge && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Ge.titleZh}` : `Motion Canvas · ${Ge.titleEn}`
                      }
                    ),
                    ye && !ke && !nt && !pe && !Ge && Pe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Pe.nameZh}` : `Motion · ${Pe.nameEn}`
                      }
                    ),
                    ye && ot.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: ot.map((N) => /* @__PURE__ */ e.jsx(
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
                    ye && w && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${it}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: Je,
                                  width: jt,
                                  height: kt,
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
                              "aria-valuenow": it,
                              tabIndex: 0,
                              style: { left: `${it}%` },
                              onMouseDown: (N) => N.stopPropagation(),
                              onDoubleClick: (N) => N.stopPropagation(),
                              onPointerDown: Qe,
                              onPointerMove: et,
                              onPointerUp: Xe,
                              onPointerCancel: Xe,
                              onKeyDown: (N) => {
                                N.key === "ArrowLeft" ? (N.preventDefault(), k(Math.max(0, it - 5))) : N.key === "ArrowRight" && (N.preventDefault(), k(Math.min(100, it + 5)));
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
          ye && w && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: it,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (N) => k(Number(N.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              it,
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
                onClick: A,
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
                onClick: ee,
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
                children: p ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ha(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((N) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${q === N ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${N}`,
              onClick: () => ae(N),
              children: N
            },
            N
          )) })
        ] })
      ]
    }
  );
}
function co({
  generationCard: t,
  locale: a,
  open: s,
  connectedMemberCount: i = 0,
  project: n,
  activeClip: o,
  activeGraph: c,
  luts: h,
  onToggleOpen: v,
  onUpdateColorGrade: u,
  onUpdateLut3d: p,
  onUpdateAudioMix: f,
  onSnapCutsToBeats: x,
  onApplyMotionTemplate: j,
  onSetClipTransition: w,
  onApplyCommercialMotion: O,
  onClearCommercialMotion: H,
  onApplyMotion3D: z,
  onClearMotion3D: Y,
  onApplyProgrammaticMotion: E,
  onClearProgrammaticMotion: W,
  manimProbe: $ = null,
  onApplyMathExplainer: R,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: ee
}) {
  const [U, _] = r.useState(
    os[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [k, q] = r.useState("in"), [ae, G] = r.useState("circleopen"), [V, P] = r.useState(0.6), [J, Z] = r.useState("kinetic_title"), [ce, Q] = r.useState(
    wa[0].defaultParams.title
  ), [le, ge] = r.useState(
    wa[0].defaultParams.subtitle
  ), [S, be] = r.useState(320), [F, Ne] = r.useState("#38BDF8"), me = Qa[0], [Le, Ye] = r.useState(me.id), [Je, Se] = r.useState(
    me.defaultScene.headline
  ), [Ve, tt] = r.useState(
    me.defaultScene.subtitle
  ), [Ae, K] = r.useState(
    me.defaultScene.accentColor
  ), [fe, we] = r.useState(
    me.defaultScene.cameraOrbitDeg
  ), [ne, $e] = r.useState(
    me.defaultPostprocessing
  ), Re = es[0], [Oe, at] = r.useState(Re.id), [Fe, st] = r.useState(
    Re.defaultParams.title
  ), [qe, Be] = r.useState(
    Re.defaultParams.subtitle
  ), [ot, ke] = r.useState(Re.defaultParams.bpm), [rt, We] = r.useState(
    Re.defaultParams.accentColor
  ), De = Ka[0], [ye, Ce] = r.useState(De.id), [g, se] = r.useState(
    De.defaultScene.title
  ), [je, _e] = r.useState(
    De.defaultScene.subtitle
  ), [Ze, ue] = r.useState(
    De.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Pe, pe] = r.useState(
    De.defaultScene.accentColor
  ), nt = (m) => {
    Ce(m);
    const D = fa(m);
    se(D.defaultScene.title), _e(D.defaultScene.subtitle), ue(
      D.defaultScene.equations[0] ?? D.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), pe(D.defaultScene.accentColor);
  }, Ge = (m) => {
    Ye(m);
    const D = xa(m);
    Se(D.defaultScene.headline), tt(D.defaultScene.subtitle), K(D.defaultScene.accentColor), we(D.defaultScene.cameraOrbitDeg), $e(D.defaultPostprocessing);
  }, lt = (m) => {
    at(m);
    const D = Is(m);
    st(D.defaultParams.title), Be(D.defaultParams.subtitle), ke(D.defaultParams.bpm), We(D.defaultParams.accentColor);
  }, dt = (m) => {
    Z(m);
    const D = Ss(m);
    Q(D.defaultParams.title), ge(D.defaultParams.subtitle), be(D.defaultParams.kpiValue), Ne(D.defaultParams.accentColor);
  }, Qe = c?.nodes.find((m) => m.kind === "color_grade"), et = c?.nodes.find((m) => m.kind === "lut_3d"), Xe = Qe && Qe.kind === "color_grade" ? Qe.params : on, St = va(h), it = n.audioMixSpec, mt = it && it.targetLufs <= -15 ? -16 : -14, bt = it?.ducking.enabled ?? !0, Nt = it?.ducking.attenuationDb ?? -8, N = n.tracks.find((m) => m.kind === "subtitle"), X = N?.clips[0] ?? null, de = X?.subtitleCues[0] ?? null, ie = (m) => {
    !c || !Qe || Qe.kind !== "color_grade" || u(c.id, Qe.id, {
      ...Xe,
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
            onClick: v,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: s ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: a === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: a === "zh-CN" ? i > 0 ? `已绑定 ${i} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : i > 0 ? `${i} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              t,
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "曝光" : "Exposure",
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
                      onChange: (m) => ie({ exposure: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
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
                      onChange: (m) => ie({ contrast: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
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
                      onChange: (m) => ie({ saturation: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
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
                      onChange: (m) => ie({ temperature: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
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
                      onChange: (m) => {
                        const D = Number(m.target.value);
                        ie({ lift: [D, D, D] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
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
                      onChange: (m) => {
                        const D = Number(m.target.value);
                        ie({ gamma: [D, D, D] });
                      }
                    }
                  )
                ] }),
                et && et.kind === "lut_3d" && c && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: et.params.lutId ?? "__none__",
                        onChange: (m) => p(
                          c.id,
                          et.id,
                          m.target.value === "__none__" ? null : m.target.value,
                          et.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          St.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.title }, m.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(et.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: et.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (m) => p(
                          c.id,
                          et.id,
                          et.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${mt === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-14, bt, Nt),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${mt === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-16, bt, Nt),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: bt,
                      onChange: (m) => f(
                        mt,
                        m.target.checked,
                        Nt
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Nt,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: x,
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
                            className: `btn btn-secondary btn-compact ${k === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => q("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${k === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => q("out"),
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
                            value: ae,
                            onChange: (m) => G(
                              m.target.value
                            ),
                            children: rn.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.presetId, children: a === "zh-CN" ? `${m.displayNameZh} (${m.presetId})` : m.displayNameEn }, m.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          V.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: V,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (m) => P(Number(m.target.value))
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
                            disabled: !o,
                            onClick: () => {
                              o && w?.(o.id, k, {
                                id: `tr_${o.id}_${k}`,
                                presetId: ae,
                                durationSec: V,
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
                            disabled: !o || !(k === "in" ? o.transitionIn : o.transitionOut),
                            onClick: () => {
                              o && w?.(o.id, k, null);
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
                          children: wa.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${J === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${m.id}`,
                              onClick: () => dt(m.id),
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
                            value: ce,
                            onChange: (m) => Q(m.target.value)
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
                            value: le,
                            onChange: (m) => ge(m.target.value)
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
                              value: S,
                              onChange: (m) => be(Math.max(0, Number(m.target.value) || 0))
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
                              value: F,
                              onChange: (m) => Ne(m.target.value)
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
                            disabled: !o,
                            onClick: () => {
                              o && O?.(o.id, J, {
                                title: ce.trim() || "ORCA VIDEO STUDIO",
                                subtitle: le,
                                kpiValue: S,
                                accentColor: F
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
                            disabled: !o || !o.metadata?.commercialMotion,
                            onClick: () => {
                              o && H?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Qa.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Le === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${m.id}`,
                              onClick: () => Ge(m.id),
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
                                value: Je,
                                onChange: (m) => Se(m.target.value)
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
                                  value: Ve,
                                  onChange: (m) => tt(m.target.value)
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
                                  value: Ae,
                                  onChange: (m) => K(m.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              fe,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: fe,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (m) => we(Number(m.target.value))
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
                                  checked: ne.bloom.enabled,
                                  onChange: (m) => $e((D) => ({
                                    ...D,
                                    bloom: { ...D.bloom, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                ne.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ne.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: ne.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (m) => $e((D) => ({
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
                                  checked: ne.glitch.enabled,
                                  onChange: (m) => $e((D) => ({
                                    ...D,
                                    glitch: { ...D.glitch, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(ne.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            ne.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ne.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (m) => $e((D) => ({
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
                                  checked: ne.noise.enabled,
                                  onChange: (m) => $e((D) => ({
                                    ...D,
                                    noise: { ...D.noise, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(ne.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            ne.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: ne.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (m) => $e((D) => ({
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
                                  checked: ne.depthOfField.enabled,
                                  onChange: (m) => $e((D) => ({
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
                                ne.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            ne.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: ne.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (m) => $e((D) => ({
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
                                  checked: ne.vignette.enabled,
                                  onChange: (m) => $e((D) => ({
                                    ...D,
                                    vignette: { ...D.vignette, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(ne.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            ne.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ne.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (m) => $e((D) => ({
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
                                  checked: ne.godRays.enabled,
                                  onChange: (m) => $e((D) => ({
                                    ...D,
                                    godRays: { ...D.godRays, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                ne.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ne.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: ne.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (m) => $e((D) => ({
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
                                disabled: !o,
                                onClick: () => {
                                  if (!o) return;
                                  const m = xa(Le);
                                  z?.(o.id, {
                                    ...m.defaultScene,
                                    presetId: Le,
                                    headline: Je.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ve,
                                    accentColor: Ae,
                                    cameraOrbitDeg: fe,
                                    postprocessing: ne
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
                                disabled: !o || !o.motion3D,
                                onClick: () => {
                                  o && Y?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: es.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Oe === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${m.id}`,
                              onClick: () => lt(m.id),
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
                                value: Fe,
                                onChange: (m) => st(m.target.value)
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
                                  value: ot,
                                  onChange: (m) => ke(Math.max(40, Math.min(240, Number(m.target.value) || 120)))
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
                                  value: rt,
                                  onChange: (m) => We(m.target.value)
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
                                disabled: !o,
                                onClick: () => {
                                  o && E?.(o.id, Oe, {
                                    title: Fe.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: qe,
                                    bpm: ot,
                                    accentColor: rt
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
                                disabled: !o || !o.metadata?.programmaticMotion,
                                onClick: () => {
                                  o && W?.(o.id);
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
                              className: `aio-manim-readiness-badge ${$?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": $?.healthy ? "true" : "false",
                              title: $?.healthy ? `Manim ${$.version ?? ""} (${$.binaryPath ?? "manim"})` : $?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: $?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ka.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ye === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${m.id}`,
                              onClick: () => nt(m.id),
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
                                value: g,
                                onChange: (m) => se(m.target.value)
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
                                  value: Ze,
                                  onChange: (m) => ue(m.target.value)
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
                                  value: Pe,
                                  onChange: (m) => pe(m.target.value)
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
                                disabled: !o,
                                onClick: () => {
                                  if (!o) return;
                                  const m = fa(ye), D = Ze.trim(), ct = D ? [D, ...m.defaultScene.equations.slice(1)] : [...m.defaultScene.equations];
                                  R?.(o.id, {
                                    ...m.defaultScene,
                                    templateId: ye,
                                    title: g.trim() || m.defaultScene.title,
                                    subtitle: je,
                                    equations: ct,
                                    accentColor: Pe,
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
                                disabled: !o || !o.mathExplainer,
                                onClick: () => {
                                  o && A?.(o.id);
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
                          value: U,
                          onChange: (m) => _(m.target.value),
                          children: os.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.name }, m.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && j(o.id, U);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    N && X && de && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: de.text,
                          onChange: (m) => ee(N.id, X.id, {
                            ...de,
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
const _i = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function uo({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: i,
  orcaConnection: n,
  discoveredBots: o,
  boundProjectPath: c,
  probing: h,
  onClose: v,
  onRecheckHost: u,
  onOpenOrcaApp: p,
  onImportTeam: f,
  onBindAndWatchProject: x,
  onCopyText: j
}) {
  const [w, O] = r.useState(null), [H, z] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const Y = i?.status ?? "not_installed", E = i?.installPluginCommand ?? ln, W = c ?? n?.boundProjectPath ?? null, $ = n?.liveSyncPhase ?? (W ? "watching" : "unbound"), R = o.filter((k) => k.origin === "orca_real_bot"), A = R.filter((k) => k.signals.explicitProjectBinding || k.linkState === "linked_ready"), ee = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void p().then(O),
      children: "在 Orca 中打开"
    }
  ), U = async () => {
    const k = await j(E);
    O(
      k ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${E}`
    );
  }, _ = async () => {
    let k = W;
    if (k || (k = await x()), !k) return;
    const q = k, ae = dn({
      projectFilePath: q,
      projectName: s,
      userIntentZh: H.trim() || "请四位 Bot 协同优化当前视频工程"
    }), G = await j(ae);
    O(
      G ? `已复制多 Bot 协作指令（已嵌入工程路径：${q}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: i?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: v,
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
                onClick: () => void U(),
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
              onClick: u,
              children: h ? "检测中…" : "安装好后重新检测"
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
                disabled: h,
                onClick: u,
                children: h ? "检测中…" : "重新检测"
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
                onClick: () => void U(),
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
              onClick: u,
              children: h ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        Y === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: A.length > 0 ? _i[$] ?? $ : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${R.length} 位本机/远端真实 Bot` }),
          A.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: A.map((k) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: k.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: k.isRemoteHost ? `远端 · ${k.hostLabel ?? k.server?.name ?? k.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: k.paused ? "暂停" : k.linkState === "linked_ready" && i?.runtimeReachable ? "在线" : "待命" })
          ] }, k.botId)) }),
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
                value: H,
                onChange: (k) => z(k.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            ee,
            A.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "导入 Orca 团队" }),
            !W && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  x().then((k) => {
                    k && O(`已绑定并开启 Live Sync：${k}`);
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
                onClick: () => void _(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        w && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: w })
      ]
    }
  );
}
const Ti = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, zs = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ei(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), n = i.toUpperCase(), o = i.toLowerCase();
  if (n.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (n.includes("UNTRUSTED_REPO_PATH") || n.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (n.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (n.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (n.includes("AUTH_REQUIRED") || o.includes("not logged into any github hosts") || o.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (n.includes("REMOTE_CONFLICT") || o.includes("non-fast-forward") || o.includes("fetch first") || o.includes("updates were rejected") || o.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (n.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (n.includes("INVALID_BRANCH_NAME"))
    return o.includes("directly from") || o.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (n.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (n.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (n.includes("ETIMEDOUT") || n.includes("ECONNREFUSED") || o.includes("timed out") || o.includes("timeout") || o.includes("could not resolve host") || o.includes("failed to connect") || o.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (n.includes("GH_COMMAND_FAILED") || n.includes("GIT_COMMAND_FAILED"))
    return o.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const c = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || zs.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function aa(t, a) {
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
function mo({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: i,
  busy: n,
  statusMessage: o,
  onClose: c,
  onBindProject: h,
  onRunAction: v
}) {
  const [u, p] = r.useState(s?.repoFullName ?? ""), [f, x] = r.useState("variant/warm-cut"), [j, w] = r.useState("保存当前剪辑版本"), O = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const $ = s?.repoFullName;
    $ && $ !== O.current && (O.current = $, p((R) => R.trim().length === 0 ? $ : R));
  }, [s?.repoFullName]), !t) return null;
  const H = s?.status ?? "not_connected", z = s?.pendingChangeSummary ?? [], Y = {
    repoSlug: u,
    commitMessage: j,
    branchName: f
  }, E = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, W = o ? zs.test(o) ? Ei(o) : o.replace(/`/g, "") : null;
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Ti[H] ?? H })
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
                h && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: n,
                    onClick: () => void h(),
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
              z.length,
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
                onChange: ($) => p($.target.value)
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
                onChange: ($) => w($.target.value)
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
                value: f,
                onChange: ($) => x($.target.value)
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
              onClick: () => v(
                "init_backup",
                aa("init_backup", Y)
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
              onClick: () => v(
                "connect_repo",
                aa("connect_repo", Y)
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
              onClick: () => v(
                "commit_version",
                aa("commit_version", Y)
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
              onClick: () => v(
                "create_variant_branch",
                aa("create_variant_branch", Y)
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
              onClick: () => v(
                "open_review_pr",
                aa("open_review_pr", Y)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        W && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: W
          }
        )
      ]
    }
  );
}
function po({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: i,
  boundProjectPath: n,
  diagnostics: o,
  statusNote: c,
  onClose: h,
  onOpenProjectFile: v,
  onNewProject: u,
  onSaveProjectFile: p,
  onOpenModelSettings: f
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
              onClick: h,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          u && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: u,
              children: "新建工程"
            }
          ),
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: v,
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
          ),
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                h(), f();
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
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: c })
      ]
    }
  ) : null;
}
const $i = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], Ea = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function ho({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: i = t.exportManifests,
  outputDir: n = ".work/renders",
  overlayAssets: o,
  captureOverlayAssets: c,
  provider: h,
  onClose: v,
  onPlanExport: u,
  hostAdapter: p
}) {
  const [f, x] = r.useState(s), [j, w] = r.useState(!0), [O, H] = r.useState(!0), [z, Y] = r.useState(
    "relative"
  ), [E, W] = r.useState("h264_videotoolbox"), [$, R] = r.useState(!1), [A, ee] = r.useState("mp4"), [U, _] = r.useState(null), [k, q] = r.useState(!1), [ae, G] = r.useState(!1), [V, P] = r.useState(""), [J, Z] = r.useState(), ce = r.useRef(), Q = f === "local-render", le = !!p?.runLocalFfmpegExport, ge = Q ? p?.runLocalFfmpegExport : void 0, S = E === "prores_ks" ? "mov" : A, be = r.useMemo(() => ({
    videoCodec: E,
    container: S,
    audioCodec: E === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${S}`
  }), [S, t.revision, E]), F = E === "prores_ks" && $, Ne = r.useMemo(
    () => pa(t, f, {
      otio: { includeTakeCandidates: j },
      fcpxml: { includeSubtitles: O, mediaPathMode: z },
      localRender: be,
      alphaMode: F ? "straight" : "none",
      outputDir: n,
      overlayAssets: o,
      provider: h
    }),
    [
      t,
      f,
      j,
      O,
      z,
      be,
      F,
      n,
      o,
      h
    ]
  ), [me, Le] = r.useState(
    null
  ), [Ye, Je] = r.useState(!1);
  r.useEffect(() => {
    if (!a || ge || f !== "local-render" || !c || o) {
      Le(null), Je(!1);
      return;
    }
    let K = !1;
    const fe = typeof AbortController < "u" ? new AbortController() : null;
    return Le(null), Je(!0), Fn(t, f, {
      otio: { includeTakeCandidates: j },
      fcpxml: { includeSubtitles: O, mediaPathMode: z },
      localRender: be,
      alphaMode: F ? "straight" : "none",
      outputDir: n,
      captureOverlayAssets: c,
      ...fe ? { signal: fe.signal } : {},
      provider: h
    }).then((we) => {
      K || fe?.signal.aborted || Le(we);
    }).catch(() => {
      K || fe?.signal.aborted || Le(null);
    }).finally(() => {
      K || fe?.signal.aborted || Je(!1);
    }), () => {
      K = !0, fe?.abort();
    };
  }, [
    a,
    t,
    f,
    j,
    O,
    z,
    be,
    ge,
    F,
    n,
    o,
    c,
    h
  ]);
  const Se = me ?? Ne;
  r.useEffect(() => p?.onLocalFfmpegExportProgress?.(({ jobId: K, percent: fe }) => {
    ce.current?.id === K && Number.isFinite(fe) && _((we) => we === null ? null : Math.max(we, Math.min(fe, 100)));
  }), [p]);
  const Ve = async () => {
    if (!(!u || ae)) {
      G(!0), P("");
      try {
        Q ? (await u(f, {
          localRender: be,
          alphaMode: F ? "straight" : "none",
          outputDir: n,
          overlayAssets: o
        }), P("已生成离线导出方案。")) : await u(f);
      } catch {
        P("无法保存导出方案，请重试。");
      } finally {
        G(!1);
      }
    }
  }, tt = () => {
    ce.current && (q(!0), ce.current.abort.abort(), p?.cancelLocalFfmpegExport?.(ce.current.id).catch(() => {
    }));
  }, Ae = async () => {
    if (!ge || ce.current) return;
    const K = crypto.randomUUID(), fe = new AbortController();
    ce.current = { id: K, abort: fe }, _(0), Z(void 0);
    try {
      const we = {
        ...be,
        container: S,
        videoCodec: E,
        outputFileName: be.outputFileName,
        audioCodec: be.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ne = o ?? await c?.(t, we, { outputDir: n, signal: fe.signal });
      fe.signal.throwIfAborted(), Z(await ge({
        jobId: K,
        project: t,
        spec: we,
        overlayAssets: ne,
        alphaMode: F ? "straight" : "none"
      }));
    } catch (we) {
      Z(fe.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: we instanceof Error ? we.message : "导出失败。" });
    } finally {
      ce.current = void 0, _(null), q(!1);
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
                    Ye && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${Se.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: Se.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    v && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: v,
                        disabled: U !== null,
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
                children: En.map((K) => {
                  const fe = K.format === f;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": fe,
                      className: `btn ${fe ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        x(K.format), P("");
                      },
                      disabled: U !== null || ae,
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
                  f === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: j,
                        onChange: (K) => w(K.target.checked)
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
                          checked: O,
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
                          style: Ea,
                          value: z,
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
                  Q && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Ea,
                          value: S,
                          disabled: E === "prores_ks" || U !== null,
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
                          style: Ea,
                          value: E,
                          disabled: U !== null,
                          onChange: (K) => W(
                            K.target.value
                          ),
                          children: $i.map((K) => /* @__PURE__ */ e.jsx("option", { value: K.value, children: K.label }, K.value))
                        }
                      )
                    ] }),
                    E === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: $,
                          disabled: U !== null,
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
              !Q && Se.metrics.map((K) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                K.label,
                ": ",
                K.value
              ] }, K.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                Se.fileName
              ] })
            ] }),
            (Q ? !le : Se.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: Q ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : Se.warnings.map((K, fe) => /* @__PURE__ */ e.jsx("div", { children: K }, fe))
              }
            ),
            Se.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: Q ? "导出参数无效，请检查项目和所选格式。" : Se.validationIssues.map((K, fe) => /* @__PURE__ */ e.jsx("div", { children: K }, fe))
              }
            ),
            !Q && /* @__PURE__ */ e.jsx(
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
                children: Se.content
              }
            ),
            ge && U !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: U, max: 100 }),
              " ",
              U,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: k, onClick: tt, children: k ? "正在取消…" : "取消导出" })
            ] }),
            ge && J && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: J.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
              p?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                p?.revealExportedFile?.(J.outputPath).catch((K) => {
                  Z({ ok: !1, code: "REVEAL_FAILED", message: K instanceof Error ? K.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: V ? /* @__PURE__ */ e.jsx("span", { role: "status", children: V }) : Q ? le ? "桌面端视频导出" : "离线导出方案" : `${Se.title} (${Se.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: ge ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Se.validationValid || U !== null,
                      onClick: () => void Ae(),
                      children: [
                        "导出 ",
                        S.toUpperCase()
                      ]
                    }
                  ) : u && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Se.validationValid || ae || Ye,
                      onClick: () => void Ve(),
                      children: Q ? "生成离线导出方案" : `生成 ${f.toUpperCase()} 导出方案`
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
const Aa = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, vs = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Ls(t, a) {
  const s = a && Object.hasOwn(vs, a) ? vs[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const Fi = [void 0, "video", "image", "audio", "3d"], ua = { limit: 5, includePricing: !0 }, Di = Object.entries(cn).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function Bs({ endpointId: t }) {
  const a = Oa(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Di }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        un,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Ri(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((o) => o !== s),
      customFalEndpoints: t.customFalEndpoints.filter((o) => o.modelId !== s)
    };
  const i = ks.some((o) => o.modelId === s) || t.customFalEndpoints.some((o) => o.modelId === s), n = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: mn(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: i ? t.customFalEndpoints : [...t.customFalEndpoints, n]
  };
}
function Ai({ search: t, modelPool: a, updateModelPool: s }) {
  const [i, n] = r.useState(""), [o, c] = r.useState(ua), [h, v] = r.useState(() => ({
    result: ka(ua),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: u } = h, [p, f] = r.useState(!1);
  return r.useEffect(() => {
    let x = !0;
    const j = t ?? ka;
    return f(!0), Promise.resolve().then(() => j(o)).catch(() => ka(o)).then((w) => {
      x && (v((O) => {
        const H = !!o.cursor && O.result.source === w.source, z = new Set(H ? O.visitedCursors : []);
        o.cursor && z.add(o.cursor);
        const Y = new Map(H ? O.result.models.map((W) => [W.endpointId, W]) : []);
        for (const W of w.models.slice(0, o.limit ?? 10)) Y.set(W.endpointId, W);
        const E = w.hasMore && w.nextCursor && !z.has(w.nextCursor) ? w.nextCursor : null;
        return {
          result: { ...w, models: [...Y.values()], nextCursor: E, hasMore: E !== null },
          visitedCursors: z
        };
      }), f(!1));
    }), () => {
      x = !1;
    };
  }, [o, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (x) => {
      x.preventDefault(), c({ ...ua, q: i.trim(), modality: o.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Fi.map((x) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${o.modality === x ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": o.modality === x,
          onClick: () => c({ ...ua, q: i.trim(), modality: x }),
          children: x ? Aa[x] : "全部"
        },
        x ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: i,
          onChange: (x) => n(x.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: p ? "正在搜索…" : u.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      u.models.map((x) => {
        const j = a.enabledModelIds.includes(x.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${x.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: x.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: x.endpointId, children: x.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Aa[x.modality] }),
            x.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: x.licenseType }),
            !Oa(x.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ls(x.unitPriceUsd, x.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Bs, { endpointId: x.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(Ri(a, x)),
              children: j ? "移出" : "加入并启用"
            }
          )
        ] }) }, x.endpointId);
      }),
      !p && u.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    u.hasMore && u.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: p,
        onClick: () => c({ ...o, cursor: u.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Oi(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Pi({ probe: t, copyText: a }) {
  const [s, i] = r.useState(0), [n, o] = r.useState(), [c, h] = r.useState();
  r.useEffect(() => {
    if (!t) return;
    let u = !0;
    return o(void 0), Promise.resolve().then(() => t()).then(
      (p) => {
        u && o(p.engines);
      },
      () => {
        u && o(null);
      }
    ), () => {
      u = !1;
    };
  }, [t, s]), r.useEffect(() => {
    if (!c) return;
    const u = setTimeout(() => h(void 0), 2e3);
    return () => clearTimeout(u);
  }, [c]);
  const v = async (u) => {
    let p = !1;
    try {
      a ? p = await a(u) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(u), p = !0);
    } catch {
    }
    h({ copied: p });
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
    pn.map((u) => {
      const p = t ? n?.find(({ engineId: f }) => f === u.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: u.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: u.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${p?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: p ? Oi(p) : n === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void v(u.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, u.engineId);
    }),
    !n?.some(({ ready: u }) => u) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: hn }),
    c && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${c.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: c.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const zi = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], $a = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, Fa = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Li(t) {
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
function bo({
  open: t,
  locale: a,
  modelPoolConfig: s = ws,
  budgetGuard: i = js,
  costLedger: n = [],
  cycleSpentUsd: o,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: h,
  initialEncryptionAvailable: v = !1,
  onClose: u,
  onUpdateModelPool: p,
  onUpdateBudgetGuard: f,
  onListVaultSecrets: x,
  onSearchFalModels: j,
  onProbeExternalCodeVideoEngines: w,
  onCopyText: O,
  onUpsertVaultSecret: H,
  onDeleteVaultSecret: z,
  onVerifyVaultSecret: Y
}) {
  const [E, W] = r.useState("fal"), [$, R] = r.useState(h ?? []), [A, ee] = r.useState(
    v
  ), [U, _] = r.useState(""), [k, q] = r.useState(!1), [ae, G] = r.useState(null), V = !!(x && H), P = V && A, [J, Z] = r.useState(!1), [ce, Q] = r.useState(""), [le, ge] = r.useState(""), [S, be] = r.useState(
    "video"
  ), [F, Ne] = r.useState("0.28"), [me, Le] = r.useState(
    null
  ), [Ye, Je] = r.useState(
    i.runCostCapUsd.toFixed(2)
  ), [Se, Ve] = r.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [tt, Ae] = r.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [K, fe] = r.useState(
    i.cyclePeriod
  ), [we, ne] = r.useState(null);
  r.useEffect(() => {
    Je(i.runCostCapUsd.toFixed(2)), Ve(i.projectCostCapUsd.toFixed(2)), Ae(i.cycleCostCapUsd.toFixed(2)), fe(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !x) return;
    let g = !0;
    return x().then((se) => {
      g && (ee(se.encryptionAvailable), R(se.records));
    }).catch(() => {
    }), () => {
      g = !1;
    };
  }, [t, x]);
  const $e = r.useMemo(
    () => Cs(
      s.customFalEndpoints,
      ks
    ),
    [s.customFalEndpoints]
  ), Re = r.useMemo(
    () => ys(n),
    [n]
  ), Oe = Math.max(o ?? 0, Re), at = r.useMemo(
    () => bn({
      budgetGuard: i,
      runSpentUsd: c,
      projectSpentUsd: Re,
      cycleSpentUsd: Oe
    }),
    [i, c, Re, Oe]
  );
  if (!t) return null;
  const Fe = $.find((g) => g.providerId === E) ?? null, st = async () => {
    if (!x) return;
    const g = await x();
    ee(g.encryptionAvailable), R(g.records);
  }, qe = async () => {
    if (!P || !H) return;
    const g = U.trim();
    if (!g) {
      G("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    q(!0), G(null);
    try {
      const se = await H({
        providerId: E,
        rawApiKey: g
      });
      _(""), G(se.messageZh), se.ok && se.record ? R((je) => [
        ...je.filter((_e) => _e.providerId !== se.record.providerId),
        se.record
      ]) : await st();
    } finally {
      q(!1);
    }
  }, Be = async () => {
    if (!Y) {
      G("当前预览环境未连接连通性测试通道。");
      return;
    }
    q(!0), G(null);
    try {
      const g = await Y(E);
      G(g.messageZh), g.record ? R((se) => [
        ...se.filter((je) => je.providerId !== g.record.providerId),
        g.record
      ]) : await st();
    } finally {
      q(!1);
    }
  }, ot = async () => {
    if (z) {
      q(!0), G(null);
      try {
        await z(E), R(
          (g) => g.filter((se) => se.providerId !== E)
        ), _(""), G(`已清除 ${E} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        q(!1);
      }
    }
  }, ke = (g) => {
    const je = s.enabledModelIds.includes(g) ? s.enabledModelIds.filter((_e) => _e !== g) : [...s.enabledModelIds, g];
    p({ enabledModelIds: je });
  }, rt = () => {
    Le(null);
    const g = ce.trim().toLowerCase();
    if (!fn(g)) {
      Le(
        `端点 ID 格式需为 ${Fa}。`
      );
      return;
    }
    const se = Number(F);
    if (!Number.isFinite(se) || se < 0 || se > 100) {
      Le("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const je = xn.parse({
      modelId: g,
      displayName: le.trim() || `自定义 · ${g}`,
      modality: S,
      isCustomEndpoint: !0,
      supportsImageToVideo: S === "video",
      estimatedUnitCostUsd: se,
      typicalLatencySec: S === "video" ? 30 : 6,
      strengthTags: S === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), _e = [
      ...s.customFalEndpoints.filter(
        (ue) => ue.modelId !== je.modelId
      ),
      je
    ], Ze = s.enabledModelIds.includes(je.modelId) ? s.enabledModelIds : [...s.enabledModelIds, je.modelId];
    p({
      customFalEndpoints: _e,
      enabledModelIds: Ze
    }), Q(""), ge(""), Z(!1);
  }, We = (g) => {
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
  }, De = () => {
    const g = Number(Ye), se = Number(Se), je = Number(tt), _e = vn.safeParse({
      ...i,
      runCostCapUsd: g,
      projectCostCapUsd: se,
      cycleCostCapUsd: je,
      cyclePeriod: K,
      autoFallbackToAskOnCap: !0
    });
    if (!_e.success) {
      ne({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    f(_e.data), ne({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${_e.data.runCostCapUsd.toFixed(2)} / 工程 $${_e.data.projectCostCapUsd.toFixed(2)} / ${$a[_e.data.cyclePeriod]} $${_e.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, ye = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ce = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: at.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: at.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${$a[at.cyclePeriod]}）`,
      usage: at.cycle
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
                      children: V ? A ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                V && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: zi.map((g) => {
                    const se = $.find((je) => je.providerId === g.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": E === g.id,
                        "data-testid": `vault-provider-tab-${g.id}`,
                        className: `ovs-provider-tab ${E === g.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          W(g.id), _(""), G(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: g.labelZh }),
                          se && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      g.id
                    );
                  }) }),
                  Fe ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${Fe.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: Fe.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Fe.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const g = Li(
                            Fe.verifyStatus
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
                        value: U,
                        disabled: !P || k,
                        onChange: (g) => _(g.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !P || k,
                        onClick: () => void qe(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !Y || k,
                        onClick: () => void Be(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !z || k || !Fe,
                        onClick: () => void ot(),
                        children: "清除"
                      }
                    )
                  ] }),
                  ae && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: ae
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
                          className: `ovs-mode-pill ${ye === g.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => We(g.id),
                          children: g.label
                        },
                        g.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: $e.map((g) => {
                  const se = Oa(g.modelId), je = s.enabledModelIds.includes(
                    g.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${je ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${g.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: je,
                            onChange: () => ke(g.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: g.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              Aa[g.modality],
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
                            !se && /* @__PURE__ */ e.jsxs("span", { children: [
                              Ls(
                                g.unitPriceUsd ?? g.estimatedUnitCostUsd ?? void 0,
                                g.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              g.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(Bs, { endpointId: g.modelId })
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
                      "aria-label": `添加自定义模型：${Fa}`,
                      onClick: () => {
                        Z((g) => !g), Le(null);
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
                J && /* @__PURE__ */ e.jsxs(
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
                          placeholder: Fa,
                          value: ce,
                          onChange: (g) => Q(g.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: le,
                          onChange: (g) => ge(g.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: S,
                          onChange: (g) => be(g.target.value),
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
                          value: F,
                          onChange: (g) => Ne(g.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: rt,
                          children: "确认添加"
                        }
                      ),
                      me && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: me })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Ai,
            {
              search: j,
              modelPool: s,
              updateModelPool: p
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
                          className: `ovs-mode-pill ${K === g ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => fe(g),
                          children: $a[g]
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
                        value: Ye,
                        onChange: (g) => Je(g.target.value)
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
                        value: Se,
                        onChange: (g) => Ve(g.target.value)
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
                        value: tt,
                        onChange: (g) => Ae(g.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: De,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                we && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: we.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: we.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ce.map(({ key: g, labelZh: se, usage: je }) => {
                  const _e = Math.min(100, Math.round(je.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${g}`,
                      "data-tone": je.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: se }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            je.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            je.capUsd.toFixed(2),
                            " · 剩余 $",
                            je.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${je.tone}`,
                            style: { width: `${_e}%` }
                          }
                        ) })
                      ]
                    },
                    g
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(Pi, { probe: w, copyText: O })
        ] })
      ] })
    }
  );
}
function fo({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: i,
  probeDurationMs: n,
  refreshing: o = !1,
  statusMessage: c = null,
  statusTone: h = "info",
  handoffPromptText: v = null,
  autoExpandPrompt: u = !1,
  onClose: p,
  onRefresh: f,
  onAuthorizeBot: x,
  onSetDefaultLead: j,
  onProposeNewBot: w,
  onCopyPrompt: O
}) {
  const [H, z] = r.useState(!1), [Y, E] = r.useState(!1), [W, $] = r.useState(u), [R, A] = r.useState(u);
  u && !R ? (A(!0), $(!0)) : !u && R && A(!1);
  const [ee, U] = r.useState("idle"), [_, k] = r.useState("VideoDirectorBot"), [q, ae] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    U("idle");
  }, [v]), !t) return null;
  const G = Array.isArray(s) ? s : [], V = G.filter((S) => S.origin === "orca_real_bot"), P = V.filter(
    (S) => S.linkState === "linked_ready" || S.linkState === "needs_mcp_setup"
  ), J = V.filter(
    (S) => S.linkState === "capable_unbound"
  ), Z = V.filter(
    (S) => S.linkState === "unrelated_hidden"
  ), ce = G.filter(
    (S) => S.origin === "builtin_local_perspective"
  ), Q = (S) => {
    S.preventDefault();
    const be = _.trim(), F = q.trim();
    !be || !F || (U("idle"), w(be, F));
  }, le = async () => {
    if (!v || !O) return;
    let S = !1;
    try {
      S = !!await O(v);
    } catch {
      S = !1;
    }
    S ? U("copied") : (U("failed"), $(!0));
  }, ge = (S) => {
    const be = S.hostLabel ?? (S.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${S.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${S.botId}`,
        children: be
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
                disabled: o,
                onClick: f,
                children: o ? "刷新中…" : "刷新发现"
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
            className: `aio-hub-banner aio-hub-banner-${h}`,
            role: h === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": h,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              v && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": W,
                    onClick: () => $((S) => !S),
                    children: W ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                W && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: v
                    }
                  ),
                  O && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: ee === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": ee,
                      onClick: () => {
                        le();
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
                P.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ce.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: P.map((S) => {
                  const be = S.botId === i, F = S.linkState === "linked_ready" && !S.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${S.botId}`,
                      "data-link-state": S.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${F ? "dot-ok" : S.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                              ge(S),
                              be && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              S.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          S.linkState === "linked_ready" && !be && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${S.botId}`,
                              onClick: () => j(S.botId),
                              children: "设为默认"
                            }
                          ),
                          S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${S.botId}`,
                              onClick: () => x(S.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${S.botId}`,
                              onClick: () => x(S.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    S.botId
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
                J.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: J.map((S) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${S.botId}`,
                    "data-link-state": S.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                            ge(S),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: S.signals.hasVideoStudioMcp ? "视频工具已就绪" : S.signals.installedOvsSkills.length > 0 ? `含 ${S.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${S.botId}`,
                          onClick: () => x(
                            S.botId,
                            "bind",
                            !S.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  S.botId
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
                    onClick: () => z((S) => !S),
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
                    children: Z.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Z.map((S) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${S.botId}`,
                        "data-link-state": S.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                                ge(S),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${S.botId}`,
                              onClick: () => x(S.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      S.botId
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
            onSubmit: Q,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: _,
                    onChange: (S) => k(S.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: q,
                    onChange: (S) => ae(S.target.value)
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
const Bi = Object.freeze([]), gs = Object.freeze({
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
    label: "已绑定 · 视频工具可选",
    cls: "ovs-prov-state-missing-mcp"
  },
  ready_linked: { label: "已创建并绑定", cls: "ovs-prov-state-ready" },
  declined_or_failed: {
    label: "未完成创建",
    cls: "ovs-prov-state-declined"
  }
});
function Hi(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function Wi(t) {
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
function Rt(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const i = new Set(a), n = t.filter((o) => i.has(o.botId));
  return n.find((o) => o.hasVideoStudioMcp)?.botId ?? n[0]?.botId ?? a[0] ?? "";
}
function ma(t) {
  return t.filter((a) => !a.isRemoteHost && Hi(a)).map((a) => a.botId);
}
function xo({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: i,
  existingGroups: n,
  discoveredBots: o = Bi,
  loadingGroups: c = !1,
  busy: h = !1,
  provisioningResult: v = null,
  statusMessage: u = null,
  statusTone: p = "info",
  errorMessage: f = null,
  autoExpandPrompt: x = !1,
  onClose: j,
  onRefreshGroups: w,
  onImportGroup: O,
  onProvisionTemplate: H,
  onRefreshTemplateStatus: z,
  onCopyGuidedSetup: Y
}) {
  const E = r.useMemo(
    () => n.filter((b) => b.groupKind !== "custom_bots"),
    [n]
  ), W = r.useMemo(() => {
    const b = /* @__PURE__ */ new Map();
    for (const y of o)
      y.origin === "orca_real_bot" && !b.has(y.botId) && b.set(y.botId, Wi(y));
    for (const y of n)
      for (const B of y.members)
        b.has(B.botId) || b.set(B.botId, B);
    return Array.from(b.values());
  }, [o, n]), $ = E.length > 0, R = E.find((b) => b.isVideoStudioCapable !== !1) ?? E[0] ?? null, [A, ee] = r.useState(a), [U, _] = r.useState(
    () => $ ? "orca-group" : "custom-bots"
  ), [k, q] = r.useState(!1), [ae, G] = r.useState("all"), [V, P] = r.useState(
    () => R?.groupId ?? ""
  ), [J, Z] = r.useState(
    () => $ && R ? R.members.map((b) => b.botId) : ma(W)
  ), [ce, Q] = r.useState(() => {
    const b = $ && R ? R.members.map((B) => B.botId) : ma(W), y = $ && R ? R.members : W;
    return Rt(y, b, "");
  }), [le, ge] = r.useState(!1), [S, be] = r.useState(""), [F, Ne] = r.useState("ai-ad-4bot-crew"), me = r.useMemo(
    () => da.find(
      (b) => b.templateId === F
    ) ?? da[0],
    [F]
  ), [Le, Ye] = r.useState(
    me.defaultGroupName
  ), [Je, Se] = r.useState(""), [Ve, tt] = r.useState(
    () => me.members.map((b) => b.roleKey)
  ), [Ae, K] = r.useState(
    () => Object.fromEntries(
      me.members.map((b) => [b.roleKey, b.defaultName])
    )
  ), [fe, we] = r.useState(
    () => me.members.find((b) => b.isDefaultLead)?.roleKey ?? me.members[0].roleKey
  ), [ne, $e] = r.useState(!1), [Re, Oe] = r.useState(x), [at, Fe] = r.useState(x);
  x && !at ? (Fe(!0), Oe(!0)) : !x && at && Fe(!1);
  const [st, qe] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (ee(a), q(!1));
  }, [t, a]);
  const Be = r.useMemo(() => {
    const b = E.map((B) => `${B.groupId}:${B.members.map((Ie) => Ie.botId).join(",")}`).join("|"), y = W.map((B) => B.botId).join(",");
    return `${b}::${y}`;
  }, [E, W]);
  r.useEffect(() => {
    if (!k) {
      const b = E.length > 0 ? "orca-group" : "custom-bots";
      if (_(b), b === "orca-group") {
        const y = E.find((B) => B.groupId === V) ?? E.find((B) => B.isVideoStudioCapable !== !1) ?? E[0];
        if (y) {
          P(y.groupId);
          const B = y.members.map((Ie) => Ie.botId);
          Z(B), Q(
            (Ie) => Rt(y.members, B, Ie)
          );
        }
      } else {
        const y = ma(W);
        Z(y), Q(
          (B) => Rt(W, y, B)
        );
      }
    }
  }, [Be, k]);
  const ot = (b) => {
    const y = da.find(
      (B) => B.templateId === b
    );
    y && (Ne(y.templateId), Ye(y.defaultGroupName), tt(y.members.map((B) => B.roleKey)), K(
      Object.fromEntries(y.members.map((B) => [B.roleKey, B.defaultName]))
    ), we(
      y.members.find((B) => B.isDefaultLead)?.roleKey ?? y.members[0].roleKey
    ), qe("idle"));
  }, ke = (b) => {
    tt((y) => {
      if (y.includes(b)) {
        if (y.length <= 1) return y;
        const B = y.filter((Ie) => Ie !== b);
        return fe === b && B[0] && we(B[0]), B;
      }
      return [...y, b];
    });
  };
  if (!t) return null;
  const rt = E.filter(
    (b) => b.isVideoStudioCapable !== !1
  ), We = E.filter(
    (b) => b.isVideoStudioCapable === !1
  ), De = S.trim().toLowerCase(), ye = De ? We.map((b) => ({
    ...b,
    members: b.members.filter(
      (y) => y.displayName.toLowerCase().includes(De) || y.specialtySummary.toLowerCase().includes(De)
    )
  })).filter(
    (b) => b.name.toLowerCase().includes(De) || b.members.length > 0
  ) : We, Ce = rt.length > 0 ? le ? [...rt, ...ye] : rt : le ? ye : [], g = Ce.find((b) => b.groupId === V) ?? Ce[0] ?? null, se = (b) => {
    if (q(!0), _(b), b === "custom-bots") {
      const y = ma(W);
      Z(y), Q(Rt(W, y, ""));
    } else if (g) {
      const y = g.members.map((B) => B.botId);
      Z(y), Q(Rt(g.members, y, ""));
    }
  }, je = (b) => {
    P(b.groupId);
    const y = b.members.map((B) => B.botId);
    Z(y), Q(Rt(b.members, y, ""));
  }, _e = U === "orca-group" ? g?.members ?? [] : W, Ze = U === "custom-bots" && ae === "local" ? W.filter((b) => !b.isRemoteHost) : _e, ue = new Set(J), Pe = _e.filter(
    (b) => ue.has(b.botId)
  ), pe = Pe.length, nt = _e.length, Ge = _e.some((b) => !b.isRemoteHost), lt = _e.some((b) => b.isRemoteHost === !0), dt = Ge && lt, Qe = (b) => {
    Z((y) => {
      const B = y.includes(b), Ie = B ? y.filter((vt) => vt !== b) : [...y, b];
      return B && ce === b ? Q(Rt(_e, Ie, "")) : !B && !ce && Q(b), Ie;
    });
  }, et = (b) => {
    Z((y) => y.includes(b) ? y : [...y, b]), Q(b);
  }, Xe = () => {
    const b = Ze.map((y) => y.botId);
    Z((y) => {
      const B = Array.from(/* @__PURE__ */ new Set([...y, ...b]));
      return Q(
        (Ie) => Rt(_e, B, Ie)
      ), B;
    });
  }, St = () => {
    Z([]), Q("");
  }, it = () => {
    const b = _e.filter((y) => !y.isRemoteHost).map((y) => y.botId);
    Z(b), Q(
      (y) => Rt(_e, b, y)
    );
  }, mt = () => {
    if (pe === 0) return;
    const b = Pe.map((B) => B.botId), y = ce && b.includes(ce) ? ce : b[0] ?? null;
    if (U === "orca-group" && g) {
      O({
        groupId: g.groupId,
        groupName: g.name,
        memberBotIds: b,
        defaultResponderBotId: y
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: b,
      defaultResponderBotId: y
    });
  }, bt = () => {
    const b = {};
    for (const B of Ve) {
      const Ie = (Ae[B] ?? "").trim();
      Ie && (b[B] = Ie);
    }
    const y = Je.trim();
    qe("idle"), H({
      templateId: me.templateId,
      groupName: Le.trim() || me.defaultGroupName,
      selectedRoleKeys: [...Ve],
      memberNameOverrides: b,
      defaultLeadRoleKey: fe,
      ...y ? { worktreeSelector: y } : {}
    });
  }, Nt = () => {
    const b = me.members.filter((y) => Ve.includes(y.roleKey)).map((y) => ({
      roleKey: y.roleKey,
      requestedName: (Ae[y.roleKey] ?? y.defaultName).trim(),
      isDefaultLead: y.roleKey === fe
    }));
    z({
      templateId: me.templateId,
      groupName: Le.trim() || me.defaultGroupName,
      memberRequests: b
    });
  }, N = v?.botPromptText ?? v?.guidedGroupSetupPayload?.starterPromptZh ?? null, X = async () => {
    if (!N || !Y) return;
    let b = !1;
    try {
      b = !!await Y(N);
    } catch {
      b = !1;
    }
    b ? qe("copied") : (qe("failed"), Oe(!0));
  }, de = v?.memberStatuses ?? [], ie = de.filter(
    (b) => b.state === "ready_linked" || b.state === "created_missing_mcp"
  ).length, m = de.length, D = E.length === 0 && W.length === 0, ct = h ? "正在接入本工程…" : U === "orca-group" && g ? `导入「${g.name}」（${pe} 位成员）` : `接入已选 ${pe} 位 Bot`, ft = (b) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: b }),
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
                onClick: Xe,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: St,
                children: "清空"
              }
            ),
            dt && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: it,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            pe,
            " / ",
            nt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ze.map((y) => {
          const B = ue.has(y.botId), Ie = B && y.botId === ce, vt = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${B ? "" : "ovs-bot-row-muted"}`,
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
                      checked: B,
                      onChange: () => Qe(y.botId)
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
                          children: vt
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
                    className: `ovs-crown-btn ${Ie ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${y.botId}`,
                    "aria-pressed": Ie,
                    onClick: () => et(y.botId),
                    children: Ie ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            y.botId
          );
        }) }),
        /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "缺少视频工具仍可对话。" })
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
              "aria-selected": A === "import-group",
              className: `ovs-wizard-tab-btn ${A === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": A === "create-template",
              className: `ovs-wizard-tab-btn ${A === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => ee("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        u && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${p}`,
            role: p === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": p,
            children: u
          }
        ),
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: f
          }
        ),
        A === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${U === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": U === "orca-group",
                          onClick: () => se("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${U === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": U === "custom-bots",
                          onClick: () => se("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  U === "orca-group" && We.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    le && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: S,
                        onChange: (b) => be(b.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": le,
                        onClick: () => ge((b) => !b),
                        children: le ? "收起其他项目群组" : `展开其他项目群组 (${We.length})`
                      }
                    )
                  ] }),
                  U === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${ae === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": ae === "local",
                            onClick: () => G("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${ae === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": ae === "all",
                            onClick: () => G("all"),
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
                      onClick: w,
                      children: c ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              D ? /* @__PURE__ */ e.jsxs(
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
              ) : U === "orca-group" ? Ce.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      W.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => se("custom-bots"),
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
                    children: Ce.map((b) => {
                      const y = g?.groupId === b.groupId, B = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${y ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${b.groupId}`,
                          "aria-pressed": y,
                          onClick: () => je(b),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: b.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${b.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${b.groupId}`,
                                    children: B
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  b.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.members.map((Ie) => Ie.displayName).join(" · ") })
                          ]
                        },
                        b.groupId
                      );
                    })
                  }
                ),
                g && ft(`成员勾选：${g.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: h || !g || pe === 0,
                    onClick: mt,
                    children: ct
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ft("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: h || pe === 0,
                    onClick: mt,
                    children: ct
                  }
                ) })
              ] })
            ]
          }
        ),
        A === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: da.map((b) => {
                    const y = b.templateId === me.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${y ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${b.templateId}`,
                        "aria-pressed": y,
                        onClick: () => ot(b.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: b.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              b.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: b.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: b.members.map((B) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: B.isDefaultLead ? `★ ${B.defaultName}` : B.defaultName }, B.roleKey)) })
                        ]
                      },
                      b.templateId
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
                  "aria-expanded": ne,
                  onClick: () => $e((b) => !b),
                  children: ne ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ne && /* @__PURE__ */ e.jsxs(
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
                            onChange: (b) => Ye(b.target.value),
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
                            value: Je,
                            onChange: (b) => Se(b.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: me.members.map((b) => {
                      const y = Ve.includes(b.roleKey), B = b.roleKey === fe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${y ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${b.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${b.roleKey}`,
                                checked: y,
                                onChange: () => ke(b.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${b.roleKey}`,
                                    disabled: !y,
                                    value: Ae[b.roleKey] ?? b.defaultName,
                                    onChange: (Ie) => K((vt) => ({
                                      ...vt,
                                      [b.roleKey]: Ie.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !y,
                                    className: `ovs-crown-btn ${B ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${b.roleKey}`,
                                    onClick: () => we(b.roleKey),
                                    children: B ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.purposeOneLine })
                            ] })
                          ] })
                        },
                        b.roleKey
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
                    disabled: h || Ve.length === 0,
                    onClick: bt,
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
                    onClick: Nt,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              de.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            ie,
                            " / ",
                            m
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: de.map((b) => {
                      const y = gs[b.state] ?? gs.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${b.roleKey}`,
                          "data-approval-state": b.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: b.isDefaultLead ? `★ ${b.displayName}` : b.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${y.cls}`, children: y.label })
                          ]
                        },
                        b.roleKey
                      );
                    }) })
                  ]
                }
              ),
              N && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Re,
                    onClick: () => Oe((b) => !b),
                    children: Re ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Re && /* @__PURE__ */ e.jsxs(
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
                          children: N
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: st === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": st,
                          onClick: () => {
                            X();
                          },
                          children: st === "copied" ? "已重新复制 ✓" : st === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Ui(t) {
  return Kt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function vo({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: i,
  activeExecutionPlan: n,
  conflictSessions: o,
  autoApprovePolicy: c,
  conflictAuditLog: h,
  rolledBackAuditIds: v,
  activeComparePatchId: u,
  activeCompareCandidateId: p,
  onClose: f,
  onAcceptPatch: x,
  onRejectPatch: j,
  onToggleComparePatch: w,
  onSelectNeedsMeOption: O,
  onFreeformNeedsMeReply: H,
  onToggleSplitCompareCandidate: z,
  onToggleAutoApprovePolicy: Y,
  onRollbackConflictAudit: E
}) {
  if (!t) return null;
  const W = new Set(v), $ = [...h].reverse().find((R) => !W.has(R.auditId));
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
              onClick: f,
              children: "×"
            }
          )
        ] }),
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map((R) => {
              const A = R.conflictId ? o.find((ee) => ee.conflictId === R.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                As,
                {
                  locale: a,
                  card: R,
                  activePlan: n,
                  conflictSession: A,
                  autoApprovePolicy: c,
                  conflictAuditLog: h,
                  rolledBackAuditIds: v,
                  activeCompareCandidateId: p,
                  onSelectOption: O,
                  onFreeformReply: H,
                  onToggleSplitComparePatch: z,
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
        s.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((R) => {
          const A = Ui(R.authorBotId), ee = u === R.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${R.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: R.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${R.patchId}`,
                      onClick: () => x(R.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ee ? "aio-btn-active" : ""}`,
                      onClick: () => w(R.patchId),
                      children: ee ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => j(R.patchId),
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
const Vi = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function go({ project: t, clip: a, queueAvailable: s, ready: i, quote: n, run: o, adopt: c, audition: h, openSettings: v, focusPrompt: u }) {
  const [p, f] = r.useState(!1), [x, j] = r.useState([]), [w, O] = r.useState(""), H = r.useRef(null);
  r.useEffect(() => {
    u && H.current?.focus();
  }, [u]);
  const [z, Y] = r.useState(5), [E, W] = r.useState("480p"), [$, R] = r.useState("16:9"), [A, ee] = r.useState(!1), [U, _] = r.useState({}), [k, q] = r.useState(), [ae, G] = r.useState(!1), [V, P] = r.useState(), J = t.modelPoolConfig ?? ws, Z = r.useMemo(() => Cs(J.customFalEndpoints).filter((F) => F.modality === "video" && J.enabledModelIds.includes(F.modelId)), [J]), ce = a?.id ?? "new-shot", Q = r.useMemo(() => {
    const F = x.filter((me) => Z.some((Le) => Le.modelId === me)), Ne = (me) => U[me]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: ce,
      prompt: w.trim(),
      endpointIds: (F.length ? F : Z.slice(0, 1).map((me) => me.modelId)).slice(0, p ? 3 : 1),
      dispatchMode: p ? "multi_model" : "single",
      durationSec: z,
      resolution: E,
      aspectRatio: $,
      audio: A,
      startImageUrl: U.startImageUrl?.trim() || void 0,
      endImageUrl: U.endImageUrl?.trim() || void 0,
      videoUrl: U.videoUrl?.trim() || void 0,
      referenceImageUrls: Ne("referenceImageUrls"),
      referenceVideoUrls: Ne("referenceVideoUrls"),
      referenceAudioUrls: Ne("referenceAudioUrls")
    };
  }, [w, Z, x, p, ce, t.id, z, E, $, A, U]);
  r.useEffect(() => {
    if (!s || !i || !n || !Q.prompt || !Q.endpointIds.length || !Q.durationSec || Q.durationSec < 2 || Q.durationSec > 45) return;
    let F = !0;
    const Ne = setTimeout(() => {
      n(Q).then((me) => {
        F && q({ request: Q, quote: me });
      }).catch(() => {
        F && q({ request: Q, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      F = !1, clearTimeout(Ne);
    };
  }, [s, i, n, Q, t.costLedger, t.budgetGuard]);
  const le = k?.request === Q ? k.quote : void 0, ge = le?.ok ? le.reservedCostUsd : le?.estimatedCostUsd, S = t.tracks.filter((F) => F.kind === "take-candidates").flatMap((F) => F.clips.flatMap((Ne) => Ne.takes.filter((me) => me.mediaRef.metadata?.gatewayProviderId === "fal").map((me) => ({ carrier: Ne, take: me })))), be = async () => {
    if (!(ae || !le?.ok)) {
      G(!0), P(void 0);
      try {
        P(await o({ ...Q, confirmedMaxCostUsd: le.reservedCostUsd }));
      } catch {
        P({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        G(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: H, value: w, maxLength: 4e3, disabled: ae, onChange: (F) => O(F.target.value) })
    ] }),
    s ? i ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: ae, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: p, onChange: (F) => f(F.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: p,
            value: p ? [...Q.endpointIds] : Q.endpointIds[0] ?? "",
            onChange: (F) => j(Array.from(F.target.selectedOptions, (Ne) => Ne.value).slice(0, 3)),
            children: [
              !Z.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              Z.map((F) => /* @__PURE__ */ e.jsx("option", { value: F.modelId, children: F.displayName }, F.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: z, onChange: (F) => Y(Number(F.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: E, onChange: (F) => W(qa.parse(F.target.value)), children: qa.options.map((F) => /* @__PURE__ */ e.jsx("option", { children: F }, F)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: $, onChange: (F) => R(Xa.parse(F.target.value)), children: Xa.options.map((F) => /* @__PURE__ */ e.jsx("option", { children: F }, F)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: A, onChange: (F) => ee(F.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Vi.map(([F, Ne]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          Ne,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: U[F] ?? "",
              placeholder: F.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (me) => _({ ...U, [F]: me.target.value })
            }
          )
        ] }, F))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        ge !== void 0 && `预占 $${ge.toFixed(2)} · `,
        le?.ok ? "预算充足" : le?.messageZh ?? "填写生成参数后显示预算与费用。",
        le?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void be(), disabled: !le?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (ae || V) && /* @__PURE__ */ e.jsx("p", { role: "status", children: ae ? "正在生成并下载候选镜头…" : V?.messageZh }),
    V?.lanes?.filter((F) => !F.ok).map((F) => /* @__PURE__ */ e.jsxs("small", { children: [
      F.endpointId,
      "：",
      F.errorMessage ?? "生成失败"
    ] }, F.endpointId)),
    S.map(({ carrier: F, take: Ne }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: Ne.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => h(F.id, Ne.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => c(Ne.id), children: "采用到主轨 V1" })
    ] }, Ne.id))
  ] });
}
export {
  no as A,
  Tn as B,
  eo as D,
  ho as E,
  go as F,
  mo as G,
  Qi as I,
  io as M,
  uo as O,
  vo as P,
  po as S,
  xo as T,
  os as W,
  Yi as a,
  pa as b,
  ns as c,
  Rn as d,
  Ji as e,
  Xi as f,
  ro as g,
  so as h,
  Rs as i,
  lo as j,
  co as k,
  oo as l,
  bo as m,
  fo as n,
  Ei as o,
  qi as p,
  Ci as q,
  ss as r,
  to as s,
  fs as t,
  ao as u
};
