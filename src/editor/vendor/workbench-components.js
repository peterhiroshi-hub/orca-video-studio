/* Bundled offline from IcestoneTech/video-studio-core@93611277d4d07305616f21168d0ba9135901331e (@ovs/workbench-ui) */
import { a2 as sa, y as bs, E as xs, a3 as qt, k as ht, Q as Ga, I as Xt, a4 as fs, a5 as vs, a6 as gs, a7 as Ns, j as ja, a8 as Tt, a9 as Dt, aa as ka, ab as Ca, ac as ys, ad as qa, ae as js, af as ks, ag as Xa, K as Ke, N as wa, ah as Cs, e as ws, d as Ss, ai as Ms, J as Is, aj as _s, ak as Ts, al as Es, am as xa, an as $s, ao as na, ap as Ya, aq as Fs, ar as Ds, as as Rs, at as Ps, au as As, av as Os, aw as zs, ax as Ut } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Ls, e as Bs, N as Hs, g as ia, a as Sa, r as Ma, W as Ws, p as Us, C as Vs, b as Ja, d as Zs, f as Ks, h as Vt, i as Gs, j as qs, k as Xs, l as Yt, m as Jt, n as Qa, o as oa, M as Ia, P as _a, q as Ta } from "./ovs-engines.js";
const Ys = Ls();
function Qt(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Ys])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function Ea(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Bs(t) };
  } catch (a) {
    return a instanceof Hs ? {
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
function $a() {
  return new Ws();
}
function li(t) {
  return Us(t);
}
function Fa(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = ia(a, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = Qt(t.luts), l = t.transitionBlend;
  if (l) {
    const c = l.fadeFromBlack ? Sa(a, s, [10, 14, 24, 255]) : l.fromSeed && l.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? ia(a, s, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: l.fromSeed
    }) : n, b = l.fadeToBlack ? Sa(a, s, [10, 14, 24, 255]) : l.toSeed && l.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? ia(a, s, {
      frameIndex: t.playhead.value + 8,
      clipSeed: l.toSeed,
      includeChromaPatch: !0
    }) : n, j = t.graph.nodes.find((h) => h.kind === "output"), f = j ? t.graph.edges.find((h) => h.toNodeId === j.id) : void 0;
    if (j && f) {
      const h = {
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
            position: { x: j.position.x - 120, y: j.position.y },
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
          ...t.graph.edges.filter((S) => S.id !== f.id),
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
            toNodeId: j.id,
            toPort: f.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: h,
        sourceFrame: c,
        secondarySources: { secondary: b },
        luts: o
      }) : Ma(
        {
          graph: h,
          sourceFrame: c,
          secondarySources: { secondary: b },
          luts: o
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: n,
    luts: o
  }) : Ma(
    {
      graph: t.graph,
      sourceFrame: n,
      luts: o
    },
    t.capability
  );
}
const Js = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let fa = null;
function va(t, a = {}) {
  const s = a.videoCodec ?? "h264_videotoolbox", n = a.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: n,
    videoCodec: s,
    audioCodec: a.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: a.width ?? t.settings.width,
    height: a.height ?? t.settings.height,
    fps: a.fps ?? t.settings.fps,
    bitrateKbps: a.bitrateKbps ?? 18e3,
    pixelFormat: a.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: a.outputFileName ?? `${t.id}-rev${t.revision}.${n}`
  };
}
function Qs(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (S) => S.kind !== "take-candidates"
  ), l = t.tracks.length - o.length, c = o.reduce(
    (S, p) => S + p.clips.length,
    0
  ), b = t.tracks.reduce((S, p) => S + p.clips.length, 0);
  if (a === "otio") {
    const S = Da(t, "otio", s);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${n}.otio`,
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
        { label: "Schema", value: `OTIO ${S.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const S = Da(t, "fcpxml", s);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${n}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: S,
          nonLeakagePolicy: {
            committedTracks: o.length,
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
        { label: "Committed Tracks", value: String(o.length) },
        { label: "Committed Clips", value: String(c) },
        {
          label: "Excluded Take Tracks",
          value: String(l)
        }
      ]
    };
  }
  const j = va(t, s.localRender), f = s.alphaMode ?? "none", h = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: j.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: h,
        alphaMode: f,
        localRender: j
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
      { label: "Codec", value: j.videoCodec },
      { label: "Container", value: j.container },
      { label: "Alpha", value: f }
    ]
  };
}
function Gt(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : fa;
  if (!n)
    return Qs(t, a, s);
  const o = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const p = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), g = n.validateOtioDocument(p.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: p.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((M) => `${M.path}: ${M.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const p = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), g = n.validateFcpxmlDocument(
      p.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: p.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((M) => `${M.path}: ${M.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Resources", value: String(p.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            p.summary.committedVideoClips + p.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(p.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(p.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const l = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), c = s.outputDir ?? ".work/renders";
  let b = s.overlayAssets;
  if (!b && s.captureOverlayAssets) {
    const p = s.captureOverlayAssets(t, l, { outputDir: c });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (b = p);
  }
  const j = b !== void 0 && Object.keys(b).length > 0, f = n.planFfmpegRender(t, l, {
    outputDir: c,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...j ? { commercialMotionOverlayMap: b } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), h = [...f.warnings];
  !j && !s.captureOverlayAssets && h.push(
    "Browser/plugin environment: generated deterministic FFmpeg CLI plan only without local offscreen motion compositing; use the Electron desktop host for local offscreen capture & FFmpeg execution."
  );
  const S = [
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
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: l.outputFileName,
    mimeType: "text/plain",
    content: S.join(`
`),
    validationValid: f.args.length > 0 && f.executable === "ffmpeg",
    validationIssues: [],
    warnings: h,
    metrics: [
      { label: "Codec", value: f.videoCodec },
      { label: "Pixel Format", value: f.pixelFormat },
      { label: "Alpha", value: f.alphaMode },
      { label: "argv Tokens", value: String(f.args.length) }
    ]
  };
}
async function en(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Gt(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : fa, o = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : va(t, s.localRender), l = s.outputDir ?? ".work/renders", b = {
      ...await s.captureOverlayAssets(t, o, {
        outputDir: l,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Gt(t, a, {
      ...s,
      overlayAssets: b
    });
  }
  return Gt(t, a, s);
}
function Da(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, o = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return sa.parse({
      id: n,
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
  if (a === "fcpxml")
    return sa.parse({
      id: n,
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
  const l = s.provider !== void 0 ? s.provider : fa, c = l ? l.createDefaultLocalRenderSpec(t, s.localRender) : va(t, s.localRender);
  return sa.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: o
  });
}
const $t = 0.25, Ft = 8, ra = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function tn(t, a) {
  const s = Xt(t), n = Xt(a);
  return s.num === n.num && s.den === n.den;
}
function ha(t, a) {
  return tn(t.rate, a) ? { value: t.value, rate: a } : Ga(t, a, "nearest");
}
function di(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function kt(t, a) {
  return ha(t.sourceRange.duration, a).value;
}
function an(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let o = n * a;
  for (const l of t.tracks)
    for (const c of l.clips) {
      const b = c.timelineStart.value + kt(c, s);
      b > o && (o = b);
    }
  return Math.max(n, o);
}
function Ra(t, a) {
  if (a === "in")
    return ra.find((n) => n > t + 1e-6) ?? Ft;
  for (let s = ra.length - 1; s >= 0; s--) {
    const n = ra[s];
    if (n < t - 1e-6)
      return n;
  }
  return $t;
}
function sn(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const o of n.markers)
        if (o.kind === "beat" && o.beat) {
          const l = ha(o.time, a);
          l.value >= 0 && s.push({
            id: o.beat.id,
            frame: l.value,
            time: l,
            isDownbeat: o.beat.isDownbeat,
            strength: o.beat.strength,
            barIndex: o.beat.barIndex,
            beatIndex: o.beat.beatIndex,
            trackId: n.id,
            clipId: null
          });
        }
      for (const o of n.clips) {
        if (!o.enabled) continue;
        const l = ha(o.sourceRange.duration, a);
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || bs(c.time, l) > 0) continue;
          const b = xs(o.timelineStart, c.time, a);
          b.value >= 0 && s.push({
            id: c.id,
            frame: b.value,
            time: b,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: n.id,
            clipId: o.id
          });
        }
      }
    }
  return s.sort((n, o) => n.frame !== o.frame ? n.frame - o.frame : n.isDownbeat !== o.isDownbeat ? n.isDownbeat ? -1 : 1 : n.strength !== o.strength ? o.strength - n.strength : n.id.localeCompare(o.id)), s;
}
function nn(t, a, s) {
  const n = Math.max(0, Math.floor(t)), o = Math.max(1, n), l = Math.max(1, Math.round(a)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, b = Math.max(1, Math.round(l * c)), j = [4, 5, 3, 2].find(
    (p) => b >= p && b % p === 0
  ), f = j ?? (b >= 4 ? 4 : Math.max(1, b)), h = [];
  let S = -1;
  for (let p = 0; p <= n; p += b) {
    p !== S && (h.push({
      frame: p,
      pct: Math.min(100, p / o * 100),
      label: qt(ht(p, a)),
      isMajor: !0
    }), S = p);
    for (let g = 1; g < f; g += 1) {
      const M = j ? p + b / j * g : p + Math.round(b * g / f);
      M <= S || M >= p + b || M > n || (h.push({
        frame: M,
        pct: Math.min(100, M / o * 100),
        label: "",
        isMajor: !1
      }), S = M);
    }
  }
  return h;
}
function on(t, a = 48) {
  let s = 2166136261;
  for (let l = 0; l < t.length; l++)
    s ^= t.charCodeAt(l), s = Math.imul(s, 16777619);
  const n = [], o = Math.max(8, a);
  for (let l = 0; l < o; l++) {
    s = Math.imul(s ^ l + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, b = 0.5 + 0.5 * Math.sin(l / o * Math.PI * 6), j = 0.2 + (0.45 * c + 0.3 * b);
    n.push(Number(Math.min(0.95, Math.max(0.18, j)).toFixed(3)));
  }
  return n;
}
function ci(t) {
  return fs(t);
}
function ui(t, a) {
  return vs(t, a);
}
const Pa = Object.freeze([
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
]), mi = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), pi = Object.freeze([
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
function hi(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, a)), l = Math.round(n * s), c = new Float32Array(l), b = Math.round(60 / o * s), j = Math.round(0.025 * s);
  for (let f = 0; f < l; f += b) {
    const h = Math.min(l, f + j);
    for (let S = f; S < h; S += 1) {
      const p = 1 - (S - f) / j, g = (S - f) / s;
      c[S] = 0.85 * p * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return c;
}
const es = "ovs.workbench.layout.v1", ts = 356, It = 304, rn = 580, as = 312, _t = 240, ln = 540, ss = 260, la = 168, dn = 52, Ht = 8, ns = 42, cn = 360, un = 260, mn = 300, is = {
  compact: 38,
  standard: 52,
  wide: 74
};
function rt(t, a, s) {
  const n = Math.max(a, s), o = Math.round(t);
  return Math.max(a, Math.min(n, o));
}
function os(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function pn(t, a, s) {
  const n = (a ? Ht : 0) + (s ? Ht : 0), c = (a ? It : 0) + (s ? _t : ns) + n, b = Math.min(
    cn,
    Math.max(un, t - c)
  );
  return t < 480 ? Math.min(b, Math.max(180, Math.floor(t * 0.45))) : b;
}
function da(t, a, s, n) {
  const o = Number.isFinite(t) && t > 0 ? t : 1440, l = Number.isFinite(a) && a > 0 ? a : 900, c = n?.leftHubActive ?? !0, b = n?.rightDrawerOpen ?? !0, j = (c ? Ht : 0) + (b ? Ht : 0), f = pn(
    o,
    c,
    b
  ), h = Math.max(
    180,
    Math.min(rn, Math.floor(o * 0.45))
  ), S = Math.max(
    180,
    Math.min(ln, Math.floor(o * 0.4))
  );
  let p, g, M, A, z, R;
  if (c && b) {
    const Q = Math.max(
      0,
      Math.floor(o - j - f)
    ), L = Math.min(It, h), w = Math.min(_t, S);
    p = rt(s.leftHubWidth, L, h), g = rt(
      s.rightDrawerWidth,
      w,
      S
    );
    let D = p + g - Q;
    if (D > 0) {
      const G = Math.max(0, g - w), q = Math.min(D, G);
      g -= q, D -= q;
    }
    if (D > 0) {
      const G = Math.max(0, p - L), q = Math.min(D, G);
      p -= q, D -= q;
    }
    if (D > 0) {
      const G = Math.min(D, Math.max(0, g - 160));
      g -= G, D -= G;
    }
    if (D > 0) {
      const G = Math.min(D, Math.max(0, p - 180));
      p -= G, D -= G;
    }
    if (D > 0) {
      const G = Math.min(D, g);
      g -= G, D -= G, p = Math.max(0, p - D);
    }
    const Y = Math.max(
      0,
      Math.floor(o - g - j - f)
    ), O = Math.max(
      0,
      Math.floor(o - p - j - f)
    );
    A = Math.max(p, Math.min(h, Y)), M = Math.min(It, A), R = Math.max(g, Math.min(S, O)), z = Math.min(_t, R);
  } else if (c) {
    const Q = Math.max(
      0,
      Math.floor(
        o - ns - j - f
      )
    );
    A = Math.max(
      Math.min(It, Q),
      Math.min(h, Q)
    ), M = Math.min(It, A), p = rt(s.leftHubWidth, M, A), R = S, z = Math.min(_t, R), g = rt(s.rightDrawerWidth, z, R);
  } else if (b) {
    const Q = Math.max(
      0,
      Math.floor(o - j - f)
    );
    R = Math.max(
      Math.min(_t, Q),
      Math.min(S, Q)
    ), z = Math.min(_t, R), g = rt(s.rightDrawerWidth, z, R), A = h, M = Math.min(It, A), p = rt(s.leftHubWidth, M, A);
  } else
    A = h, M = Math.min(It, A), p = rt(s.leftHubWidth, M, A), R = S, z = Math.min(_t, R), g = rt(s.rightDrawerWidth, z, R);
  const V = dn + Ht, H = Math.max(
    0,
    Math.floor(l - V - la)
  ), K = Math.min(
    mn,
    H
  ), E = Math.max(
    la,
    Math.floor(l - V - K)
  ), $ = Math.min(la, E), U = rt(
    s.timelineHeight,
    $,
    E
  );
  return {
    leftHubWidth: p,
    rightDrawerWidth: g,
    timelineHeight: U,
    bounds: {
      leftMin: M,
      leftMax: A,
      rightMin: z,
      rightMax: R,
      timelineMin: $,
      timelineMax: E
    }
  };
}
function hn() {
  const t = {
    leftHubWidth: ts,
    rightDrawerWidth: as,
    timelineHeight: ss,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(es);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const n = s, o = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, l = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, c = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, b = os(n.trackDensity) ? n.trackDensity : t.trackDensity;
    return {
      leftHubWidth: o,
      rightDrawerWidth: l,
      timelineHeight: c,
      trackDensity: b
    };
  } catch {
    return t;
  }
}
function bn(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        es,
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
function Aa() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function bi(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [o, l] = r.useState(
    () => hn()
  ), [c, b] = r.useState(() => Aa()), [j, f] = r.useState("none"), [h, S] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const q = () => {
      const ne = t.current?.getBoundingClientRect(), ae = Aa(), de = ne && Number.isFinite(ne.width) && ne.width > 0 ? Math.round(ne.width) : ae.width, ge = ne && Number.isFinite(ne.height) && ne.height > 0 ? Math.round(ne.height) : ae.height;
      b(
        (ye) => ye.width === de && ye.height === ge ? ye : { width: de, height: ge }
      );
    };
    q(), window.addEventListener("resize", q);
    let Z = null;
    return typeof ResizeObserver < "u" && t.current && (Z = new ResizeObserver((X) => {
      const ne = X[0];
      if (!ne) return;
      const { width: ae, height: de } = ne.contentRect;
      if (ae > 0 && de > 0) {
        const ge = Math.round(ae), ye = Math.round(de);
        b(
          (k) => k.width === ge && k.height === ye ? k : { width: ge, height: ye }
        );
      }
    }), Z.observe(t.current)), () => {
      window.removeEventListener("resize", q), Z?.disconnect();
    };
  }, [t]);
  const p = r.useMemo(
    () => da(
      c.width,
      c.height,
      {
        leftHubWidth: o.leftHubWidth,
        rightDrawerWidth: o.rightDrawerWidth,
        timelineHeight: o.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: n }
    ),
    [
      c.width,
      c.height,
      o.leftHubWidth,
      o.rightDrawerWidth,
      o.timelineHeight,
      s,
      n
    ]
  ), { bounds: g, leftHubWidth: M, rightDrawerWidth: A, timelineHeight: z } = p, R = o.trackDensity, V = is[R], H = r.useCallback(
    (q) => {
      l((Z) => {
        const X = q(Z);
        return bn(X), X;
      });
    },
    []
  ), K = r.useCallback(
    (q) => {
      Number.isFinite(q) && H((Z) => {
        const X = da(
          c.width,
          c.height,
          {
            leftHubWidth: Z.leftHubWidth,
            rightDrawerWidth: Z.rightDrawerWidth,
            timelineHeight: Z.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), ne = rt(
          q,
          X.bounds.leftMin,
          X.bounds.leftMax
        ), ae = s && n && Z.rightDrawerWidth > X.rightDrawerWidth ? X.rightDrawerWidth : Z.rightDrawerWidth;
        return Z.leftHubWidth === ne && Z.rightDrawerWidth === ae ? Z : { ...Z, leftHubWidth: ne, rightDrawerWidth: ae };
      });
    },
    [c.width, c.height, s, n, H]
  ), E = r.useCallback(() => {
    K(ts);
  }, [K]), $ = r.useCallback(
    (q) => {
      Number.isFinite(q) && H((Z) => {
        const X = da(
          c.width,
          c.height,
          {
            leftHubWidth: Z.leftHubWidth,
            rightDrawerWidth: Z.rightDrawerWidth,
            timelineHeight: Z.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), ne = rt(
          q,
          X.bounds.rightMin,
          X.bounds.rightMax
        ), ae = s && n && Z.leftHubWidth > X.leftHubWidth ? X.leftHubWidth : Z.leftHubWidth;
        return Z.rightDrawerWidth === ne && Z.leftHubWidth === ae ? Z : { ...Z, leftHubWidth: ae, rightDrawerWidth: ne };
      });
    },
    [c.width, c.height, s, n, H]
  ), U = r.useCallback(() => {
    $(as);
  }, [$]), Q = r.useCallback(
    (q) => {
      if (!Number.isFinite(q)) return;
      const Z = rt(
        q,
        g.timelineMin,
        g.timelineMax
      );
      H(
        (X) => X.timelineHeight === Z ? X : { ...X, timelineHeight: Z }
      );
    },
    [g.timelineMin, g.timelineMax, H]
  ), L = r.useCallback(() => {
    const q = rt(
      ss,
      g.timelineMin,
      g.timelineMax
    );
    H((Z) => ({ ...Z, timelineHeight: q }));
  }, [g.timelineMin, g.timelineMax, H]), w = r.useCallback(
    (q) => {
      os(q) && H(
        (Z) => Z.trackDensity === q ? Z : { ...Z, trackDensity: q }
      );
    },
    [H]
  ), D = r.useCallback(() => {
    f((q) => q === "preview" ? "none" : "preview");
  }, []), Y = r.useCallback(() => {
    f((q) => q === "timeline" ? "none" : "timeline");
  }, []), O = r.useCallback(() => {
    f("none");
  }, []), G = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${M}px`,
      "--aio-right-drawer-width": `${A}px`,
      "--aio-timeline-height": `${z}px`,
      "--aio-track-row-height": `${V}px`
    }),
    [M, A, z, V]
  );
  return {
    leftHubWidth: M,
    rightDrawerWidth: A,
    timelineHeight: z,
    trackDensity: R,
    trackRowHeight: V,
    bounds: g,
    expandedZone: j,
    isResizing: h,
    layoutStyle: G,
    setLeftHubWidth: K,
    resetLeftHubWidth: E,
    setRightDrawerWidth: $,
    resetRightDrawerWidth: U,
    setTimelineHeight: Q,
    resetTimelineHeight: L,
    setTrackDensity: w,
    toggleExpandPreview: D,
    toggleExpandTimeline: Y,
    restoreExpandedZone: O,
    setIsResizing: S
  };
}
const xn = 16;
function xi({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: o,
  max: l,
  reverseDelta: c = !1,
  stepPx: b = xn,
  title: j,
  onResizeStart: f,
  onResize: h,
  onResizeEnd: S,
  onReset: p
}) {
  const [g, M] = r.useState(!1), A = r.useRef(null), z = r.useRef(null), R = r.useRef({
    min: o,
    max: l,
    reverseDelta: c,
    orientation: a,
    onResize: h,
    onResizeEnd: S
  });
  R.current = {
    min: o,
    max: l,
    reverseDelta: c,
    orientation: a,
    onResize: h,
    onResizeEnd: S
  };
  const V = r.useCallback(() => {
    const E = A.current;
    if (E) {
      if (A.current = null, z.current = null, E.cleanup(), E.captureElement && typeof E.captureElement.releasePointerCapture == "function")
        try {
          E.captureElement.releasePointerCapture(E.pointerId);
        } catch {
        }
      M(!1), R.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    V();
  }, [V]);
  const H = (E) => {
    if (typeof E.button == "number" && E.button !== 0) return;
    E.preventDefault(), E.stopPropagation(), V();
    const $ = E.currentTarget, U = E.pointerId;
    if (z.current = U, typeof $.setPointerCapture == "function")
      try {
        $.setPointerCapture(U);
      } catch {
      }
    const Q = a === "vertical" ? E.clientX : E.clientY, L = n, w = (Y) => {
      const O = Y;
      if (z.current !== null && typeof O.pointerId == "number" && O.pointerId !== z.current)
        return;
      const G = R.current, q = G.orientation === "vertical" ? O.clientX : O.clientY;
      if (!Number.isFinite(q)) return;
      const Z = q - Q, X = G.reverseDelta ? -Z : Z, ne = Math.max(
        G.min,
        Math.min(Math.max(G.min, G.max), Math.round(L + X))
      );
      G.onResize(ne);
    }, D = (Y) => {
      Y.type !== "blur" && z.current !== null && typeof Y.pointerId == "number" && Y.pointerId !== z.current || V();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", D), window.addEventListener("pointercancel", D), window.addEventListener("blur", D)), A.current = {
      startPos: Q,
      startValue: L,
      pointerId: E.pointerId,
      captureElement: $,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", D), window.removeEventListener("pointercancel", D), window.removeEventListener("blur", D));
      }
    }, M(!0), f?.();
  }, K = (E) => {
    let $ = 0;
    if (a === "vertical" ? E.key === "ArrowRight" ? $ = 1 : E.key === "ArrowLeft" && ($ = -1) : E.key === "ArrowDown" ? $ = 1 : E.key === "ArrowUp" && ($ = -1), $ === 0) return;
    E.preventDefault();
    const U = (c ? -$ : $) * b, Q = Math.max(
      o,
      Math.min(Math.max(o, l), Math.round(n + U))
    );
    h(Q);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": o,
      "aria-valuemax": Math.max(o, l),
      "aria-valuenow": Math.round(n),
      tabIndex: 0,
      title: j ?? s,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: H,
      onKeyDown: K,
      onDoubleClick: (E) => {
        E.preventDefault(), E.stopPropagation(), p();
      }
    }
  );
}
function fn(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function vn(t, a, s, n, o, l) {
  if (l > 0)
    return `Orca Bots · Needs Me ${l}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function gn(t, a) {
  const s = a?.status ?? "not_connected", n = a?.branch ? ` · ${a.branch}` : "", o = a?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${n || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: o > 0 ? `GitHub${n} · ${o}` : `GitHub${n || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function fi({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: o = null,
  splitCompareOpen: l = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: b,
  orcaHostProbe: j,
  activeBotCount: f,
  pendingProposalCount: h,
  pendingNeedsMeCount: S = 0,
  githubBinding: p,
  orcaPopoverOpen: g,
  githubPopoverOpen: M,
  systemPopoverOpen: A,
  onRenameProject: z,
  onToggleOrcaPopover: R,
  onToggleGitHubPopover: V,
  onToggleSplitCompare: H,
  onTogglePluginProposals: K,
  onOpenExportModal: E,
  onToggleLocale: $,
  onToggleSystemPopover: U
}) {
  const [Q, L] = r.useState(!1), [w, D] = r.useState(t), Y = () => {
    L(!1);
    const X = w.trim();
    X && X !== t ? z(X) : D(t);
  }, O = fn(j, b), G = vn(
    a,
    j,
    b,
    f,
    h,
    S
  ), q = gn(a, p), Z = h + S;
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
              onChange: (X) => D(X.target.value),
              onBlur: Y,
              onKeyDown: (X) => {
                X.key === "Enter" && Y(), X.key === "Escape" && (D(t), L(!1));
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
                D(t), L(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${O}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  n ?? "Orca 原生协作群",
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
              onClick: K,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${Z})` : `Proposals / Needs Me (${Z})` })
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
              onClick: H,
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
              onClick: E,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${A ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": A,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: U,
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
              className: `aio-pill-btn ${g ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": g,
              "aria-haspopup": "dialog",
              onClick: R,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${O}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: G })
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
              onClick: V,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${q.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: q.label })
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
              onClick: $,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${A ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": A,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: U,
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
const Nn = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function yn(t, a, s) {
  const n = s?.x ?? 0.5, o = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + o * 24)
    };
  const l = Nn[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(l.x + (n - 0.5) * 90),
    y: Math.round(l.y + (o - 0.5) * 40)
  };
}
function jn(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (o) {
      const l = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const b = a.relativeOffset?.x ?? 0.5, j = a.relativeOffset?.y ?? 0.5, f = c.left - l.left + c.width * b, h = c.top - l.top + c.height * j, S = Math.max(24, l.width - 320), p = Math.max(24, l.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(S, f))),
          y: Math.round(Math.max(12, Math.min(p, h)))
        };
      }
    }
  }
  return yn(a.targetAnchor, s, a.relativeOffset);
}
function rs(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function vi({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [o, l] = r.useState(
    () => n ?? Date.now()
  ), [c, b] = r.useState(0), j = n ?? o;
  r.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    l(Date.now());
    const h = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [n, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const h = () => b((p) => p + 1);
    window.addEventListener("resize", h);
    const S = typeof requestAnimationFrame == "function" ? requestAnimationFrame(h) : null;
    return () => {
      window.removeEventListener("resize", h), S !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(S);
    };
  }, [t, s]);
  const f = r.useMemo(
    () => t.filter((h) => rs(h, j)).map((h, S) => ({
      bot: h,
      point: jn(a?.current, h, S)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, j, a, c]
  );
  return s || f.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: f.map(({ bot: h, point: S }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${h.status}`,
          "data-testid": `bot-cursor-${h.botId}`,
          "data-bot-role": h.role,
          "data-target-anchor": h.targetAnchor,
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
                    fill: h.colorHex,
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
                  background: h.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: h.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: h.actionBubbleZh })
                ]
              }
            )
          ]
        },
        h.botId
      ))
    }
  );
}
const kn = 8, Lt = 0.05, Cn = 184;
function Oa(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, o = (j) => {
    a && t.onMove(j);
  }, l = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", b), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (a) {
      a = !1, l();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, b = () => {
    if (a) {
      a = !1, l();
      try {
        t.onCommit();
      } catch (j) {
        t.onCommitError?.(j);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", b), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => a,
    dispose: () => {
      c();
    }
  };
}
function wn() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (a, s, n) => a === "Enter" ? t ? !1 : (t = !0, s(), !0) : a === "Escape" ? t ? !1 : (t = !0, n(), !0) : !1,
    handleExplicitSave: (a) => t ? !1 : (t = !0, a(), !0),
    handleBlur: (a, s) => t || a ? !1 : (t = !0, s(), !0)
  };
}
function Sn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Mn(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const o of t) {
    s[o.kind] += 1;
    const l = s[o.kind];
    if (o.kind === "video") {
      const c = `V${l}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? l === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${l}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${l}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? l === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${l}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return n;
}
function In(t) {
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
function _n(t, a) {
  const s = Math.max(1, kt(t, a)), o = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const l = t.metadata?.mediaDurationFrames;
  return typeof l == "number" && Number.isFinite(l) && l > 0 ? Math.max(o, Math.round(l)) : o;
}
function Tn(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function za(t) {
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
function gi({
  locale: t,
  project: a,
  tracks: s,
  playhead: n,
  selectedClipId: o,
  botPresence: l,
  botActions: c,
  canUndo: b = !1,
  canRedo: j = !1,
  lastTimelineError: f = null,
  nowMs: h,
  onSelectClip: S,
  onScrubPlayhead: p,
  onSplitAtPlayhead: g,
  onSplitClipAtFrame: M,
  onMoveClip: A,
  onTrimClip: z,
  onRippleDeleteClip: R,
  onCloseTrackGaps: V,
  onSnapCutsToBeats: H,
  onToggleTrackSolo: K,
  onToggleTrackMute: E,
  onToggleTrackLock: $,
  onAddVideoTrack: U,
  onAddAudioTrack: Q,
  onInsertMediaClip: L,
  onUpsertSubtitleCue: w,
  onUndo: D,
  onRedo: Y,
  onBeginTimelineTransaction: O,
  onEndTimelineTransaction: G,
  trackDensity: q,
  onChangeTrackDensity: Z,
  isExpanded: X = !1,
  onToggleExpand: ne
}) {
  const [ae, de] = r.useState("select"), [ge, ye] = r.useState(!0), [k, je] = r.useState(1), [Ce, Ge] = r.useState("standard"), ze = q ?? Ce, Xe = r.useCallback(
    (d) => {
      Z ? Z(d) : Ge(d);
    },
    [Z]
  ), fe = r.useCallback((d) => {
    if (!Number.isFinite(d)) return 1;
    const I = Math.max($t, Math.min(Ft, d)), i = Math.round(I / Lt) * Lt, x = Math.max($t, Math.min(Ft, i));
    return Number(x.toFixed(2));
  }, []), [Ye, qe] = r.useState(!1), [Re, Fe] = r.useState(null), [we, Te] = r.useState(
    null
  ), [J, ce] = r.useState(null), [pe, ue] = r.useState(null), [We, ve] = r.useState(null), [ke, Ne] = r.useState(
    () => h ?? Date.now()
  ), be = r.useRef(null), Se = r.useRef(null), Me = r.useRef(null), Le = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Be = r.useRef(null), Ee = r.useRef(null), N = r.useRef(null);
  N.current = J;
  const te = r.useRef(null);
  te.current = pe;
  const ee = r.useRef(
    wn()
  ), oe = r.useRef(null), et = r.useRef(null), Je = h ?? ke;
  r.useEffect(() => {
    if (h !== void 0 || l.length === 0) return;
    Ne(Date.now());
    const d = setInterval(() => {
      Ne(Date.now());
    }, 1e3);
    return () => clearInterval(d);
  }, [h, l]), r.useEffect(() => () => {
    oe.current?.dispose(), oe.current = null, Be.current && clearTimeout(Be.current), Ee.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ee.current);
  }, []);
  const v = r.useCallback((d) => {
    ve(d), Be.current && clearTimeout(Be.current), Be.current = setTimeout(() => {
      ve(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!f) {
      et.current = null;
      return;
    }
    f !== et.current && (et.current = f, v(f));
  }, [f, v]);
  const T = a.settings.fps, ie = an(a, 15), W = k < 1 ? Math.max(ie, Math.round(ie / k)) : ie, De = r.useMemo(
    () => s.reduce((d, I) => d + I.clips.length, 0),
    [s]
  ) === 0, Ae = r.useMemo(
    () => Mn(s, t),
    [s, t]
  ), Oe = r.useMemo(() => sn(a), [a]), tt = r.useMemo(
    () => Oe.filter((d) => d.isDownbeat).map((d) => d.frame),
    [Oe]
  ), Ie = r.useMemo(
    () => gs(a),
    [a]
  ), $e = r.useMemo(
    () => nn(W, T, k),
    [W, T, k]
  ), at = Math.min(
    100,
    Math.max(0, n.value / Math.max(1, W) * 100)
  );
  Le.current = { zoom: k, displayTotalFrames: W, playheadPct: at };
  const Ve = r.useCallback(
    (d, I) => {
      const i = d.getBoundingClientRect(), x = be.current?.getBoundingClientRect() ?? null, F = d.scrollLeft, _ = d.clientWidth > 0 ? d.clientWidth : i.width, C = x && x.width > 0 ? Math.max(0, x.left - i.left + F) : Cn, re = x && x.width > 0 ? x.width : d.scrollWidth > C ? d.scrollWidth - C : _ > C ? Math.max(
        1,
        (I > 1 ? _ * I : _) - C
      ) : 0, Pe = d.scrollWidth > _ ? d.scrollWidth - _ : I > 1 && _ > 0 ? Math.max(0, Math.round(_ * I) - _) : 0;
      return {
        scrollRect: i,
        rulerRect: x,
        oldScrollLeft: F,
        viewportWidth: _,
        gutterWidth: C,
        trackWidth: re,
        maxScrollLeft: Pe
      };
    },
    []
  ), nt = r.useCallback(
    (d) => {
      const I = Se.current;
      if (!I) return;
      const i = Le.current, x = Ve(I, i.zoom);
      if (x.trackWidth <= 0) return;
      let F;
      if (typeof d == "number" && Number.isFinite(d))
        F = d;
      else {
        const Pe = x.scrollRect.left + x.gutterWidth - x.oldScrollLeft + i.playheadPct / 100 * x.trackWidth, it = x.scrollRect.left + x.gutterWidth, xt = x.scrollRect.left + x.viewportWidth;
        Pe >= it && Pe <= xt ? F = Pe : F = it + Math.max(0, xt - it) / 2;
      }
      const _ = F - x.scrollRect.left - x.gutterWidth, re = (x.oldScrollLeft + _) / x.trackWidth * Math.max(1, i.displayTotalFrames);
      Me.current = {
        anchorFrame: re,
        anchorViewportOffset: _,
        gutterWidth: x.gutterWidth
      };
    },
    [Ve]
  ), Qe = r.useCallback(
    (d, I) => {
      Me.current || nt(I), je((i) => {
        const x = typeof d == "function" ? d(i) : d;
        return fe(x);
      });
    },
    [nt, fe]
  );
  r.useLayoutEffect(() => {
    const d = Me.current;
    if (!d) return;
    Me.current = null;
    const I = Se.current;
    if (!I) return;
    const i = Ve(I, k);
    if (i.trackWidth <= 0) return;
    const F = d.anchorFrame / Math.max(1, W) * i.trackWidth - d.anchorViewportOffset, _ = Math.max(
      0,
      Math.min(i.maxScrollLeft, Math.round(F))
    );
    I.scrollLeft = _;
  }, [k, W, Ve]), r.useEffect(() => {
    const d = Se.current;
    if (!d) return;
    const I = (i) => {
      if (!(i.ctrlKey || i.metaKey)) return;
      i.preventDefault();
      const x = i.deltaY < 0, F = x ? 1.2 : 1 / 1.2;
      Qe((_) => {
        let C = fe(_ * F);
        return x && C <= _ && _ < Ft ? C = fe(_ + Lt) : !x && C >= _ && _ > $t && (C = fe(_ - Lt)), C;
      }, i.clientX);
    };
    return d.addEventListener("wheel", I, { passive: !1 }), () => {
      d.removeEventListener("wheel", I);
    };
  }, [fe, Qe]);
  const ot = r.useCallback(
    (d) => {
      const I = d && d > 0 ? d : be.current?.getBoundingClientRect().width || 960, i = Math.max(1, W / Math.max(1, T));
      return Math.max(10, I / i);
    },
    [W, T]
  ), lt = r.useCallback(
    (d) => {
      const I = [];
      for (const i of s)
        for (const x of i.clips) {
          if (d && x.id === d) continue;
          const F = x.timelineStart.value, _ = F + kt(x, T);
          I.push(F, _);
        }
      return I;
    },
    [s, T]
  ), st = r.useCallback(
    (d, I) => Ns({
      rawFrame: d,
      snappingEnabled: ge,
      snapTolerancePx: kn,
      zoomPxPerSec: ot(I?.laneWidthPx),
      fps: T,
      playheadFrame: I?.excludePlayhead ? -1 : n.value,
      clipEdgeFrames: lt(I?.excludeClipId),
      downbeatFrames: tt
    }),
    [
      ge,
      ot,
      T,
      n.value,
      lt,
      tt
    ]
  ), Ze = r.useCallback(
    (d) => d ? s.find((I) => I.clips.some((i) => i.id === d)) ?? null : null,
    [s]
  ), he = r.useCallback(
    (d) => {
      if (!d || !d.locked) return !1;
      const i = Ae.get(d.id)?.shortLabel ?? d.name;
      return v(
        t === "zh-CN" ? `「${i}」轨道已锁定，请先解锁后再编辑` : `Track "${i}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Ae, v, t]
  ), u = r.useCallback(() => {
    if (!o) return;
    const d = Ze(o);
    he(d) || g(o);
  }, [o, Ze, he, g]), P = r.useCallback(() => {
    if (!o || !R) return;
    const d = Ze(o);
    he(d) || (R(o), v(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    R,
    Ze,
    he,
    v,
    t
  ]), bt = r.useCallback(() => {
    const d = Ze(o), I = d && d.kind === "video" ? d : s.find((i) => i.kind === "video") ?? s[0];
    I && (he(I) || V(I.id));
  }, [o, Ze, s, he, V]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const d = (I) => {
      if (Sn(I.target)) return;
      const i = I.key.toLowerCase();
      if ((I.metaKey || I.ctrlKey) && i === "b") {
        I.preventDefault(), u();
        return;
      }
      if (!(I.metaKey || I.ctrlKey || I.altKey)) {
        if (I.shiftKey && i === "z") {
          I.preventDefault(), je(1);
          return;
        }
        if (i === "a" || i === "v") {
          I.preventDefault(), de("select"), Fe(null);
          return;
        }
        if (i === "b") {
          I.preventDefault(), de("blade");
          return;
        }
        if (i === "n") {
          I.preventDefault(), ye((x) => !x);
          return;
        }
        (I.key === "Delete" || I.key === "Backspace") && o && R && (I.preventDefault(), P());
      }
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [
    u,
    P,
    o,
    R
  ]);
  const Ct = r.useCallback(
    (d, I) => {
      const i = Math.max(1, I.width), x = Math.min(1, Math.max(0, (d - I.left) / i)), F = Math.min(ie, Math.round(x * W)), _ = st(F, {
        excludePlayhead: !0,
        laneWidthPx: i
      });
      Te(_.guideFrame), p(ht(_.frame, T));
    },
    [ie, W, st, p, T]
  ), Rt = (d) => {
    if (d.button !== 0) return;
    const I = be.current;
    if (!I) return;
    d.preventDefault(), oe.current?.dispose(), oe.current = null;
    let i = null;
    const x = () => {
      Ee.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ee.current), Ee.current = null), i = null;
    }, F = () => {
      Ee.current = null, !(i === null || !be.current) && (Ct(i, be.current.getBoundingClientRect()), i = null);
    }, _ = Oa({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: O,
      onEndTransaction: () => {
        oe.current = null, G?.();
      },
      onMove: (C) => {
        i = C.clientX, typeof requestAnimationFrame == "function" ? Ee.current === null && (Ee.current = requestAnimationFrame(F)) : F();
      },
      onCommit: () => {
        const C = i;
        x(), C !== null && be.current && Ct(C, be.current.getBoundingClientRect()), Te(null);
      },
      onAbort: () => {
        x(), Te(null);
      },
      onCommitError: (C) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", C);
      }
    });
    oe.current = _;
    try {
      const C = I.getBoundingClientRect();
      Ct(d.clientX, C);
    } catch (C) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", C), _.dispose();
    }
  }, vt = (d, I, i, x) => {
    if (d.button !== 0 || ae === "blade" && I === "move" || (d.stopPropagation(), he(i))) return;
    oe.current?.dispose(), oe.current = null;
    const _ = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), C = Math.max(1, _?.width ?? 960), re = x.timelineStart.value, Pe = Math.max(1, kt(x, T)), it = re + Pe, xt = Math.max(0, x.sourceRange.startTime.value), Ot = _n(x, T);
    let gt = 0, le;
    if (i.kind === "video" || i.kind === "subtitle")
      for (const xe of i.clips) {
        if (xe.id === x.id) continue;
        const se = xe.timelineStart.value, St = se + kt(xe, T);
        St <= re && St > gt && (gt = St), se >= it && (le === void 0 || se < le) && (le = se);
      }
    S(x.id);
    const He = {
      kind: I,
      clipId: x.id,
      sourceTrackId: i.id,
      sourceTrackKind: i.kind,
      startClientX: d.clientX,
      origStartFrame: re,
      origDurationFrames: Pe,
      origSourceInFrame: xt,
      mediaDurationFrames: Ot,
      minNeighborStartFrame: gt,
      maxNeighborEndFrame: le,
      laneWidthPx: C,
      currentStartFrame: re,
      currentDurationFrames: Pe,
      targetTrackId: i.id,
      targetTrackKind: i.kind,
      deltaFrames: 0
    };
    ce(He), N.current = He;
    const _e = (xe) => {
      const se = N.current;
      if (!se) return;
      const St = xe.clientX - se.startClientX, ta = Math.round(St / se.laneWidthPx * W);
      if (se.kind === "move") {
        const Mt = Math.max(0, se.origStartFrame + ta), jt = st(Mt, {
          excludeClipId: se.clipId,
          laneWidthPx: se.laneWidthPx
        });
        Te(jt.guideFrame);
        let ut = se.targetTrackId, ft = se.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ms = document.elementsFromPoint(
            xe.clientX,
            xe.clientY
          );
          for (const ps of ms) {
            const ya = ps.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ya) {
              const aa = s.find((hs) => hs.id === ya);
              aa && (ut = aa.id, ft = aa.kind);
              break;
            }
          }
        }
        const zt = {
          ...se,
          currentStartFrame: jt.frame,
          targetTrackId: ut,
          targetTrackKind: ft,
          deltaFrames: jt.frame - se.origStartFrame
        };
        N.current = zt, ce(zt);
      } else if (se.kind === "trim-in") {
        const Mt = se.origStartFrame + ta, jt = st(Mt, {
          excludeClipId: se.clipId,
          laneWidthPx: se.laneWidthPx
        }), ut = Ca({
          edge: "in",
          currentStartFrame: se.origStartFrame,
          currentEndFrame: se.origStartFrame + se.origDurationFrames,
          currentSourceInFrame: se.origSourceInFrame,
          currentSourceOutFrame: se.origSourceInFrame + se.origDurationFrames,
          mediaDurationFrames: se.mediaDurationFrames,
          requestedFrame: jt.frame,
          fps: T,
          minStartFrame: se.minNeighborStartFrame
        });
        Te(jt.snapped ? ut.clampedFrame : null);
        const ft = {
          ...se,
          currentStartFrame: ut.nextStartFrame,
          currentDurationFrames: ut.nextEndFrame - ut.nextStartFrame,
          deltaFrames: ut.nextStartFrame - se.origStartFrame
        };
        N.current = ft, ce(ft);
      } else {
        const Mt = se.origStartFrame + se.origDurationFrames, jt = Mt + ta, ut = st(jt, {
          excludeClipId: se.clipId,
          laneWidthPx: se.laneWidthPx
        }), ft = Ca({
          edge: "out",
          currentStartFrame: se.origStartFrame,
          currentEndFrame: Mt,
          currentSourceInFrame: se.origSourceInFrame,
          currentSourceOutFrame: se.origSourceInFrame + se.origDurationFrames,
          mediaDurationFrames: se.mediaDurationFrames,
          requestedFrame: ut.frame,
          fps: T,
          maxEndFrame: se.maxNeighborEndFrame
        });
        Te(ut.snapped ? ft.clampedFrame : null);
        const zt = {
          ...se,
          currentDurationFrames: ft.nextEndFrame - ft.nextStartFrame,
          deltaFrames: ft.nextEndFrame - Mt
        };
        N.current = zt, ce(zt);
      }
    }, dt = Oa({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: O,
      onEndTransaction: () => {
        oe.current = null, G?.();
      },
      onMove: _e,
      onAbort: () => {
        N.current = null, ce(null), Te(null);
      },
      onCommit: () => {
        const xe = N.current;
        if (N.current = null, ce(null), Te(null), !!xe)
          if (xe.kind === "move") {
            const se = s.find(
              (St) => St.id === xe.targetTrackId
            );
            se && se.kind !== xe.sourceTrackKind ? v(
              t === "zh-CN" ? `「${za(xe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${xe.sourceTrackKind} clip onto ${se.kind} track`
            ) : se && se.locked ? he(se) : A && (xe.currentStartFrame !== xe.origStartFrame || xe.targetTrackId !== xe.sourceTrackId) && A(
              xe.clipId,
              xe.targetTrackId,
              ht(xe.currentStartFrame, T)
            );
          } else xe.kind === "trim-in" && z ? xe.deltaFrames !== 0 && z(
            xe.clipId,
            "in",
            ht(xe.deltaFrames, T)
          ) : xe.kind === "trim-out" && z && xe.deltaFrames !== 0 && z(
            xe.clipId,
            "out",
            ht(xe.deltaFrames, T)
          );
      },
      onCommitError: (xe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", xe), v(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    oe.current = dt;
  }, wt = (d, I) => {
    const i = I.timelineStart.value, x = Math.max(1, kt(I, T)), F = i + x, C = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let re;
    if (C && C.width > 0) {
      const xt = Math.min(
        1,
        Math.max(0, (d.clientX - C.left) / C.width)
      );
      re = Math.round(xt * W);
    } else
      re = Math.round(i + x / 2);
    const Pe = st(re, {
      excludeClipId: I.id,
      laneWidthPx: C?.width
    }), it = ka(T);
    return x >= it * 2 ? Math.min(F - it, Math.max(i + it, Pe.frame)) : Math.min(F - 1, Math.max(i + 1, Pe.frame));
  }, Et = (d, I, i) => {
    if (ae === "blade") {
      if (d.stopPropagation(), he(I)) return;
      const x = i.timelineStart.value, F = Math.max(1, kt(i, T)), _ = x + F, C = ka(T), re = Re && Re.clipId === i.id ? Re.frame : wt(d, i);
      if (F < C * 2 || re - x < C || _ - re < C) {
        v(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${C} 帧` : `Cannot split: both resulting segments must be at least ${C} frames`
        ), Fe(null);
        return;
      }
      M ? M(i.id, re) : (p(ht(re, T)), g(i.id)), Fe(null);
      return;
    }
    S(i.id);
  }, m = (d, I, i) => {
    if (!L) return;
    const x = d.kind === "audio" ? "audio" : "video", F = I ? s.find((C) => C.id === I) : (() => {
      const C = s.filter((Pe) => Pe.kind === x);
      return C.find((Pe) => !Pe.locked) ?? C[0];
    })();
    if (!F) return;
    if (F.kind !== x) {
      v(
        t === "zh-CN" ? `「${d.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${za(F.kind)}」轨道` : `Incompatible track kind for ${d.label}`
      );
      return;
    }
    if (he(F)) return;
    L(F.id, {
      mediaAssetId: d.mediaAssetId,
      label: d.label,
      kind: d.kind,
      atFrame: i ?? n.value,
      durationFrames: Math.min(d.durationFrames, Math.round(T * 4)),
      mode: "insert"
    });
    const _ = Ae.get(F.id);
    v(
      t === "zh-CN" ? `已将素材插入到 ${_?.shortLabel ?? F.name}` : `Inserted media onto ${_?.shortLabel ?? F.name}`
    );
  }, y = (d, I) => {
    d.preventDefault();
    const i = d.dataTransfer?.getData("application/x-ovs-media");
    if (i)
      try {
        const x = JSON.parse(i), F = d.currentTarget.getBoundingClientRect(), _ = F.width > 0 ? Math.min(1, Math.max(0, (d.clientX - F.left) / F.width)) : 0, C = Math.round(_ * W);
        m(x, I.id, C);
      } catch {
      }
  }, B = r.useCallback(() => {
    const d = te.current;
    if (!d || !w) {
      te.current = null, ue(null);
      return;
    }
    const I = d.text.trim();
    if (!I) {
      te.current = null, ue(null);
      return;
    }
    const i = Math.max(0, Math.round(d.startFrame)), x = Math.max(i + 1, Math.round(d.endFrame));
    te.current = null, ue(null), w(d.trackId, d.clipId, {
      id: d.cueId,
      range: ja(
        ht(i, T),
        ht(x - i, T)
      ),
      text: I
    });
  }, [w, T]), me = r.useCallback(() => {
    te.current = null, ue(null);
  }, []), ct = (d) => {
    if (he(d) || !w) return;
    const I = d.clips[0];
    if (!I) return;
    const i = Math.max(0, n.value), x = Math.max(12, Math.round(T * 2)), F = `cue_custom_${Date.now().toString(36).slice(-5)}`, _ = {
      id: F,
      range: ja(
        ht(i, T),
        ht(x, T)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    w(d.id, I.id, _), ee.current.open();
    const C = {
      trackId: d.id,
      clipId: I.id,
      cueId: F,
      text: _.text,
      startFrame: i,
      endFrame: i + x
    };
    te.current = C, ue(C);
  }, Pt = l.filter(
    (d) => rs(d, Je)
  ), At = c.slice(-3).reverse(), Wt = At.length > 0 ? At.map((d) => ({
    id: d.id,
    name: Tt[d.role].displayNameZh,
    color: Tt[d.role].colorHex,
    text: d.summaryZh
  })) : Pt.map((d) => ({
    id: d.botId,
    name: d.displayNameZh,
    color: d.colorHex,
    text: d.actionBubbleZh
  })), yt = (d) => Pt.find((I) => I.targetAnchor === d) ?? null, ea = (d) => {
    const I = on(d.id, 36), i = I.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${i} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: I.map((x, F) => {
          const _ = Math.max(2, x * 12);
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
      className: `aio-timeline-dock ${ae === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ae,
      "data-snapping-enabled": ge ? "true" : "false",
      "data-track-density": ze,
      style: {
        "--aio-track-row-height": `${is[ze]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Wt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Wt.map((d) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              We && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: We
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
                  className: `aio-tool-btn ${ae === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ae === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    de("select"), Fe(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ae === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ae === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => de("blade"),
                  children: t === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${ge ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": ge,
                title: "磁吸对齐开关 (N)",
                onClick: () => ye((d) => !d),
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
                disabled: De || !o,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: u,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: De || !o || !R,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: P,
                children: t === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: De,
                onClick: bt,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: De,
                onClick: H,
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
                disabled: !b || !D,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => D?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !j || !Y,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Y?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ye ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Ye,
                onClick: () => qe((d) => !d),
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
                children: qt(n)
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
                max: ie,
                step: 1,
                value: n.value,
                onChange: (d) => p(ht(Number(d.target.value), T))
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
                ].map((d) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${ze === d.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${d.id}`,
                    "aria-pressed": ze === d.id,
                    title: `${t === "zh-CN" ? d.zh : d.en} (${d.px}px)`,
                    onClick: () => Xe(d.id),
                    children: t === "zh-CN" ? d.zh : d.en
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
                  "aria-label": t === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: t === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: k <= $t,
                  onClick: () => Qe((d) => Ra(d, "out")),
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
                  value: k,
                  onChange: (d) => Qe(Number(d.target.value))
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
                  disabled: k >= Ft,
                  onClick: () => Qe((d) => Ra(d, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(k * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => je(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${X ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": X,
                title: X ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ne?.(),
                children: X ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ye && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ie.map((d) => {
            const I = Dt(d.label), i = (d.durationFrames / Math.max(1, T)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (x) => {
                  x.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(d)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: I }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    i,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${d.mediaAssetId}`,
                      onClick: () => m(d),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              d.mediaAssetId
            );
          }) })
        ] }),
        De && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: Se, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: k > 1 ? `${Math.round(k * 100)}%` : "100%" },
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
                      disabled: !Q,
                      onClick: () => Q?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: be,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": ie,
                    "aria-valuenow": n.value,
                    tabIndex: 0,
                    onPointerDown: Rt,
                    children: [
                      $e.map((d) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${d.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${d.pct}%` },
                          children: d.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: d.label })
                        },
                        d.frame
                      )),
                      we !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, we / Math.max(1, W) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${at}%` },
                          title: qt(n)
                        }
                      )
                    ]
                  }
                )
              ] }),
              s.map((d) => {
                const I = Ae.get(d.id), i = I?.anchor ?? `track:${d.id}`, x = I?.shortLabel ?? d.name, F = yt(i), _ = J !== null && J.kind === "move" && J.targetTrackId === d.id && J.sourceTrackId !== d.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${d.locked ? "aio-track-locked" : ""} ${_ ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${d.id}`,
                    "data-track-id": d.id,
                    "data-track-kind": d.kind,
                    "data-track-locked": d.locked ? "true" : "false",
                    "data-ovs-target": i,
                    style: F ? {
                      boxShadow: `inset 0 0 0 1.5px ${F.colorHex}`,
                      background: `${F.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: x }),
                          F && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${i}`,
                              style: { background: F.colorHex },
                              children: F.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          d.kind === "subtitle" && w && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => ct(d),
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
                              onClick: () => K?.(d.id),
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
                              onClick: () => E(d.id),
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
                              onClick: () => $(d.id),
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
                          onDragOver: (C) => C.preventDefault(),
                          onDrop: (C) => y(C, d),
                          onMouseLeave: () => {
                            Re?.trackId === d.id && Fe(null);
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
                            Oe.filter((C) => C.isDownbeat).map((C) => {
                              const re = Math.min(
                                100,
                                C.frame / Math.max(1, W) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${re}%` },
                                  "aria-hidden": "true"
                                },
                                `${d.id}-${C.id}`
                              );
                            }),
                            we !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, we / Math.max(1, W) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Re && Re.trackId === d.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Re.frame / Math.max(1, W) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${at}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            d.kind === "subtitle" ? d.clips.flatMap(
                              (C) => C.subtitleCues.map((re) => {
                                const Pe = re.range.startTime.value, it = Math.max(1, re.range.duration.value), xt = Pe / Math.max(1, W) * 100, Ot = Math.max(
                                  8,
                                  it / Math.max(1, W) * 100
                                ), gt = pe !== null && pe.cueId === re.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${gt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${re.id}`,
                                    style: {
                                      left: `${xt}%`,
                                      width: `${Ot}%`,
                                      opacity: d.muted ? 0.45 : 1
                                    },
                                    onClick: () => S(C.id),
                                    onDoubleClick: (le) => {
                                      if (le.stopPropagation(), he(d)) return;
                                      ee.current.open();
                                      const He = {
                                        trackId: d.id,
                                        clipId: C.id,
                                        cueId: re.id,
                                        text: re.text,
                                        startFrame: Pe,
                                        endFrame: Pe + it
                                      };
                                      te.current = He, ue(He);
                                    },
                                    children: gt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (le) => le.stopPropagation(),
                                        onPointerDown: (le) => le.stopPropagation(),
                                        onBlur: (le) => {
                                          const He = le.relatedTarget, _e = !!(He && le.currentTarget.contains(He));
                                          ee.current.handleBlur(
                                            _e,
                                            B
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
                                              value: pe.text,
                                              onChange: (le) => {
                                                const He = le.target.value;
                                                ue((_e) => {
                                                  const dt = _e ? { ..._e, text: He } : null;
                                                  return te.current = dt, dt;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), ee.current.handleKeyDown(
                                                  le.key,
                                                  B,
                                                  me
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
                                              value: pe.startFrame,
                                              onChange: (le) => {
                                                const He = Number(le.target.value);
                                                ue((_e) => {
                                                  const dt = _e ? { ..._e, startFrame: He } : null;
                                                  return te.current = dt, dt;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), ee.current.handleKeyDown(
                                                  le.key,
                                                  B,
                                                  me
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
                                              value: pe.endFrame,
                                              onChange: (le) => {
                                                const He = Number(le.target.value);
                                                ue((_e) => {
                                                  const dt = _e ? { ..._e, endFrame: He } : null;
                                                  return te.current = dt, dt;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), ee.current.handleKeyDown(
                                                  le.key,
                                                  B,
                                                  me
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
                                                ee.current.handleExplicitSave(
                                                  B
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
                                        children: re.text
                                      }
                                    )
                                  },
                                  re.id
                                );
                              })
                            ) : d.clips.map((C) => {
                              const re = J?.clipId === C.id, Pe = re ? J.currentStartFrame : C.timelineStart.value, it = re ? J.currentDurationFrames : Math.max(1, kt(C, T)), xt = Pe / Math.max(1, W) * 100, Ot = Math.max(
                                4,
                                it / Math.max(1, W) * 100
                              ), gt = C.id === o, le = `clip:${C.id}`, He = yt(le);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": gt,
                                  "data-testid": `timeline-clip-${C.id}`,
                                  "data-clip-start-frame": Pe,
                                  "data-clip-duration-frames": it,
                                  "data-ovs-target": le,
                                  className: `timeline-clip ${In(d.kind)} ${gt ? "clip-selected" : ""} ${re ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${xt}%`,
                                    width: `${Ot}%`,
                                    opacity: d.muted ? 0.45 : 1,
                                    ...He ? {
                                      borderColor: He.colorHex,
                                      boxShadow: `0 0 0 1.5px ${He.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (_e) => vt(_e, "move", d, C),
                                  onMouseMove: (_e) => {
                                    if (ae !== "blade" || d.locked) return;
                                    const dt = wt(_e, C);
                                    Fe({
                                      trackId: d.id,
                                      clipId: C.id,
                                      frame: dt
                                    });
                                  },
                                  onClick: (_e) => Et(_e, d, C),
                                  onKeyDown: (_e) => {
                                    (_e.key === "Enter" || _e.key === " ") && (_e.preventDefault(), S(C.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${C.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (_e) => vt(_e, "trim-in", d, C)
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
                                      C.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${C.id}`,
                                          title: `公式与架构动效 · ${C.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      C.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${C.id}`,
                                          title: `3D 动效 · ${C.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!C.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${C.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      He && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${C.id}`,
                                          style: { background: He.colorHex },
                                          children: He.displayNameZh
                                        }
                                      )
                                    ] }),
                                    d.kind === "audio" && ea(C),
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
                                    re && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Tn(J.deltaFrames, T)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${C.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (_e) => vt(_e, "trim-out", d, C)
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
const En = {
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
function $n(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function ls({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: o,
  conflictAuditLog: l,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: b,
  onSelectOption: j,
  onFreeformReply: f,
  onToggleSplitComparePatch: h,
  onToggleAutoApprovePolicy: S,
  onRollbackConflictAudit: p
}) {
  const [g, M] = r.useState(""), [A, z] = r.useState({}), R = En[a.triggerKind], V = o ?? ys, H = [...a.options].sort((w, D) => w.recommended && !D.recommended ? -1 : !w.recommended && D.recommended ? 1 : 0), K = s ? Math.round(
    s.steps.reduce((w, D) => {
      const Y = A[D.stepId], O = Y?.enabledByUser ?? D.enabledByUser, G = !!Y?.downgradeToLocal;
      return !O || G || D.routeTier !== "external_paid_hero" ? w : w + D.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, E = (w) => {
    w.preventDefault();
    const D = g.trim();
    D && (f(a, D), M(""));
  }, $ = n?.candidates[0] ?? null, U = Dt(a.pausedNodeId), Q = new Set(c), L = (l ?? []).filter(
    (w) => !Q.has(w.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${R.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": R.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? R.badgeZh : R.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${U}` : `Paused: ${U}` })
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
                    (K ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((w) => {
                const D = A[w.stepId], Y = D?.enabledByUser ?? w.enabledByUser, O = !!D?.downgradeToLocal, G = $n(w, O);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Y ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": O ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Y,
                            onChange: (q) => z((Z) => ({
                              ...Z,
                              [w.stepId]: {
                                ...Z[w.stepId],
                                enabledByUser: q.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${G.cls}`, children: G.label }),
                        w.routeTier === "external_paid_hero" && !O && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => z((q) => ({
                              ...q,
                              [w.stepId]: {
                                ...q[w.stepId],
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
        a.triggerKind === "multi_bot_conflict_decision" && n && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              n.cascadingConflict && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                n.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              n.status === "all_fail_qc" && n.failingQcItemsZh && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ e.jsx("ul", { children: n.failingQcItemsZh.map((w) => /* @__PURE__ */ e.jsx("li", { children: w }, w)) })
              ] }),
              $ && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    $.score.weightedTotal,
                    " 分"
                  ] }),
                  h && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${b === $.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => h(
                        $.candidateId,
                        $.patchPayload
                      ),
                      children: b === $.candidateId ? "退出分屏对比" : "分屏对比"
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((w, D) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      D + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((Y) => Dt(Y)).join(" + "),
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
                        checked: V.mode === "authorized_bot_auto",
                        onChange: (w) => S(w.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      V.mode === "authorized_bot_auto" ? `开启 · >=${V.minOutcomeScore}分且领先+${V.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              L.length > 0 && p && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: L.slice(-2).map((w, D) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  D + 1,
                  " · ",
                  w.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${w.auditId}`,
                    onClick: () => p(w.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, w.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: H.map((w) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${w.optionId}`,
            "data-action-type": w.actionType,
            onClick: () => j(a, w, A),
            children: w.labelZh
          },
          w.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: E, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: g,
              onChange: (w) => M(w.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Fn = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], Dn = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Rn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function La(t) {
  const a = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(a) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(a) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(a) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(a) ? "project" : "file";
}
function Pn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function Ni({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: o,
  activeComparePatchId: l,
  activeCompareCandidateId: c = null,
  guardrailMessage: b,
  permissionMode: j = "ask_before_generating",
  budgetGuard: f = Xa,
  costLedger: h = [],
  activeExecutionPlan: S = null,
  pendingNeedsMeCards: p = [],
  conflictSessions: g = [],
  autoApprovePolicy: M,
  conflictAuditLog: A = [],
  rolledBackAuditIds: z = [],
  initialCostLedgerOpen: R = !1,
  roomTitle: V = null,
  roomMode: H = "local_builtin_studio",
  orcaConnected: K = !1,
  discoveredBots: E,
  defaultResponderBotId: $ = "director-bot",
  roomMessages: U = [],
  harnessManifest: Q,
  continueInOrcaNote: L = null,
  queuedFollowUps: w = [],
  initialTeamMenuOpen: D = !1,
  initialMoreMenuOpen: Y = !1,
  initialMembersPopoverOpen: O = !1,
  onSetDefaultResponderBotId: G,
  onOpenManageBotsDrawer: q,
  onOpenImportOrcaGroupWizard: Z,
  onOpenCreateTeamTemplateWizard: X,
  onContinueInOrca: ne,
  onSendRoomMessage: ae,
  onInterruptTurn: de,
  onQueueFollowUp: ge,
  onRunFourBotDemo: ye,
  onSendInstruction: k,
  onAcceptPatch: je,
  onRetryPatch: Ce,
  onRejectPatch: Ge,
  onToggleComparePatch: ze,
  onPromoteTakeProposal: Xe,
  onChangePermissionMode: fe,
  onUpdateBudgetCap: Ye,
  onSelectNeedsMeOption: qe,
  onFreeformNeedsMeReply: Re,
  onToggleSplitCompareCandidate: Fe,
  onToggleAutoApprovePolicy: we,
  onRollbackConflictAudit: Te,
  shotRoutingPreview: J = null,
  onOpenModelSettings: ce
}) {
  const [pe, ue] = r.useState(""), [We, ve] = r.useState(D), [ke, Ne] = r.useState(Y), [be, Se] = r.useState(
    O
  ), [Me, Le] = r.useState(R), [Be, Ee] = r.useState([]), [N, te] = r.useState(!1), [ee, oe] = r.useState(""), [et, Je] = r.useState(!1), [v, T] = r.useState(!1), [ie, W] = r.useState(!1), [Ue, De] = r.useState({}), Ae = r.useRef(null), Oe = r.useRef(null), tt = r.useRef(null), Ie = r.useRef(null), $e = qa(h), at = E && E.length > 0 ? E : js($), Ve = H === "orca_linked_group" ? at.filter(
    (i) => i.origin === "orca_real_bot" && (i.linkState === "linked_ready" || i.linkState === "needs_mcp_setup")
  ) : at.filter((i) => i.origin === "builtin_local_perspective"), nt = Ve.filter(
    (i) => i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused
  ).length, Qe = nt > 0 ? "orca_linked_group" : "local_builtin_studio", ot = Ve.find((i) => i.botId === $) ?? Ve[0] ?? null, lt = Q ?? ks({
    roomMode: Qe,
    orcaConnected: K,
    linkedBotCount: nt
  }), st = [...U].reverse().find(
    (i) => i.turnTrace && (i.turnTrace.state === "working" || i.turnTrace.state === "thinking" || i.turnTrace.state === "queued")
  ), Ze = () => {
    ve(!1), Ne(!1), Se(!1);
  }, he = () => {
    te(!1), W(!1), Je(!1), T(!1), Le(!1);
  }, u = We || ke || be || N || ie || et || v || Me;
  r.useEffect(() => {
    if (!u) return;
    const i = (F) => {
      F.key === "Escape" && (Ze(), he());
    }, x = (F) => {
      const _ = F.target;
      if (_ instanceof Node) {
        if (!Ae.current?.contains(_)) {
          Ze(), he();
          return;
        }
        Oe.current?.contains(_) || Ze(), tt.current?.contains(_) || he();
      }
    };
    return document.addEventListener("keydown", i), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", i), document.removeEventListener("mousedown", x);
    };
  }, [u]);
  const P = (i) => {
    i && (i.style.height = "auto", i.style.height = `${Math.min(120, Math.max(40, i.scrollHeight))}px`);
  }, bt = (i) => {
    ue(i), i.startsWith("/") ? (Je(!0), W(!1), T(!1), Le(!1)) : Je(!1), /(?:^|\s)@[^\s"]*$/.test(i) ? (W(!0), T(!1), Le(!1)) : W(!1);
  }, Ct = (i) => {
    const x = i.trim().replace(/^["']|["']$/g, "");
    if (!x) return;
    const F = x.split(/[/\\]/).pop() ?? x, _ = {
      attachmentId: `att_${Date.now()}_${Be.length + 1}`,
      kind: La(F),
      filePath: x,
      displayName: F
    };
    Ee(
      (C) => C.some((re) => re.filePath === x) ? C : [...C, _]
    ), oe(""), te(!1);
  }, Rt = (i) => {
    i.preventDefault();
    const x = Array.from(i.dataTransfer?.files ?? []);
    if (x.length === 0) return;
    const F = x.map((_, C) => ({
      attachmentId: `att_drop_${Date.now()}_${C}`,
      kind: La(_.name),
      filePath: _.path || `/dropped/${_.name}`,
      displayName: _.name,
      ..._.type ? { mimeType: _.type } : {},
      ...Number.isFinite(_.size) ? { sizeBytes: _.size } : {}
    }));
    Ee((_) => [..._, ...F]);
  }, vt = (i = !1) => {
    const x = pe.trim();
    if (!(!x && Be.length === 0)) {
      if (i && ge) {
        ge(x), ue(""), Ie.current && (Ie.current.style.height = "auto");
        return;
      }
      ae ? ae({
        content: x,
        ...Be.length > 0 ? { attachments: Be } : {}
      }) : k(x), ue(""), Ee([]), he(), Ie.current && (Ie.current.style.height = "auto");
    }
  }, wt = (i) => {
    i.preventDefault(), vt(!1);
  }, Et = (i) => {
    i.key === "Enter" && !i.shiftKey && !i.nativeEvent.isComposing && (i.preventDefault(), vt(!!st));
  }, m = (i) => {
    const x = i.displayName.replace(/\s+/g, ""), F = pe.replace(
      /(?:^|\s)@[^\s"]*$/,
      (_) => _.startsWith(" ") ? ` @${x} ` : `@${x} `
    );
    ue(
      F === pe ? `${pe}@${x} ` : F
    ), W(!1);
  }, y = (i) => {
    De((x) => ({
      ...x,
      [i]: !x[i]
    }));
  }, B = () => {
    fe?.(j === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, me = ot ? ot.displayName : "分镜导演", ct = lt.mcpServers[0], Pt = V?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), At = Qe === "orca_linked_group" ? `${nt} 位真实 Bot 已连接 · 默认负责人：${me}` : `本地协作模式 · 默认负责人：${me}（连接 Orca 后可切换真实团队）`, Wt = new Set(z), yt = [...A].reverse().find((i) => !Wt.has(i.auditId)), ea = n.length > 0 || o.length > 0, d = U.length > 0 || p.length > 0 || !!(J && J.length > 0) || !!(yt && Te), I = `$${$e.toFixed(2)}/$${Pn(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: Ae,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Qe,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Oe,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Qe === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Qe === "orca_linked_group" ? "green" : "muted",
                    title: At,
                    "aria-label": At
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: Pt, children: Pt }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": be,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${me}）`,
                    onClick: () => {
                      const i = !be;
                      Ze(), Se(i);
                    },
                    children: [
                      Ve.length,
                      " 人"
                    ]
                  }
                ),
                p.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      p.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${We ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": We,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const i = !We;
                      Ze(), ve(i);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${ke ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": ke,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const i = !ke;
                      Ze(), Ne(i);
                    },
                    children: "···"
                  }
                )
              ] }),
              be && /* @__PURE__ */ e.jsxs(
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
                        me,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Qe === "orca_linked_group" ? `${nt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ve.map((i) => {
                      const x = i.botId === ot?.botId, F = i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused, _ = F ? "dot-ok" : i.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${i.botId}`,
                          "data-origin": i.origin,
                          "data-link-state": i.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": F ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${_}`,
                                  "data-testid": `member-dot-${i.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: i.displayName })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${x ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${i.botId}`,
                                title: x ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${i.displayName}）`,
                                "aria-label": `设 ${i.displayName} 为默认负责人`,
                                "aria-pressed": x,
                                onClick: () => {
                                  G?.(i.botId), Se(!1);
                                },
                                children: x ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        i.botId
                      );
                    })
                  ]
                }
              ),
              We && /* @__PURE__ */ e.jsxs(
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
                          ve(!1), Z?.();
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
                          ve(!1), X?.();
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
                          ve(!1), q?.();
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
                          ve(!1), ne?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    ct && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ct.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: ct.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              ke && /* @__PURE__ */ e.jsxs(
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
                          Ne(!1), ye("brand-15s-flagship");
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
                          Ne(!1), ye("tech-unboxing-15s");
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
                          Ne(!1), ye("mood-color-demo");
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
                          Ne(!1), he(), Le((i) => !i);
                        },
                        children: [
                          "费用账本（",
                          I,
                          "）"
                        ]
                      }
                    ),
                    ce && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Ne(!1), ce();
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
            onClick: Ze,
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
              b && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: b
                }
              ),
              !d && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Fn.map((i) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ae ? ae({ content: i }) : k(i);
                    },
                    children: i
                  },
                  i
                )) })
              ] }),
              U.map((i) => {
                const x = i.turnTrace, F = !!Ue[i.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${i.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${i.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: i.senderName }),
                        x && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${x.state}`,
                            "data-testid": `turn-state-pill-${i.messageId}`,
                            children: Dn[x.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: i.content }),
                      i.attachments && i.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: i.attachments.map((_) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        _.displayName
                      ] }, _.attachmentId)) }),
                      x?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${i.messageId}`,
                          children: [
                            "💭 ",
                            x.thinkingSummary
                          ]
                        }
                      ),
                      x && x.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${i.messageId}`,
                            "aria-expanded": F,
                            onClick: () => y(i.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                x.toolCalls.length,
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
                            "data-testid": `turn-tool-calls-drawer-${i.messageId}`,
                            children: x.toolCalls.map((_) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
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
                      x?.artifactLinks && x.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${i.messageId}`,
                          children: x.artifactLinks.map((_) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            _.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            _.labelZh
                          ] }, _.artifactId))
                        }
                      ),
                      x && (x.state === "working" || x.state === "thinking" || x.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${i.messageId}`,
                          onClick: () => de?.(i.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  i.messageId
                );
              }),
              J && J.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        J.reduce((i, x) => i + x.estimatedCostUsd, 0).toFixed(2),
                        J.some((i) => i.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: J.map((i, x) => {
                      const F = i.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${x + 1}`,
                          "data-channel": i.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              x + 1,
                              " 镜 ·",
                              " ",
                              i.shotSemanticClass === "title_typography" ? "标题字卡" : i.shotSemanticClass === "infographic_motion" ? "数据动效" : i.shotSemanticClass === "brand_endcard" ? "品牌落版" : i.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: F ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: F ? "本地动效 / AE · $0.00" : `${i.selectedModelIds.map((_) => Dt(_)).join(" + ")} · $${i.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        i.shotId
                      );
                    }) })
                  ]
                }
              ),
              p.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: p.map((i) => {
                const x = i.conflictId ? g.find(
                  (_) => _.conflictId === i.conflictId
                ) ?? null : null, F = (i.planId && S?.planId === i.planId, S);
                return /* @__PURE__ */ e.jsx(
                  ls,
                  {
                    locale: t,
                    card: i,
                    activePlan: F,
                    conflictSession: x,
                    autoApprovePolicy: M,
                    conflictAuditLog: A,
                    rolledBackAuditIds: z,
                    activeCompareCandidateId: c,
                    onSelectOption: (_, C, re) => qe?.(_, C, re),
                    onFreeformReply: (_, C) => Re?.(_, C),
                    onToggleSplitComparePatch: Fe,
                    onToggleAutoApprovePolicy: we,
                    onRollbackConflictAudit: Te
                  },
                  i.decisionId
                );
              }) }),
              yt && Te && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      yt.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      yt.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Te(yt.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              d && ea && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + o.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((i) => {
                    const x = Rn(i.authorBotId), F = l === i.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${i.patchId}`,
                        style: { borderLeftColor: x.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${x.colorHex}26`,
                                  color: x.colorHex,
                                  borderColor: `${x.colorHex}66`
                                },
                                children: x.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: i.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${i.patchId}`,
                                onClick: () => je(i.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${i.patchId}`,
                                onClick: () => ze(i.patchId),
                                children: F ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${i.patchId}`,
                                onClick: () => Ce(i.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${i.patchId}`,
                                onClick: () => Ge(i.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      i.patchId
                    );
                  }),
                  o.slice(0, 3).map((i) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${i.takeId}`,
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
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: i.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${i.takeId}`,
                            onClick: () => Xe(i.clipId, i.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    i.id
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
            onSubmit: wt,
            onDragOver: (i) => i.preventDefault(),
            onDrop: Rt,
            children: [
              Me && /* @__PURE__ */ e.jsxs(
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
                        I
                      ] })
                    ] }),
                    Ye && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((i) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${f.runCostCapUsd === i.run ? "aio-btn-active" : ""}`,
                          onClick: () => Ye(i.run, i.proj),
                          children: i.label
                        },
                        i.label
                      )),
                      ce && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: ce,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    h.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: h.slice(-6).map((i) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Dt(i.stepId),
                        " ·",
                        " ",
                        Dt(i.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (i.actualCostUsd ?? i.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, i.entryId)) })
                  ]
                }
              ),
              N && /* @__PURE__ */ e.jsxs(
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
                        value: ee,
                        onChange: (i) => oe(i.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => Ct(ee),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              ie && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Ve.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${i.botId}`,
                      onClick: () => m(i),
                      children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "@",
                          i.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { children: i.specialtySummary })
                      ]
                    },
                    i.botId
                  ))
                }
              ),
              et && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: lt.slashCommands.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${i.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${i.command.slice(1)}`,
                      disabled: !i.available,
                      onClick: () => {
                        ue(`${i.command} `), Je(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: i.command }),
                          /* @__PURE__ */ e.jsx("span", { children: i.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: i.available ? i.descriptionZh : i.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    i.command
                  ))
                }
              ),
              v && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: lt.installedSkills.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${i.skillId}`,
                      onClick: () => {
                        ue(i.triggerPromptZh), T(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: i.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: i.descriptionZh })
                      ]
                    },
                    i.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                Be.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Be.map((i) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${i.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            i.kind === "image" ? "🖼️" : i.kind === "video" ? "🎞️" : i.kind === "audio" ? "🎵" : "📄",
                            " ",
                            i.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${i.displayName}`,
                              onClick: () => Ee(
                                (x) => x.filter(
                                  (F) => F.attachmentId !== i.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      i.attachmentId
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
                    ref: Ie,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${me}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: pe,
                    onChange: (i) => {
                      bt(i.target.value), P(i.target);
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
                            className: `ovs-composer-icon-btn ${N ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const i = !N;
                              he(), te(i);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${ie ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const i = !ie;
                              he(), W(i);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${et ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const i = !et;
                              he(), Je(i);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${v ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const i = !v;
                              he(), T(i);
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
                            className: `ovs-composer-pill-btn ${j === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": j,
                            "aria-pressed": j === "generate_without_asking",
                            title: j === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: B,
                            children: j === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Me ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Me,
                            title: `点击展开费用账本（单次上限 $${f.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const i = !Me;
                              he(), Le(i);
                            },
                            children: I
                          }
                        ),
                        st ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => de?.(st.messageId),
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
                              onClick: () => vt(!0),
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
const ga = 0.25, Na = 4, ca = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ba = [0.5, 1, 1.5, 2, 3], mt = 480, pt = 270;
function Ha(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(ga, Math.min(Na, t));
  return Math.round(a * 100) / 100;
}
function Wa(t, a) {
  if (a === "in")
    return ca.find((n) => n > t + 1e-4) ?? Na;
  for (let s = ca.length - 1; s >= 0; s -= 1) {
    const n = ca[s];
    if (n < t - 1e-4)
      return n;
  }
  return ga;
}
function An(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function ua(t, a) {
  const s = Xt(t.rate), n = Xt(a);
  return s.num === n.num && s.den === n.den ? t.value : Ga(t, a, "nearest").value;
}
function On(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, o = Math.max(0, ua(a, n)), l = t.filter((f) => f.kind === "subtitle");
  if (l.length === 0) return [];
  const c = l.some((f) => f.solo), b = l.filter(
    (f) => !f.muted && (!c || f.solo)
  ), j = [];
  for (const f of b)
    for (const h of f.clips)
      if (h.enabled)
        for (const S of h.subtitleCues) {
          if (!S.text || S.text.trim().length === 0) continue;
          const p = Math.max(0, ua(S.range.startTime, n)), g = Math.max(1, ua(S.range.duration, n)), M = p + g;
          p <= o && o < M && j.push(S);
        }
  return j;
}
function zn(t, a, s) {
  const n = Math.max(0, Ke(s));
  let o = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || g.muted)) {
      for (const M of g.clips) {
        if (!M.enabled) continue;
        const A = Ke(M.timelineStart), z = A + Math.max(0.04, Ke(M.sourceRange.duration));
        if (n >= A - 1e-4 && n <= z + 1e-4) {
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
  if (o || (o = a), !o || !o.transitionIn && !o.transitionOut)
    return null;
  const l = Ke(o.timelineStart), c = Math.max(0.04, Ke(o.sourceRange.duration)), b = l + c;
  if (n < l - 1e-4 || n > b + 1e-4)
    return null;
  const j = t.tracks.find(
    (g) => g.clips.some((M) => M.id === o.id)
  ), f = j ? [...j.clips].sort(
    (g, M) => Ke(g.timelineStart) - Ke(M.timelineStart)
  ) : [], h = f.findIndex((g) => g.id === o.id), S = h > 0 ? f[h - 1] ?? null : null, p = h >= 0 && h < f.length - 1 ? f[h + 1] ?? null : null;
  if (o.transitionIn) {
    const g = o.transitionIn, M = Math.max(0.04, Math.min(g.durationSec, c * 0.5)), A = n - l;
    if (A >= -1e-4 && A <= M + 1e-4) {
      const z = Math.max(0.02, Math.min(0.98, A / M)), R = wa(g.presetId);
      return {
        edge: "in",
        clipId: o.id,
        transition: g,
        progress: z,
        displayNameZh: R.displayNameZh,
        displayNameEn: R.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: z,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: S?.id,
          toSeed: o.id,
          fadeFromBlack: S === null
        }
      };
    }
  }
  if (o.transitionOut) {
    const g = o.transitionOut, M = Math.max(0.04, Math.min(g.durationSec, c * 0.5)), A = b - M;
    if (n >= A - 1e-4 && n <= b + 1e-4) {
      const z = Math.max(0.02, Math.min(0.98, (n - A) / M)), R = wa(g.presetId);
      return {
        edge: "out",
        clipId: o.id,
        transition: g,
        progress: z,
        displayNameZh: R.displayNameZh,
        displayNameEn: R.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: z,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: o.id,
          toSeed: p?.id,
          fadeToBlack: p === null
        }
      };
    }
  }
  return null;
}
function Ua(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Vs.safeParse(s.templateId);
  if (!n.success) return null;
  const o = Ja(n.data), l = Zs.safeParse({
    ...o.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    nameZh: o.nameZh,
    nameEn: o.nameEn,
    params: l.success ? l.data : o.defaultParams
  };
}
function Ln(t, a, s, n) {
  const o = Math.max(0, Ke(s));
  let l = null, c = null;
  for (const f of t.tracks)
    if (!(f.kind !== "video" || f.muted)) {
      for (const h of f.clips) {
        if (!h.enabled) continue;
        const S = Ke(h.timelineStart), p = Math.max(0.04, Ke(h.sourceRange.duration)), g = S + p;
        if (o >= S - 1e-4 && o <= g + 1e-4) {
          const M = Ua(h);
          if (M) {
            l = h, c = M;
            break;
          }
        }
      }
      if (l && c)
        break;
    }
  if (l && c) {
    const f = Ke(l.timelineStart), h = Math.max(0, o - f), S = Math.min(c.params.durationSec, h);
    return {
      ...c,
      clipId: l.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: S
    };
  }
  if (n)
    return null;
  const b = Ua(a);
  if (!a || !b)
    return null;
  const j = Math.min(
    b.params.durationSec,
    Math.max(0.35, b.params.durationSec * 0.35)
  );
  return {
    ...b,
    clipId: a.id,
    mode: "audition",
    localTimeSec: j
  };
}
function Va(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = ws.safeParse(s.templateId);
  if (!n.success) return null;
  const o = Qa(n.data), l = Ss.safeParse({
    ...o.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    titleZh: o.title,
    titleEn: o.titleEn,
    params: l.success ? l.data : o.defaultParams
  };
}
function Bn(t, a, s, n) {
  const o = Math.max(0, Ke(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled || !b.mathExplainer) continue;
        const j = Ke(b.timelineStart), f = Math.max(0.04, Ke(b.sourceRange.duration));
        if (o >= j - 1e-4 && o <= j + f + 1e-4) {
          const h = Jt(b.mathExplainer.templateId);
          return {
            clipId: b.id,
            scene: b.mathExplainer,
            titleZh: h.title,
            titleEn: h.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              b.mathExplainer.durationSec,
              Math.max(0, o - j)
            )
          };
        }
      }
  if (n || !a?.mathExplainer) return null;
  const l = Jt(a.mathExplainer.templateId);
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
function Hn(t, a, s, n) {
  const o = Math.max(0, Ke(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled || !b.motion3D) continue;
        const j = Ke(b.timelineStart), f = Math.max(0.04, Ke(b.sourceRange.duration));
        if (o >= j - 1e-4 && o <= j + f + 1e-4) {
          const h = Yt(b.motion3D.presetId);
          return {
            clipId: b.id,
            scene: b.motion3D,
            titleZh: h.title,
            titleEn: h.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(b.motion3D.durationSec, Math.max(0, o - j))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const l = Yt(a.motion3D.presetId);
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
function Wn(t, a, s, n) {
  const o = Math.max(0, Ke(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled) continue;
        const j = Ke(b.timelineStart), f = Math.max(0.04, Ke(b.sourceRange.duration));
        if (o >= j - 1e-4 && o <= j + f + 1e-4) {
          const h = Va(b);
          if (h)
            return {
              clipId: b.id,
              ...h,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(h.params.durationSec, Math.max(0, o - j))
            };
        }
      }
  if (n) return null;
  const l = Va(a);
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
function yi({
  locale: t,
  project: a,
  activeClip: s,
  activeGraph: n,
  luts: o,
  playhead: l,
  isPlaying: c,
  canUndo: b,
  canRedo: j,
  cursorsHidden: f,
  splitCompareOpen: h,
  splitPositionPct: S,
  comparePatch: p,
  isExpanded: g = !1,
  onToggleExpand: M,
  onTogglePlay: A,
  onUndo: z,
  onRedo: R,
  onToggleCursorsHidden: V,
  onToggleSplitCompare: H,
  onChangeSplitPosition: K
}) {
  const [E, $] = r.useState("16:9"), [U, Q] = r.useState(!1), [L, w] = r.useState("fit"), [D, Y] = r.useState(1), [O, G] = r.useState({
    x: 0,
    y: 0
  }), [q, Z] = r.useState(!1), [X, ne] = r.useState({ width: 0, height: 0 }), ae = r.useRef(null), de = r.useRef(null), ge = r.useRef(null), ye = r.useRef(null), k = r.useRef(null), je = r.useRef(null), Ce = r.useRef(null), Ge = r.useRef(null), ze = r.useRef(null), Xe = r.useRef(null), [fe, Ye] = r.useState(!1);
  r.useEffect(() => {
    const v = ae.current;
    if (!v) return;
    (() => {
      const W = v.getBoundingClientRect();
      if (W.width > 0 && W.height > 0) {
        const Ue = Math.floor(W.width), De = Math.floor(W.height);
        ne(
          (Ae) => Ae.width === Ue && Ae.height === De ? Ae : { width: Ue, height: De }
        );
      }
    })();
    let ie = null;
    return typeof ResizeObserver < "u" && (ie = new ResizeObserver((W) => {
      const Ue = W[0];
      if (!Ue) return;
      const De = Math.floor(Ue.contentRect.width), Ae = Math.floor(Ue.contentRect.height);
      De > 0 && Ae > 0 && ne(
        (Oe) => Oe.width === De && Oe.height === Ae ? Oe : { width: De, height: Ae }
      );
    }), ie.observe(v)), () => {
      ie?.disconnect();
    };
  }, []);
  const qe = r.useMemo(() => {
    if (X.width <= 0 || X.height <= 0) return null;
    const v = An(E), T = Math.max(1, X.width - 4), ie = Math.max(1, X.height - 4), W = Math.max(1, Math.floor(Math.min(T, ie * v))), Ue = Math.max(1, Math.floor(W / v));
    return { width: W, height: Ue };
  }, [X.width, X.height, E]), Re = L === "fit" ? 1 : D, Fe = L === "custom" && D > 1, we = r.useMemo(() => {
    if (!Fe) return { maxX: 0, maxY: 0 };
    const v = qe?.width ?? mt, T = qe?.height ?? pt, ie = X.width > 0 ? X.width : v, W = X.height > 0 ? X.height : T;
    return {
      maxX: Math.max(0, Math.round((v * D - ie) / 2)),
      maxY: Math.max(0, Math.round((T * D - W) / 2))
    };
  }, [Fe, qe, X.width, X.height, D]), Te = r.useCallback(
    (v, T) => ({
      x: Math.max(-we.maxX, Math.min(we.maxX, Math.round(v))),
      y: Math.max(-we.maxY, Math.min(we.maxY, Math.round(T)))
    }),
    [we.maxX, we.maxY]
  ), J = r.useMemo(
    () => Fe ? Te(O.x, O.y) : { x: 0, y: 0 },
    [Fe, Te, O.x, O.y]
  ), ce = r.useCallback(() => {
    w("fit"), Y(1), G({ x: 0, y: 0 });
  }, []), pe = r.useCallback((v) => {
    const T = Ha(v);
    w("custom"), Y(T), T <= 1 && G({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const v = ae.current;
    if (!v) return;
    const T = (ie) => {
      if (!(ie.ctrlKey || ie.metaKey)) return;
      ie.preventDefault();
      const W = ie.deltaY < 0 ? 1.2 : 1 / 1.2;
      w("custom"), Y((Ue) => {
        const De = Ha(Ue * W);
        return De <= 1 && G({ x: 0, y: 0 }), De;
      });
    };
    return v.addEventListener("wheel", T, { passive: !1 }), () => {
      v.removeEventListener("wheel", T);
    };
  }, []), r.useEffect(() => () => {
    Ge.current?.(), Ge.current = null;
  }, []);
  const ue = r.useMemo(() => Qt(o), [o]), We = r.useMemo(
    () => On(
      a.tracks,
      l,
      a.settings.fps
    ),
    [a.tracks, l, a.settings.fps]
  ), ve = r.useMemo(
    () => zn(a, s, l),
    [a, s, l]
  ), ke = r.useMemo(
    () => Ln(
      a,
      s,
      l,
      c
    ),
    [a, s, l, c]
  ), Ne = r.useMemo(
    () => Hn(a, s, l, c),
    [a, s, l, c]
  ), be = r.useMemo(
    () => Bn(
      a,
      s,
      l,
      c
    ),
    [a, s, l, c]
  ), Se = r.useMemo(
    () => Wn(
      a,
      s,
      l,
      c
    ),
    [a, s, l, c]
  ), Me = r.useMemo(() => {
    if (!h || !n)
      return null;
    const v = p ?? {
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
      const T = Cs(a, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: T.nodeGraphs.find((W) => W.id === n.id) ?? T.nodeGraphs[0] ?? n,
        luts: Qt(T.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: n,
        luts: ue,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [h, n, p, a, ue]);
  r.useEffect(() => {
    let v = !1;
    const T = $a(), ie = $a();
    return je.current = T, Ce.current = ie, Promise.all([
      T.initialize(ge.current),
      ie.initialize(k.current)
    ]).then(() => {
      v || Ye(!0);
    }), () => {
      v = !0, T.dispose(), ie.dispose(), je.current = null, Ce.current = null;
    };
  }, []), r.useEffect(() => {
    !fe || !n || !Ea(n)?.ok || (Fa({
      graph: n,
      luts: ue,
      activeClip: s,
      playhead: l,
      width: mt,
      height: pt,
      renderer: je.current ?? void 0,
      transitionBlend: ve?.blendOptions ?? null
    }), h && Me && k.current && (Ce.current?.attachFallbackCanvas(k.current), Ea(Me.graph)?.ok && Fa({
      graph: Me.graph,
      luts: Me.luts,
      activeClip: s,
      playhead: l,
      width: mt,
      height: pt,
      renderer: Ce.current ?? void 0,
      transitionBlend: ve?.blendOptions ?? null
    })));
  }, [
    fe,
    n,
    ue,
    s,
    l,
    h,
    Me,
    ve
  ]), r.useEffect(() => {
    const v = ye.current;
    if (!v) return;
    const T = v.getContext("2d");
    if (!T) return;
    if (be) {
      const W = Ks({
        scene: be.scene,
        timeSec: be.localTimeSec,
        width: mt,
        height: pt
      });
      Vt(T, W);
      return;
    }
    if (Ne) {
      const W = Gs({
        scene: Ne.scene,
        timeSec: Ne.localTimeSec,
        width: mt,
        height: pt
      });
      Vt(T, W);
      return;
    }
    if (Se) {
      const W = qs({
        templateId: Se.templateId,
        timeSec: Se.localTimeSec,
        params: Se.params,
        width: mt,
        height: pt
      });
      Vt(T, W);
      return;
    }
    if (!ke) {
      T.clearRect(0, 0, mt, pt);
      return;
    }
    const ie = Xs({
      templateId: ke.templateId,
      timeSec: ke.localTimeSec,
      params: ke.params,
      width: mt,
      height: pt
    });
    Vt(T, ie);
  }, [be, Ne, Se, ke]);
  const Le = (v) => {
    const T = de.current;
    if (!T) return;
    const ie = T.getBoundingClientRect();
    if (ie.width <= 0) return;
    const W = Math.round(
      Math.max(0, Math.min(100, (v - ie.left) / ie.width * 100))
    );
    K(W);
  }, Be = (v) => {
    if (v.stopPropagation(), v.preventDefault(), Xe.current = v.pointerId, Q(!0), typeof v.currentTarget.setPointerCapture == "function")
      try {
        v.currentTarget.setPointerCapture(v.pointerId);
      } catch {
      }
    Le(v.clientX);
  }, Ee = (v) => {
    U && (Xe.current !== null && typeof v.pointerId == "number" && v.pointerId !== Xe.current || (v.stopPropagation(), Le(v.clientX)));
  }, N = (v) => {
    if (U && !(Xe.current !== null && typeof v.pointerId == "number" && v.pointerId !== Xe.current) && (v.stopPropagation(), Xe.current = null, Q(!1), typeof v.currentTarget.releasePointerCapture == "function"))
      try {
        v.currentTarget.releasePointerCapture(v.pointerId);
      } catch {
      }
  }, te = (v) => {
    if (!Fe || typeof v.button == "number" && v.button !== 0 || v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]'))
      return;
    v.preventDefault(), Ge.current?.(), Ge.current = null;
    const T = v.currentTarget, ie = v.pointerId;
    if (ze.current = ie, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(ie);
      } catch {
      }
    const W = v.clientX, Ue = v.clientY, De = J.x, Ae = J.y, Oe = ($e) => {
      const at = $e;
      if (ze.current !== null && typeof at.pointerId == "number" && at.pointerId !== ze.current || !Number.isFinite(at.clientX) || !Number.isFinite(at.clientY))
        return;
      const Ve = at.clientX - W, nt = at.clientY - Ue;
      G(Te(De + Ve, Ae + nt));
    }, tt = () => {
      if (ze.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Oe), window.removeEventListener("pointerup", Ie), window.removeEventListener("pointercancel", Ie), window.removeEventListener("blur", Ie)), typeof T.releasePointerCapture == "function")
        try {
          T.releasePointerCapture(ie);
        } catch {
        }
    }, Ie = ($e) => {
      $e.type !== "blur" && ze.current !== null && typeof $e.pointerId == "number" && $e.pointerId !== ze.current || (Ge.current = null, tt(), Z(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Oe), window.addEventListener("pointerup", Ie), window.addEventListener("pointercancel", Ie), window.addEventListener("blur", Ie)), Ge.current = tt, Z(!0);
  }, ee = Math.max(0, Math.min(100, S)), oe = L === "custom" && Ba.some((v) => Math.abs(v - D) < 1e-4), et = L === "fit" ? "fit" : String(D), Je = {
    ...qe ? {
      width: `${qe.width}px`,
      height: `${qe.height}px`
    } : {},
    ...L === "custom" ? {
      transform: `translate3d(${J.x}px, ${J.y}px, 0) scale(${Re})`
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
                  disabled: L === "custom" && D <= ga,
                  onClick: () => pe(Wa(Re, "out")),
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
                  onChange: (v) => {
                    const T = v.target.value;
                    T === "fit" ? ce() : pe(Number(T));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    L === "custom" && !oe && /* @__PURE__ */ e.jsxs("option", { value: String(D), children: [
                      Math.round(D * 100),
                      "%"
                    ] }),
                    Ba.map((v) => /* @__PURE__ */ e.jsxs("option", { value: String(v), children: [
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
                  disabled: L === "custom" && D >= Na,
                  onClick: () => pe(Wa(Re, "in")),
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
                  onClick: ce,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${h ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": h,
                onClick: H,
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
                onClick: V,
                children: f ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${g ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": g,
                title: g ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => M?.(),
                children: g ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: ae,
              className: `aio-viewport-stage-box ${Fe ? "aio-viewport-pannable" : ""} ${q ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: de,
                  className: `aio-viewport-frame aio-aspect-${E.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": L,
                  "data-preview-zoom-scale": Re.toFixed(2),
                  "data-preview-pan-x": String(J.x),
                  "data-preview-pan-y": String(J.y),
                  style: Je,
                  onPointerDown: te,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || ce();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ge,
                        width: mt,
                        height: pt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-active-transition-preset": ve?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ye,
                        width: mt,
                        height: pt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": ke?.templateId ?? "",
                        "data-motion-window-mode": ke?.mode ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    ve && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${ve.displayNameZh} ${Math.round(ve.progress * 100)}%` : `Transition · ${ve.displayNameEn} ${Math.round(ve.progress * 100)}%`
                      }
                    ),
                    !ve && be && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${be.titleZh}` : `Math Motion · ${be.titleEn}`
                      }
                    ),
                    !ve && !be && Ne && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Ne.titleZh}` : `3D · ${Ne.titleEn}`
                      }
                    ),
                    !ve && !be && !Ne && Se && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Se.titleZh}` : `Motion Canvas · ${Se.titleEn}`
                      }
                    ),
                    !ve && !be && !Ne && !Se && ke && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${ke.nameZh}` : `Motion · ${ke.nameEn}`
                      }
                    ),
                    We.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: We.map((v) => /* @__PURE__ */ e.jsx(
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
                    h && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${ee}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: k,
                                  width: mt,
                                  height: pt,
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
                              "aria-valuenow": ee,
                              tabIndex: 0,
                              style: { left: `${ee}%` },
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: Be,
                              onPointerMove: Ee,
                              onPointerUp: N,
                              onPointerCancel: N,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), K(Math.max(0, ee - 5))) : v.key === "ArrowRight" && (v.preventDefault(), K(Math.min(100, ee + 5)));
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
          h && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: ee,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (v) => K(Number(v.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              ee,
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
                disabled: !b,
                title: "撤销 (Cmd+Z)",
                onClick: z,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !j,
                title: "重做 (Cmd+Shift+Z)",
                onClick: R,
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
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: qt(l) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((v) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${E === v ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${v}`,
              onClick: () => $(v),
              children: v
            },
            v
          )) })
        ] })
      ]
    }
  );
}
function ji({
  locale: t,
  open: a,
  project: s,
  activeClip: n,
  activeGraph: o,
  luts: l,
  onToggleOpen: c,
  onUpdateColorGrade: b,
  onUpdateLut3d: j,
  onUpdateAudioMix: f,
  onSnapCutsToBeats: h,
  onApplyMotionTemplate: S,
  onSetClipTransition: p,
  onApplyCommercialMotion: g,
  onClearCommercialMotion: M,
  onApplyMotion3D: A,
  onClearMotion3D: z,
  onApplyProgrammaticMotion: R,
  onClearProgrammaticMotion: V,
  manimProbe: H = null,
  onApplyMathExplainer: K,
  onClearMathExplainer: E,
  onUpdateSubtitleCue: $
}) {
  const [U, Q] = r.useState(
    Pa[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [L, w] = r.useState("in"), [D, Y] = r.useState("circleopen"), [O, G] = r.useState(0.6), [q, Z] = r.useState("kinetic_title"), [X, ne] = r.useState(
    oa[0].defaultParams.title
  ), [ae, de] = r.useState(
    oa[0].defaultParams.subtitle
  ), [ge, ye] = r.useState(320), [k, je] = r.useState("#38BDF8"), Ce = Ia[0], [Ge, ze] = r.useState(Ce.id), [Xe, fe] = r.useState(
    Ce.defaultScene.headline
  ), [Ye, qe] = r.useState(
    Ce.defaultScene.subtitle
  ), [Re, Fe] = r.useState(
    Ce.defaultScene.accentColor
  ), [we, Te] = r.useState(
    Ce.defaultScene.cameraOrbitDeg
  ), [J, ce] = r.useState(
    Ce.defaultPostprocessing
  ), pe = _a[0], [ue, We] = r.useState(pe.id), [ve, ke] = r.useState(
    pe.defaultParams.title
  ), [Ne, be] = r.useState(
    pe.defaultParams.subtitle
  ), [Se, Me] = r.useState(pe.defaultParams.bpm), [Le, Be] = r.useState(
    pe.defaultParams.accentColor
  ), Ee = Ta[0], [N, te] = r.useState(Ee.id), [ee, oe] = r.useState(
    Ee.defaultScene.title
  ), [et, Je] = r.useState(
    Ee.defaultScene.subtitle
  ), [v, T] = r.useState(
    Ee.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [ie, W] = r.useState(
    Ee.defaultScene.accentColor
  ), Ue = (u) => {
    te(u);
    const P = Jt(u);
    oe(P.defaultScene.title), Je(P.defaultScene.subtitle), T(
      P.defaultScene.equations[0] ?? P.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), W(P.defaultScene.accentColor);
  }, De = (u) => {
    ze(u);
    const P = Yt(u);
    fe(P.defaultScene.headline), qe(P.defaultScene.subtitle), Fe(P.defaultScene.accentColor), Te(P.defaultScene.cameraOrbitDeg), ce(P.defaultPostprocessing);
  }, Ae = (u) => {
    We(u);
    const P = Qa(u);
    ke(P.defaultParams.title), be(P.defaultParams.subtitle), Me(P.defaultParams.bpm), Be(P.defaultParams.accentColor);
  }, Oe = (u) => {
    Z(u);
    const P = Ja(u);
    ne(P.defaultParams.title), de(P.defaultParams.subtitle), ye(P.defaultParams.kpiValue), je(P.defaultParams.accentColor);
  }, tt = o?.nodes.find((u) => u.kind === "color_grade"), Ie = o?.nodes.find((u) => u.kind === "lut_3d"), $e = tt && tt.kind === "color_grade" ? tt.params : Ms, at = Qt(l), Ve = s.audioMixSpec, nt = Ve && Ve.targetLufs <= -15 ? -16 : -14, Qe = Ve?.ducking.enabled ?? !0, ot = Ve?.ducking.attenuationDb ?? -8, lt = s.tracks.find((u) => u.kind === "subtitle"), st = lt?.clips[0] ?? null, Ze = st?.subtitleCues[0] ?? null, he = (u) => {
    !o || !tt || tt.kind !== "color_grade" || b(o.id, tt.id, {
      ...$e,
      ...u
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${a ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": a,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: c,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: a ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器（Bots 托管中）" : "Pro Inspector (Bots)" })
            ]
          }
        ),
        a && /* @__PURE__ */ e.jsxs(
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
                    $e.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: $e.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (u) => he({ exposure: Number(u.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    $e.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: $e.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (u) => he({ contrast: Number(u.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    $e.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: $e.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (u) => he({ saturation: Number(u.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    $e.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: $e.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (u) => he({ temperature: Number(u.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    $e.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: $e.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (u) => {
                        const P = Number(u.target.value);
                        he({ lift: [P, P, P] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    $e.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: $e.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (u) => {
                        const P = Number(u.target.value);
                        he({ gamma: [P, P, P] });
                      }
                    }
                  )
                ] }),
                Ie && Ie.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ie.params.lutId ?? "__none__",
                        onChange: (u) => j(
                          o.id,
                          Ie.id,
                          u.target.value === "__none__" ? null : u.target.value,
                          Ie.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          at.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.id, children: u.title }, u.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Ie.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Ie.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (u) => j(
                          o.id,
                          Ie.id,
                          Ie.params.lutId,
                          Number(u.target.value)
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
                      className: `btn btn-secondary btn-compact ${nt === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-14, Qe, ot),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${nt === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-16, Qe, ot),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Qe,
                      onChange: (u) => f(
                        nt,
                        u.target.checked,
                        ot
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    ot,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: h,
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
                            className: `btn btn-secondary btn-compact ${L === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => w("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${L === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => w("out"),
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
                            value: D,
                            onChange: (u) => Y(
                              u.target.value
                            ),
                            children: Is.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.presetId, children: t === "zh-CN" ? `${u.displayNameZh} (${u.presetId})` : u.displayNameEn }, u.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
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
                            onChange: (u) => G(Number(u.target.value))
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
                              n && p?.(n.id, L, {
                                id: `tr_${n.id}_${L}`,
                                presetId: D,
                                durationSec: O,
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
                            disabled: !n || !(L === "in" ? n.transitionIn : n.transitionOut),
                            onClick: () => {
                              n && p?.(n.id, L, null);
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
                          children: oa.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${q === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${u.id}`,
                              onClick: () => Oe(u.id),
                              children: t === "zh-CN" ? u.nameZh : u.nameEn
                            },
                            u.id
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
                            value: X,
                            onChange: (u) => ne(u.target.value)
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
                            value: ae,
                            onChange: (u) => de(u.target.value)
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
                              value: ge,
                              onChange: (u) => ye(Math.max(0, Number(u.target.value) || 0))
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
                              value: k,
                              onChange: (u) => je(u.target.value)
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
                              n && g?.(n.id, q, {
                                title: X.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ae,
                                kpiValue: ge,
                                accentColor: k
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
                            disabled: !n || !n.metadata?.commercialMotion,
                            onClick: () => {
                              n && M?.(n.id);
                            },
                            children: t === "zh-CN" ? "移除动效" : "Clear"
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
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: t === "zh-CN" ? "3D 动效与后处理（4 套）" : "3D Motion & Postprocessing (4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ia.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ge === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${u.id}`,
                              onClick: () => De(u.id),
                              children: t === "zh-CN" ? u.title : u.titleEn
                            },
                            u.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: Xe,
                                onChange: (u) => fe(u.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "3D 副标题" : "3D Subtitle" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-3d-subtitle",
                                  value: Ye,
                                  onChange: (u) => qe(u.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "光色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-3d-accent",
                                  value: Re,
                                  onChange: (u) => Fe(u.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              we,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: we,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (u) => Te(Number(u.target.value))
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
                                  checked: J.bloom.enabled,
                                  onChange: (u) => ce((P) => ({
                                    ...P,
                                    bloom: { ...P.bloom, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                J.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            J.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: J.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (u) => ce((P) => ({
                                  ...P,
                                  bloom: { ...P.bloom, intensity: Number(u.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: J.glitch.enabled,
                                  onChange: (u) => ce((P) => ({
                                    ...P,
                                    glitch: { ...P.glitch, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(J.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            J.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: J.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (u) => ce((P) => ({
                                  ...P,
                                  glitch: { ...P.glitch, intensity: Number(u.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: J.noise.enabled,
                                  onChange: (u) => ce((P) => ({
                                    ...P,
                                    noise: { ...P.noise, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(J.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            J.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: J.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (u) => ce((P) => ({
                                  ...P,
                                  noise: { ...P.noise, opacity: Number(u.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: J.depthOfField.enabled,
                                  onChange: (u) => ce((P) => ({
                                    ...P,
                                    depthOfField: {
                                      ...P.depthOfField,
                                      enabled: u.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                J.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            J.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: J.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (u) => ce((P) => ({
                                  ...P,
                                  depthOfField: {
                                    ...P.depthOfField,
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
                                  checked: J.vignette.enabled,
                                  onChange: (u) => ce((P) => ({
                                    ...P,
                                    vignette: { ...P.vignette, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(J.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            J.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: J.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (u) => ce((P) => ({
                                  ...P,
                                  vignette: { ...P.vignette, darkness: Number(u.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: J.godRays.enabled,
                                  onChange: (u) => ce((P) => ({
                                    ...P,
                                    godRays: { ...P.godRays, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                J.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            J.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: J.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (u) => ce((P) => ({
                                  ...P,
                                  godRays: { ...P.godRays, exposure: Number(u.target.value) }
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
                                  const u = Yt(Ge);
                                  A?.(n.id, {
                                    ...u.defaultScene,
                                    presetId: Ge,
                                    headline: Xe.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ye,
                                    accentColor: Re,
                                    cameraOrbitDeg: we,
                                    postprocessing: J
                                  });
                                },
                                children: t === "zh-CN" ? "应用 3D 动效" : "Apply 3D Motion"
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
                                  n && z?.(n.id);
                                },
                                children: t === "zh-CN" ? "移除 3D" : "Clear 3D"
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
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: t === "zh-CN" ? "编程动效 (Motion Canvas · 4 套)" : "Programmatic Motion (Motion Canvas · 4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: _a.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ue === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${u.id}`,
                              onClick: () => Ae(u.id),
                              children: t === "zh-CN" ? u.title : u.titleEn
                            },
                            u.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: ve,
                                onChange: (u) => ke(u.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "节拍 BPM" : "Beat BPM" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "number",
                                  className: "aio-text-input",
                                  "data-testid": "pro-programmatic-bpm",
                                  min: 40,
                                  max: 240,
                                  value: Se,
                                  onChange: (u) => Me(Math.max(40, Math.min(240, Number(u.target.value) || 120)))
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-programmatic-accent",
                                  value: Le,
                                  onChange: (u) => Be(u.target.value)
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
                                  n && R?.(n.id, ue, {
                                    title: ve.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: Ne,
                                    bpm: Se,
                                    accentColor: Le
                                  });
                                },
                                children: t === "zh-CN" ? "应用编程动效" : "Apply Programmatic"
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
                                  n && V?.(n.id);
                                },
                                children: t === "zh-CN" ? "移除" : "Clear"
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
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: t === "zh-CN" ? "公式与架构动效（4 套）" : "Formula & Architecture Motion (4)" }),
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: `aio-manim-readiness-badge ${H?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": H?.healthy ? "true" : "false",
                              title: H?.healthy ? `Manim ${H.version ?? ""} (${H.binaryPath ?? "manim"})` : H?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: H?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ta.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${N === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${u.id}`,
                              onClick: () => Ue(u.id),
                              children: t === "zh-CN" ? u.title : u.titleEn
                            },
                            u.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: ee,
                                onChange: (u) => oe(u.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "核心公式 / 节点说明" : "Equation / Note" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-math-explainer-equation",
                                  value: v,
                                  onChange: (u) => T(u.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-math-explainer-accent",
                                  value: ie,
                                  onChange: (u) => W(u.target.value)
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
                                  const u = Jt(N), P = v.trim(), bt = P ? [P, ...u.defaultScene.equations.slice(1)] : [...u.defaultScene.equations];
                                  K?.(n.id, {
                                    ...u.defaultScene,
                                    templateId: N,
                                    title: ee.trim() || u.defaultScene.title,
                                    subtitle: et,
                                    equations: bt,
                                    accentColor: ie,
                                    preferManim: !0
                                  });
                                },
                                children: t === "zh-CN" ? "应用公式/架构动效" : "Apply Formula Motion"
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
                                  n && E?.(n.id);
                                },
                                children: t === "zh-CN" ? "移除" : "Clear"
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
                          onChange: (u) => Q(u.target.value),
                          children: Pa.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.id, children: u.name }, u.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !n,
                          onClick: () => {
                            n && S(n.id, U);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    lt && st && Ze && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Ze.text,
                          onChange: (u) => $(lt.id, st.id, {
                            ...Ze,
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
const Un = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ki({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: o,
  botPresence: l,
  boundProjectPath: c,
  probing: b,
  onClose: j,
  onRecheckHost: f,
  onOpenOrcaApp: h,
  onBindAndWatchProject: S,
  onCopyText: p
}) {
  const [g, M] = r.useState(null), [A, z] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const R = n?.status ?? "not_installed", V = n?.installPluginCommand ?? _s, H = c ?? o?.boundProjectPath ?? null, K = o?.liveSyncPhase ?? (H ? "watching" : "unbound"), E = async () => {
    const U = await p(V);
    M(
      U ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${V}`
    );
  }, $ = async () => {
    let U = H;
    U || (U = await S());
    const Q = U ?? "/Users/creator/Projects/brand-promo.ovs.json", L = Ts({
      projectFilePath: Q,
      projectName: s,
      userIntentZh: A.trim() || "请四位 Bot 协同优化当前视频工程"
    }), w = await p(L);
    M(
      w ? `已复制多 Bot 协作指令（已嵌入工程路径：${Q}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": R,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: n?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: j,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: V }),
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
              disabled: b,
              onClick: f,
              children: b ? "检测中…" : "安装好后重新检测"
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
                onClick: h,
                children: "一键打开 Orca"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: b,
                onClick: f,
                children: b ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: V }),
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
              disabled: b,
              onClick: f,
              children: b ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        R === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: Un[K] ?? K })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (U) => {
              const Q = Tt[U], L = l.find((w) => w.role === U);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: Q.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: Q.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: L ? L.status === "waiting_approval" ? "待采纳" : L.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, U);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: H ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: A,
                onChange: (U) => z(U.target.value)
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
                  S().then((U) => {
                    U && M(`已绑定并开启 Live Sync：${U}`);
                  });
                },
                children: H ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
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
        g && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: g })
      ]
    }
  );
}
const Vn = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, ds = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Zn(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", n = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), o = n.toUpperCase(), l = n.toLowerCase();
  if (o.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (o.includes("UNTRUSTED_REPO_PATH") || o.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (o.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (o.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (o.includes("AUTH_REQUIRED") || l.includes("not logged into any github hosts") || l.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (o.includes("REMOTE_CONFLICT") || l.includes("non-fast-forward") || l.includes("fetch first") || l.includes("updates were rejected") || l.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (o.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (o.includes("INVALID_BRANCH_NAME"))
    return l.includes("directly from") || l.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (o.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (o.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (o.includes("ETIMEDOUT") || o.includes("ECONNREFUSED") || l.includes("timed out") || l.includes("timeout") || l.includes("could not resolve host") || l.includes("failed to connect") || l.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (o.includes("GH_COMMAND_FAILED") || o.includes("GIT_COMMAND_FAILED"))
    return l.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const c = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || ds.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function Bt(t, a) {
  const s = a.repoSlug.trim(), n = a.commitMessage.trim(), o = a.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...n ? { commitMessage: n } : {},
        ...s ? { repoFullName: s } : {}
      };
    case "connect_repo":
      return {
        ...s ? { repoFullName: s } : {},
        ...n ? { commitMessage: n } : {}
      };
    case "commit_version":
      return {
        ...n ? { commitMessage: n } : {}
      };
    case "create_variant_branch":
      return {
        branchName: o || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: n || "剪辑方案评审 PR"
      };
  }
}
function Ci({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: o,
  statusMessage: l,
  onClose: c,
  onBindProject: b,
  onRunAction: j
}) {
  const [f, h] = r.useState(s?.repoFullName ?? ""), [S, p] = r.useState("variant/warm-cut"), [g, M] = r.useState("保存 15s 品牌大片剪辑版本"), A = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const E = s?.repoFullName;
    E && E !== A.current && (A.current = E, h(($) => $.trim().length === 0 ? E : $));
  }, [s?.repoFullName]), !t) return null;
  const z = s?.status ?? "not_connected", R = s?.pendingChangeSummary ?? [], V = {
    repoSlug: f,
    commitMessage: g,
    branchName: S
  }, H = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, K = l ? ds.test(l) ? Zn(l) : l.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": z,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Vn[z] ?? z })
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
        z === "auth_required" && /* @__PURE__ */ e.jsxs(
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
        !n && /* @__PURE__ */ e.jsxs(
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
                    disabled: o,
                    onClick: () => void b(),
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
          n && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: n,
                children: n
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: s?.repoFullName ?? "未关联" })
          ] }),
          H && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: H })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: s?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              R.length,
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
                value: f,
                onChange: (E) => h(E.target.value)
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
                value: g,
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
                value: S,
                onChange: (E) => p(E.target.value)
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
              onClick: () => j(
                "init_backup",
                Bt("init_backup", V)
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
              onClick: () => j(
                "connect_repo",
                Bt("connect_repo", V)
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
              onClick: () => j(
                "commit_version",
                Bt("commit_version", V)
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
              onClick: () => j(
                "create_variant_branch",
                Bt("create_variant_branch", V)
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
              onClick: () => j(
                "open_review_pr",
                Bt("open_review_pr", V)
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
function wi({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: o,
  diagnostics: l,
  statusNote: c,
  onClose: b,
  onOpenProjectFile: j,
  onSaveProjectFile: f,
  onOpenModelSettings: h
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
          j && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: j,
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
          h && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                b(), h();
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
            /* @__PURE__ */ e.jsx("span", { children: n ? "正常" : "需要修复" })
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
const Kn = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function Si({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: o = ".work/renders",
  overlayAssets: l,
  captureOverlayAssets: c,
  provider: b,
  onClose: j,
  onPlanExport: f
}) {
  const [h, S] = r.useState(s), [p, g] = r.useState(!0), [M, A] = r.useState(!0), [z, R] = r.useState(
    "relative"
  ), [V, H] = r.useState("h264_videotoolbox"), [K, E] = r.useState(!1), $ = V === "prores_ks" && K, U = r.useMemo(
    () => Gt(t, h, {
      otio: { includeTakeCandidates: p },
      fcpxml: { includeSubtitles: M, mediaPathMode: z },
      localRender: {
        videoCodec: V,
        container: V === "prores_ks" ? "mov" : "mp4",
        audioCodec: V === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${V === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: $ ? "straight" : "none",
      outputDir: o,
      overlayAssets: l,
      provider: b
    }),
    [
      t,
      h,
      p,
      M,
      z,
      V,
      $,
      o,
      l,
      b
    ]
  ), [Q, L] = r.useState(
    null
  ), [w, D] = r.useState(!1);
  r.useEffect(() => {
    if (!a || h !== "local-render" || !c || l) {
      L(null), D(!1);
      return;
    }
    let O = !1;
    const G = typeof AbortController < "u" ? new AbortController() : null;
    return L(null), D(!0), en(t, h, {
      otio: { includeTakeCandidates: p },
      fcpxml: { includeSubtitles: M, mediaPathMode: z },
      localRender: {
        videoCodec: V,
        container: V === "prores_ks" ? "mov" : "mp4",
        audioCodec: V === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${V === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: $ ? "straight" : "none",
      outputDir: o,
      captureOverlayAssets: c,
      ...G ? { signal: G.signal } : {},
      provider: b
    }).then((q) => {
      O || G?.signal.aborted || L(q);
    }).catch(() => {
      O || G?.signal.aborted || L(null);
    }).finally(() => {
      O || G?.signal.aborted || D(!1);
    }), () => {
      O = !0, G?.abort();
    };
  }, [
    a,
    t,
    h,
    p,
    M,
    z,
    V,
    $,
    o,
    l,
    c,
    b
  ]);
  const Y = Q ?? U;
  return a ? /* @__PURE__ */ e.jsx(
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
                      n.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    w && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${Y.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: Y.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    j && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: j,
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
                children: Js.map((O) => {
                  const G = O.format === h;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": G,
                      className: `btn ${G ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => S(O.format),
                      children: O.label
                    },
                    O.format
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
                        onChange: (O) => g(O.target.checked)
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
                          checked: M,
                          onChange: (O) => A(O.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: z,
                          onChange: (O) => R(
                            O.target.value === "absolute" ? "absolute" : "relative"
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
                          value: V,
                          onChange: (O) => H(
                            O.target.value
                          ),
                          children: Kn.map((O) => /* @__PURE__ */ e.jsx("option", { value: O.value, children: O.label }, O.value))
                        }
                      )
                    ] }),
                    V === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: K,
                          onChange: (O) => E(O.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              Y.metrics.map((O) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                O.label,
                ": ",
                O.value
              ] }, O.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                Y.fileName
              ] })
            ] }),
            Y.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: Y.warnings.map((O, G) => /* @__PURE__ */ e.jsx("div", { children: O }, G))
              }
            ),
            Y.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: Y.validationIssues.map((O, G) => /* @__PURE__ */ e.jsx("div", { children: O }, G))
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
                children: Y.content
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
                    Y.title,
                    " (",
                    Y.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: f && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Y.validationValid,
                      onClick: () => f(h),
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
const ba = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Za = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function cs(t, a) {
  const s = a && Object.hasOwn(Za, a) ? Za[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const Gn = [void 0, "video", "image", "audio", "3d"], Zt = { limit: 5, includePricing: !0 }, qn = Object.entries(Es).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function us({ endpointId: t }) {
  const a = xa(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: qn }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        $s,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Xn(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((l) => l !== s),
      customFalEndpoints: t.customFalEndpoints.filter((l) => l.modelId !== s)
    };
  const n = Ya.some((l) => l.modelId === s) || t.customFalEndpoints.some((l) => l.modelId === s), o = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Fs(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, o]
  };
}
function Yn({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, o] = r.useState(""), [l, c] = r.useState(Zt), [b, j] = r.useState(() => ({
    result: na(Zt),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: f } = b, [h, S] = r.useState(!1);
  return r.useEffect(() => {
    let p = !0;
    const g = t ?? na;
    return S(!0), Promise.resolve().then(() => g(l)).catch(() => na(l)).then((M) => {
      p && (j((A) => {
        const z = !!l.cursor && A.result.source === M.source, R = new Set(z ? A.visitedCursors : []);
        l.cursor && R.add(l.cursor);
        const V = new Map(z ? A.result.models.map((K) => [K.endpointId, K]) : []);
        for (const K of M.models.slice(0, l.limit ?? 10)) V.set(K.endpointId, K);
        const H = M.hasMore && M.nextCursor && !R.has(M.nextCursor) ? M.nextCursor : null;
        return {
          result: { ...M, models: [...V.values()], nextCursor: H, hasMore: H !== null },
          visitedCursors: R
        };
      }), S(!1));
    }), () => {
      p = !1;
    };
  }, [l, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (p) => {
      p.preventDefault(), c({ ...Zt, q: n.trim(), modality: l.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Gn.map((p) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${l.modality === p ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": l.modality === p,
          onClick: () => c({ ...Zt, q: n.trim(), modality: p }),
          children: p ? ba[p] : "全部"
        },
        p ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: n,
          onChange: (p) => o(p.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: h ? "正在搜索…" : f.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      f.models.map((p) => {
        const g = a.enabledModelIds.includes(p.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${p.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: p.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: p.endpointId, children: p.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ba[p.modality] }),
            p.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: p.licenseType }),
            !xa(p.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: cs(p.unitPriceUsd, p.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(us, { endpointId: p.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(Xn(a, p)),
              children: g ? "移出" : "加入并启用"
            }
          )
        ] }) }, p.endpointId);
      }),
      !h && f.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    f.hasMore && f.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: h,
        onClick: () => c({ ...l, cursor: f.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
const Jn = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ma = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, pa = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Qn(t) {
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
function Mi({
  open: t,
  locale: a,
  modelPoolConfig: s = Rs,
  budgetGuard: n = Xa,
  costLedger: o = [],
  cycleSpentUsd: l,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: b,
  initialEncryptionAvailable: j = !0,
  onClose: f,
  onUpdateModelPool: h,
  onUpdateBudgetGuard: S,
  onListVaultSecrets: p,
  onSearchFalModels: g,
  onUpsertVaultSecret: M,
  onDeleteVaultSecret: A,
  onVerifyVaultSecret: z
}) {
  const [R, V] = r.useState("fal"), [H, K] = r.useState(b ?? []), [E, $] = r.useState(
    j
  ), [U, Q] = r.useState(""), [L, w] = r.useState(!1), [D, Y] = r.useState(null), [O, G] = r.useState(!1), [q, Z] = r.useState(""), [X, ne] = r.useState(""), [ae, de] = r.useState(
    "video"
  ), [ge, ye] = r.useState("0.28"), [k, je] = r.useState(
    null
  ), [Ce, Ge] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [ze, Xe] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [fe, Ye] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [qe, Re] = r.useState(
    n.cyclePeriod
  ), [Fe, we] = r.useState(null);
  r.useEffect(() => {
    Ge(n.runCostCapUsd.toFixed(2)), Xe(n.projectCostCapUsd.toFixed(2)), Ye(n.cycleCostCapUsd.toFixed(2)), Re(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !p) return;
    let N = !0;
    return p().then((te) => {
      N && ($(te.encryptionAvailable), K(te.records));
    }).catch(() => {
    }), () => {
      N = !1;
    };
  }, [t, p]);
  const Te = r.useMemo(
    () => Ds(
      s.customFalEndpoints,
      Ya
    ),
    [s.customFalEndpoints]
  ), J = r.useMemo(
    () => qa(o),
    [o]
  ), ce = Math.max(l ?? 0, J), pe = r.useMemo(
    () => Ps({
      budgetGuard: n,
      runSpentUsd: c,
      projectSpentUsd: J,
      cycleSpentUsd: ce
    }),
    [n, c, J, ce]
  );
  if (!t) return null;
  const ue = H.find((N) => N.providerId === R) ?? null, We = async () => {
    if (!p) return;
    const N = await p();
    $(N.encryptionAvailable), K(N.records);
  }, ve = async () => {
    const N = U.trim();
    if (!N) {
      Y("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!M) {
      Y("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    w(!0), Y(null);
    try {
      const te = await M({
        providerId: R,
        rawApiKey: N
      });
      Q(""), Y(te.messageZh), te.ok && te.record ? K((ee) => [
        ...ee.filter((oe) => oe.providerId !== te.record.providerId),
        te.record
      ]) : await We();
    } finally {
      w(!1);
    }
  }, ke = async () => {
    if (!z) {
      Y("当前预览环境未连接连通性测试通道。");
      return;
    }
    w(!0), Y(null);
    try {
      const N = await z(R);
      Y(N.messageZh), N.record ? K((te) => [
        ...te.filter((ee) => ee.providerId !== N.record.providerId),
        N.record
      ]) : await We();
    } finally {
      w(!1);
    }
  }, Ne = async () => {
    if (A) {
      w(!0), Y(null);
      try {
        await A(R), K(
          (N) => N.filter((te) => te.providerId !== R)
        ), Q(""), Y(`已清除 ${R} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        w(!1);
      }
    }
  }, be = (N) => {
    const ee = s.enabledModelIds.includes(N) ? s.enabledModelIds.filter((oe) => oe !== N) : [...s.enabledModelIds, N];
    h({ enabledModelIds: ee });
  }, Se = () => {
    je(null);
    const N = q.trim().toLowerCase();
    if (!As(N)) {
      je(
        `端点 ID 格式需为 ${pa}。`
      );
      return;
    }
    const te = Number(ge);
    if (!Number.isFinite(te) || te < 0 || te > 100) {
      je("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const ee = Os.parse({
      modelId: N,
      displayName: X.trim() || `自定义 · ${N}`,
      modality: ae,
      isCustomEndpoint: !0,
      supportsImageToVideo: ae === "video",
      estimatedUnitCostUsd: te,
      typicalLatencySec: ae === "video" ? 30 : 6,
      strengthTags: ae === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), oe = [
      ...s.customFalEndpoints.filter(
        (Je) => Je.modelId !== ee.modelId
      ),
      ee
    ], et = s.enabledModelIds.includes(ee.modelId) ? s.enabledModelIds : [...s.enabledModelIds, ee.modelId];
    h({
      customFalEndpoints: oe,
      enabledModelIds: et
    }), Z(""), ne(""), G(!1);
  }, Me = (N) => {
    h(N === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : N === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Le = () => {
    const N = Number(Ce), te = Number(ze), ee = Number(fe), oe = zs.safeParse({
      ...n,
      runCostCapUsd: N,
      projectCostCapUsd: te,
      cycleCostCapUsd: ee,
      cyclePeriod: qe,
      autoFallbackToAskOnCap: !0
    });
    if (!oe.success) {
      we({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    S(oe.data), we({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${oe.data.runCostCapUsd.toFixed(2)} / 工程 $${oe.data.projectCostCapUsd.toFixed(2)} / ${ma[oe.data.cyclePeriod]} $${oe.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Be = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ee = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: pe.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: pe.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ma[pe.cyclePeriod]}）`,
      usage: pe.cycle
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
                      className: `ovs-vault-hw-badge ${E ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: E ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Jn.map((N) => {
                  const te = H.find((ee) => ee.providerId === N.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": R === N.id,
                      "data-testid": `vault-provider-tab-${N.id}`,
                      className: `ovs-provider-tab ${R === N.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        V(N.id), Q(""), Y(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: N.labelZh }),
                        te && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    N.id
                  );
                }) }),
                ue ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${ue.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: ue.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: ue.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const N = Qn(
                          ue.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${N.tone}`,
                            "data-testid": "vault-verify-status",
                            children: N.text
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
                      value: U,
                      onChange: (N) => Q(N.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: L,
                      onClick: () => void ve(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: L,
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
                      disabled: L || !ue,
                      onClick: () => void Ne(),
                      children: "清除"
                    }
                  )
                ] }),
                D && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: D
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
                        onChange: (N) => h({
                          preferMotionGraphicForGraphics: N.target.checked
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
                      ].map((N) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${N.id}`,
                          className: `ovs-mode-pill ${Be === N.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Me(N.id),
                          children: N.label
                        },
                        N.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Te.map((N) => {
                  const te = xa(N.modelId), ee = s.enabledModelIds.includes(
                    N.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${ee ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${N.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ee,
                            onChange: () => be(N.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: N.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              ba[N.modality],
                              N.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: N.modelId,
                                children: N.modelId
                              }
                            ),
                            !te && /* @__PURE__ */ e.jsxs("span", { children: [
                              cs(
                                N.unitPriceUsd ?? N.estimatedUnitCostUsd ?? void 0,
                                N.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              N.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(us, { endpointId: N.modelId })
                        ] })
                      ]
                    },
                    N.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${pa}`,
                      onClick: () => {
                        G((N) => !N), je(null);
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
                O && /* @__PURE__ */ e.jsxs(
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
                          placeholder: pa,
                          value: q,
                          onChange: (N) => Z(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: X,
                          onChange: (N) => ne(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ae,
                          onChange: (N) => de(N.target.value),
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
                          value: ge,
                          onChange: (N) => ye(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Se,
                          children: "确认添加"
                        }
                      ),
                      k && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: k })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Yn,
            {
              search: g,
              modelPool: s,
              updateModelPool: h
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
                      children: ["daily", "weekly", "monthly"].map((N) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${N}`,
                          className: `ovs-mode-pill ${qe === N ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Re(N),
                          children: ma[N]
                        },
                        N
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
                        value: Ce,
                        onChange: (N) => Ge(N.target.value)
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
                        value: ze,
                        onChange: (N) => Xe(N.target.value)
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
                        value: fe,
                        onChange: (N) => Ye(N.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Le,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Fe && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Fe.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Fe.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ee.map(({ key: N, labelZh: te, usage: ee }) => {
                  const oe = Math.min(100, Math.round(ee.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${N}`,
                      "data-tone": ee.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: te }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            ee.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            ee.capUsd.toFixed(2),
                            " · 剩余 $",
                            ee.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${ee.tone}`,
                            style: { width: `${oe}%` }
                          }
                        ) })
                      ]
                    },
                    N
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
function Ii({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: o,
  refreshing: l = !1,
  statusMessage: c = null,
  statusTone: b = "info",
  handoffPromptText: j = null,
  autoExpandPrompt: f = !1,
  onClose: h,
  onRefresh: S,
  onAuthorizeBot: p,
  onSetDefaultLead: g,
  onProposeNewBot: M,
  onCopyPrompt: A
}) {
  const [z, R] = r.useState(!1), [V, H] = r.useState(!1), [K, E] = r.useState(f), [$, U] = r.useState(f);
  f && !$ ? (U(!0), E(!0)) : !f && $ && U(!1);
  const [Q, L] = r.useState("idle"), [w, D] = r.useState("VideoDirectorBot"), [Y, O] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    L("idle");
  }, [j]), !t) return null;
  const G = Array.isArray(s) ? s : [], q = G.filter((k) => k.origin === "orca_real_bot"), Z = q.filter(
    (k) => k.linkState === "linked_ready" || k.linkState === "needs_mcp_setup"
  ), X = q.filter(
    (k) => k.linkState === "capable_unbound"
  ), ne = q.filter(
    (k) => k.linkState === "unrelated_hidden"
  ), ae = G.filter(
    (k) => k.origin === "builtin_local_perspective"
  ), de = (k) => {
    k.preventDefault();
    const je = w.trim(), Ce = Y.trim();
    !je || !Ce || (L("idle"), M(je, Ce));
  }, ge = async () => {
    if (!j || !A) return;
    let k = !1;
    try {
      k = !!await A(j);
    } catch {
      k = !1;
    }
    k ? L("copied") : (L("failed"), E(!0));
  }, ye = (k) => {
    const je = k.hostLabel ?? (k.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${k.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${k.botId}`,
        children: je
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
                disabled: l,
                onClick: S,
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
                onClick: h,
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
              j && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": K,
                    onClick: () => E((k) => !k),
                    children: K ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                K && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: j
                    }
                  ),
                  A && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: Q === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": Q,
                      onClick: () => {
                        ge();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: Z.length })
                ] }),
                Z.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ae.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Z.map((k) => {
                  const je = k.botId === n, Ce = k.linkState === "linked_ready" && !k.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${k.botId}`,
                      "data-link-state": k.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ce ? "dot-ok" : k.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: k.displayName }),
                              ye(k),
                              je && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              k.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              k.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: k.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          k.linkState === "linked_ready" && !je && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${k.botId}`,
                              onClick: () => g(k.botId),
                              children: "设为默认"
                            }
                          ),
                          k.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${k.botId}`,
                              onClick: () => p(k.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${k.botId}`,
                              onClick: () => p(k.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    k.botId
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
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((k) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${k.botId}`,
                    "data-link-state": k.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: k.displayName }),
                            ye(k),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: k.signals.hasVideoStudioMcp ? "视频工具已就绪" : k.signals.installedOvsSkills.length > 0 ? `含 ${k.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: k.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${k.botId}`,
                          onClick: () => p(
                            k.botId,
                            "bind",
                            !k.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  k.botId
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
                    onClick: () => R((k) => !k),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        ne.length,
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
                    children: ne.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : ne.map((k) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${k.botId}`,
                        "data-link-state": k.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: k.displayName }),
                                ye(k),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: k.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${k.botId}`,
                              onClick: () => p(k.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      k.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: V ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: de,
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
                    onChange: (k) => D(k.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: Y,
                    onChange: (k) => O(k.target.value)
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
                    onClick: () => H(!1),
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
            onClick: () => H(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const ei = Object.freeze([]), Ka = Object.freeze({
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
function ti(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function ai(t) {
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
function Nt(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const n = new Set(a), o = t.filter((l) => n.has(l.botId));
  return o.find((l) => l.hasVideoStudioMcp)?.botId ?? o[0]?.botId ?? a[0] ?? "";
}
function Kt(t) {
  return t.filter((a) => !a.isRemoteHost && ti(a)).map((a) => a.botId);
}
function _i({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: o,
  discoveredBots: l = ei,
  loadingGroups: c = !1,
  busy: b = !1,
  provisioningResult: j = null,
  statusMessage: f = null,
  statusTone: h = "info",
  errorMessage: S = null,
  autoExpandPrompt: p = !1,
  onClose: g,
  onRefreshGroups: M,
  onImportGroup: A,
  onProvisionTemplate: z,
  onRefreshTemplateStatus: R,
  onCopyGuidedSetup: V
}) {
  const H = r.useMemo(
    () => o.filter((m) => m.groupKind !== "custom_bots"),
    [o]
  ), K = r.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const y of l)
      y.origin === "orca_real_bot" && !m.has(y.botId) && m.set(y.botId, ai(y));
    for (const y of o)
      for (const B of y.members)
        m.has(B.botId) || m.set(B.botId, B);
    return Array.from(m.values());
  }, [l, o]), E = H.length > 0, $ = H.find((m) => m.isVideoStudioCapable !== !1) ?? H[0] ?? null, [U, Q] = r.useState(a), [L, w] = r.useState(
    () => E ? "orca-group" : "custom-bots"
  ), [D, Y] = r.useState(!1), [O, G] = r.useState("all"), [q, Z] = r.useState(
    () => $?.groupId ?? ""
  ), [X, ne] = r.useState(
    () => E && $ ? $.members.map((m) => m.botId) : Kt(K)
  ), [ae, de] = r.useState(() => {
    const m = E && $ ? $.members.map((B) => B.botId) : Kt(K), y = E && $ ? $.members : K;
    return Nt(y, m, "");
  }), [ge, ye] = r.useState(!0), [k, je] = r.useState(!1), [Ce, Ge] = r.useState(""), [ze, Xe] = r.useState("ai-ad-4bot-crew"), fe = r.useMemo(
    () => Ut.find(
      (m) => m.templateId === ze
    ) ?? Ut[0],
    [ze]
  ), [Ye, qe] = r.useState(
    fe.defaultGroupName
  ), [Re, Fe] = r.useState(""), [we, Te] = r.useState(
    () => fe.members.map((m) => m.roleKey)
  ), [J, ce] = r.useState(
    () => Object.fromEntries(
      fe.members.map((m) => [m.roleKey, m.defaultName])
    )
  ), [pe, ue] = r.useState(
    () => fe.members.find((m) => m.isDefaultLead)?.roleKey ?? fe.members[0].roleKey
  ), [We, ve] = r.useState(!1), [ke, Ne] = r.useState(p), [be, Se] = r.useState(p);
  p && !be ? (Se(!0), Ne(!0)) : !p && be && Se(!1);
  const [Me, Le] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (Q(a), Y(!1));
  }, [t, a]);
  const Be = r.useMemo(() => {
    const m = H.map((B) => `${B.groupId}:${B.members.map((me) => me.botId).join(",")}`).join("|"), y = K.map((B) => B.botId).join(",");
    return `${m}::${y}`;
  }, [H, K]);
  r.useEffect(() => {
    if (!D) {
      const m = H.length > 0 ? "orca-group" : "custom-bots";
      if (w(m), m === "orca-group") {
        const y = H.find((B) => B.groupId === q) ?? H.find((B) => B.isVideoStudioCapable !== !1) ?? H[0];
        if (y) {
          Z(y.groupId);
          const B = y.members.map((me) => me.botId);
          ne(B), de(
            (me) => Nt(y.members, B, me)
          );
        }
      } else {
        const y = Kt(K);
        ne(y), de(
          (B) => Nt(K, y, B)
        );
      }
    }
  }, [Be, D]);
  const Ee = (m) => {
    const y = Ut.find(
      (B) => B.templateId === m
    );
    y && (Xe(y.templateId), qe(y.defaultGroupName), Te(y.members.map((B) => B.roleKey)), ce(
      Object.fromEntries(y.members.map((B) => [B.roleKey, B.defaultName]))
    ), ue(
      y.members.find((B) => B.isDefaultLead)?.roleKey ?? y.members[0].roleKey
    ), Le("idle"));
  }, N = (m) => {
    Te((y) => {
      if (y.includes(m)) {
        if (y.length <= 1) return y;
        const B = y.filter((me) => me !== m);
        return pe === m && B[0] && ue(B[0]), B;
      }
      return [...y, m];
    });
  };
  if (!t) return null;
  const te = H.filter(
    (m) => m.isVideoStudioCapable !== !1
  ), ee = H.filter(
    (m) => m.isVideoStudioCapable === !1
  ), oe = Ce.trim().toLowerCase(), et = oe ? ee.map((m) => ({
    ...m,
    members: m.members.filter(
      (y) => y.displayName.toLowerCase().includes(oe) || y.specialtySummary.toLowerCase().includes(oe)
    )
  })).filter(
    (m) => m.name.toLowerCase().includes(oe) || m.members.length > 0
  ) : ee, Je = te.length > 0 ? k ? [...te, ...et] : te : k ? et : [], v = Je.find((m) => m.groupId === q) ?? Je[0] ?? null, T = (m) => {
    if (Y(!0), w(m), m === "custom-bots") {
      const y = Kt(K);
      ne(y), de(Nt(K, y, ""));
    } else if (v) {
      const y = v.members.map((B) => B.botId);
      ne(y), de(Nt(v.members, y, ""));
    }
  }, ie = (m) => {
    Z(m.groupId);
    const y = m.members.map((B) => B.botId);
    ne(y), de(Nt(m.members, y, ""));
  }, W = L === "orca-group" ? v?.members ?? [] : K, Ue = L === "custom-bots" && O === "local" ? K.filter((m) => !m.isRemoteHost) : W, De = new Set(X), Ae = W.filter(
    (m) => De.has(m.botId)
  ), Oe = Ae.length, tt = W.length, Ie = W.some((m) => !m.isRemoteHost), $e = W.some((m) => m.isRemoteHost === !0), at = Ie && $e, Ve = (m) => {
    ne((y) => {
      const B = y.includes(m), me = B ? y.filter((ct) => ct !== m) : [...y, m];
      return B && ae === m ? de(Nt(W, me, "")) : !B && !ae && de(m), me;
    });
  }, nt = (m) => {
    ne((y) => y.includes(m) ? y : [...y, m]), de(m);
  }, Qe = () => {
    const m = Ue.map((y) => y.botId);
    ne((y) => {
      const B = Array.from(/* @__PURE__ */ new Set([...y, ...m]));
      return de(
        (me) => Nt(W, B, me)
      ), B;
    });
  }, ot = () => {
    ne([]), de("");
  }, lt = () => {
    const m = W.filter((y) => !y.isRemoteHost).map((y) => y.botId);
    ne(m), de(
      (y) => Nt(W, m, y)
    );
  }, st = () => {
    if (Oe === 0) return;
    const m = Ae.map((B) => B.botId), y = ae && m.includes(ae) ? ae : m[0] ?? null;
    if (L === "orca-group" && v) {
      A({
        groupId: v.groupId,
        groupName: v.name,
        memberBotIds: m,
        defaultResponderBotId: y,
        attachMissingMcp: ge
      });
      return;
    }
    A({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: m,
      defaultResponderBotId: y,
      attachMissingMcp: ge
    });
  }, Ze = () => {
    const m = {};
    for (const B of we) {
      const me = (J[B] ?? "").trim();
      me && (m[B] = me);
    }
    const y = Re.trim();
    Le("idle"), z({
      templateId: fe.templateId,
      groupName: Ye.trim() || fe.defaultGroupName,
      selectedRoleKeys: [...we],
      memberNameOverrides: m,
      defaultLeadRoleKey: pe,
      ...y ? { worktreeSelector: y } : {},
      attachMissingMcp: !0
    });
  }, he = () => {
    const m = fe.members.filter((y) => we.includes(y.roleKey)).map((y) => ({
      roleKey: y.roleKey,
      requestedName: (J[y.roleKey] ?? y.defaultName).trim(),
      isDefaultLead: y.roleKey === pe
    }));
    R({
      templateId: fe.templateId,
      groupName: Ye.trim() || fe.defaultGroupName,
      memberRequests: m,
      attachMissingMcp: !0
    });
  }, u = j?.botPromptText ?? j?.guidedGroupSetupPayload?.starterPromptZh ?? null, P = async () => {
    if (!u || !V) return;
    let m = !1;
    try {
      m = !!await V(u);
    } catch {
      m = !1;
    }
    m ? Le("copied") : (Le("failed"), Ne(!0));
  }, bt = j?.memberStatuses ?? [], Ct = bt.filter(
    (m) => m.state === "ready_linked"
  ).length, Rt = bt.length, vt = H.length === 0 && K.length === 0, wt = b ? "正在接入本工程…" : L === "orca-group" && v ? `导入「${v.name}」（${Oe} 位成员）` : `接入已选 ${Oe} 位 Bot`, Et = (m) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: m }),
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
                onClick: Qe,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: ot,
                children: "清空"
              }
            ),
            at && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: lt,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Oe,
            " / ",
            tt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ue.map((y) => {
          const B = De.has(y.botId), me = B && y.botId === ae, ct = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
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
                      onChange: () => Ve(y.botId)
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
                          children: ct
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
                    className: `ovs-crown-btn ${me ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${y.botId}`,
                    "aria-pressed": me,
                    onClick: () => nt(y.botId),
                    children: me ? "★ 默认负责人" : "☆ 设为默认"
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
              checked: ge,
              onChange: (y) => ye(y.target.checked)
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
      "data-provisioning-mode": n,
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
              onClick: g,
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
              "aria-selected": U === "import-group",
              className: `ovs-wizard-tab-btn ${U === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": U === "create-template",
              className: `ovs-wizard-tab-btn ${U === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => Q("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${h}`,
            role: h === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": h,
            children: f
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
        U === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          onClick: () => T("orca-group"),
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
                          onClick: () => T("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  L === "orca-group" && ee.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    k && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Ce,
                        onChange: (m) => Ge(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": k,
                        onClick: () => je((m) => !m),
                        children: k ? "收起其他项目群组" : `展开其他项目群组 (${ee.length})`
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
                            className: `ovs-import-mode-btn ${O === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": O === "local",
                            onClick: () => G("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${O === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": O === "all",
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
                      onClick: M,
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
                        onClick: () => Q("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : L === "orca-group" ? Je.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => T("custom-bots"),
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
                    children: Je.map((m) => {
                      const y = v?.groupId === m.groupId, B = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${y ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${m.groupId}`,
                          "aria-pressed": y,
                          onClick: () => ie(m),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${m.groupId}`,
                                    children: B
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  m.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.members.map((me) => me.displayName).join(" · ") })
                          ]
                        },
                        m.groupId
                      );
                    })
                  }
                ),
                v && Et(`成员勾选：${v.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || !v || Oe === 0,
                    onClick: st,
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
                    disabled: b || Oe === 0,
                    onClick: st,
                    children: wt
                  }
                ) })
              ] })
            ]
          }
        ),
        U === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Ut.map((m) => {
                    const y = m.templateId === fe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${y ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${m.templateId}`,
                        "aria-pressed": y,
                        onClick: () => Ee(m.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: m.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              m.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: m.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: m.members.map((B) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: B.isDefaultLead ? `★ ${B.defaultName}` : B.defaultName }, B.roleKey)) })
                        ]
                      },
                      m.templateId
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
                  "aria-expanded": We,
                  onClick: () => ve((m) => !m),
                  children: We ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              We && /* @__PURE__ */ e.jsxs(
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
                            value: Ye,
                            onChange: (m) => qe(m.target.value),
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
                            value: Re,
                            onChange: (m) => Fe(m.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: fe.members.map((m) => {
                      const y = we.includes(m.roleKey), B = m.roleKey === pe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${y ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${m.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${m.roleKey}`,
                                checked: y,
                                onChange: () => N(m.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${m.roleKey}`,
                                    disabled: !y,
                                    value: J[m.roleKey] ?? m.defaultName,
                                    onChange: (me) => ce((ct) => ({
                                      ...ct,
                                      [m.roleKey]: me.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !y,
                                    className: `ovs-crown-btn ${B ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${m.roleKey}`,
                                    onClick: () => ue(m.roleKey),
                                    children: B ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.purposeOneLine })
                            ] })
                          ] })
                        },
                        m.roleKey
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
                    disabled: b || we.length === 0,
                    onClick: Ze,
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
                    onClick: he,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              bt.length > 0 && /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: bt.map((m) => {
                      const y = Ka[m.state] ?? Ka.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${m.roleKey}`,
                          "data-approval-state": m.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: m.isDefaultLead ? `★ ${m.displayName}` : m.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${y.cls}`, children: y.label })
                          ]
                        },
                        m.roleKey
                      );
                    }) })
                  ]
                }
              ),
              u && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": ke,
                    onClick: () => Ne((m) => !m),
                    children: ke ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                ke && /* @__PURE__ */ e.jsxs(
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
                          children: u
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: Me === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Me,
                          onClick: () => {
                            P();
                          },
                          children: Me === "copied" ? "已重新复制 ✓" : Me === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function si(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ti({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: o,
  conflictSessions: l,
  autoApprovePolicy: c,
  conflictAuditLog: b,
  rolledBackAuditIds: j,
  activeComparePatchId: f,
  activeCompareCandidateId: h,
  onClose: S,
  onAcceptPatch: p,
  onRejectPatch: g,
  onToggleComparePatch: M,
  onSelectNeedsMeOption: A,
  onFreeformNeedsMeReply: z,
  onToggleSplitCompareCandidate: R,
  onToggleAutoApprovePolicy: V,
  onRollbackConflictAudit: H
}) {
  if (!t) return null;
  const K = new Set(j), E = [...b].reverse().find(($) => !K.has($.auditId));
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
              onClick: S,
              children: "×"
            }
          )
        ] }),
        n.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: n.map(($) => {
              const U = $.conflictId ? l.find((Q) => Q.conflictId === $.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ls,
                {
                  locale: a,
                  card: $,
                  activePlan: o,
                  conflictSession: U,
                  autoApprovePolicy: c,
                  conflictAuditLog: b,
                  rolledBackAuditIds: j,
                  activeCompareCandidateId: h,
                  onSelectOption: A,
                  onFreeformReply: z,
                  onToggleSplitComparePatch: R,
                  onToggleAutoApprovePolicy: V,
                  onRollbackConflictAudit: H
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
                  onClick: () => H(E.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map(($) => {
          const U = si($.authorBotId), Q = f === $.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${$.patchId}`,
              style: { borderLeftColor: U.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${U.colorHex}26`,
                        color: U.colorHex,
                        borderColor: `${U.colorHex}66`
                      },
                      children: U.displayNameZh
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
                      onClick: () => p($.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Q ? "aio-btn-active" : ""}`,
                      onClick: () => M($.patchId),
                      children: Q ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => g($.patchId),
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
  fi as A,
  Ys as B,
  pi as D,
  Si as E,
  Ci as G,
  mi as I,
  vi as M,
  ki as O,
  Ti as P,
  wi as S,
  _i as T,
  Pa as W,
  ci as a,
  Gt as b,
  Da as c,
  an as d,
  ui as e,
  di as f,
  Ni as g,
  xi as h,
  rs as i,
  yi as j,
  ji as k,
  gi as l,
  Mi as m,
  Ii as n,
  Zn as o,
  li as p,
  zn as q,
  Fa as r,
  hi as s,
  Ua as t,
  bi as u
};
