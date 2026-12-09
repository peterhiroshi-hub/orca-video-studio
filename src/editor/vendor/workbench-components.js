/* Bundled offline from IcestoneTech/video-studio-core@cf2b74b0e3fc644012520bbd9efa15091ede158d (@ovs/workbench-ui) */
import { $ as ta, u as us, z as ms, a0 as Gt, i as rt, J as Ua, B as Xt, a1 as ps, a2 as hs, a3 as bs, a4 as xs, h as ya, a5 as Tt, a6 as Dt, a7 as ja, a8 as ka, a9 as fs, aa as Za, ab as vs, ac as gs, ad as Ka, E as Ze, I as Ca, ae as Ns, e as ys, d as js, af as ks, D as Cs, ag as ws, ah as Ss, ai as Ms, aj as ba, ak as Is, al as aa, am as Ga, an as _s, ao as Ts, ap as Es, aq as $s, ar as Fs, as as Ds, at as Vt } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Rs, e as Ps, N as Os, g as sa, a as wa, r as Sa, W as As, p as zs, C as Ls, b as Xa, d as Bs, f as Hs, h as na, i as Ws, j as Vs, k as qt, l as qa, m as ia, M as Ma, P as Ia } from "./ovs-engines.js";
const Us = Rs();
function Yt(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Us])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function _a(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Ps(t) };
  } catch (a) {
    return a instanceof Os ? {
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
function Ta() {
  return new As();
}
function ti(t) {
  return zs(t);
}
function Ea(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = sa(a, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = Yt(t.luts), d = t.transitionBlend;
  if (d) {
    const c = d.fadeFromBlack ? wa(a, s, [10, 14, 24, 255]) : d.fromSeed && d.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? sa(a, s, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: d.fromSeed
    }) : n, h = d.fadeToBlack ? wa(a, s, [10, 14, 24, 255]) : d.toSeed && d.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? sa(a, s, {
      frameIndex: t.playhead.value + 8,
      clipSeed: d.toSeed,
      includeChromaPatch: !0
    }) : n, C = t.graph.nodes.find((p) => p.kind === "output"), x = C ? t.graph.edges.find((p) => p.toNodeId === C.id) : void 0;
    if (C && x) {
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
            position: { x: C.position.x - 120, y: C.position.y },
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
          ...t.graph.edges.filter((f) => f.id !== x.id),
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
            toNodeId: C.id,
            toPort: x.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: p,
        sourceFrame: c,
        secondarySources: { secondary: h },
        luts: o
      }) : Sa(
        {
          graph: p,
          sourceFrame: c,
          secondarySources: { secondary: h },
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
  }) : Sa(
    {
      graph: t.graph,
      sourceFrame: n,
      luts: o
    },
    t.capability
  );
}
const Zs = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let xa = null;
function fa(t, a = {}) {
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
function Ks(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (f) => f.kind !== "take-candidates"
  ), d = t.tracks.length - o.length, c = o.reduce(
    (f, v) => f + v.clips.length,
    0
  ), h = t.tracks.reduce((f, v) => f + v.clips.length, 0);
  if (a === "otio") {
    const f = $a(t, "otio", s);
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
    const f = $a(t, "fcpxml", s);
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
          manifest: f,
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
  const C = fa(t, s.localRender), x = s.alphaMode ?? "none", p = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: C.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: p,
        alphaMode: x,
        localRender: C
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
      { label: "Codec", value: C.videoCodec },
      { label: "Container", value: C.container },
      { label: "Alpha", value: x }
    ]
  };
}
function Kt(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : xa;
  if (!n)
    return Ks(t, a, s);
  const o = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const v = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), N = n.validateOtioDocument(v.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: v.json,
      validationValid: N.valid,
      validationIssues: N.issues.map((_) => `${_.path}: ${_.message}`),
      warnings: v.warnings,
      metrics: [
        { label: "Tracks", value: String(N.summary.trackCount) },
        { label: "Clips", value: String(N.summary.clipCount) },
        { label: "Gaps", value: String(N.summary.gapCount) },
        { label: "Markers", value: String(N.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const v = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), N = n.validateFcpxmlDocument(
      v.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: v.xml,
      validationValid: N.valid,
      validationIssues: N.issues.map((_) => `${_.path}: ${_.message}`),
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
  const d = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), c = s.outputDir ?? ".work/renders";
  let h = s.overlayAssets;
  if (!h && s.captureOverlayAssets) {
    const v = s.captureOverlayAssets(t, d, { outputDir: c });
    v && typeof v == "object" && !("then" in v && typeof v.then == "function") && (h = v);
  }
  const C = h !== void 0 && Object.keys(h).length > 0, x = n.planFfmpegRender(t, d, {
    outputDir: c,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...C ? { commercialMotionOverlayMap: h } : {}
  }), p = [...x.warnings];
  !C && !s.captureOverlayAssets && p.push(
    "Browser/plugin environment: generated deterministic FFmpeg CLI plan only without local offscreen motion compositing; use the Electron desktop host for local offscreen capture & FFmpeg execution."
  );
  const f = [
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
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: d.outputFileName,
    mimeType: "text/plain",
    content: f.join(`
`),
    validationValid: x.args.length > 0 && x.executable === "ffmpeg",
    validationIssues: [],
    warnings: p,
    metrics: [
      { label: "Codec", value: x.videoCodec },
      { label: "Pixel Format", value: x.pixelFormat },
      { label: "Alpha", value: x.alphaMode },
      { label: "argv Tokens", value: String(x.args.length) }
    ]
  };
}
async function Gs(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Kt(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : xa, o = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : fa(t, s.localRender), d = s.outputDir ?? ".work/renders", h = {
      ...await s.captureOverlayAssets(t, o, {
        outputDir: d,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Kt(t, a, {
      ...s,
      overlayAssets: h
    });
  }
  return Kt(t, a, s);
}
function $a(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, o = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return ta.parse({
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
    return ta.parse({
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
  const d = s.provider !== void 0 ? s.provider : xa, c = d ? d.createDefaultLocalRenderSpec(t, s.localRender) : fa(t, s.localRender);
  return ta.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: o
  });
}
const $t = 0.25, Ft = 8, oa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Xs(t, a) {
  const s = Xt(t), n = Xt(a);
  return s.num === n.num && s.den === n.den;
}
function pa(t, a) {
  return Xs(t.rate, a) ? { value: t.value, rate: a } : Ua(t, a, "nearest");
}
function ai(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function jt(t, a) {
  return pa(t.sourceRange.duration, a).value;
}
function qs(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let o = n * a;
  for (const d of t.tracks)
    for (const c of d.clips) {
      const h = c.timelineStart.value + jt(c, s);
      h > o && (o = h);
    }
  return Math.max(n, o);
}
function Fa(t, a) {
  if (a === "in")
    return oa.find((n) => n > t + 1e-6) ?? Ft;
  for (let s = oa.length - 1; s >= 0; s--) {
    const n = oa[s];
    if (n < t - 1e-6)
      return n;
  }
  return $t;
}
function Ys(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const o of n.markers)
        if (o.kind === "beat" && o.beat) {
          const d = pa(o.time, a);
          d.value >= 0 && s.push({
            id: o.beat.id,
            frame: d.value,
            time: d,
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
        const d = pa(o.sourceRange.duration, a);
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || us(c.time, d) > 0) continue;
          const h = ms(o.timelineStart, c.time, a);
          h.value >= 0 && s.push({
            id: c.id,
            frame: h.value,
            time: h,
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
function Js(t, a, s) {
  const n = Math.max(0, Math.floor(t)), o = Math.max(1, n), d = Math.max(1, Math.round(a)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(d * c)), C = [4, 5, 3, 2].find(
    (v) => h >= v && h % v === 0
  ), x = C ?? (h >= 4 ? 4 : Math.max(1, h)), p = [];
  let f = -1;
  for (let v = 0; v <= n; v += h) {
    v !== f && (p.push({
      frame: v,
      pct: Math.min(100, v / o * 100),
      label: Gt(rt(v, a)),
      isMajor: !0
    }), f = v);
    for (let N = 1; N < x; N += 1) {
      const _ = C ? v + h / C * N : v + Math.round(h * N / x);
      _ <= f || _ >= v + h || _ > n || (p.push({
        frame: _,
        pct: Math.min(100, _ / o * 100),
        label: "",
        isMajor: !1
      }), f = _);
    }
  }
  return p;
}
function Qs(t, a = 48) {
  let s = 2166136261;
  for (let d = 0; d < t.length; d++)
    s ^= t.charCodeAt(d), s = Math.imul(s, 16777619);
  const n = [], o = Math.max(8, a);
  for (let d = 0; d < o; d++) {
    s = Math.imul(s ^ d + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(d / o * Math.PI * 6), C = 0.2 + (0.45 * c + 0.3 * h);
    n.push(Number(Math.min(0.95, Math.max(0.18, C)).toFixed(3)));
  }
  return n;
}
function si(t) {
  return ps(t);
}
function ni(t, a) {
  return hs(t, a);
}
const Da = Object.freeze([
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
]), ii = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), oi = Object.freeze([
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
function ri(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, a)), d = Math.round(n * s), c = new Float32Array(d), h = Math.round(60 / o * s), C = Math.round(0.025 * s);
  for (let x = 0; x < d; x += h) {
    const p = Math.min(d, x + C);
    for (let f = x; f < p; f += 1) {
      const v = 1 - (f - x) / C, N = (f - x) / s;
      c[f] = 0.85 * v * Math.sin(2 * Math.PI * 120 * N);
    }
  }
  return c;
}
const Ya = "ovs.workbench.layout.v1", Ja = 356, It = 304, en = 580, Qa = 312, _t = 240, tn = 540, es = 260, ra = 168, an = 52, Ht = 8, ts = 42, sn = 360, nn = 260, on = 300, as = {
  compact: 38,
  standard: 52,
  wide: 74
};
function tt(t, a, s) {
  const n = Math.max(a, s), o = Math.round(t);
  return Math.max(a, Math.min(n, o));
}
function ss(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function rn(t, a, s) {
  const n = (a ? Ht : 0) + (s ? Ht : 0), c = (a ? It : 0) + (s ? _t : ts) + n, h = Math.min(
    sn,
    Math.max(nn, t - c)
  );
  return t < 480 ? Math.min(h, Math.max(180, Math.floor(t * 0.45))) : h;
}
function la(t, a, s, n) {
  const o = Number.isFinite(t) && t > 0 ? t : 1440, d = Number.isFinite(a) && a > 0 ? a : 900, c = n?.leftHubActive ?? !0, h = n?.rightDrawerOpen ?? !0, C = (c ? Ht : 0) + (h ? Ht : 0), x = rn(
    o,
    c,
    h
  ), p = Math.max(
    180,
    Math.min(en, Math.floor(o * 0.45))
  ), f = Math.max(
    180,
    Math.min(tn, Math.floor(o * 0.4))
  );
  let v, N, _, z, O, A;
  if (c && h) {
    const Q = Math.max(
      0,
      Math.floor(o - C - x)
    ), V = Math.min(It, p), S = Math.min(_t, f);
    v = tt(s.leftHubWidth, V, p), N = tt(
      s.rightDrawerWidth,
      S,
      f
    );
    let F = v + N - Q;
    if (F > 0) {
      const Z = Math.max(0, N - S), G = Math.min(F, Z);
      N -= G, F -= G;
    }
    if (F > 0) {
      const Z = Math.max(0, v - V), G = Math.min(F, Z);
      v -= G, F -= G;
    }
    if (F > 0) {
      const Z = Math.min(F, Math.max(0, N - 160));
      N -= Z, F -= Z;
    }
    if (F > 0) {
      const Z = Math.min(F, Math.max(0, v - 180));
      v -= Z, F -= Z;
    }
    if (F > 0) {
      const Z = Math.min(F, N);
      N -= Z, F -= Z, v = Math.max(0, v - F);
    }
    const K = Math.max(
      0,
      Math.floor(o - N - C - x)
    ), L = Math.max(
      0,
      Math.floor(o - v - C - x)
    );
    z = Math.max(v, Math.min(p, K)), _ = Math.min(It, z), A = Math.max(N, Math.min(f, L)), O = Math.min(_t, A);
  } else if (c) {
    const Q = Math.max(
      0,
      Math.floor(
        o - ts - C - x
      )
    );
    z = Math.max(
      Math.min(It, Q),
      Math.min(p, Q)
    ), _ = Math.min(It, z), v = tt(s.leftHubWidth, _, z), A = f, O = Math.min(_t, A), N = tt(s.rightDrawerWidth, O, A);
  } else if (h) {
    const Q = Math.max(
      0,
      Math.floor(o - C - x)
    );
    A = Math.max(
      Math.min(_t, Q),
      Math.min(f, Q)
    ), O = Math.min(_t, A), N = tt(s.rightDrawerWidth, O, A), z = p, _ = Math.min(It, z), v = tt(s.leftHubWidth, _, z);
  } else
    z = p, _ = Math.min(It, z), v = tt(s.leftHubWidth, _, z), A = f, O = Math.min(_t, A), N = tt(s.rightDrawerWidth, O, A);
  const q = an + Ht, Y = Math.max(
    0,
    Math.floor(d - q - ra)
  ), J = Math.min(
    on,
    Y
  ), E = Math.max(
    ra,
    Math.floor(d - q - J)
  ), T = Math.min(ra, E), W = tt(
    s.timelineHeight,
    T,
    E
  );
  return {
    leftHubWidth: v,
    rightDrawerWidth: N,
    timelineHeight: W,
    bounds: {
      leftMin: _,
      leftMax: z,
      rightMin: O,
      rightMax: A,
      timelineMin: T,
      timelineMax: E
    }
  };
}
function ln() {
  const t = {
    leftHubWidth: Ja,
    rightDrawerWidth: Qa,
    timelineHeight: es,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(Ya);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const n = s, o = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, d = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, c = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, h = ss(n.trackDensity) ? n.trackDensity : t.trackDensity;
    return {
      leftHubWidth: o,
      rightDrawerWidth: d,
      timelineHeight: c,
      trackDensity: h
    };
  } catch {
    return t;
  }
}
function dn(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Ya,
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
function Ra() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function li(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [o, d] = r.useState(
    () => ln()
  ), [c, h] = r.useState(() => Ra()), [C, x] = r.useState("none"), [p, f] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const G = () => {
      const se = t.current?.getBoundingClientRect(), te = Ra(), ue = se && Number.isFinite(se.width) && se.width > 0 ? Math.round(se.width) : te.width, ge = se && Number.isFinite(se.height) && se.height > 0 ? Math.round(se.height) : te.height;
      h(
        (be) => be.width === ue && be.height === ge ? be : { width: ue, height: ge }
      );
    };
    G(), window.addEventListener("resize", G);
    let U = null;
    return typeof ResizeObserver < "u" && t.current && (U = new ResizeObserver((X) => {
      const se = X[0];
      if (!se) return;
      const { width: te, height: ue } = se.contentRect;
      if (te > 0 && ue > 0) {
        const ge = Math.round(te), be = Math.round(ue);
        h(
          (j) => j.width === ge && j.height === be ? j : { width: ge, height: be }
        );
      }
    }), U.observe(t.current)), () => {
      window.removeEventListener("resize", G), U?.disconnect();
    };
  }, [t]);
  const v = r.useMemo(
    () => la(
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
  ), { bounds: N, leftHubWidth: _, rightDrawerWidth: z, timelineHeight: O } = v, A = o.trackDensity, q = as[A], Y = r.useCallback(
    (G) => {
      d((U) => {
        const X = G(U);
        return dn(X), X;
      });
    },
    []
  ), J = r.useCallback(
    (G) => {
      Number.isFinite(G) && Y((U) => {
        const X = la(
          c.width,
          c.height,
          {
            leftHubWidth: U.leftHubWidth,
            rightDrawerWidth: U.rightDrawerWidth,
            timelineHeight: U.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), se = tt(
          G,
          X.bounds.leftMin,
          X.bounds.leftMax
        ), te = s && n && U.rightDrawerWidth > X.rightDrawerWidth ? X.rightDrawerWidth : U.rightDrawerWidth;
        return U.leftHubWidth === se && U.rightDrawerWidth === te ? U : { ...U, leftHubWidth: se, rightDrawerWidth: te };
      });
    },
    [c.width, c.height, s, n, Y]
  ), E = r.useCallback(() => {
    J(Ja);
  }, [J]), T = r.useCallback(
    (G) => {
      Number.isFinite(G) && Y((U) => {
        const X = la(
          c.width,
          c.height,
          {
            leftHubWidth: U.leftHubWidth,
            rightDrawerWidth: U.rightDrawerWidth,
            timelineHeight: U.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), se = tt(
          G,
          X.bounds.rightMin,
          X.bounds.rightMax
        ), te = s && n && U.leftHubWidth > X.leftHubWidth ? X.leftHubWidth : U.leftHubWidth;
        return U.rightDrawerWidth === se && U.leftHubWidth === te ? U : { ...U, leftHubWidth: te, rightDrawerWidth: se };
      });
    },
    [c.width, c.height, s, n, Y]
  ), W = r.useCallback(() => {
    T(Qa);
  }, [T]), Q = r.useCallback(
    (G) => {
      if (!Number.isFinite(G)) return;
      const U = tt(
        G,
        N.timelineMin,
        N.timelineMax
      );
      Y(
        (X) => X.timelineHeight === U ? X : { ...X, timelineHeight: U }
      );
    },
    [N.timelineMin, N.timelineMax, Y]
  ), V = r.useCallback(() => {
    const G = tt(
      es,
      N.timelineMin,
      N.timelineMax
    );
    Y((U) => ({ ...U, timelineHeight: G }));
  }, [N.timelineMin, N.timelineMax, Y]), S = r.useCallback(
    (G) => {
      ss(G) && Y(
        (U) => U.trackDensity === G ? U : { ...U, trackDensity: G }
      );
    },
    [Y]
  ), F = r.useCallback(() => {
    x((G) => G === "preview" ? "none" : "preview");
  }, []), K = r.useCallback(() => {
    x((G) => G === "timeline" ? "none" : "timeline");
  }, []), L = r.useCallback(() => {
    x("none");
  }, []), Z = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${_}px`,
      "--aio-right-drawer-width": `${z}px`,
      "--aio-timeline-height": `${O}px`,
      "--aio-track-row-height": `${q}px`
    }),
    [_, z, O, q]
  );
  return {
    leftHubWidth: _,
    rightDrawerWidth: z,
    timelineHeight: O,
    trackDensity: A,
    trackRowHeight: q,
    bounds: N,
    expandedZone: C,
    isResizing: p,
    layoutStyle: Z,
    setLeftHubWidth: J,
    resetLeftHubWidth: E,
    setRightDrawerWidth: T,
    resetRightDrawerWidth: W,
    setTimelineHeight: Q,
    resetTimelineHeight: V,
    setTrackDensity: S,
    toggleExpandPreview: F,
    toggleExpandTimeline: K,
    restoreExpandedZone: L,
    setIsResizing: f
  };
}
const cn = 16;
function di({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: o,
  max: d,
  reverseDelta: c = !1,
  stepPx: h = cn,
  title: C,
  onResizeStart: x,
  onResize: p,
  onResizeEnd: f,
  onReset: v
}) {
  const [N, _] = r.useState(!1), z = r.useRef(null), O = r.useRef(null), A = r.useRef({
    min: o,
    max: d,
    reverseDelta: c,
    orientation: a,
    onResize: p,
    onResizeEnd: f
  });
  A.current = {
    min: o,
    max: d,
    reverseDelta: c,
    orientation: a,
    onResize: p,
    onResizeEnd: f
  };
  const q = r.useCallback(() => {
    const E = z.current;
    if (E) {
      if (z.current = null, O.current = null, E.cleanup(), E.captureElement && typeof E.captureElement.releasePointerCapture == "function")
        try {
          E.captureElement.releasePointerCapture(E.pointerId);
        } catch {
        }
      _(!1), A.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    q();
  }, [q]);
  const Y = (E) => {
    if (typeof E.button == "number" && E.button !== 0) return;
    E.preventDefault(), E.stopPropagation(), q();
    const T = E.currentTarget, W = E.pointerId;
    if (O.current = W, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(W);
      } catch {
      }
    const Q = a === "vertical" ? E.clientX : E.clientY, V = n, S = (K) => {
      const L = K;
      if (O.current !== null && typeof L.pointerId == "number" && L.pointerId !== O.current)
        return;
      const Z = A.current, G = Z.orientation === "vertical" ? L.clientX : L.clientY;
      if (!Number.isFinite(G)) return;
      const U = G - Q, X = Z.reverseDelta ? -U : U, se = Math.max(
        Z.min,
        Math.min(Math.max(Z.min, Z.max), Math.round(V + X))
      );
      Z.onResize(se);
    }, F = (K) => {
      K.type !== "blur" && O.current !== null && typeof K.pointerId == "number" && K.pointerId !== O.current || q();
    };
    typeof window < "u" && (window.addEventListener("pointermove", S), window.addEventListener("pointerup", F), window.addEventListener("pointercancel", F), window.addEventListener("blur", F)), z.current = {
      startPos: Q,
      startValue: V,
      pointerId: E.pointerId,
      captureElement: T,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", F), window.removeEventListener("pointercancel", F), window.removeEventListener("blur", F));
      }
    }, _(!0), x?.();
  }, J = (E) => {
    let T = 0;
    if (a === "vertical" ? E.key === "ArrowRight" ? T = 1 : E.key === "ArrowLeft" && (T = -1) : E.key === "ArrowDown" ? T = 1 : E.key === "ArrowUp" && (T = -1), T === 0) return;
    E.preventDefault();
    const W = (c ? -T : T) * h, Q = Math.max(
      o,
      Math.min(Math.max(o, d), Math.round(n + W))
    );
    p(Q);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": o,
      "aria-valuemax": Math.max(o, d),
      "aria-valuenow": Math.round(n),
      tabIndex: 0,
      title: C ?? s,
      "data-testid": t,
      "data-dragging": N ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${N ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: Y,
      onKeyDown: J,
      onDoubleClick: (E) => {
        E.preventDefault(), E.stopPropagation(), v();
      }
    }
  );
}
function un(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function mn(t, a, s, n, o, d) {
  if (d > 0)
    return `Orca Bots · Needs Me ${d}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function pn(t, a) {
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
function ci({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: o = null,
  splitCompareOpen: d = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: h,
  orcaHostProbe: C,
  activeBotCount: x,
  pendingProposalCount: p,
  pendingNeedsMeCount: f = 0,
  githubBinding: v,
  orcaPopoverOpen: N,
  githubPopoverOpen: _,
  systemPopoverOpen: z,
  onRenameProject: O,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: q,
  onToggleSplitCompare: Y,
  onTogglePluginProposals: J,
  onOpenExportModal: E,
  onToggleLocale: T,
  onToggleSystemPopover: W
}) {
  const [Q, V] = r.useState(!1), [S, F] = r.useState(t), K = () => {
    V(!1);
    const X = S.trim();
    X && X !== t ? O(X) : F(t);
  }, L = un(C, h), Z = mn(
    a,
    C,
    h,
    x,
    p,
    f
  ), G = pn(a, v), U = p + f;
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
              value: S,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (X) => F(X.target.value),
              onBlur: K,
              onKeyDown: (X) => {
                X.key === "Enter" && K(), X.key === "Escape" && (F(t), V(!1));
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
                F(t), V(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${L}`, "aria-hidden": "true" }),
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
              onClick: J,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${U})` : `Proposals / Needs Me (${U})` })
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
              onClick: Y,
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
              className: `aio-icon-btn ${z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": z,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: W,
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${L}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: Z })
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
              onClick: q,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${G.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: G.label })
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
              onClick: T,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": z,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: W,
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
const hn = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function bn(t, a, s) {
  const n = s?.x ?? 0.5, o = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + o * 24)
    };
  const d = hn[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(d.x + (n - 0.5) * 90),
    y: Math.round(d.y + (o - 0.5) * 40)
  };
}
function xn(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (o) {
      const d = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const h = a.relativeOffset?.x ?? 0.5, C = a.relativeOffset?.y ?? 0.5, x = c.left - d.left + c.width * h, p = c.top - d.top + c.height * C, f = Math.max(24, d.width - 320), v = Math.max(24, d.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(f, x))),
          y: Math.round(Math.max(12, Math.min(v, p)))
        };
      }
    }
  }
  return bn(a.targetAnchor, s, a.relativeOffset);
}
function ns(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function ui({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [o, d] = r.useState(
    () => n ?? Date.now()
  ), [c, h] = r.useState(0), C = n ?? o;
  r.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    d(Date.now());
    const p = setInterval(() => {
      d(Date.now());
    }, 1e3);
    return () => clearInterval(p);
  }, [n, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const p = () => h((v) => v + 1);
    window.addEventListener("resize", p);
    const f = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), f !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(f);
    };
  }, [t, s]);
  const x = r.useMemo(
    () => t.filter((p) => ns(p, C)).map((p, f) => ({
      bot: p,
      point: xn(a?.current, p, f)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, C, a, c]
  );
  return s || x.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: x.map(({ bot: p, point: f }) => /* @__PURE__ */ e.jsxs(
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
const fn = 8, Lt = 0.05, vn = 184;
function Pa(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, o = (C) => {
    a && t.onMove(C);
  }, d = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", h), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (a) {
      a = !1, d();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, h = () => {
    if (a) {
      a = !1, d();
      try {
        t.onCommit();
      } catch (C) {
        t.onCommitError?.(C);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", h), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => a,
    dispose: () => {
      c();
    }
  };
}
function gn() {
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
function Nn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function yn(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const o of t) {
    s[o.kind] += 1;
    const d = s[o.kind];
    if (o.kind === "video") {
      const c = `V${d}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? d === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${d}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${d}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? d === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${d}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return n;
}
function jn(t) {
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
function kn(t, a) {
  const s = Math.max(1, jt(t, a)), o = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const d = t.metadata?.mediaDurationFrames;
  return typeof d == "number" && Number.isFinite(d) && d > 0 ? Math.max(o, Math.round(d)) : o;
}
function Cn(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function Oa(t) {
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
function mi({
  locale: t,
  project: a,
  tracks: s,
  playhead: n,
  selectedClipId: o,
  botPresence: d,
  botActions: c,
  canUndo: h = !1,
  canRedo: C = !1,
  lastTimelineError: x = null,
  nowMs: p,
  onSelectClip: f,
  onScrubPlayhead: v,
  onSplitAtPlayhead: N,
  onSplitClipAtFrame: _,
  onMoveClip: z,
  onTrimClip: O,
  onRippleDeleteClip: A,
  onCloseTrackGaps: q,
  onSnapCutsToBeats: Y,
  onToggleTrackSolo: J,
  onToggleTrackMute: E,
  onToggleTrackLock: T,
  onAddVideoTrack: W,
  onAddAudioTrack: Q,
  onInsertMediaClip: V,
  onUpsertSubtitleCue: S,
  onUndo: F,
  onRedo: K,
  onBeginTimelineTransaction: L,
  onEndTimelineTransaction: Z,
  trackDensity: G,
  onChangeTrackDensity: U,
  isExpanded: X = !1,
  onToggleExpand: se
}) {
  const [te, ue] = r.useState("select"), [ge, be] = r.useState(!0), [j, Se] = r.useState(1), [Fe, We] = r.useState("standard"), De = G ?? Fe, Ve = r.useCallback(
    (l) => {
      U ? U(l) : We(l);
    },
    [U]
  ), ve = r.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const M = Math.max($t, Math.min(Ft, l)), i = Math.round(M / Lt) * Lt, b = Math.max($t, Math.min(Ft, i));
    return Number(b.toFixed(2));
  }, []), [Ue, Ae] = r.useState(!1), [Te, ne] = r.useState(null), [ce, je] = r.useState(
    null
  ), [pe, Ee] = r.useState(null), [Ne, me] = r.useState(null), [ze, ke] = r.useState(null), [Ce, ye] = r.useState(
    () => p ?? Date.now()
  ), xe = r.useRef(null), Re = r.useRef(null), Pe = r.useRef(null), Be = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Le = r.useRef(null), we = r.useRef(null), g = r.useRef(null);
  g.current = pe;
  const H = r.useRef(null);
  H.current = Ne;
  const ie = r.useRef(
    gn()
  ), re = r.useRef(null), He = r.useRef(null), k = p ?? Ce;
  r.useEffect(() => {
    if (p !== void 0 || d.length === 0) return;
    ye(Date.now());
    const l = setInterval(() => {
      ye(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [p, d]), r.useEffect(() => () => {
    re.current?.dispose(), re.current = null, Le.current && clearTimeout(Le.current), we.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(we.current);
  }, []);
  const P = r.useCallback((l) => {
    ke(l), Le.current && clearTimeout(Le.current), Le.current = setTimeout(() => {
      ke(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!x) {
      He.current = null;
      return;
    }
    x !== He.current && (He.current = x, P(x));
  }, [x, P]);
  const R = a.settings.fps, oe = qs(a, 15), ee = j < 1 ? Math.max(oe, Math.round(oe / j)) : oe, m = r.useMemo(
    () => s.reduce((l, M) => l + M.clips.length, 0),
    [s]
  ) === 0, D = r.useMemo(
    () => yn(s, t),
    [s, t]
  ), Ke = r.useMemo(() => Ys(a), [a]), Je = r.useMemo(
    () => Ke.filter((l) => l.isDownbeat).map((l) => l.frame),
    [Ke]
  ), Xe = r.useMemo(
    () => bs(a),
    [a]
  ), at = r.useMemo(
    () => Js(ee, R, j),
    [ee, R, j]
  ), lt = Math.min(
    100,
    Math.max(0, n.value / Math.max(1, ee) * 100)
  );
  Be.current = { zoom: j, displayTotalFrames: ee, playheadPct: lt };
  const qe = r.useCallback(
    (l, M) => {
      const i = l.getBoundingClientRect(), b = xe.current?.getBoundingClientRect() ?? null, $ = l.scrollLeft, I = l.clientWidth > 0 ? l.clientWidth : i.width, w = b && b.width > 0 ? Math.max(0, b.left - i.left + $) : vn, le = b && b.width > 0 ? b.width : l.scrollWidth > w ? l.scrollWidth - w : I > w ? Math.max(
        1,
        (M > 1 ? I * M : I) - w
      ) : 0, $e = l.scrollWidth > I ? l.scrollWidth - I : M > 1 && I > 0 ? Math.max(0, Math.round(I * M) - I) : 0;
      return {
        scrollRect: i,
        rulerRect: b,
        oldScrollLeft: $,
        viewportWidth: I,
        gutterWidth: w,
        trackWidth: le,
        maxScrollLeft: $e
      };
    },
    []
  ), pt = r.useCallback(
    (l) => {
      const M = Re.current;
      if (!M) return;
      const i = Be.current, b = qe(M, i.zoom);
      if (b.trackWidth <= 0) return;
      let $;
      if (typeof l == "number" && Number.isFinite(l))
        $ = l;
      else {
        const $e = b.scrollRect.left + b.gutterWidth - b.oldScrollLeft + i.playheadPct / 100 * b.trackWidth, Ye = b.scrollRect.left + b.gutterWidth, dt = b.scrollRect.left + b.viewportWidth;
        $e >= Ye && $e <= dt ? $ = $e : $ = Ye + Math.max(0, dt - Ye) / 2;
      }
      const I = $ - b.scrollRect.left - b.gutterWidth, le = (b.oldScrollLeft + I) / b.trackWidth * Math.max(1, i.displayTotalFrames);
      Pe.current = {
        anchorFrame: le,
        anchorViewportOffset: I,
        gutterWidth: b.gutterWidth
      };
    },
    [qe]
  ), Qe = r.useCallback(
    (l, M) => {
      Pe.current || pt(M), Se((i) => {
        const b = typeof l == "function" ? l(i) : l;
        return ve(b);
      });
    },
    [pt, ve]
  );
  r.useLayoutEffect(() => {
    const l = Pe.current;
    if (!l) return;
    Pe.current = null;
    const M = Re.current;
    if (!M) return;
    const i = qe(M, j);
    if (i.trackWidth <= 0) return;
    const $ = l.anchorFrame / Math.max(1, ee) * i.trackWidth - l.anchorViewportOffset, I = Math.max(
      0,
      Math.min(i.maxScrollLeft, Math.round($))
    );
    M.scrollLeft = I;
  }, [j, ee, qe]), r.useEffect(() => {
    const l = Re.current;
    if (!l) return;
    const M = (i) => {
      if (!(i.ctrlKey || i.metaKey)) return;
      i.preventDefault();
      const b = i.deltaY < 0, $ = b ? 1.2 : 1 / 1.2;
      Qe((I) => {
        let w = ve(I * $);
        return b && w <= I && I < Ft ? w = ve(I + Lt) : !b && w >= I && I > $t && (w = ve(I - Lt)), w;
      }, i.clientX);
    };
    return l.addEventListener("wheel", M, { passive: !1 }), () => {
      l.removeEventListener("wheel", M);
    };
  }, [ve, Qe]);
  const ft = r.useCallback(
    (l) => {
      const M = l && l > 0 ? l : xe.current?.getBoundingClientRect().width || 960, i = Math.max(1, ee / Math.max(1, R));
      return Math.max(10, M / i);
    },
    [ee, R]
  ), vt = r.useCallback(
    (l) => {
      const M = [];
      for (const i of s)
        for (const b of i.clips) {
          if (l && b.id === l) continue;
          const $ = b.timelineStart.value, I = $ + jt(b, R);
          M.push($, I);
        }
      return M;
    },
    [s, R]
  ), et = r.useCallback(
    (l, M) => xs({
      rawFrame: l,
      snappingEnabled: ge,
      snapTolerancePx: fn,
      zoomPxPerSec: ft(M?.laneWidthPx),
      fps: R,
      playheadFrame: M?.excludePlayhead ? -1 : n.value,
      clipEdgeFrames: vt(M?.excludeClipId),
      downbeatFrames: Je
    }),
    [
      ge,
      ft,
      R,
      n.value,
      vt,
      Je
    ]
  ), Ge = r.useCallback(
    (l) => l ? s.find((M) => M.clips.some((i) => i.id === l)) ?? null : null,
    [s]
  ), Ie = r.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const i = D.get(l.id)?.shortLabel ?? l.name;
      return P(
        t === "zh-CN" ? `「${i}」轨道已锁定，请先解锁后再编辑` : `Track "${i}" is locked. Unlock it before editing.`
      ), !0;
    },
    [D, P, t]
  ), nt = r.useCallback(() => {
    if (!o) return;
    const l = Ge(o);
    Ie(l) || N(o);
  }, [o, Ge, Ie, N]), kt = r.useCallback(() => {
    if (!o || !A) return;
    const l = Ge(o);
    Ie(l) || (A(o), P(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    A,
    Ge,
    Ie,
    P,
    t
  ]), gt = r.useCallback(() => {
    const l = Ge(o), M = l && l.kind === "video" ? l : s.find((i) => i.kind === "video") ?? s[0];
    M && (Ie(M) || q(M.id));
  }, [o, Ge, s, Ie, q]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const l = (M) => {
      if (Nn(M.target)) return;
      const i = M.key.toLowerCase();
      if ((M.metaKey || M.ctrlKey) && i === "b") {
        M.preventDefault(), nt();
        return;
      }
      if (!(M.metaKey || M.ctrlKey || M.altKey)) {
        if (M.shiftKey && i === "z") {
          M.preventDefault(), Se(1);
          return;
        }
        if (i === "a" || i === "v") {
          M.preventDefault(), ue("select"), ne(null);
          return;
        }
        if (i === "b") {
          M.preventDefault(), ue("blade");
          return;
        }
        if (i === "n") {
          M.preventDefault(), be((b) => !b);
          return;
        }
        (M.key === "Delete" || M.key === "Backspace") && o && A && (M.preventDefault(), kt());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    nt,
    kt,
    o,
    A
  ]);
  const Ct = r.useCallback(
    (l, M) => {
      const i = Math.max(1, M.width), b = Math.min(1, Math.max(0, (l - M.left) / i)), $ = Math.min(oe, Math.round(b * ee)), I = et($, {
        excludePlayhead: !0,
        laneWidthPx: i
      });
      je(I.guideFrame), v(rt(I.frame, R));
    },
    [oe, ee, et, v, R]
  ), Rt = (l) => {
    if (l.button !== 0) return;
    const M = xe.current;
    if (!M) return;
    l.preventDefault(), re.current?.dispose(), re.current = null;
    let i = null;
    const b = () => {
      we.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(we.current), we.current = null), i = null;
    }, $ = () => {
      we.current = null, !(i === null || !xe.current) && (Ct(i, xe.current.getBoundingClientRect()), i = null);
    }, I = Pa({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: L,
      onEndTransaction: () => {
        re.current = null, Z?.();
      },
      onMove: (w) => {
        i = w.clientX, typeof requestAnimationFrame == "function" ? we.current === null && (we.current = requestAnimationFrame($)) : $();
      },
      onCommit: () => {
        const w = i;
        b(), w !== null && xe.current && Ct(w, xe.current.getBoundingClientRect()), je(null);
      },
      onAbort: () => {
        b(), je(null);
      },
      onCommitError: (w) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", w);
      }
    });
    re.current = I;
    try {
      const w = M.getBoundingClientRect();
      Ct(l.clientX, w);
    } catch (w) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", w), I.dispose();
    }
  }, ht = (l, M, i, b) => {
    if (l.button !== 0 || te === "blade" && M === "move" || (l.stopPropagation(), Ie(i))) return;
    re.current?.dispose(), re.current = null;
    const I = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), w = Math.max(1, I?.width ?? 960), le = b.timelineStart.value, $e = Math.max(1, jt(b, R)), Ye = le + $e, dt = Math.max(0, b.sourceRange.startTime.value), At = kn(b, R);
    let bt = 0, de;
    if (i.kind === "video" || i.kind === "subtitle")
      for (const fe of i.clips) {
        if (fe.id === b.id) continue;
        const ae = fe.timelineStart.value, St = ae + jt(fe, R);
        St <= le && St > bt && (bt = St), ae >= Ye && (de === void 0 || ae < de) && (de = ae);
      }
    f(b.id);
    const Oe = {
      kind: M,
      clipId: b.id,
      sourceTrackId: i.id,
      sourceTrackKind: i.kind,
      startClientX: l.clientX,
      origStartFrame: le,
      origDurationFrames: $e,
      origSourceInFrame: dt,
      mediaDurationFrames: At,
      minNeighborStartFrame: bt,
      maxNeighborEndFrame: de,
      laneWidthPx: w,
      currentStartFrame: le,
      currentDurationFrames: $e,
      targetTrackId: i.id,
      targetTrackKind: i.kind,
      deltaFrames: 0
    };
    Ee(Oe), g.current = Oe;
    const Me = (fe) => {
      const ae = g.current;
      if (!ae) return;
      const St = fe.clientX - ae.startClientX, Qt = Math.round(St / ae.laneWidthPx * ee);
      if (ae.kind === "move") {
        const Mt = Math.max(0, ae.origStartFrame + Qt), yt = et(Mt, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        });
        je(yt.guideFrame);
        let ot = ae.targetTrackId, ct = ae.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ls = document.elementsFromPoint(
            fe.clientX,
            fe.clientY
          );
          for (const ds of ls) {
            const Na = ds.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Na) {
              const ea = s.find((cs) => cs.id === Na);
              ea && (ot = ea.id, ct = ea.kind);
              break;
            }
          }
        }
        const zt = {
          ...ae,
          currentStartFrame: yt.frame,
          targetTrackId: ot,
          targetTrackKind: ct,
          deltaFrames: yt.frame - ae.origStartFrame
        };
        g.current = zt, Ee(zt);
      } else if (ae.kind === "trim-in") {
        const Mt = ae.origStartFrame + Qt, yt = et(Mt, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        }), ot = ka({
          edge: "in",
          currentStartFrame: ae.origStartFrame,
          currentEndFrame: ae.origStartFrame + ae.origDurationFrames,
          currentSourceInFrame: ae.origSourceInFrame,
          currentSourceOutFrame: ae.origSourceInFrame + ae.origDurationFrames,
          mediaDurationFrames: ae.mediaDurationFrames,
          requestedFrame: yt.frame,
          fps: R,
          minStartFrame: ae.minNeighborStartFrame
        });
        je(yt.snapped ? ot.clampedFrame : null);
        const ct = {
          ...ae,
          currentStartFrame: ot.nextStartFrame,
          currentDurationFrames: ot.nextEndFrame - ot.nextStartFrame,
          deltaFrames: ot.nextStartFrame - ae.origStartFrame
        };
        g.current = ct, Ee(ct);
      } else {
        const Mt = ae.origStartFrame + ae.origDurationFrames, yt = Mt + Qt, ot = et(yt, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        }), ct = ka({
          edge: "out",
          currentStartFrame: ae.origStartFrame,
          currentEndFrame: Mt,
          currentSourceInFrame: ae.origSourceInFrame,
          currentSourceOutFrame: ae.origSourceInFrame + ae.origDurationFrames,
          mediaDurationFrames: ae.mediaDurationFrames,
          requestedFrame: ot.frame,
          fps: R,
          maxEndFrame: ae.maxNeighborEndFrame
        });
        je(ot.snapped ? ct.clampedFrame : null);
        const zt = {
          ...ae,
          currentDurationFrames: ct.nextEndFrame - ct.nextStartFrame,
          deltaFrames: ct.nextEndFrame - Mt
        };
        g.current = zt, Ee(zt);
      }
    }, st = Pa({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: L,
      onEndTransaction: () => {
        re.current = null, Z?.();
      },
      onMove: Me,
      onAbort: () => {
        g.current = null, Ee(null), je(null);
      },
      onCommit: () => {
        const fe = g.current;
        if (g.current = null, Ee(null), je(null), !!fe)
          if (fe.kind === "move") {
            const ae = s.find(
              (St) => St.id === fe.targetTrackId
            );
            ae && ae.kind !== fe.sourceTrackKind ? P(
              t === "zh-CN" ? `「${Oa(fe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${fe.sourceTrackKind} clip onto ${ae.kind} track`
            ) : ae && ae.locked ? Ie(ae) : z && (fe.currentStartFrame !== fe.origStartFrame || fe.targetTrackId !== fe.sourceTrackId) && z(
              fe.clipId,
              fe.targetTrackId,
              rt(fe.currentStartFrame, R)
            );
          } else fe.kind === "trim-in" && O ? fe.deltaFrames !== 0 && O(
            fe.clipId,
            "in",
            rt(fe.deltaFrames, R)
          ) : fe.kind === "trim-out" && O && fe.deltaFrames !== 0 && O(
            fe.clipId,
            "out",
            rt(fe.deltaFrames, R)
          );
      },
      onCommitError: (fe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", fe), P(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    re.current = st;
  }, wt = (l, M) => {
    const i = M.timelineStart.value, b = Math.max(1, jt(M, R)), $ = i + b, w = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let le;
    if (w && w.width > 0) {
      const dt = Math.min(
        1,
        Math.max(0, (l.clientX - w.left) / w.width)
      );
      le = Math.round(dt * ee);
    } else
      le = Math.round(i + b / 2);
    const $e = et(le, {
      excludeClipId: M.id,
      laneWidthPx: w?.width
    }), Ye = ja(R);
    return b >= Ye * 2 ? Math.min($ - Ye, Math.max(i + Ye, $e.frame)) : Math.min($ - 1, Math.max(i + 1, $e.frame));
  }, Et = (l, M, i) => {
    if (te === "blade") {
      if (l.stopPropagation(), Ie(M)) return;
      const b = i.timelineStart.value, $ = Math.max(1, jt(i, R)), I = b + $, w = ja(R), le = Te && Te.clipId === i.id ? Te.frame : wt(l, i);
      if ($ < w * 2 || le - b < w || I - le < w) {
        P(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${w} 帧` : `Cannot split: both resulting segments must be at least ${w} frames`
        ), ne(null);
        return;
      }
      _ ? _(i.id, le) : (v(rt(le, R)), N(i.id)), ne(null);
      return;
    }
    f(i.id);
  }, u = (l, M, i) => {
    if (!V) return;
    const b = l.kind === "audio" ? "audio" : "video", $ = M ? s.find((w) => w.id === M) : (() => {
      const w = s.filter(($e) => $e.kind === b);
      return w.find(($e) => !$e.locked) ?? w[0];
    })();
    if (!$) return;
    if ($.kind !== b) {
      P(
        t === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Oa($.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (Ie($)) return;
    V($.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: i ?? n.value,
      durationFrames: Math.min(l.durationFrames, Math.round(R * 4)),
      mode: "insert"
    });
    const I = D.get($.id);
    P(
      t === "zh-CN" ? `已将素材插入到 ${I?.shortLabel ?? $.name}` : `Inserted media onto ${I?.shortLabel ?? $.name}`
    );
  }, y = (l, M) => {
    l.preventDefault();
    const i = l.dataTransfer?.getData("application/x-ovs-media");
    if (i)
      try {
        const b = JSON.parse(i), $ = l.currentTarget.getBoundingClientRect(), I = $.width > 0 ? Math.min(1, Math.max(0, (l.clientX - $.left) / $.width)) : 0, w = Math.round(I * ee);
        u(b, M.id, w);
      } catch {
      }
  }, B = r.useCallback(() => {
    const l = H.current;
    if (!l || !S) {
      H.current = null, me(null);
      return;
    }
    const M = l.text.trim();
    if (!M) {
      H.current = null, me(null);
      return;
    }
    const i = Math.max(0, Math.round(l.startFrame)), b = Math.max(i + 1, Math.round(l.endFrame));
    H.current = null, me(null), S(l.trackId, l.clipId, {
      id: l.cueId,
      range: ya(
        rt(i, R),
        rt(b - i, R)
      ),
      text: M
    });
  }, [S, R]), he = r.useCallback(() => {
    H.current = null, me(null);
  }, []), it = (l) => {
    if (Ie(l) || !S) return;
    const M = l.clips[0];
    if (!M) return;
    const i = Math.max(0, n.value), b = Math.max(12, Math.round(R * 2)), $ = `cue_custom_${Date.now().toString(36).slice(-5)}`, I = {
      id: $,
      range: ya(
        rt(i, R),
        rt(b, R)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    S(l.id, M.id, I), ie.current.open();
    const w = {
      trackId: l.id,
      clipId: M.id,
      cueId: $,
      text: I.text,
      startFrame: i,
      endFrame: i + b
    };
    H.current = w, me(w);
  }, Pt = d.filter(
    (l) => ns(l, k)
  ), Ot = c.slice(-3).reverse(), Wt = Ot.length > 0 ? Ot.map((l) => ({
    id: l.id,
    name: Tt[l.role].displayNameZh,
    color: Tt[l.role].colorHex,
    text: l.summaryZh
  })) : Pt.map((l) => ({
    id: l.botId,
    name: l.displayNameZh,
    color: l.colorHex,
    text: l.actionBubbleZh
  })), Nt = (l) => Pt.find((M) => M.targetAnchor === l) ?? null, Jt = (l) => {
    const M = Qs(l.id, 36), i = M.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${i} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: M.map((b, $) => {
          const I = Math.max(2, b * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: $ * 4 + 0.5,
              y: (14 - I) / 2,
              width: 2.5,
              height: I,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            $
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${te === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": te,
      "data-snapping-enabled": ge ? "true" : "false",
      "data-track-density": De,
      style: {
        "--aio-track-row-height": `${as[De]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Wt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Wt.map((l) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: l.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: l.name }),
                /* @__PURE__ */ e.jsx("span", { children: l.text })
              ] }, l.id)) }),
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
            /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${te === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": te === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ue("select"), ne(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${te === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": te === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ue("blade"),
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
                onClick: () => be((l) => !l),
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
                disabled: m || !o,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: nt,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: m || !o || !A,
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
                disabled: m,
                onClick: gt,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: m,
                onClick: Y,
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
                disabled: !h || !F,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => F?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !C || !K,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => K?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ue ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Ue,
                onClick: () => Ae((l) => !l),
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
                children: Gt(n)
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
                max: oe,
                step: 1,
                value: n.value,
                onChange: (l) => v(rt(Number(l.target.value), R))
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
                ].map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${De === l.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${l.id}`,
                    "aria-pressed": De === l.id,
                    title: `${t === "zh-CN" ? l.zh : l.en} (${l.px}px)`,
                    onClick: () => Ve(l.id),
                    children: t === "zh-CN" ? l.zh : l.en
                  },
                  l.id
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
                  disabled: j <= $t,
                  onClick: () => Qe((l) => Fa(l, "out")),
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
                  value: j,
                  onChange: (l) => Qe(Number(l.target.value))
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
                  disabled: j >= Ft,
                  onClick: () => Qe((l) => Fa(l, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(j * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Se(1),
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
                onClick: () => se?.(),
                children: X ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ue && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Xe.map((l) => {
            const M = Dt(l.label), i = (l.durationFrames / Math.max(1, R)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (b) => {
                  b.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(l)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: M }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    i,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${l.mediaAssetId}`,
                      onClick: () => u(l),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              l.mediaAssetId
            );
          }) })
        ] }),
        m && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: Re, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: j > 1 ? `${Math.round(j * 100)}%` : "100%" },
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
                      disabled: !Q,
                      onClick: () => Q?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: xe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": oe,
                    "aria-valuenow": n.value,
                    tabIndex: 0,
                    onPointerDown: Rt,
                    children: [
                      at.map((l) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${l.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${l.pct}%` },
                          children: l.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: l.label })
                        },
                        l.frame
                      )),
                      ce !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, ce / Math.max(1, ee) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${lt}%` },
                          title: Gt(n)
                        }
                      )
                    ]
                  }
                )
              ] }),
              s.map((l) => {
                const M = D.get(l.id), i = M?.anchor ?? `track:${l.id}`, b = M?.shortLabel ?? l.name, $ = Nt(i), I = pe !== null && pe.kind === "move" && pe.targetTrackId === l.id && pe.sourceTrackId !== l.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${I ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": i,
                    style: $ ? {
                      boxShadow: `inset 0 0 0 1.5px ${$.colorHex}`,
                      background: `${$.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: b }),
                          $ && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${i}`,
                              style: { background: $.colorHex },
                              children: $.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          l.kind === "subtitle" && S && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => it(l),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${l.id}`,
                              "aria-pressed": l.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => J?.(l.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${l.id}`,
                              "aria-pressed": l.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => E(l.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${l.id}`,
                              "aria-pressed": l.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => T(l.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${l.id}`,
                          onDragOver: (w) => w.preventDefault(),
                          onDrop: (w) => y(w, l),
                          onMouseLeave: () => {
                            Te?.trackId === l.id && ne(null);
                          },
                          children: [
                            l.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${l.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            Ke.filter((w) => w.isDownbeat).map((w) => {
                              const le = Math.min(
                                100,
                                w.frame / Math.max(1, ee) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${le}%` },
                                  "aria-hidden": "true"
                                },
                                `${l.id}-${w.id}`
                              );
                            }),
                            ce !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, ce / Math.max(1, ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Te && Te.trackId === l.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Te.frame / Math.max(1, ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${lt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            l.kind === "subtitle" ? l.clips.flatMap(
                              (w) => w.subtitleCues.map((le) => {
                                const $e = le.range.startTime.value, Ye = Math.max(1, le.range.duration.value), dt = $e / Math.max(1, ee) * 100, At = Math.max(
                                  8,
                                  Ye / Math.max(1, ee) * 100
                                ), bt = Ne !== null && Ne.cueId === le.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${bt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${le.id}`,
                                    style: {
                                      left: `${dt}%`,
                                      width: `${At}%`,
                                      opacity: l.muted ? 0.45 : 1
                                    },
                                    onClick: () => f(w.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), Ie(l)) return;
                                      ie.current.open();
                                      const Oe = {
                                        trackId: l.id,
                                        clipId: w.id,
                                        cueId: le.id,
                                        text: le.text,
                                        startFrame: $e,
                                        endFrame: $e + Ye
                                      };
                                      H.current = Oe, me(Oe);
                                    },
                                    children: bt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (de) => de.stopPropagation(),
                                        onPointerDown: (de) => de.stopPropagation(),
                                        onBlur: (de) => {
                                          const Oe = de.relatedTarget, Me = !!(Oe && de.currentTarget.contains(Oe));
                                          ie.current.handleBlur(
                                            Me,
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
                                              value: Ne.text,
                                              onChange: (de) => {
                                                const Oe = de.target.value;
                                                me((Me) => {
                                                  const st = Me ? { ...Me, text: Oe } : null;
                                                  return H.current = st, st;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), ie.current.handleKeyDown(
                                                  de.key,
                                                  B,
                                                  he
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
                                              value: Ne.startFrame,
                                              onChange: (de) => {
                                                const Oe = Number(de.target.value);
                                                me((Me) => {
                                                  const st = Me ? { ...Me, startFrame: Oe } : null;
                                                  return H.current = st, st;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), ie.current.handleKeyDown(
                                                  de.key,
                                                  B,
                                                  he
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
                                              value: Ne.endFrame,
                                              onChange: (de) => {
                                                const Oe = Number(de.target.value);
                                                me((Me) => {
                                                  const st = Me ? { ...Me, endFrame: Oe } : null;
                                                  return H.current = st, st;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), ie.current.handleKeyDown(
                                                  de.key,
                                                  B,
                                                  he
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
                                                ie.current.handleExplicitSave(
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
                                        children: le.text
                                      }
                                    )
                                  },
                                  le.id
                                );
                              })
                            ) : l.clips.map((w) => {
                              const le = pe?.clipId === w.id, $e = le ? pe.currentStartFrame : w.timelineStart.value, Ye = le ? pe.currentDurationFrames : Math.max(1, jt(w, R)), dt = $e / Math.max(1, ee) * 100, At = Math.max(
                                4,
                                Ye / Math.max(1, ee) * 100
                              ), bt = w.id === o, de = `clip:${w.id}`, Oe = Nt(de);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": bt,
                                  "data-testid": `timeline-clip-${w.id}`,
                                  "data-clip-start-frame": $e,
                                  "data-clip-duration-frames": Ye,
                                  "data-ovs-target": de,
                                  className: `timeline-clip ${jn(l.kind)} ${bt ? "clip-selected" : ""} ${le ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${dt}%`,
                                    width: `${At}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...Oe ? {
                                      borderColor: Oe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Oe.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Me) => ht(Me, "move", l, w),
                                  onMouseMove: (Me) => {
                                    if (te !== "blade" || l.locked) return;
                                    const st = wt(Me, w);
                                    ne({
                                      trackId: l.id,
                                      clipId: w.id,
                                      frame: st
                                    });
                                  },
                                  onClick: (Me) => Et(Me, l, w),
                                  onKeyDown: (Me) => {
                                    (Me.key === "Enter" || Me.key === " ") && (Me.preventDefault(), f(w.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${w.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Me) => ht(Me, "trim-in", l, w)
                                      }
                                    ),
                                    w.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${w.id}`,
                                        title: `入场转场 · ${w.transitionIn.presetId} (${w.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          w.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: w.name }),
                                      w.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${w.id}`,
                                          title: `3D 动效 · ${w.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!w.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${w.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Oe && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${w.id}`,
                                          style: { background: Oe.colorHex },
                                          children: Oe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    l.kind === "audio" && Jt(w),
                                    w.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${w.id}`,
                                        title: `出场转场 · ${w.transitionOut.presetId} (${w.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          w.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    le && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Cn(pe.deltaFrames, R)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${w.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Me) => ht(Me, "trim-out", l, w)
                                      }
                                    )
                                  ]
                                },
                                w.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  l.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const wn = {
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
function Sn(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function is({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: o,
  conflictAuditLog: d,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: h,
  onSelectOption: C,
  onFreeformReply: x,
  onToggleSplitComparePatch: p,
  onToggleAutoApprovePolicy: f,
  onRollbackConflictAudit: v
}) {
  const [N, _] = r.useState(""), [z, O] = r.useState({}), A = wn[a.triggerKind], q = o ?? fs, Y = [...a.options].sort((S, F) => S.recommended && !F.recommended ? -1 : !S.recommended && F.recommended ? 1 : 0), J = s ? Math.round(
    s.steps.reduce((S, F) => {
      const K = z[F.stepId], L = K?.enabledByUser ?? F.enabledByUser, Z = !!K?.downgradeToLocal;
      return !L || Z || F.routeTier !== "external_paid_hero" ? S : S + F.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, E = (S) => {
    S.preventDefault();
    const F = N.trim();
    F && (x(a, F), _(""));
  }, T = n?.candidates[0] ?? null, W = Dt(a.pausedNodeId), Q = new Set(c), V = (d ?? []).filter(
    (S) => !Q.has(S.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${A.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": A.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? A.badgeZh : A.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${W}` : `Paused: ${W}` })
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
                    (J ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((S) => {
                const F = z[S.stepId], K = F?.enabledByUser ?? S.enabledByUser, L = !!F?.downgradeToLocal, Z = Sn(S, L);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${K ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${S.stepId}`,
                    "data-route-tier": L ? "local_zero_cost" : S.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: K,
                            onChange: (G) => O((U) => ({
                              ...U,
                              [S.stepId]: {
                                ...U[S.stepId],
                                enabledByUser: G.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: S.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${Z.cls}`, children: Z.label }),
                        S.routeTier === "external_paid_hero" && !L && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${S.stepId}`,
                            onClick: () => O((G) => ({
                              ...G,
                              [S.stepId]: {
                                ...G[S.stepId],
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
                /* @__PURE__ */ e.jsx("ul", { children: n.failingQcItemsZh.map((S) => /* @__PURE__ */ e.jsx("li", { children: S }, S)) })
              ] }),
              T && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    T.score.weightedTotal,
                    " 分"
                  ] }),
                  p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === T.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => p(
                        T.candidateId,
                        T.patchPayload
                      ),
                      children: h === T.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: T.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: T.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: T.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: T.score.narrativeIntegrityScore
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((S, F) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${S.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      F + 1,
                      " ",
                      S.origin === "hybrid_merged" ? "融合最优" : S.authorBotIds.map((K) => Dt(K)).join(" + "),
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
                        checked: q.mode === "authorized_bot_auto",
                        onChange: (S) => f(S.target.checked)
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
              V.length > 0 && v && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: V.slice(-2).map((S, F) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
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
                    onClick: () => v(S.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, S.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: Y.map((S) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${S.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${S.optionId}`,
            "data-action-type": S.actionType,
            onClick: () => C(a, S, z),
            children: S.labelZh
          },
          S.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: E, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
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
const Mn = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], In = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function _n(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Aa(t) {
  const a = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(a) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(a) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(a) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(a) ? "project" : "file";
}
function Tn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function pi({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: o,
  activeComparePatchId: d,
  activeCompareCandidateId: c = null,
  guardrailMessage: h,
  permissionMode: C = "ask_before_generating",
  budgetGuard: x = Ka,
  costLedger: p = [],
  activeExecutionPlan: f = null,
  pendingNeedsMeCards: v = [],
  conflictSessions: N = [],
  autoApprovePolicy: _,
  conflictAuditLog: z = [],
  rolledBackAuditIds: O = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: q = null,
  roomMode: Y = "local_builtin_studio",
  orcaConnected: J = !1,
  discoveredBots: E,
  defaultResponderBotId: T = "director-bot",
  roomMessages: W = [],
  harnessManifest: Q,
  continueInOrcaNote: V = null,
  queuedFollowUps: S = [],
  initialTeamMenuOpen: F = !1,
  initialMoreMenuOpen: K = !1,
  initialMembersPopoverOpen: L = !1,
  onSetDefaultResponderBotId: Z,
  onOpenManageBotsDrawer: G,
  onOpenImportOrcaGroupWizard: U,
  onOpenCreateTeamTemplateWizard: X,
  onContinueInOrca: se,
  onSendRoomMessage: te,
  onInterruptTurn: ue,
  onQueueFollowUp: ge,
  onRunFourBotDemo: be,
  onSendInstruction: j,
  onAcceptPatch: Se,
  onRetryPatch: Fe,
  onRejectPatch: We,
  onToggleComparePatch: De,
  onPromoteTakeProposal: Ve,
  onChangePermissionMode: ve,
  onUpdateBudgetCap: Ue,
  onSelectNeedsMeOption: Ae,
  onFreeformNeedsMeReply: Te,
  onToggleSplitCompareCandidate: ne,
  onToggleAutoApprovePolicy: ce,
  onRollbackConflictAudit: je,
  shotRoutingPreview: pe = null,
  onOpenModelSettings: Ee
}) {
  const [Ne, me] = r.useState(""), [ze, ke] = r.useState(F), [Ce, ye] = r.useState(K), [xe, Re] = r.useState(
    L
  ), [Pe, Be] = r.useState(A), [Le, we] = r.useState([]), [g, H] = r.useState(!1), [ie, re] = r.useState(""), [He, k] = r.useState(!1), [P, R] = r.useState(!1), [oe, ee] = r.useState(!1), [_e, m] = r.useState({}), D = r.useRef(null), Ke = r.useRef(null), Je = r.useRef(null), Xe = r.useRef(null), at = Za(p), lt = E && E.length > 0 ? E : vs(T), qe = Y === "orca_linked_group" ? lt.filter(
    (i) => i.origin === "orca_real_bot" && (i.linkState === "linked_ready" || i.linkState === "needs_mcp_setup")
  ) : lt.filter((i) => i.origin === "builtin_local_perspective"), pt = qe.filter(
    (i) => i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused
  ).length, Qe = pt > 0 ? "orca_linked_group" : "local_builtin_studio", ft = qe.find((i) => i.botId === T) ?? qe[0] ?? null, vt = Q ?? gs({
    roomMode: Qe,
    orcaConnected: J,
    linkedBotCount: pt
  }), et = [...W].reverse().find(
    (i) => i.turnTrace && (i.turnTrace.state === "working" || i.turnTrace.state === "thinking" || i.turnTrace.state === "queued")
  ), Ge = () => {
    ke(!1), ye(!1), Re(!1);
  }, Ie = () => {
    H(!1), ee(!1), k(!1), R(!1), Be(!1);
  }, nt = ze || Ce || xe || g || oe || He || P || Pe;
  r.useEffect(() => {
    if (!nt) return;
    const i = ($) => {
      $.key === "Escape" && (Ge(), Ie());
    }, b = ($) => {
      const I = $.target;
      if (I instanceof Node) {
        if (!D.current?.contains(I)) {
          Ge(), Ie();
          return;
        }
        Ke.current?.contains(I) || Ge(), Je.current?.contains(I) || Ie();
      }
    };
    return document.addEventListener("keydown", i), document.addEventListener("mousedown", b), () => {
      document.removeEventListener("keydown", i), document.removeEventListener("mousedown", b);
    };
  }, [nt]);
  const kt = (i) => {
    i && (i.style.height = "auto", i.style.height = `${Math.min(120, Math.max(40, i.scrollHeight))}px`);
  }, gt = (i) => {
    me(i), i.startsWith("/") ? (k(!0), ee(!1), R(!1), Be(!1)) : k(!1), /(?:^|\s)@[^\s"]*$/.test(i) ? (ee(!0), R(!1), Be(!1)) : ee(!1);
  }, Ct = (i) => {
    const b = i.trim().replace(/^["']|["']$/g, "");
    if (!b) return;
    const $ = b.split(/[/\\]/).pop() ?? b, I = {
      attachmentId: `att_${Date.now()}_${Le.length + 1}`,
      kind: Aa($),
      filePath: b,
      displayName: $
    };
    we(
      (w) => w.some((le) => le.filePath === b) ? w : [...w, I]
    ), re(""), H(!1);
  }, Rt = (i) => {
    i.preventDefault();
    const b = Array.from(i.dataTransfer?.files ?? []);
    if (b.length === 0) return;
    const $ = b.map((I, w) => ({
      attachmentId: `att_drop_${Date.now()}_${w}`,
      kind: Aa(I.name),
      filePath: I.path || `/dropped/${I.name}`,
      displayName: I.name,
      ...I.type ? { mimeType: I.type } : {},
      ...Number.isFinite(I.size) ? { sizeBytes: I.size } : {}
    }));
    we((I) => [...I, ...$]);
  }, ht = (i = !1) => {
    const b = Ne.trim();
    if (!(!b && Le.length === 0)) {
      if (i && ge) {
        ge(b), me(""), Xe.current && (Xe.current.style.height = "auto");
        return;
      }
      te ? te({
        content: b,
        ...Le.length > 0 ? { attachments: Le } : {}
      }) : j(b), me(""), we([]), Ie(), Xe.current && (Xe.current.style.height = "auto");
    }
  }, wt = (i) => {
    i.preventDefault(), ht(!1);
  }, Et = (i) => {
    i.key === "Enter" && !i.shiftKey && !i.nativeEvent.isComposing && (i.preventDefault(), ht(!!et));
  }, u = (i) => {
    const b = i.displayName.replace(/\s+/g, ""), $ = Ne.replace(
      /(?:^|\s)@[^\s"]*$/,
      (I) => I.startsWith(" ") ? ` @${b} ` : `@${b} `
    );
    me(
      $ === Ne ? `${Ne}@${b} ` : $
    ), ee(!1);
  }, y = (i) => {
    m((b) => ({
      ...b,
      [i]: !b[i]
    }));
  }, B = () => {
    ve?.(C === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, he = ft ? ft.displayName : "分镜导演", it = vt.mcpServers[0], Pt = q?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ot = Qe === "orca_linked_group" ? `${pt} 位真实 Bot 已连接 · 默认负责人：${he}` : `本地协作模式 · 默认负责人：${he}（连接 Orca 后可切换真实团队）`, Wt = new Set(O), Nt = [...z].reverse().find((i) => !Wt.has(i.auditId)), Jt = n.length > 0 || o.length > 0, l = W.length > 0 || v.length > 0 || !!(pe && pe.length > 0) || !!(Nt && je), M = `$${at.toFixed(2)}/$${Tn(
    x.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: D,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Qe,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Ke,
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
                    "aria-expanded": xe,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${he}）`,
                    onClick: () => {
                      const i = !xe;
                      Ge(), Re(i);
                    },
                    children: [
                      qe.length,
                      " 人"
                    ]
                  }
                ),
                v.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      v.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${ze ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": ze,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const i = !ze;
                      Ge(), ke(i);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Ce ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Ce,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const i = !Ce;
                      Ge(), ye(i);
                    },
                    children: "···"
                  }
                )
              ] }),
              xe && /* @__PURE__ */ e.jsxs(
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
                        he,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Qe === "orca_linked_group" ? `${pt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    qe.map((i) => {
                      const b = i.botId === ft?.botId, $ = i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused, I = $ ? "dot-ok" : i.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${b ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${i.botId}`,
                          "data-origin": i.origin,
                          "data-link-state": i.linkState,
                          "data-default-lead": String(b),
                          "data-online-dot": $ ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${I}`,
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
                                className: `ovs-crown-btn ${b ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${i.botId}`,
                                title: b ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${i.displayName}）`,
                                "aria-label": `设 ${i.displayName} 为默认负责人`,
                                "aria-pressed": b,
                                onClick: () => {
                                  Z?.(i.botId), Re(!1);
                                },
                                children: b ? "★ 默认" : "☆ 设为默认"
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
              ze && /* @__PURE__ */ e.jsxs(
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
                          ke(!1), U?.();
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
                          ke(!1), X?.();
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
                          ke(!1), G?.();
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
                          ke(!1), se?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    it && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${it.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: it.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Ce && /* @__PURE__ */ e.jsxs(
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
                          ye(!1), be("brand-15s-flagship");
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
                          ye(!1), be("tech-unboxing-15s");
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
                          ye(!1), be("mood-color-demo");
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
                          ye(!1), Ie(), Be((i) => !i);
                        },
                        children: [
                          "费用账本（",
                          M,
                          "）"
                        ]
                      }
                    ),
                    Ee && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          ye(!1), Ee();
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
            onClick: Ge,
            children: [
              V && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: V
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
              !l && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Mn.map((i) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      te ? te({ content: i }) : j(i);
                    },
                    children: i
                  },
                  i
                )) })
              ] }),
              W.map((i) => {
                const b = i.turnTrace, $ = !!_e[i.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${i.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${i.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: i.senderName }),
                        b && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${b.state}`,
                            "data-testid": `turn-state-pill-${i.messageId}`,
                            children: In[b.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: i.content }),
                      i.attachments && i.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: i.attachments.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        I.displayName
                      ] }, I.attachmentId)) }),
                      b?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${i.messageId}`,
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
                            "data-testid": `turn-tool-calls-toggle-${i.messageId}`,
                            "aria-expanded": $,
                            onClick: () => y(i.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                b.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: $ ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        $ && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${i.messageId}`,
                            children: b.toolCalls.map((I) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: I.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(I.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                I.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                I.outputSummary
                              ] })
                            ] }, I.callId))
                          }
                        )
                      ] }),
                      b?.artifactLinks && b.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${i.messageId}`,
                          children: b.artifactLinks.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            I.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            I.labelZh
                          ] }, I.artifactId))
                        }
                      ),
                      b && (b.state === "working" || b.state === "thinking" || b.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${i.messageId}`,
                          onClick: () => ue?.(i.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  i.messageId
                );
              }),
              pe && pe.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        pe.reduce((i, b) => i + b.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: pe.map((i, b) => {
                      const $ = i.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${b + 1}`,
                          "data-channel": i.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              b + 1,
                              " 镜 ·",
                              " ",
                              i.shotSemanticClass === "title_typography" ? "标题字卡" : i.shotSemanticClass === "infographic_motion" ? "数据动效" : i.shotSemanticClass === "brand_endcard" ? "品牌落版" : i.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: $ ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: $ ? "本地动效 / AE · $0.00" : `${i.selectedModelIds.map((I) => Dt(I)).join(" + ")} · $${i.estimatedCostUsd.toFixed(2)}`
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
              v.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: v.map((i) => {
                const b = i.conflictId ? N.find(
                  (I) => I.conflictId === i.conflictId
                ) ?? null : null, $ = (i.planId && f?.planId === i.planId, f);
                return /* @__PURE__ */ e.jsx(
                  is,
                  {
                    locale: t,
                    card: i,
                    activePlan: $,
                    conflictSession: b,
                    autoApprovePolicy: _,
                    conflictAuditLog: z,
                    rolledBackAuditIds: O,
                    activeCompareCandidateId: c,
                    onSelectOption: (I, w, le) => Ae?.(I, w, le),
                    onFreeformReply: (I, w) => Te?.(I, w),
                    onToggleSplitComparePatch: ne,
                    onToggleAutoApprovePolicy: ce,
                    onRollbackConflictAudit: je
                  },
                  i.decisionId
                );
              }) }),
              Nt && je && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Nt.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Nt.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => je(Nt.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              l && Jt && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + o.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((i) => {
                    const b = _n(i.authorBotId), $ = d === i.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${i.patchId}`,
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
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: i.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${i.patchId}`,
                                onClick: () => Se(i.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${$ ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${i.patchId}`,
                                onClick: () => De(i.patchId),
                                children: $ ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${i.patchId}`,
                                onClick: () => Fe(i.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${i.patchId}`,
                                onClick: () => We(i.patchId),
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
                            onClick: () => Ve(i.clipId, i.takeId),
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
            ref: Je,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: wt,
            onDragOver: (i) => i.preventDefault(),
            onDrop: Rt,
            children: [
              Pe && /* @__PURE__ */ e.jsxs(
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
                        M
                      ] })
                    ] }),
                    Ue && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((i) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${x.runCostCapUsd === i.run ? "aio-btn-active" : ""}`,
                          onClick: () => Ue(i.run, i.proj),
                          children: i.label
                        },
                        i.label
                      )),
                      Ee && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Ee,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    p.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: p.slice(-6).map((i) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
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
              g && /* @__PURE__ */ e.jsxs(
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
                        value: ie,
                        onChange: (i) => re(i.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => Ct(ie),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              oe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: qe.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${i.botId}`,
                      onClick: () => u(i),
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
              He && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: vt.slashCommands.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${i.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${i.command.slice(1)}`,
                      disabled: !i.available,
                      onClick: () => {
                        me(`${i.command} `), k(!1);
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
              P && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: vt.installedSkills.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${i.skillId}`,
                      onClick: () => {
                        me(i.triggerPromptZh), R(!1);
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
                Le.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Le.map((i) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => we(
                                (b) => b.filter(
                                  ($) => $.attachmentId !== i.attachmentId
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
                    ref: Xe,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${he}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Ne,
                    onChange: (i) => {
                      gt(i.target.value), kt(i.target);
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
                            className: `ovs-composer-icon-btn ${g ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const i = !g;
                              Ie(), H(i);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${oe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const i = !oe;
                              Ie(), ee(i);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${He ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const i = !He;
                              Ie(), k(i);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${P ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const i = !P;
                              Ie(), R(i);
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
                            className: `ovs-composer-pill-btn ${C === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": C,
                            "aria-pressed": C === "generate_without_asking",
                            title: C === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: B,
                            children: C === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Pe ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Pe,
                            title: `点击展开费用账本（单次上限 $${x.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const i = !Pe;
                              Ie(), Be(i);
                            },
                            children: M
                          }
                        ),
                        et ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ue?.(et.messageId),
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
const va = 0.25, ga = 4, da = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], za = [0.5, 1, 1.5, 2, 3], ut = 480, mt = 270;
function La(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(va, Math.min(ga, t));
  return Math.round(a * 100) / 100;
}
function Ba(t, a) {
  if (a === "in")
    return da.find((n) => n > t + 1e-4) ?? ga;
  for (let s = da.length - 1; s >= 0; s -= 1) {
    const n = da[s];
    if (n < t - 1e-4)
      return n;
  }
  return va;
}
function En(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function ca(t, a) {
  const s = Xt(t.rate), n = Xt(a);
  return s.num === n.num && s.den === n.den ? t.value : Ua(t, a, "nearest").value;
}
function $n(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, o = Math.max(0, ca(a, n)), d = t.filter((x) => x.kind === "subtitle");
  if (d.length === 0) return [];
  const c = d.some((x) => x.solo), h = d.filter(
    (x) => !x.muted && (!c || x.solo)
  ), C = [];
  for (const x of h)
    for (const p of x.clips)
      if (p.enabled)
        for (const f of p.subtitleCues) {
          if (!f.text || f.text.trim().length === 0) continue;
          const v = Math.max(0, ca(f.range.startTime, n)), N = Math.max(1, ca(f.range.duration, n)), _ = v + N;
          v <= o && o < _ && C.push(f);
        }
  return C;
}
function Fn(t, a, s) {
  const n = Math.max(0, Ze(s));
  let o = null;
  for (const N of t.tracks)
    if (!(N.kind !== "video" || N.muted)) {
      for (const _ of N.clips) {
        if (!_.enabled) continue;
        const z = Ze(_.timelineStart), O = z + Math.max(0.04, Ze(_.sourceRange.duration));
        if (n >= z - 1e-4 && n <= O + 1e-4) {
          if (_.transitionIn || _.transitionOut) {
            o = _;
            break;
          }
          o || (o = _);
        }
      }
      if (o && (o.transitionIn || o.transitionOut))
        break;
    }
  if (o || (o = a), !o || !o.transitionIn && !o.transitionOut)
    return null;
  const d = Ze(o.timelineStart), c = Math.max(0.04, Ze(o.sourceRange.duration)), h = d + c;
  if (n < d - 1e-4 || n > h + 1e-4)
    return null;
  const C = t.tracks.find(
    (N) => N.clips.some((_) => _.id === o.id)
  ), x = C ? [...C.clips].sort(
    (N, _) => Ze(N.timelineStart) - Ze(_.timelineStart)
  ) : [], p = x.findIndex((N) => N.id === o.id), f = p > 0 ? x[p - 1] ?? null : null, v = p >= 0 && p < x.length - 1 ? x[p + 1] ?? null : null;
  if (o.transitionIn) {
    const N = o.transitionIn, _ = Math.max(0.04, Math.min(N.durationSec, c * 0.5)), z = n - d;
    if (z >= -1e-4 && z <= _ + 1e-4) {
      const O = Math.max(0.02, Math.min(0.98, z / _)), A = Ca(N.presetId);
      return {
        edge: "in",
        clipId: o.id,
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
          fromSeed: f?.id,
          toSeed: o.id,
          fadeFromBlack: f === null
        }
      };
    }
  }
  if (o.transitionOut) {
    const N = o.transitionOut, _ = Math.max(0.04, Math.min(N.durationSec, c * 0.5)), z = h - _;
    if (n >= z - 1e-4 && n <= h + 1e-4) {
      const O = Math.max(0.02, Math.min(0.98, (n - z) / _)), A = Ca(N.presetId);
      return {
        edge: "out",
        clipId: o.id,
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
          fromSeed: o.id,
          toSeed: v?.id,
          fadeToBlack: v === null
        }
      };
    }
  }
  return null;
}
function Ha(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Ls.safeParse(s.templateId);
  if (!n.success) return null;
  const o = Xa(n.data), d = Bs.safeParse({
    ...o.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    nameZh: o.nameZh,
    nameEn: o.nameEn,
    params: d.success ? d.data : o.defaultParams
  };
}
function Dn(t, a, s, n) {
  const o = Math.max(0, Ze(s));
  let d = null, c = null;
  for (const x of t.tracks)
    if (!(x.kind !== "video" || x.muted)) {
      for (const p of x.clips) {
        if (!p.enabled) continue;
        const f = Ze(p.timelineStart), v = Math.max(0.04, Ze(p.sourceRange.duration)), N = f + v;
        if (o >= f - 1e-4 && o <= N + 1e-4) {
          const _ = Ha(p);
          if (_) {
            d = p, c = _;
            break;
          }
        }
      }
      if (d && c)
        break;
    }
  if (d && c) {
    const x = Ze(d.timelineStart), p = Math.max(0, o - x), f = Math.min(c.params.durationSec, p);
    return {
      ...c,
      clipId: d.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: f
    };
  }
  if (n)
    return null;
  const h = Ha(a);
  if (!a || !h)
    return null;
  const C = Math.min(
    h.params.durationSec,
    Math.max(0.35, h.params.durationSec * 0.35)
  );
  return {
    ...h,
    clipId: a.id,
    mode: "audition",
    localTimeSec: C
  };
}
function Wa(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = ys.safeParse(s.templateId);
  if (!n.success) return null;
  const o = qa(n.data), d = js.safeParse({
    ...o.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    titleZh: o.title,
    titleEn: o.titleEn,
    params: d.success ? d.data : o.defaultParams
  };
}
function Rn(t, a, s, n) {
  const o = Math.max(0, Ze(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const h of c.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const C = Ze(h.timelineStart), x = Math.max(0.04, Ze(h.sourceRange.duration));
        if (o >= C - 1e-4 && o <= C + x + 1e-4) {
          const p = qt(h.motion3D.presetId);
          return {
            clipId: h.id,
            scene: h.motion3D,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(h.motion3D.durationSec, Math.max(0, o - C))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const d = qt(a.motion3D.presetId);
  return {
    clipId: a.id,
    scene: a.motion3D,
    titleZh: d.title,
    titleEn: d.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.motion3D.durationSec,
      Math.max(0.4, a.motion3D.durationSec * 0.4)
    )
  };
}
function Pn(t, a, s, n) {
  const o = Math.max(0, Ze(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const h of c.clips) {
        if (!h.enabled) continue;
        const C = Ze(h.timelineStart), x = Math.max(0.04, Ze(h.sourceRange.duration));
        if (o >= C - 1e-4 && o <= C + x + 1e-4) {
          const p = Wa(h);
          if (p)
            return {
              clipId: h.id,
              ...p,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(p.params.durationSec, Math.max(0, o - C))
            };
        }
      }
  if (n) return null;
  const d = Wa(a);
  return !a || !d ? null : {
    clipId: a.id,
    ...d,
    mode: "audition",
    localTimeSec: Math.min(
      d.params.durationSec,
      Math.max(0.45, d.params.durationSec * 0.45)
    )
  };
}
function hi({
  locale: t,
  project: a,
  activeClip: s,
  activeGraph: n,
  luts: o,
  playhead: d,
  isPlaying: c,
  canUndo: h,
  canRedo: C,
  cursorsHidden: x,
  splitCompareOpen: p,
  splitPositionPct: f,
  comparePatch: v,
  isExpanded: N = !1,
  onToggleExpand: _,
  onTogglePlay: z,
  onUndo: O,
  onRedo: A,
  onToggleCursorsHidden: q,
  onToggleSplitCompare: Y,
  onChangeSplitPosition: J
}) {
  const [E, T] = r.useState("16:9"), [W, Q] = r.useState(!1), [V, S] = r.useState("fit"), [F, K] = r.useState(1), [L, Z] = r.useState({
    x: 0,
    y: 0
  }), [G, U] = r.useState(!1), [X, se] = r.useState({ width: 0, height: 0 }), te = r.useRef(null), ue = r.useRef(null), ge = r.useRef(null), be = r.useRef(null), j = r.useRef(null), Se = r.useRef(null), Fe = r.useRef(null), We = r.useRef(null), De = r.useRef(null), Ve = r.useRef(null), [ve, Ue] = r.useState(!1);
  r.useEffect(() => {
    const k = te.current;
    if (!k) return;
    (() => {
      const oe = k.getBoundingClientRect();
      if (oe.width > 0 && oe.height > 0) {
        const ee = Math.floor(oe.width), _e = Math.floor(oe.height);
        se(
          (m) => m.width === ee && m.height === _e ? m : { width: ee, height: _e }
        );
      }
    })();
    let R = null;
    return typeof ResizeObserver < "u" && (R = new ResizeObserver((oe) => {
      const ee = oe[0];
      if (!ee) return;
      const _e = Math.floor(ee.contentRect.width), m = Math.floor(ee.contentRect.height);
      _e > 0 && m > 0 && se(
        (D) => D.width === _e && D.height === m ? D : { width: _e, height: m }
      );
    }), R.observe(k)), () => {
      R?.disconnect();
    };
  }, []);
  const Ae = r.useMemo(() => {
    if (X.width <= 0 || X.height <= 0) return null;
    const k = En(E), P = Math.max(1, X.width - 4), R = Math.max(1, X.height - 4), oe = Math.max(1, Math.floor(Math.min(P, R * k))), ee = Math.max(1, Math.floor(oe / k));
    return { width: oe, height: ee };
  }, [X.width, X.height, E]), Te = V === "fit" ? 1 : F, ne = V === "custom" && F > 1, ce = r.useMemo(() => {
    if (!ne) return { maxX: 0, maxY: 0 };
    const k = Ae?.width ?? ut, P = Ae?.height ?? mt, R = X.width > 0 ? X.width : k, oe = X.height > 0 ? X.height : P;
    return {
      maxX: Math.max(0, Math.round((k * F - R) / 2)),
      maxY: Math.max(0, Math.round((P * F - oe) / 2))
    };
  }, [ne, Ae, X.width, X.height, F]), je = r.useCallback(
    (k, P) => ({
      x: Math.max(-ce.maxX, Math.min(ce.maxX, Math.round(k))),
      y: Math.max(-ce.maxY, Math.min(ce.maxY, Math.round(P)))
    }),
    [ce.maxX, ce.maxY]
  ), pe = r.useMemo(
    () => ne ? je(L.x, L.y) : { x: 0, y: 0 },
    [ne, je, L.x, L.y]
  ), Ee = r.useCallback(() => {
    S("fit"), K(1), Z({ x: 0, y: 0 });
  }, []), Ne = r.useCallback((k) => {
    const P = La(k);
    S("custom"), K(P), P <= 1 && Z({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const k = te.current;
    if (!k) return;
    const P = (R) => {
      if (!(R.ctrlKey || R.metaKey)) return;
      R.preventDefault();
      const oe = R.deltaY < 0 ? 1.2 : 1 / 1.2;
      S("custom"), K((ee) => {
        const _e = La(ee * oe);
        return _e <= 1 && Z({ x: 0, y: 0 }), _e;
      });
    };
    return k.addEventListener("wheel", P, { passive: !1 }), () => {
      k.removeEventListener("wheel", P);
    };
  }, []), r.useEffect(() => () => {
    We.current?.(), We.current = null;
  }, []);
  const me = r.useMemo(() => Yt(o), [o]), ze = r.useMemo(
    () => $n(
      a.tracks,
      d,
      a.settings.fps
    ),
    [a.tracks, d, a.settings.fps]
  ), ke = r.useMemo(
    () => Fn(a, s, d),
    [a, s, d]
  ), Ce = r.useMemo(
    () => Dn(
      a,
      s,
      d,
      c
    ),
    [a, s, d, c]
  ), ye = r.useMemo(
    () => Rn(a, s, d, c),
    [a, s, d, c]
  ), xe = r.useMemo(
    () => Pn(
      a,
      s,
      d,
      c
    ),
    [a, s, d, c]
  ), Re = r.useMemo(() => {
    if (!p || !n)
      return null;
    const k = v ?? {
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
      const P = Ns(a, {
        ...k,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: P.nodeGraphs.find((oe) => oe.id === n.id) ?? P.nodeGraphs[0] ?? n,
        luts: Yt(P.luts),
        label: k.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: n,
        luts: me,
        label: k.summaryZh ?? "Bot 新方案"
      };
    }
  }, [p, n, v, a, me]);
  r.useEffect(() => {
    let k = !1;
    const P = Ta(), R = Ta();
    return Se.current = P, Fe.current = R, Promise.all([
      P.initialize(ge.current),
      R.initialize(j.current)
    ]).then(() => {
      k || Ue(!0);
    }), () => {
      k = !0, P.dispose(), R.dispose(), Se.current = null, Fe.current = null;
    };
  }, []), r.useEffect(() => {
    !ve || !n || !_a(n)?.ok || (Ea({
      graph: n,
      luts: me,
      activeClip: s,
      playhead: d,
      width: ut,
      height: mt,
      renderer: Se.current ?? void 0,
      transitionBlend: ke?.blendOptions ?? null
    }), p && Re && j.current && (Fe.current?.attachFallbackCanvas(j.current), _a(Re.graph)?.ok && Ea({
      graph: Re.graph,
      luts: Re.luts,
      activeClip: s,
      playhead: d,
      width: ut,
      height: mt,
      renderer: Fe.current ?? void 0,
      transitionBlend: ke?.blendOptions ?? null
    })));
  }, [
    ve,
    n,
    me,
    s,
    d,
    p,
    Re,
    ke
  ]), r.useEffect(() => {
    const k = be.current;
    if (!k) return;
    const P = k.getContext("2d");
    if (!P) return;
    if (ye) {
      const oe = Hs({
        scene: ye.scene,
        timeSec: ye.localTimeSec,
        width: ut,
        height: mt
      });
      na(P, oe);
      return;
    }
    if (xe) {
      const oe = Ws({
        templateId: xe.templateId,
        timeSec: xe.localTimeSec,
        params: xe.params,
        width: ut,
        height: mt
      });
      na(P, oe);
      return;
    }
    if (!Ce) {
      P.clearRect(0, 0, ut, mt);
      return;
    }
    const R = Vs({
      templateId: Ce.templateId,
      timeSec: Ce.localTimeSec,
      params: Ce.params,
      width: ut,
      height: mt
    });
    na(P, R);
  }, [ye, xe, Ce]);
  const Pe = (k) => {
    const P = ue.current;
    if (!P) return;
    const R = P.getBoundingClientRect();
    if (R.width <= 0) return;
    const oe = Math.round(
      Math.max(0, Math.min(100, (k - R.left) / R.width * 100))
    );
    J(oe);
  }, Be = (k) => {
    if (k.stopPropagation(), k.preventDefault(), Ve.current = k.pointerId, Q(!0), typeof k.currentTarget.setPointerCapture == "function")
      try {
        k.currentTarget.setPointerCapture(k.pointerId);
      } catch {
      }
    Pe(k.clientX);
  }, Le = (k) => {
    W && (Ve.current !== null && typeof k.pointerId == "number" && k.pointerId !== Ve.current || (k.stopPropagation(), Pe(k.clientX)));
  }, we = (k) => {
    if (W && !(Ve.current !== null && typeof k.pointerId == "number" && k.pointerId !== Ve.current) && (k.stopPropagation(), Ve.current = null, Q(!1), typeof k.currentTarget.releasePointerCapture == "function"))
      try {
        k.currentTarget.releasePointerCapture(k.pointerId);
      } catch {
      }
  }, g = (k) => {
    if (!ne || typeof k.button == "number" && k.button !== 0 || k.target instanceof Element && k.target.closest('[data-testid="split-compare-divider"]'))
      return;
    k.preventDefault(), We.current?.(), We.current = null;
    const P = k.currentTarget, R = k.pointerId;
    if (De.current = R, typeof P.setPointerCapture == "function")
      try {
        P.setPointerCapture(R);
      } catch {
      }
    const oe = k.clientX, ee = k.clientY, _e = pe.x, m = pe.y, D = (Xe) => {
      const at = Xe;
      if (De.current !== null && typeof at.pointerId == "number" && at.pointerId !== De.current || !Number.isFinite(at.clientX) || !Number.isFinite(at.clientY))
        return;
      const lt = at.clientX - oe, qe = at.clientY - ee;
      Z(je(_e + lt, m + qe));
    }, Ke = () => {
      if (De.current = null, typeof window < "u" && (window.removeEventListener("pointermove", D), window.removeEventListener("pointerup", Je), window.removeEventListener("pointercancel", Je), window.removeEventListener("blur", Je)), typeof P.releasePointerCapture == "function")
        try {
          P.releasePointerCapture(R);
        } catch {
        }
    }, Je = (Xe) => {
      Xe.type !== "blur" && De.current !== null && typeof Xe.pointerId == "number" && Xe.pointerId !== De.current || (We.current = null, Ke(), U(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", D), window.addEventListener("pointerup", Je), window.addEventListener("pointercancel", Je), window.addEventListener("blur", Je)), We.current = Ke, U(!0);
  }, H = Math.max(0, Math.min(100, f)), ie = V === "custom" && za.some((k) => Math.abs(k - F) < 1e-4), re = V === "fit" ? "fit" : String(F), He = {
    ...Ae ? {
      width: `${Ae.width}px`,
      height: `${Ae.height}px`
    } : {},
    ...V === "custom" ? {
      transform: `translate3d(${pe.x}px, ${pe.y}px, 0) scale(${Te})`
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
                  disabled: V === "custom" && F <= va,
                  onClick: () => Ne(Ba(Te, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: re,
                  onChange: (k) => {
                    const P = k.target.value;
                    P === "fit" ? Ee() : Ne(Number(P));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    V === "custom" && !ie && /* @__PURE__ */ e.jsxs("option", { value: String(F), children: [
                      Math.round(F * 100),
                      "%"
                    ] }),
                    za.map((k) => /* @__PURE__ */ e.jsxs("option", { value: String(k), children: [
                      Math.round(k * 100),
                      "%"
                    ] }, k))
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
                  disabled: V === "custom" && F >= ga,
                  onClick: () => Ne(Ba(Te, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${V === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Ee,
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
                onClick: Y,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !x,
                onClick: q,
                children: x ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${N ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": N,
                title: N ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => _?.(),
                children: N ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: te,
              className: `aio-viewport-stage-box ${ne ? "aio-viewport-pannable" : ""} ${G ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: ue,
                  className: `aio-viewport-frame aio-aspect-${E.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": V,
                  "data-preview-zoom-scale": Te.toFixed(2),
                  "data-preview-pan-x": String(pe.x),
                  "data-preview-pan-y": String(pe.y),
                  style: He,
                  onPointerDown: g,
                  onDoubleClick: (k) => {
                    k.target instanceof Element && k.target.closest('[data-testid="split-compare-divider"]') || Ee();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ge,
                        width: ut,
                        height: mt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-active-transition-preset": ke?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: be,
                        width: ut,
                        height: mt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ce?.templateId ?? "",
                        "data-motion-window-mode": Ce?.mode ?? "",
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
                    !ke && ye && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${ye.titleZh}` : `3D · ${ye.titleEn}`
                      }
                    ),
                    !ke && !ye && xe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${xe.titleZh}` : `Motion Canvas · ${xe.titleEn}`
                      }
                    ),
                    !ke && !ye && !xe && Ce && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ce.nameZh}` : `Motion · ${Ce.nameEn}`
                      }
                    ),
                    ze.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: ze.map((k) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${k.id}`,
                            children: k.text
                          },
                          k.id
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
                              style: { clipPath: `inset(0 0 0 ${H}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: j,
                                  width: ut,
                                  height: mt,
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
                              "aria-valuenow": H,
                              tabIndex: 0,
                              style: { left: `${H}%` },
                              onMouseDown: (k) => k.stopPropagation(),
                              onDoubleClick: (k) => k.stopPropagation(),
                              onPointerDown: Be,
                              onPointerMove: Le,
                              onPointerUp: we,
                              onPointerCancel: we,
                              onKeyDown: (k) => {
                                k.key === "ArrowLeft" ? (k.preventDefault(), J(Math.max(0, H - 5))) : k.key === "ArrowRight" && (k.preventDefault(), J(Math.min(100, H + 5)));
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
                value: H,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (k) => J(Number(k.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              H,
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
                disabled: !h,
                title: "撤销 (Cmd+Z)",
                onClick: O,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !C,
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
                onClick: z,
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Gt(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((k) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${E === k ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${k}`,
              onClick: () => T(k),
              children: k
            },
            k
          )) })
        ] })
      ]
    }
  );
}
function bi({
  locale: t,
  open: a,
  project: s,
  activeClip: n,
  activeGraph: o,
  luts: d,
  onToggleOpen: c,
  onUpdateColorGrade: h,
  onUpdateLut3d: C,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: p,
  onApplyMotionTemplate: f,
  onSetClipTransition: v,
  onApplyCommercialMotion: N,
  onClearCommercialMotion: _,
  onApplyMotion3D: z,
  onClearMotion3D: O,
  onApplyProgrammaticMotion: A,
  onClearProgrammaticMotion: q,
  onUpdateSubtitleCue: Y
}) {
  const [J, E] = r.useState(
    Da[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [T, W] = r.useState("in"), [Q, V] = r.useState("circleopen"), [S, F] = r.useState(0.6), [K, L] = r.useState("kinetic_title"), [Z, G] = r.useState(
    ia[0].defaultParams.title
  ), [U, X] = r.useState(
    ia[0].defaultParams.subtitle
  ), [se, te] = r.useState(320), [ue, ge] = r.useState("#38BDF8"), be = Ma[0], [j, Se] = r.useState(be.id), [Fe, We] = r.useState(
    be.defaultScene.headline
  ), [De, Ve] = r.useState(
    be.defaultScene.subtitle
  ), [ve, Ue] = r.useState(
    be.defaultScene.accentColor
  ), [Ae, Te] = r.useState(
    be.defaultScene.cameraOrbitDeg
  ), [ne, ce] = r.useState(
    be.defaultPostprocessing
  ), je = Ia[0], [pe, Ee] = r.useState(je.id), [Ne, me] = r.useState(
    je.defaultParams.title
  ), [ze, ke] = r.useState(
    je.defaultParams.subtitle
  ), [Ce, ye] = r.useState(je.defaultParams.bpm), [xe, Re] = r.useState(
    je.defaultParams.accentColor
  ), Pe = (m) => {
    Se(m);
    const D = qt(m);
    We(D.defaultScene.headline), Ve(D.defaultScene.subtitle), Ue(D.defaultScene.accentColor), Te(D.defaultScene.cameraOrbitDeg), ce(D.defaultPostprocessing);
  }, Be = (m) => {
    Ee(m);
    const D = qa(m);
    me(D.defaultParams.title), ke(D.defaultParams.subtitle), ye(D.defaultParams.bpm), Re(D.defaultParams.accentColor);
  }, Le = (m) => {
    L(m);
    const D = Xa(m);
    G(D.defaultParams.title), X(D.defaultParams.subtitle), te(D.defaultParams.kpiValue), ge(D.defaultParams.accentColor);
  }, we = o?.nodes.find((m) => m.kind === "color_grade"), g = o?.nodes.find((m) => m.kind === "lut_3d"), H = we && we.kind === "color_grade" ? we.params : ks, ie = Yt(d), re = s.audioMixSpec, He = re && re.targetLufs <= -15 ? -16 : -14, k = re?.ducking.enabled ?? !0, P = re?.ducking.attenuationDb ?? -8, R = s.tracks.find((m) => m.kind === "subtitle"), oe = R?.clips[0] ?? null, ee = oe?.subtitleCues[0] ?? null, _e = (m) => {
    !o || !we || we.kind !== "color_grade" || h(o.id, we.id, {
      ...H,
      ...m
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
                    H.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: H.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (m) => _e({ exposure: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    H.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: H.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (m) => _e({ contrast: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    H.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: H.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (m) => _e({ saturation: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    H.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: H.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (m) => _e({ temperature: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    H.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: H.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (m) => {
                        const D = Number(m.target.value);
                        _e({ lift: [D, D, D] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    H.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: H.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (m) => {
                        const D = Number(m.target.value);
                        _e({ gamma: [D, D, D] });
                      }
                    }
                  )
                ] }),
                g && g.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: g.params.lutId ?? "__none__",
                        onChange: (m) => C(
                          o.id,
                          g.id,
                          m.target.value === "__none__" ? null : m.target.value,
                          g.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          ie.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.title }, m.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(g.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: g.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (m) => C(
                          o.id,
                          g.id,
                          g.params.lutId,
                          Number(m.target.value)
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
                      className: `btn btn-secondary btn-compact ${He === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-14, k, P),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${He === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, k, P),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: k,
                      onChange: (m) => x(
                        He,
                        m.target.checked,
                        P
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    P,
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
                            className: `btn btn-secondary btn-compact ${T === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => W("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${T === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => W("out"),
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
                            value: Q,
                            onChange: (m) => V(
                              m.target.value
                            ),
                            children: Cs.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.presetId, children: t === "zh-CN" ? `${m.displayNameZh} (${m.presetId})` : m.displayNameEn }, m.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          S.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: S,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (m) => F(Number(m.target.value))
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
                              n && v?.(n.id, T, {
                                id: `tr_${n.id}_${T}`,
                                presetId: Q,
                                durationSec: S,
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
                            disabled: !n || !(T === "in" ? n.transitionIn : n.transitionOut),
                            onClick: () => {
                              n && v?.(n.id, T, null);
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
                          children: ia.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${K === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${m.id}`,
                              onClick: () => Le(m.id),
                              children: t === "zh-CN" ? m.nameZh : m.nameEn
                            },
                            m.id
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
                            value: Z,
                            onChange: (m) => G(m.target.value)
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
                            value: U,
                            onChange: (m) => X(m.target.value)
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
                              value: se,
                              onChange: (m) => te(Math.max(0, Number(m.target.value) || 0))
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
                              value: ue,
                              onChange: (m) => ge(m.target.value)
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
                              n && N?.(n.id, K, {
                                title: Z.trim() || "ORCA VIDEO STUDIO",
                                subtitle: U,
                                kpiValue: se,
                                accentColor: ue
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
                              n && _?.(n.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ma.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${j === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${m.id}`,
                              onClick: () => Pe(m.id),
                              children: t === "zh-CN" ? m.title : m.titleEn
                            },
                            m.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: Fe,
                                onChange: (m) => We(m.target.value)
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
                                  value: De,
                                  onChange: (m) => Ve(m.target.value)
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
                                  value: ve,
                                  onChange: (m) => Ue(m.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Ae,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Ae,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (m) => Te(Number(m.target.value))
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
                                  onChange: (m) => ce((D) => ({
                                    ...D,
                                    bloom: { ...D.bloom, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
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
                                onChange: (m) => ce((D) => ({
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
                                  onChange: (m) => ce((D) => ({
                                    ...D,
                                    glitch: { ...D.glitch, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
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
                                onChange: (m) => ce((D) => ({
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
                                  onChange: (m) => ce((D) => ({
                                    ...D,
                                    noise: { ...D.noise, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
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
                                onChange: (m) => ce((D) => ({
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
                                  onChange: (m) => ce((D) => ({
                                    ...D,
                                    depthOfField: {
                                      ...D.depthOfField,
                                      enabled: m.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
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
                                onChange: (m) => ce((D) => ({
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
                                  onChange: (m) => ce((D) => ({
                                    ...D,
                                    vignette: { ...D.vignette, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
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
                                onChange: (m) => ce((D) => ({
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
                                  onChange: (m) => ce((D) => ({
                                    ...D,
                                    godRays: { ...D.godRays, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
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
                                onChange: (m) => ce((D) => ({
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
                                  const m = qt(j);
                                  z?.(n.id, {
                                    ...m.defaultScene,
                                    presetId: j,
                                    headline: Fe.trim() || "ORCA STUDIO 3D",
                                    subtitle: De,
                                    accentColor: ve,
                                    cameraOrbitDeg: Ae,
                                    postprocessing: ne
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
                                  n && O?.(n.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ia.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${pe === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${m.id}`,
                              onClick: () => Be(m.id),
                              children: t === "zh-CN" ? m.title : m.titleEn
                            },
                            m.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: Ne,
                                onChange: (m) => me(m.target.value)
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
                                  value: Ce,
                                  onChange: (m) => ye(Math.max(40, Math.min(240, Number(m.target.value) || 120)))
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
                                  value: xe,
                                  onChange: (m) => Re(m.target.value)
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
                                  n && A?.(n.id, pe, {
                                    title: Ne.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: ze,
                                    bpm: Ce,
                                    accentColor: xe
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
                                  n && q?.(n.id);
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
                          value: J,
                          onChange: (m) => E(m.target.value),
                          children: Da.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.name }, m.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !n,
                          onClick: () => {
                            n && f(n.id, J);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    R && oe && ee && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: ee.text,
                          onChange: (m) => Y(R.id, oe.id, {
                            ...ee,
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
const On = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function xi({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: o,
  botPresence: d,
  boundProjectPath: c,
  probing: h,
  onClose: C,
  onRecheckHost: x,
  onOpenOrcaApp: p,
  onBindAndWatchProject: f,
  onCopyText: v
}) {
  const [N, _] = r.useState(null), [z, O] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const A = n?.status ?? "not_installed", q = n?.installPluginCommand ?? ws, Y = c ?? o?.boundProjectPath ?? null, J = o?.liveSyncPhase ?? (Y ? "watching" : "unbound"), E = async () => {
    const W = await v(q);
    _(
      W ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${q}`
    );
  }, T = async () => {
    let W = Y;
    W || (W = await f());
    const Q = W ?? "/Users/creator/Projects/brand-promo.ovs.json", V = Ss({
      projectFilePath: Q,
      projectName: s,
      userIntentZh: z.trim() || "请四位 Bot 协同优化当前视频工程"
    }), S = await v(V);
    _(
      S ? `已复制多 Bot 协作指令（已嵌入工程路径：${Q}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": A,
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
              onClick: C,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: q }),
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
              disabled: h,
              onClick: x,
              children: h ? "检测中…" : "安装好后重新检测"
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
                disabled: h,
                onClick: x,
                children: h ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: q }),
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
              disabled: h,
              onClick: x,
              children: h ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        A === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: On[J] ?? J })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (W) => {
              const Q = Tt[W], V = d.find((S) => S.role === W);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: V ? V.status === "waiting_approval" ? "待采纳" : V.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, W);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: Y ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: z,
                onChange: (W) => O(W.target.value)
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
                  f().then((W) => {
                    W && _(`已绑定并开启 Live Sync：${W}`);
                  });
                },
                children: Y ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void T(),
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
const An = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, os = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function zn(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", n = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), o = n.toUpperCase(), d = n.toLowerCase();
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
  return !c || os.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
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
function fi({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: o,
  statusMessage: d,
  onClose: c,
  onBindProject: h,
  onRunAction: C
}) {
  const [x, p] = r.useState(s?.repoFullName ?? ""), [f, v] = r.useState("variant/warm-cut"), [N, _] = r.useState("保存 15s 品牌大片剪辑版本"), z = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const E = s?.repoFullName;
    E && E !== z.current && (z.current = E, p((T) => T.trim().length === 0 ? E : T));
  }, [s?.repoFullName]), !t) return null;
  const O = s?.status ?? "not_connected", A = s?.pendingChangeSummary ?? [], q = {
    repoSlug: x,
    commitMessage: N,
    branchName: f
  }, Y = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, J = d ? os.test(d) ? zn(d) : d.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": O,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: An[O] ?? O })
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
        O === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                h && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: o,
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
          Y && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: Y })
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
                value: x,
                onChange: (E) => p(E.target.value)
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
                onChange: (E) => _(E.target.value)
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
                onChange: (E) => v(E.target.value)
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
              onClick: () => C(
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
              disabled: o,
              onClick: () => C(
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
              disabled: o,
              onClick: () => C(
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
              disabled: o,
              onClick: () => C(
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
              disabled: o,
              onClick: () => C(
                "open_review_pr",
                Bt("open_review_pr", q)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        J && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: J
          }
        )
      ]
    }
  );
}
function vi({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: o,
  diagnostics: d,
  statusNote: c,
  onClose: h,
  onOpenProjectFile: C,
  onSaveProjectFile: x,
  onOpenModelSettings: p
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
          C && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: C,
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
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                h(), p();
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
const Ln = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function gi({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: o = ".work/renders",
  overlayAssets: d,
  captureOverlayAssets: c,
  provider: h,
  onClose: C,
  onPlanExport: x
}) {
  const [p, f] = r.useState(s), [v, N] = r.useState(!0), [_, z] = r.useState(!0), [O, A] = r.useState(
    "relative"
  ), [q, Y] = r.useState("h264_videotoolbox"), [J, E] = r.useState(!1), T = q === "prores_ks" && J, W = r.useMemo(
    () => Kt(t, p, {
      otio: { includeTakeCandidates: v },
      fcpxml: { includeSubtitles: _, mediaPathMode: O },
      localRender: {
        videoCodec: q,
        container: q === "prores_ks" ? "mov" : "mp4",
        audioCodec: q === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${q === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: T ? "straight" : "none",
      outputDir: o,
      overlayAssets: d,
      provider: h
    }),
    [
      t,
      p,
      v,
      _,
      O,
      q,
      T,
      o,
      d,
      h
    ]
  ), [Q, V] = r.useState(
    null
  ), [S, F] = r.useState(!1);
  r.useEffect(() => {
    if (!a || p !== "local-render" || !c || d) {
      V(null), F(!1);
      return;
    }
    let L = !1;
    const Z = typeof AbortController < "u" ? new AbortController() : null;
    return V(null), F(!0), Gs(t, p, {
      otio: { includeTakeCandidates: v },
      fcpxml: { includeSubtitles: _, mediaPathMode: O },
      localRender: {
        videoCodec: q,
        container: q === "prores_ks" ? "mov" : "mp4",
        audioCodec: q === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${q === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: T ? "straight" : "none",
      outputDir: o,
      captureOverlayAssets: c,
      ...Z ? { signal: Z.signal } : {},
      provider: h
    }).then((G) => {
      L || Z?.signal.aborted || V(G);
    }).catch(() => {
      L || Z?.signal.aborted || V(null);
    }).finally(() => {
      L || Z?.signal.aborted || F(!1);
    }), () => {
      L = !0, Z?.abort();
    };
  }, [
    a,
    t,
    p,
    v,
    _,
    O,
    q,
    T,
    o,
    d,
    c,
    h
  ]);
  const K = Q ?? W;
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
                    S && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${K.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: K.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    C && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: C,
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
                children: Zs.map((L) => {
                  const Z = L.format === p;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": Z,
                      className: `btn ${Z ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => f(L.format),
                      children: L.label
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
                  p === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: v,
                        onChange: (L) => N(L.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  p === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: _,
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
                          value: O,
                          onChange: (L) => A(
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
                  p === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: q,
                          onChange: (L) => Y(
                            L.target.value
                          ),
                          children: Ln.map((L) => /* @__PURE__ */ e.jsx("option", { value: L.value, children: L.label }, L.value))
                        }
                      )
                    ] }),
                    q === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: J,
                          onChange: (L) => E(L.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              K.metrics.map((L) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                L.label,
                ": ",
                L.value
              ] }, L.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                K.fileName
              ] })
            ] }),
            K.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: K.warnings.map((L, Z) => /* @__PURE__ */ e.jsx("div", { children: L }, Z))
              }
            ),
            K.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: K.validationIssues.map((L, Z) => /* @__PURE__ */ e.jsx("div", { children: L }, Z))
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
                children: K.content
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
                    K.title,
                    " (",
                    K.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: x && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !K.validationValid,
                      onClick: () => x(p),
                      children: [
                        "Queue ",
                        p.toUpperCase(),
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
const ha = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Bn = [void 0, "video", "image", "audio", "3d"], Ut = { limit: 5, includePricing: !0 }, Hn = Object.entries(Ms).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function rs({ endpointId: t }) {
  const a = ba(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Hn }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        Is,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Wn(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((d) => d !== s),
      customFalEndpoints: t.customFalEndpoints.filter((d) => d.modelId !== s)
    };
  const n = Ga.some((d) => d.modelId === s) || t.customFalEndpoints.some((d) => d.modelId === s), o = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    estimatedUnitCostUsd: a.pricingUnit === "generation" && (a.unitPriceUsd ?? 1 / 0) <= 100 ? a.unitPriceUsd ?? null : null,
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, o]
  };
}
function Vn({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, o] = r.useState(""), [d, c] = r.useState(Ut), [h, C] = r.useState(() => aa(Ut)), [x, p] = r.useState(!1);
  return r.useEffect(() => {
    let f = !0;
    const v = t ?? aa;
    return p(!0), Promise.resolve().then(() => v(d)).catch(() => aa(d)).then((N) => {
      f && (C((_) => {
        if (!d.cursor || _.source !== N.source) return N;
        const z = new Map(_.models.map((O) => [O.endpointId, O]));
        for (const O of N.models) z.set(O.endpointId, O);
        return { ...N, models: [...z.values()] };
      }), p(!1));
    }), () => {
      f = !1;
    };
  }, [d, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (f) => {
      f.preventDefault(), c({ ...Ut, q: n.trim(), modality: d.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Bn.map((f) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${d.modality === f ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": d.modality === f,
          onClick: () => c({ ...Ut, q: n.trim(), modality: f }),
          children: f ? ha[f] : "全部"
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
          value: n,
          onChange: (f) => o(f.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: x ? "正在搜索…" : h.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      h.models.map((f) => {
        const v = a.enabledModelIds.includes(f.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${f.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: f.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: f.endpointId, children: f.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: ha[f.modality] }),
            f.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: f.licenseType }),
            !ba(f.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: f.unitPriceUsd === void 0 ? "暂无报价" : `$${f.unitPriceUsd} / ${f.pricingUnit === "generation" ? "次" : f.pricingUnit ?? "单位"}` })
          ] }),
          /* @__PURE__ */ e.jsx(rs, { endpointId: f.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(Wn(a, f)),
              children: v ? "移出" : "加入并启用"
            }
          )
        ] }) }, f.endpointId);
      }),
      !x && h.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    h.hasMore && h.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: x,
        onClick: () => c({ ...d, cursor: h.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
const Un = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ua = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, ma = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Zn(t) {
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
function Ni({
  open: t,
  locale: a,
  modelPoolConfig: s = Ts,
  budgetGuard: n = Ka,
  costLedger: o = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: h,
  initialEncryptionAvailable: C = !0,
  onClose: x,
  onUpdateModelPool: p,
  onUpdateBudgetGuard: f,
  onListVaultSecrets: v,
  onSearchFalModels: N,
  onUpsertVaultSecret: _,
  onDeleteVaultSecret: z,
  onVerifyVaultSecret: O
}) {
  const [A, q] = r.useState("fal"), [Y, J] = r.useState(h ?? []), [E, T] = r.useState(
    C
  ), [W, Q] = r.useState(""), [V, S] = r.useState(!1), [F, K] = r.useState(null), [L, Z] = r.useState(!1), [G, U] = r.useState(""), [X, se] = r.useState(""), [te, ue] = r.useState(
    "video"
  ), [ge, be] = r.useState("0.28"), [j, Se] = r.useState(
    null
  ), [Fe, We] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [De, Ve] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [ve, Ue] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Ae, Te] = r.useState(
    n.cyclePeriod
  ), [ne, ce] = r.useState(null);
  r.useEffect(() => {
    We(n.runCostCapUsd.toFixed(2)), Ve(n.projectCostCapUsd.toFixed(2)), Ue(n.cycleCostCapUsd.toFixed(2)), Te(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !v) return;
    let g = !0;
    return v().then((H) => {
      g && (T(H.encryptionAvailable), J(H.records));
    }).catch(() => {
    }), () => {
      g = !1;
    };
  }, [t, v]);
  const je = r.useMemo(
    () => _s(
      s.customFalEndpoints,
      Ga
    ),
    [s.customFalEndpoints]
  ), pe = r.useMemo(
    () => Za(o),
    [o]
  ), Ee = Math.max(d ?? 0, pe), Ne = r.useMemo(
    () => Es({
      budgetGuard: n,
      runSpentUsd: c,
      projectSpentUsd: pe,
      cycleSpentUsd: Ee
    }),
    [n, c, pe, Ee]
  );
  if (!t) return null;
  const me = Y.find((g) => g.providerId === A) ?? null, ze = async () => {
    if (!v) return;
    const g = await v();
    T(g.encryptionAvailable), J(g.records);
  }, ke = async () => {
    const g = W.trim();
    if (!g) {
      K("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!_) {
      K("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    S(!0), K(null);
    try {
      const H = await _({
        providerId: A,
        rawApiKey: g
      });
      Q(""), K(H.messageZh), H.ok && H.record ? J((ie) => [
        ...ie.filter((re) => re.providerId !== H.record.providerId),
        H.record
      ]) : await ze();
    } finally {
      S(!1);
    }
  }, Ce = async () => {
    if (!O) {
      K("当前预览环境未连接连通性测试通道。");
      return;
    }
    S(!0), K(null);
    try {
      const g = await O(A);
      K(g.messageZh), g.record ? J((H) => [
        ...H.filter((ie) => ie.providerId !== g.record.providerId),
        g.record
      ]) : await ze();
    } finally {
      S(!1);
    }
  }, ye = async () => {
    if (z) {
      S(!0), K(null);
      try {
        await z(A), J(
          (g) => g.filter((H) => H.providerId !== A)
        ), Q(""), K(`已清除 ${A} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        S(!1);
      }
    }
  }, xe = (g) => {
    const ie = s.enabledModelIds.includes(g) ? s.enabledModelIds.filter((re) => re !== g) : [...s.enabledModelIds, g];
    p({ enabledModelIds: ie });
  }, Re = () => {
    Se(null);
    const g = G.trim().toLowerCase();
    if (!$s(g)) {
      Se(
        `端点 ID 格式需为 ${ma}。`
      );
      return;
    }
    const H = Number(ge);
    if (!Number.isFinite(H) || H < 0 || H > 100) {
      Se("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const ie = Fs.parse({
      modelId: g,
      displayName: X.trim() || `自定义 · ${g}`,
      modality: te,
      isCustomEndpoint: !0,
      supportsImageToVideo: te === "video",
      estimatedUnitCostUsd: H,
      typicalLatencySec: te === "video" ? 30 : 6,
      strengthTags: te === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), re = [
      ...s.customFalEndpoints.filter(
        (k) => k.modelId !== ie.modelId
      ),
      ie
    ], He = s.enabledModelIds.includes(ie.modelId) ? s.enabledModelIds : [...s.enabledModelIds, ie.modelId];
    p({
      customFalEndpoints: re,
      enabledModelIds: He
    }), U(""), se(""), Z(!1);
  }, Pe = (g) => {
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
  }, Be = () => {
    const g = Number(Fe), H = Number(De), ie = Number(ve), re = Ds.safeParse({
      ...n,
      runCostCapUsd: g,
      projectCostCapUsd: H,
      cycleCostCapUsd: ie,
      cyclePeriod: Ae,
      autoFallbackToAskOnCap: !0
    });
    if (!re.success) {
      ce({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    f(re.data), ce({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${re.data.runCostCapUsd.toFixed(2)} / 工程 $${re.data.projectCostCapUsd.toFixed(2)} / ${ua[re.data.cyclePeriod]} $${re.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Le = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", we = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ne.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ne.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ua[Ne.cyclePeriod]}）`,
      usage: Ne.cycle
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Un.map((g) => {
                  const H = Y.find((ie) => ie.providerId === g.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": A === g.id,
                      "data-testid": `vault-provider-tab-${g.id}`,
                      className: `ovs-provider-tab ${A === g.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        q(g.id), Q(""), K(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: g.labelZh }),
                        H && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    g.id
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
                        const g = Zn(
                          me.verifyStatus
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
                  A,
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
                      placeholder: A === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${A} API Key（硬件加密，永不写入工程文件）`,
                      value: W,
                      onChange: (g) => Q(g.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: V,
                      onClick: () => void ke(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: V,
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
                      disabled: V || !me,
                      onClick: () => void ye(),
                      children: "清除"
                    }
                  )
                ] }),
                F && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: F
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
                          className: `ovs-mode-pill ${Le === g.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Pe(g.id),
                          children: g.label
                        },
                        g.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: je.map((g) => {
                  const H = ba(g.modelId), ie = s.enabledModelIds.includes(
                    g.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${ie ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${g.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ie,
                            onChange: () => xe(g.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: g.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              ha[g.modality],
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
                            !H && /* @__PURE__ */ e.jsxs("span", { children: [
                              g.estimatedUnitCostUsd !== null ? `约 $${g.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              g.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(rs, { endpointId: g.modelId })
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
                      "aria-label": `添加自定义模型：${ma}`,
                      onClick: () => {
                        Z((g) => !g), Se(null);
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
                L && /* @__PURE__ */ e.jsxs(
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
                          placeholder: ma,
                          value: G,
                          onChange: (g) => U(g.target.value)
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
                          onChange: (g) => se(g.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: te,
                          onChange: (g) => ue(g.target.value),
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
                          onChange: (g) => be(g.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Re,
                          children: "确认添加"
                        }
                      ),
                      j && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: j })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Vn,
            {
              search: N,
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
                          className: `ovs-mode-pill ${Ae === g ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Te(g),
                          children: ua[g]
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
                        value: Fe,
                        onChange: (g) => We(g.target.value)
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
                        value: De,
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
                        value: ve,
                        onChange: (g) => Ue(g.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Be,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                ne && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: ne.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: ne.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: we.map(({ key: g, labelZh: H, usage: ie }) => {
                  const re = Math.min(100, Math.round(ie.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${g}`,
                      "data-tone": ie.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: H }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            ie.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            ie.capUsd.toFixed(2),
                            " · 剩余 $",
                            ie.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${ie.tone}`,
                            style: { width: `${re}%` }
                          }
                        ) })
                      ]
                    },
                    g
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
function yi({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: o,
  refreshing: d = !1,
  statusMessage: c = null,
  statusTone: h = "info",
  handoffPromptText: C = null,
  autoExpandPrompt: x = !1,
  onClose: p,
  onRefresh: f,
  onAuthorizeBot: v,
  onSetDefaultLead: N,
  onProposeNewBot: _,
  onCopyPrompt: z
}) {
  const [O, A] = r.useState(!1), [q, Y] = r.useState(!1), [J, E] = r.useState(x), [T, W] = r.useState(x);
  x && !T ? (W(!0), E(!0)) : !x && T && W(!1);
  const [Q, V] = r.useState("idle"), [S, F] = r.useState("VideoDirectorBot"), [K, L] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    V("idle");
  }, [C]), !t) return null;
  const Z = Array.isArray(s) ? s : [], G = Z.filter((j) => j.origin === "orca_real_bot"), U = G.filter(
    (j) => j.linkState === "linked_ready" || j.linkState === "needs_mcp_setup"
  ), X = G.filter(
    (j) => j.linkState === "capable_unbound"
  ), se = G.filter(
    (j) => j.linkState === "unrelated_hidden"
  ), te = Z.filter(
    (j) => j.origin === "builtin_local_perspective"
  ), ue = (j) => {
    j.preventDefault();
    const Se = S.trim(), Fe = K.trim();
    !Se || !Fe || (V("idle"), _(Se, Fe));
  }, ge = async () => {
    if (!C || !z) return;
    let j = !1;
    try {
      j = !!await z(C);
    } catch {
      j = !1;
    }
    j ? V("copied") : (V("failed"), E(!0));
  }, be = (j) => {
    const Se = j.hostLabel ?? (j.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${j.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${j.botId}`,
        children: Se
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
                disabled: d,
                onClick: f,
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
            className: `aio-hub-banner aio-hub-banner-${h}`,
            role: h === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": h,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              C && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": J,
                    onClick: () => E((j) => !j),
                    children: J ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                J && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: C
                    }
                  ),
                  z && /* @__PURE__ */ e.jsx(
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: U.length })
                ] }),
                U.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: te.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: U.map((j) => {
                  const Se = j.botId === n, Fe = j.linkState === "linked_ready" && !j.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${j.botId}`,
                      "data-link-state": j.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Fe ? "dot-ok" : j.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                              be(j),
                              Se && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              j.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              j.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          j.linkState === "linked_ready" && !Se && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${j.botId}`,
                              onClick: () => N(j.botId),
                              children: "设为默认"
                            }
                          ),
                          j.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${j.botId}`,
                              onClick: () => v(j.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${j.botId}`,
                              onClick: () => v(j.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    j.botId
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
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((j) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${j.botId}`,
                    "data-link-state": j.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                            be(j),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: j.signals.hasVideoStudioMcp ? "视频工具已就绪" : j.signals.installedOvsSkills.length > 0 ? `含 ${j.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${j.botId}`,
                          onClick: () => v(
                            j.botId,
                            "bind",
                            !j.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  j.botId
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
                    onClick: () => A((j) => !j),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        se.length,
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
                    children: se.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : se.map((j) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${j.botId}`,
                        "data-link-state": j.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                                be(j),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${j.botId}`,
                              onClick: () => v(j.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      j.botId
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
                    value: S,
                    onChange: (j) => F(j.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: K,
                    onChange: (j) => L(j.target.value)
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
                    onClick: () => Y(!1),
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
            onClick: () => Y(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const Kn = Object.freeze([]), Va = Object.freeze({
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
function Gn(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function Xn(t) {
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
function xt(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const n = new Set(a), o = t.filter((d) => n.has(d.botId));
  return o.find((d) => d.hasVideoStudioMcp)?.botId ?? o[0]?.botId ?? a[0] ?? "";
}
function Zt(t) {
  return t.filter((a) => !a.isRemoteHost && Gn(a)).map((a) => a.botId);
}
function ji({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: o,
  discoveredBots: d = Kn,
  loadingGroups: c = !1,
  busy: h = !1,
  provisioningResult: C = null,
  statusMessage: x = null,
  statusTone: p = "info",
  errorMessage: f = null,
  autoExpandPrompt: v = !1,
  onClose: N,
  onRefreshGroups: _,
  onImportGroup: z,
  onProvisionTemplate: O,
  onRefreshTemplateStatus: A,
  onCopyGuidedSetup: q
}) {
  const Y = r.useMemo(
    () => o.filter((u) => u.groupKind !== "custom_bots"),
    [o]
  ), J = r.useMemo(() => {
    const u = /* @__PURE__ */ new Map();
    for (const y of d)
      y.origin === "orca_real_bot" && !u.has(y.botId) && u.set(y.botId, Xn(y));
    for (const y of o)
      for (const B of y.members)
        u.has(B.botId) || u.set(B.botId, B);
    return Array.from(u.values());
  }, [d, o]), E = Y.length > 0, T = Y.find((u) => u.isVideoStudioCapable !== !1) ?? Y[0] ?? null, [W, Q] = r.useState(a), [V, S] = r.useState(
    () => E ? "orca-group" : "custom-bots"
  ), [F, K] = r.useState(!1), [L, Z] = r.useState("all"), [G, U] = r.useState(
    () => T?.groupId ?? ""
  ), [X, se] = r.useState(
    () => E && T ? T.members.map((u) => u.botId) : Zt(J)
  ), [te, ue] = r.useState(() => {
    const u = E && T ? T.members.map((B) => B.botId) : Zt(J), y = E && T ? T.members : J;
    return xt(y, u, "");
  }), [ge, be] = r.useState(!0), [j, Se] = r.useState(!1), [Fe, We] = r.useState(""), [De, Ve] = r.useState("ai-ad-4bot-crew"), ve = r.useMemo(
    () => Vt.find(
      (u) => u.templateId === De
    ) ?? Vt[0],
    [De]
  ), [Ue, Ae] = r.useState(
    ve.defaultGroupName
  ), [Te, ne] = r.useState(""), [ce, je] = r.useState(
    () => ve.members.map((u) => u.roleKey)
  ), [pe, Ee] = r.useState(
    () => Object.fromEntries(
      ve.members.map((u) => [u.roleKey, u.defaultName])
    )
  ), [Ne, me] = r.useState(
    () => ve.members.find((u) => u.isDefaultLead)?.roleKey ?? ve.members[0].roleKey
  ), [ze, ke] = r.useState(!1), [Ce, ye] = r.useState(v), [xe, Re] = r.useState(v);
  v && !xe ? (Re(!0), ye(!0)) : !v && xe && Re(!1);
  const [Pe, Be] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (Q(a), K(!1));
  }, [t, a]);
  const Le = r.useMemo(() => {
    const u = Y.map((B) => `${B.groupId}:${B.members.map((he) => he.botId).join(",")}`).join("|"), y = J.map((B) => B.botId).join(",");
    return `${u}::${y}`;
  }, [Y, J]);
  r.useEffect(() => {
    if (!F) {
      const u = Y.length > 0 ? "orca-group" : "custom-bots";
      if (S(u), u === "orca-group") {
        const y = Y.find((B) => B.groupId === G) ?? Y.find((B) => B.isVideoStudioCapable !== !1) ?? Y[0];
        if (y) {
          U(y.groupId);
          const B = y.members.map((he) => he.botId);
          se(B), ue(
            (he) => xt(y.members, B, he)
          );
        }
      } else {
        const y = Zt(J);
        se(y), ue(
          (B) => xt(J, y, B)
        );
      }
    }
  }, [Le, F]);
  const we = (u) => {
    const y = Vt.find(
      (B) => B.templateId === u
    );
    y && (Ve(y.templateId), Ae(y.defaultGroupName), je(y.members.map((B) => B.roleKey)), Ee(
      Object.fromEntries(y.members.map((B) => [B.roleKey, B.defaultName]))
    ), me(
      y.members.find((B) => B.isDefaultLead)?.roleKey ?? y.members[0].roleKey
    ), Be("idle"));
  }, g = (u) => {
    je((y) => {
      if (y.includes(u)) {
        if (y.length <= 1) return y;
        const B = y.filter((he) => he !== u);
        return Ne === u && B[0] && me(B[0]), B;
      }
      return [...y, u];
    });
  };
  if (!t) return null;
  const H = Y.filter(
    (u) => u.isVideoStudioCapable !== !1
  ), ie = Y.filter(
    (u) => u.isVideoStudioCapable === !1
  ), re = Fe.trim().toLowerCase(), He = re ? ie.map((u) => ({
    ...u,
    members: u.members.filter(
      (y) => y.displayName.toLowerCase().includes(re) || y.specialtySummary.toLowerCase().includes(re)
    )
  })).filter(
    (u) => u.name.toLowerCase().includes(re) || u.members.length > 0
  ) : ie, k = H.length > 0 ? j ? [...H, ...He] : H : j ? He : [], P = k.find((u) => u.groupId === G) ?? k[0] ?? null, R = (u) => {
    if (K(!0), S(u), u === "custom-bots") {
      const y = Zt(J);
      se(y), ue(xt(J, y, ""));
    } else if (P) {
      const y = P.members.map((B) => B.botId);
      se(y), ue(xt(P.members, y, ""));
    }
  }, oe = (u) => {
    U(u.groupId);
    const y = u.members.map((B) => B.botId);
    se(y), ue(xt(u.members, y, ""));
  }, ee = V === "orca-group" ? P?.members ?? [] : J, _e = V === "custom-bots" && L === "local" ? J.filter((u) => !u.isRemoteHost) : ee, m = new Set(X), D = ee.filter(
    (u) => m.has(u.botId)
  ), Ke = D.length, Je = ee.length, Xe = ee.some((u) => !u.isRemoteHost), at = ee.some((u) => u.isRemoteHost === !0), lt = Xe && at, qe = (u) => {
    se((y) => {
      const B = y.includes(u), he = B ? y.filter((it) => it !== u) : [...y, u];
      return B && te === u ? ue(xt(ee, he, "")) : !B && !te && ue(u), he;
    });
  }, pt = (u) => {
    se((y) => y.includes(u) ? y : [...y, u]), ue(u);
  }, Qe = () => {
    const u = _e.map((y) => y.botId);
    se((y) => {
      const B = Array.from(/* @__PURE__ */ new Set([...y, ...u]));
      return ue(
        (he) => xt(ee, B, he)
      ), B;
    });
  }, ft = () => {
    se([]), ue("");
  }, vt = () => {
    const u = ee.filter((y) => !y.isRemoteHost).map((y) => y.botId);
    se(u), ue(
      (y) => xt(ee, u, y)
    );
  }, et = () => {
    if (Ke === 0) return;
    const u = D.map((B) => B.botId), y = te && u.includes(te) ? te : u[0] ?? null;
    if (V === "orca-group" && P) {
      z({
        groupId: P.groupId,
        groupName: P.name,
        memberBotIds: u,
        defaultResponderBotId: y,
        attachMissingMcp: ge
      });
      return;
    }
    z({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: u,
      defaultResponderBotId: y,
      attachMissingMcp: ge
    });
  }, Ge = () => {
    const u = {};
    for (const B of ce) {
      const he = (pe[B] ?? "").trim();
      he && (u[B] = he);
    }
    const y = Te.trim();
    Be("idle"), O({
      templateId: ve.templateId,
      groupName: Ue.trim() || ve.defaultGroupName,
      selectedRoleKeys: [...ce],
      memberNameOverrides: u,
      defaultLeadRoleKey: Ne,
      ...y ? { worktreeSelector: y } : {},
      attachMissingMcp: !0
    });
  }, Ie = () => {
    const u = ve.members.filter((y) => ce.includes(y.roleKey)).map((y) => ({
      roleKey: y.roleKey,
      requestedName: (pe[y.roleKey] ?? y.defaultName).trim(),
      isDefaultLead: y.roleKey === Ne
    }));
    A({
      templateId: ve.templateId,
      groupName: Ue.trim() || ve.defaultGroupName,
      memberRequests: u,
      attachMissingMcp: !0
    });
  }, nt = C?.botPromptText ?? C?.guidedGroupSetupPayload?.starterPromptZh ?? null, kt = async () => {
    if (!nt || !q) return;
    let u = !1;
    try {
      u = !!await q(nt);
    } catch {
      u = !1;
    }
    u ? Be("copied") : (Be("failed"), ye(!0));
  }, gt = C?.memberStatuses ?? [], Ct = gt.filter(
    (u) => u.state === "ready_linked"
  ).length, Rt = gt.length, ht = Y.length === 0 && J.length === 0, wt = h ? "正在接入本工程…" : V === "orca-group" && P ? `导入「${P.name}」（${Ke} 位成员）` : `接入已选 ${Ke} 位 Bot`, Et = (u) => /* @__PURE__ */ e.jsxs(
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
                onClick: ft,
                children: "清空"
              }
            ),
            lt && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: vt,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Ke,
            " / ",
            Je,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: _e.map((y) => {
          const B = m.has(y.botId), he = B && y.botId === te, it = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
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
                      onChange: () => qe(y.botId)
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
                          children: it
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
                    className: `ovs-crown-btn ${he ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${y.botId}`,
                    "aria-pressed": he,
                    onClick: () => pt(y.botId),
                    children: he ? "★ 默认负责人" : "☆ 设为默认"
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
              onChange: (y) => be(y.target.checked)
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
              "aria-selected": W === "import-group",
              className: `ovs-wizard-tab-btn ${W === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": W === "create-template",
              className: `ovs-wizard-tab-btn ${W === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => Q("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        x && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${p}`,
            role: p === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": p,
            children: x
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
        W === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${V === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": V === "orca-group",
                          onClick: () => R("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${V === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": V === "custom-bots",
                          onClick: () => R("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  V === "orca-group" && ie.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    j && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Fe,
                        onChange: (u) => We(u.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": j,
                        onClick: () => Se((u) => !u),
                        children: j ? "收起其他项目群组" : `展开其他项目群组 (${ie.length})`
                      }
                    )
                  ] }),
                  V === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${L === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": L === "local",
                            onClick: () => Z("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${L === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": L === "all",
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
                      disabled: c,
                      onClick: _,
                      children: c ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              ht ? /* @__PURE__ */ e.jsxs(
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
              ) : V === "orca-group" ? k.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      J.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => R("custom-bots"),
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
                    children: k.map((u) => {
                      const y = P?.groupId === u.groupId, B = u.hostLabel ?? (u.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${y ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${u.groupId}`,
                          "aria-pressed": y,
                          onClick: () => oe(u),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: u.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${u.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${u.groupId}`,
                                    children: B
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  u.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: u.members.map((he) => he.displayName).join(" · ") })
                          ]
                        },
                        u.groupId
                      );
                    })
                  }
                ),
                P && Et(`成员勾选：${P.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: h || !P || Ke === 0,
                    onClick: et,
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
                    disabled: h || Ke === 0,
                    onClick: et,
                    children: wt
                  }
                ) })
              ] })
            ]
          }
        ),
        W === "create-template" && /* @__PURE__ */ e.jsxs(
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
                    const y = u.templateId === ve.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${y ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${u.templateId}`,
                        "aria-pressed": y,
                        onClick: () => we(u.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: u.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              u.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: u.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: u.members.map((B) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: B.isDefaultLead ? `★ ${B.defaultName}` : B.defaultName }, B.roleKey)) })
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
                  "aria-expanded": ze,
                  onClick: () => ke((u) => !u),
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
                            value: Ue,
                            onChange: (u) => Ae(u.target.value),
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
                            value: Te,
                            onChange: (u) => ne(u.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ve.members.map((u) => {
                      const y = ce.includes(u.roleKey), B = u.roleKey === Ne;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${y ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${u.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${u.roleKey}`,
                                checked: y,
                                onChange: () => g(u.roleKey)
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
                                    disabled: !y,
                                    value: pe[u.roleKey] ?? u.defaultName,
                                    onChange: (he) => Ee((it) => ({
                                      ...it,
                                      [u.roleKey]: he.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !y,
                                    className: `ovs-crown-btn ${B ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${u.roleKey}`,
                                    onClick: () => me(u.roleKey),
                                    children: B ? "★ 默认" : "☆"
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
                    disabled: h || ce.length === 0,
                    onClick: Ge,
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
                    onClick: Ie,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              gt.length > 0 && /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: gt.map((u) => {
                      const y = Va[u.state] ?? Va.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${u.roleKey}`,
                          "data-approval-state": u.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: u.isDefaultLead ? `★ ${u.displayName}` : u.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${y.cls}`, children: y.label })
                          ]
                        },
                        u.roleKey
                      );
                    }) })
                  ]
                }
              ),
              nt && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Ce,
                    onClick: () => ye((u) => !u),
                    children: Ce ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Ce && /* @__PURE__ */ e.jsxs(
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
                          children: nt
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: Pe === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Pe,
                          onClick: () => {
                            kt();
                          },
                          children: Pe === "copied" ? "已重新复制 ✓" : Pe === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function qn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function ki({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: o,
  conflictSessions: d,
  autoApprovePolicy: c,
  conflictAuditLog: h,
  rolledBackAuditIds: C,
  activeComparePatchId: x,
  activeCompareCandidateId: p,
  onClose: f,
  onAcceptPatch: v,
  onRejectPatch: N,
  onToggleComparePatch: _,
  onSelectNeedsMeOption: z,
  onFreeformNeedsMeReply: O,
  onToggleSplitCompareCandidate: A,
  onToggleAutoApprovePolicy: q,
  onRollbackConflictAudit: Y
}) {
  if (!t) return null;
  const J = new Set(C), E = [...h].reverse().find((T) => !J.has(T.auditId));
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
        n.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: n.map((T) => {
              const W = T.conflictId ? d.find((Q) => Q.conflictId === T.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                is,
                {
                  locale: a,
                  card: T,
                  activePlan: o,
                  conflictSession: W,
                  autoApprovePolicy: c,
                  conflictAuditLog: h,
                  rolledBackAuditIds: C,
                  activeCompareCandidateId: p,
                  onSelectOption: z,
                  onFreeformReply: O,
                  onToggleSplitComparePatch: A,
                  onToggleAutoApprovePolicy: q,
                  onRollbackConflictAudit: Y
                },
                T.decisionId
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
                  onClick: () => Y(E.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((T) => {
          const W = qn(T.authorBotId), Q = x === T.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${T.patchId}`,
              style: { borderLeftColor: W.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${W.colorHex}26`,
                        color: W.colorHex,
                        borderColor: `${W.colorHex}66`
                      },
                      children: W.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: T.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${T.patchId}`,
                      onClick: () => v(T.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Q ? "aio-btn-active" : ""}`,
                      onClick: () => _(T.patchId),
                      children: Q ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => N(T.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            T.patchId
          );
        }) })
      ]
    }
  );
}
export {
  ci as A,
  Us as B,
  oi as D,
  gi as E,
  fi as G,
  ii as I,
  ui as M,
  xi as O,
  ki as P,
  vi as S,
  ji as T,
  Da as W,
  si as a,
  Kt as b,
  $a as c,
  qs as d,
  ni as e,
  ai as f,
  pi as g,
  di as h,
  ns as i,
  hi as j,
  bi as k,
  mi as l,
  Ni as m,
  yi as n,
  zn as o,
  ti as p,
  Fn as q,
  Ea as r,
  ri as s,
  Ha as t,
  li as u
};
