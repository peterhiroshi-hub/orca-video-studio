/* Bundled offline from IcestoneTech/video-studio-core@ff08e96c2deb314442afdaed37b5a057918f505c (@ovs/workbench-ui) */
import { _ as aa, u as os, z as rs, $ as Gt, k as ht, I as Ha, B as qt, a0 as ls, a1 as ds, a2 as cs, a3 as us, j as fa, a4 as Tt, a5 as Dt, a6 as va, a7 as ga, a8 as ms, a9 as Wa, aa as ps, ab as hs, ac as Va, E as Ze, H as Na, ad as bs, e as xs, d as fs, ae as vs, D as gs, af as Ns, ag as ys, ah as js, ai as ks, aj as Cs, ak as ws, al as Ss, am as Ms, an as Is, ao as Vt } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as _s, e as Ts, N as Es, g as sa, a as ya, r as ja, W as $s, p as Fs, C as Ds, b as Ua, d as Rs, f as Ps, h as Ut, i as As, j as Os, k as zs, l as Xt, m as Yt, n as Za, o as na, M as ka, P as Ca, q as wa } from "./ovs-engines.js";
const Ls = _s();
function Jt(t) {
  const s = /* @__PURE__ */ new Set(), a = [];
  for (const n of [...t, ...Ls])
    s.has(n.id) || (s.add(n.id), a.push(n));
  return a;
}
function Sa(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Ts(t) };
  } catch (s) {
    return s instanceof Es ? {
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
function Ma() {
  return new $s();
}
function Kn(t) {
  return Fs(t);
}
function Ia(t) {
  const s = t.width ?? 320, a = t.height ?? 180, n = sa(s, a, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = Jt(t.luts), d = t.transitionBlend;
  if (d) {
    const c = d.fadeFromBlack ? ya(s, a, [10, 14, 24, 255]) : d.fromSeed && d.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? sa(s, a, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: d.fromSeed
    }) : n, h = d.fadeToBlack ? ya(s, a, [10, 14, 24, 255]) : d.toSeed && d.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? sa(s, a, {
      frameIndex: t.playhead.value + 8,
      clipSeed: d.toSeed,
      includeChromaPatch: !0
    }) : n, k = t.graph.nodes.find((p) => p.kind === "output"), x = k ? t.graph.edges.find((p) => p.toNodeId === k.id) : void 0;
    if (k && x) {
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
            position: { x: k.position.x - 120, y: k.position.y },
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
          ...t.graph.edges.filter((S) => S.id !== x.id),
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
            toNodeId: k.id,
            toPort: x.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: p,
        sourceFrame: c,
        secondarySources: { secondary: h },
        luts: o
      }) : ja(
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
  }) : ja(
    {
      graph: t.graph,
      sourceFrame: n,
      luts: o
    },
    t.capability
  );
}
const Bs = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let ma = null;
function pa(t, s = {}) {
  const a = s.videoCodec ?? "h264_videotoolbox", n = s.container ?? (a === "prores_ks" ? "mov" : "mp4");
  return {
    container: n,
    videoCodec: a,
    audioCodec: s.audioCodec ?? (a === "prores_ks" ? "pcm_s16le" : "aac"),
    width: s.width ?? t.settings.width,
    height: s.height ?? t.settings.height,
    fps: s.fps ?? t.settings.fps,
    bitrateKbps: s.bitrateKbps ?? 18e3,
    pixelFormat: s.pixelFormat ?? (a === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: s.outputFileName ?? `${t.id}-rev${t.revision}.${n}`
  };
}
function Hs(t, s, a) {
  const n = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (S) => S.kind !== "take-candidates"
  ), d = t.tracks.length - o.length, c = o.reduce(
    (S, v) => S + v.clips.length,
    0
  ), h = t.tracks.reduce((S, v) => S + v.clips.length, 0);
  if (s === "otio") {
    const S = _a(t, "otio", a);
    return {
      format: s,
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
        { label: "Schema", value: `OTIO ${S.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (s === "fcpxml") {
    const S = _a(t, "fcpxml", a);
    return {
      format: s,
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
  const k = pa(t, a.localRender), x = a.alphaMode ?? "none", p = a.outputDir ?? ".work/renders";
  return {
    format: s,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: k.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: p,
        alphaMode: x,
        localRender: k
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
      { label: "Codec", value: k.videoCodec },
      { label: "Container", value: k.container },
      { label: "Alpha", value: x }
    ]
  };
}
function Kt(t, s, a = {}) {
  const n = a.provider !== void 0 ? a.provider : ma;
  if (!n)
    return Hs(t, s, a);
  const o = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const v = n.serializeProjectToOtio(t, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), g = n.validateOtioDocument(v.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: v.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((E) => `${E.path}: ${E.message}`),
      warnings: v.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const v = n.exportProjectToFcpxml(t, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), g = n.validateFcpxmlDocument(
      v.xml,
      t
    );
    return {
      format: s,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: v.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((E) => `${E.path}: ${E.message}`),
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
    a.localRender
  ), c = a.outputDir ?? ".work/renders";
  let h = a.overlayAssets;
  if (!h && a.captureOverlayAssets) {
    const v = a.captureOverlayAssets(t, d, { outputDir: c });
    v && typeof v == "object" && !("then" in v && typeof v.then == "function") && (h = v);
  }
  const k = h !== void 0 && Object.keys(h).length > 0, x = n.planFfmpegRender(t, d, {
    outputDir: c,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...k ? { commercialMotionOverlayMap: h } : {},
    ...a.overlayFpsMap && Object.keys(a.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: a.overlayFpsMap } : {}
  }), p = [...x.warnings];
  !k && !a.captureOverlayAssets && p.push(
    "Browser/plugin environment: generated deterministic FFmpeg CLI plan only without local offscreen motion compositing; use the Electron desktop host for local offscreen capture & FFmpeg execution."
  );
  const S = [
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
    fileName: d.outputFileName,
    mimeType: "text/plain",
    content: S.join(`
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
async function Ws(t, s, a = {}) {
  if (s === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return Kt(t, s, {
        ...a,
        captureOverlayAssets: void 0
      });
    const n = a.provider !== void 0 ? a.provider : ma, o = n ? n.createDefaultLocalRenderSpec(t, a.localRender) : pa(t, a.localRender), d = a.outputDir ?? ".work/renders", h = {
      ...await a.captureOverlayAssets(t, o, {
        outputDir: d,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return Kt(t, s, {
      ...a,
      overlayAssets: h
    });
  }
  return Kt(t, s, a);
}
function _a(t, s, a = {}) {
  const n = a.id ?? `exp_${s}_${t.exportManifests.length + 1}`, o = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (s === "otio")
    return aa.parse({
      id: n,
      projectId: t.id,
      projectRevision: t.revision,
      format: "otio",
      otio: {
        schemaVersion: a.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
        includeMarkers: a.otio?.includeMarkers ?? !0,
        prettyPrint: a.otio?.prettyPrint ?? !0
      },
      createdAt: o
    });
  if (s === "fcpxml")
    return aa.parse({
      id: n,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: a.fcpxml?.version ?? "1.10",
        targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: o
    });
  const d = a.provider !== void 0 ? a.provider : ma, c = d ? d.createDefaultLocalRenderSpec(t, a.localRender) : pa(t, a.localRender);
  return aa.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: o
  });
}
const $t = 0.25, Ft = 8, ia = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Vs(t, s) {
  const a = qt(t), n = qt(s);
  return a.num === n.num && a.den === n.den;
}
function ua(t, s) {
  return Vs(t.rate, s) ? { value: t.value, rate: s } : Ha(t, s, "nearest");
}
function Gn(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const a = s.clips.find((n) => n.id === t.selectedClipId);
    if (a) return a;
  }
  return null;
}
function kt(t, s) {
  return ua(t.sourceRange.duration, s).value;
}
function Us(t, s = 15) {
  const a = t.settings.fps, n = Math.max(1, Math.round(a));
  let o = n * s;
  for (const d of t.tracks)
    for (const c of d.clips) {
      const h = c.timelineStart.value + kt(c, a);
      h > o && (o = h);
    }
  return Math.max(n, o);
}
function Ta(t, s) {
  if (s === "in")
    return ia.find((n) => n > t + 1e-6) ?? Ft;
  for (let a = ia.length - 1; a >= 0; a--) {
    const n = ia[a];
    if (n < t - 1e-6)
      return n;
  }
  return $t;
}
function Zs(t) {
  const s = t.settings.fps, a = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const o of n.markers)
        if (o.kind === "beat" && o.beat) {
          const d = ua(o.time, s);
          d.value >= 0 && a.push({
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
        const d = ua(o.sourceRange.duration, s);
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || os(c.time, d) > 0) continue;
          const h = rs(o.timelineStart, c.time, s);
          h.value >= 0 && a.push({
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
  return a.sort((n, o) => n.frame !== o.frame ? n.frame - o.frame : n.isDownbeat !== o.isDownbeat ? n.isDownbeat ? -1 : 1 : n.strength !== o.strength ? o.strength - n.strength : n.id.localeCompare(o.id)), a;
}
function Ks(t, s, a) {
  const n = Math.max(0, Math.floor(t)), o = Math.max(1, n), d = Math.max(1, Math.round(s)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(d * c)), k = [4, 5, 3, 2].find(
    (v) => h >= v && h % v === 0
  ), x = k ?? (h >= 4 ? 4 : Math.max(1, h)), p = [];
  let S = -1;
  for (let v = 0; v <= n; v += h) {
    v !== S && (p.push({
      frame: v,
      pct: Math.min(100, v / o * 100),
      label: Gt(ht(v, s)),
      isMajor: !0
    }), S = v);
    for (let g = 1; g < x; g += 1) {
      const E = k ? v + h / k * g : v + Math.round(h * g / x);
      E <= S || E >= v + h || E > n || (p.push({
        frame: E,
        pct: Math.min(100, E / o * 100),
        label: "",
        isMajor: !1
      }), S = E);
    }
  }
  return p;
}
function Gs(t, s = 48) {
  let a = 2166136261;
  for (let d = 0; d < t.length; d++)
    a ^= t.charCodeAt(d), a = Math.imul(a, 16777619);
  const n = [], o = Math.max(8, s);
  for (let d = 0; d < o; d++) {
    a = Math.imul(a ^ d + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(d / o * Math.PI * 6), k = 0.2 + (0.45 * c + 0.3 * h);
    n.push(Number(Math.min(0.95, Math.max(0.18, k)).toFixed(3)));
  }
  return n;
}
function qn(t) {
  return ls(t);
}
function Xn(t, s) {
  return ds(t, s);
}
const Ea = Object.freeze([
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
]), Yn = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Jn = Object.freeze([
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
function Qn(t, s = 120, a = 48e3) {
  const n = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, s)), d = Math.round(n * a), c = new Float32Array(d), h = Math.round(60 / o * a), k = Math.round(0.025 * a);
  for (let x = 0; x < d; x += h) {
    const p = Math.min(d, x + k);
    for (let S = x; S < p; S += 1) {
      const v = 1 - (S - x) / k, g = (S - x) / a;
      c[S] = 0.85 * v * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return c;
}
const Ka = "ovs.workbench.layout.v1", Ga = 356, It = 304, qs = 580, qa = 312, _t = 240, Xs = 540, Xa = 260, oa = 168, Ys = 52, Ht = 8, Ya = 42, Js = 360, Qs = 260, en = 300, Ja = {
  compact: 38,
  standard: 52,
  wide: 74
};
function rt(t, s, a) {
  const n = Math.max(s, a), o = Math.round(t);
  return Math.max(s, Math.min(n, o));
}
function Qa(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function tn(t, s, a) {
  const n = (s ? Ht : 0) + (a ? Ht : 0), c = (s ? It : 0) + (a ? _t : Ya) + n, h = Math.min(
    Js,
    Math.max(Qs, t - c)
  );
  return t < 480 ? Math.min(h, Math.max(180, Math.floor(t * 0.45))) : h;
}
function ra(t, s, a, n) {
  const o = Number.isFinite(t) && t > 0 ? t : 1440, d = Number.isFinite(s) && s > 0 ? s : 900, c = n?.leftHubActive ?? !0, h = n?.rightDrawerOpen ?? !0, k = (c ? Ht : 0) + (h ? Ht : 0), x = tn(
    o,
    c,
    h
  ), p = Math.max(
    180,
    Math.min(qs, Math.floor(o * 0.45))
  ), S = Math.max(
    180,
    Math.min(Xs, Math.floor(o * 0.4))
  );
  let v, g, E, L, R, U;
  if (c && h) {
    const Y = Math.max(
      0,
      Math.floor(o - k - x)
    ), O = Math.min(It, p), w = Math.min(_t, S);
    v = rt(a.leftHubWidth, O, p), g = rt(
      a.rightDrawerWidth,
      w,
      S
    );
    let _ = v + g - Y;
    if (_ > 0) {
      const Z = Math.max(0, g - w), G = Math.min(_, Z);
      g -= G, _ -= G;
    }
    if (_ > 0) {
      const Z = Math.max(0, v - O), G = Math.min(_, Z);
      v -= G, _ -= G;
    }
    if (_ > 0) {
      const Z = Math.min(_, Math.max(0, g - 160));
      g -= Z, _ -= Z;
    }
    if (_ > 0) {
      const Z = Math.min(_, Math.max(0, v - 180));
      v -= Z, _ -= Z;
    }
    if (_ > 0) {
      const Z = Math.min(_, g);
      g -= Z, _ -= Z, v = Math.max(0, v - _);
    }
    const Q = Math.max(
      0,
      Math.floor(o - g - k - x)
    ), A = Math.max(
      0,
      Math.floor(o - v - k - x)
    );
    L = Math.max(v, Math.min(p, Q)), E = Math.min(It, L), U = Math.max(g, Math.min(S, A)), R = Math.min(_t, U);
  } else if (c) {
    const Y = Math.max(
      0,
      Math.floor(
        o - Ya - k - x
      )
    );
    L = Math.max(
      Math.min(It, Y),
      Math.min(p, Y)
    ), E = Math.min(It, L), v = rt(a.leftHubWidth, E, L), U = S, R = Math.min(_t, U), g = rt(a.rightDrawerWidth, R, U);
  } else if (h) {
    const Y = Math.max(
      0,
      Math.floor(o - k - x)
    );
    U = Math.max(
      Math.min(_t, Y),
      Math.min(S, Y)
    ), R = Math.min(_t, U), g = rt(a.rightDrawerWidth, R, U), L = p, E = Math.min(It, L), v = rt(a.leftHubWidth, E, L);
  } else
    L = p, E = Math.min(It, L), v = rt(a.leftHubWidth, E, L), U = S, R = Math.min(_t, U), g = rt(a.rightDrawerWidth, R, U);
  const K = Ys + Ht, B = Math.max(
    0,
    Math.floor(d - K - oa)
  ), J = Math.min(
    en,
    B
  ), $ = Math.max(
    oa,
    Math.floor(d - K - J)
  ), F = Math.min(oa, $), H = rt(
    a.timelineHeight,
    F,
    $
  );
  return {
    leftHubWidth: v,
    rightDrawerWidth: g,
    timelineHeight: H,
    bounds: {
      leftMin: E,
      leftMax: L,
      rightMin: R,
      rightMax: U,
      timelineMin: F,
      timelineMax: $
    }
  };
}
function an() {
  const t = {
    leftHubWidth: Ga,
    rightDrawerWidth: qa,
    timelineHeight: Xa,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const s = window.localStorage.getItem(Ka);
    if (!s) return t;
    const a = JSON.parse(s);
    if (!a || typeof a != "object") return t;
    const n = a, o = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, d = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, c = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, h = Qa(n.trackDensity) ? n.trackDensity : t.trackDensity;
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
function sn(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Ka,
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
function $a() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, s = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: s };
}
function ei(t, s) {
  const a = s?.leftHubActive ?? !0, n = s?.rightDrawerOpen ?? !0, [o, d] = r.useState(
    () => an()
  ), [c, h] = r.useState(() => $a()), [k, x] = r.useState("none"), [p, S] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const G = () => {
      const te = t.current?.getBoundingClientRect(), ie = $a(), ce = te && Number.isFinite(te.width) && te.width > 0 ? Math.round(te.width) : ie.width, ge = te && Number.isFinite(te.height) && te.height > 0 ? Math.round(te.height) : ie.height;
      h(
        (Ne) => Ne.width === ce && Ne.height === ge ? Ne : { width: ce, height: ge }
      );
    };
    G(), window.addEventListener("resize", G);
    let V = null;
    return typeof ResizeObserver < "u" && t.current && (V = new ResizeObserver((q) => {
      const te = q[0];
      if (!te) return;
      const { width: ie, height: ce } = te.contentRect;
      if (ie > 0 && ce > 0) {
        const ge = Math.round(ie), Ne = Math.round(ce);
        h(
          (j) => j.width === ge && j.height === Ne ? j : { width: ge, height: Ne }
        );
      }
    }), V.observe(t.current)), () => {
      window.removeEventListener("resize", G), V?.disconnect();
    };
  }, [t]);
  const v = r.useMemo(
    () => ra(
      c.width,
      c.height,
      {
        leftHubWidth: o.leftHubWidth,
        rightDrawerWidth: o.rightDrawerWidth,
        timelineHeight: o.timelineHeight
      },
      { leftHubActive: a, rightDrawerOpen: n }
    ),
    [
      c.width,
      c.height,
      o.leftHubWidth,
      o.rightDrawerWidth,
      o.timelineHeight,
      a,
      n
    ]
  ), { bounds: g, leftHubWidth: E, rightDrawerWidth: L, timelineHeight: R } = v, U = o.trackDensity, K = Ja[U], B = r.useCallback(
    (G) => {
      d((V) => {
        const q = G(V);
        return sn(q), q;
      });
    },
    []
  ), J = r.useCallback(
    (G) => {
      Number.isFinite(G) && B((V) => {
        const q = ra(
          c.width,
          c.height,
          {
            leftHubWidth: V.leftHubWidth,
            rightDrawerWidth: V.rightDrawerWidth,
            timelineHeight: V.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: n }
        ), te = rt(
          G,
          q.bounds.leftMin,
          q.bounds.leftMax
        ), ie = a && n && V.rightDrawerWidth > q.rightDrawerWidth ? q.rightDrawerWidth : V.rightDrawerWidth;
        return V.leftHubWidth === te && V.rightDrawerWidth === ie ? V : { ...V, leftHubWidth: te, rightDrawerWidth: ie };
      });
    },
    [c.width, c.height, a, n, B]
  ), $ = r.useCallback(() => {
    J(Ga);
  }, [J]), F = r.useCallback(
    (G) => {
      Number.isFinite(G) && B((V) => {
        const q = ra(
          c.width,
          c.height,
          {
            leftHubWidth: V.leftHubWidth,
            rightDrawerWidth: V.rightDrawerWidth,
            timelineHeight: V.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: n }
        ), te = rt(
          G,
          q.bounds.rightMin,
          q.bounds.rightMax
        ), ie = a && n && V.leftHubWidth > q.leftHubWidth ? q.leftHubWidth : V.leftHubWidth;
        return V.rightDrawerWidth === te && V.leftHubWidth === ie ? V : { ...V, leftHubWidth: ie, rightDrawerWidth: te };
      });
    },
    [c.width, c.height, a, n, B]
  ), H = r.useCallback(() => {
    F(qa);
  }, [F]), Y = r.useCallback(
    (G) => {
      if (!Number.isFinite(G)) return;
      const V = rt(
        G,
        g.timelineMin,
        g.timelineMax
      );
      B(
        (q) => q.timelineHeight === V ? q : { ...q, timelineHeight: V }
      );
    },
    [g.timelineMin, g.timelineMax, B]
  ), O = r.useCallback(() => {
    const G = rt(
      Xa,
      g.timelineMin,
      g.timelineMax
    );
    B((V) => ({ ...V, timelineHeight: G }));
  }, [g.timelineMin, g.timelineMax, B]), w = r.useCallback(
    (G) => {
      Qa(G) && B(
        (V) => V.trackDensity === G ? V : { ...V, trackDensity: G }
      );
    },
    [B]
  ), _ = r.useCallback(() => {
    x((G) => G === "preview" ? "none" : "preview");
  }, []), Q = r.useCallback(() => {
    x((G) => G === "timeline" ? "none" : "timeline");
  }, []), A = r.useCallback(() => {
    x("none");
  }, []), Z = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${E}px`,
      "--aio-right-drawer-width": `${L}px`,
      "--aio-timeline-height": `${R}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [E, L, R, K]
  );
  return {
    leftHubWidth: E,
    rightDrawerWidth: L,
    timelineHeight: R,
    trackDensity: U,
    trackRowHeight: K,
    bounds: g,
    expandedZone: k,
    isResizing: p,
    layoutStyle: Z,
    setLeftHubWidth: J,
    resetLeftHubWidth: $,
    setRightDrawerWidth: F,
    resetRightDrawerWidth: H,
    setTimelineHeight: Y,
    resetTimelineHeight: O,
    setTrackDensity: w,
    toggleExpandPreview: _,
    toggleExpandTimeline: Q,
    restoreExpandedZone: A,
    setIsResizing: S
  };
}
const nn = 16;
function ti({
  testId: t,
  orientation: s,
  ariaLabel: a,
  value: n,
  min: o,
  max: d,
  reverseDelta: c = !1,
  stepPx: h = nn,
  title: k,
  onResizeStart: x,
  onResize: p,
  onResizeEnd: S,
  onReset: v
}) {
  const [g, E] = r.useState(!1), L = r.useRef(null), R = r.useRef(null), U = r.useRef({
    min: o,
    max: d,
    reverseDelta: c,
    orientation: s,
    onResize: p,
    onResizeEnd: S
  });
  U.current = {
    min: o,
    max: d,
    reverseDelta: c,
    orientation: s,
    onResize: p,
    onResizeEnd: S
  };
  const K = r.useCallback(() => {
    const $ = L.current;
    if ($) {
      if (L.current = null, R.current = null, $.cleanup(), $.captureElement && typeof $.captureElement.releasePointerCapture == "function")
        try {
          $.captureElement.releasePointerCapture($.pointerId);
        } catch {
        }
      E(!1), U.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    K();
  }, [K]);
  const B = ($) => {
    if (typeof $.button == "number" && $.button !== 0) return;
    $.preventDefault(), $.stopPropagation(), K();
    const F = $.currentTarget, H = $.pointerId;
    if (R.current = H, typeof F.setPointerCapture == "function")
      try {
        F.setPointerCapture(H);
      } catch {
      }
    const Y = s === "vertical" ? $.clientX : $.clientY, O = n, w = (Q) => {
      const A = Q;
      if (R.current !== null && typeof A.pointerId == "number" && A.pointerId !== R.current)
        return;
      const Z = U.current, G = Z.orientation === "vertical" ? A.clientX : A.clientY;
      if (!Number.isFinite(G)) return;
      const V = G - Y, q = Z.reverseDelta ? -V : V, te = Math.max(
        Z.min,
        Math.min(Math.max(Z.min, Z.max), Math.round(O + q))
      );
      Z.onResize(te);
    }, _ = (Q) => {
      Q.type !== "blur" && R.current !== null && typeof Q.pointerId == "number" && Q.pointerId !== R.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _), window.addEventListener("blur", _)), L.current = {
      startPos: Y,
      startValue: O,
      pointerId: $.pointerId,
      captureElement: F,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("blur", _));
      }
    }, E(!0), x?.();
  }, J = ($) => {
    let F = 0;
    if (s === "vertical" ? $.key === "ArrowRight" ? F = 1 : $.key === "ArrowLeft" && (F = -1) : $.key === "ArrowDown" ? F = 1 : $.key === "ArrowUp" && (F = -1), F === 0) return;
    $.preventDefault();
    const H = (c ? -F : F) * h, Y = Math.max(
      o,
      Math.min(Math.max(o, d), Math.round(n + H))
    );
    p(Y);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": s,
      "aria-label": a,
      "aria-valuemin": o,
      "aria-valuemax": Math.max(o, d),
      "aria-valuenow": Math.round(n),
      tabIndex: 0,
      title: k ?? a,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${s === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: B,
      onKeyDown: J,
      onDoubleClick: ($) => {
        $.preventDefault(), $.stopPropagation(), v();
      }
    }
  );
}
function on(t, s) {
  const a = s?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function rn(t, s, a, n, o, d) {
  if (d > 0)
    return `Orca Bots · Needs Me ${d}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function ln(t, s) {
  const a = s?.status ?? "not_connected", n = s?.branch ? ` · ${s.branch}` : "", o = s?.pendingChangeSummary?.length ?? 0;
  switch (a) {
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
function ai({
  projectName: t,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: o = null,
  splitCompareOpen: d = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: h,
  orcaHostProbe: k,
  activeBotCount: x,
  pendingProposalCount: p,
  pendingNeedsMeCount: S = 0,
  githubBinding: v,
  orcaPopoverOpen: g,
  githubPopoverOpen: E,
  systemPopoverOpen: L,
  onRenameProject: R,
  onToggleOrcaPopover: U,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: B,
  onTogglePluginProposals: J,
  onOpenExportModal: $,
  onToggleLocale: F,
  onToggleSystemPopover: H
}) {
  const [Y, O] = r.useState(!1), [w, _] = r.useState(t), Q = () => {
    O(!1);
    const q = w.trim();
    q && q !== t ? R(q) : _(t);
  }, A = on(k, h), Z = rn(
    s,
    k,
    h,
    x,
    p,
    S
  ), G = ln(s, v), V = p + S;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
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
              onChange: (q) => _(q.target.value),
              onBlur: Q,
              onKeyDown: (q) => {
                q.key === "Enter" && Q(), q.key === "Escape" && (_(t), O(!1));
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
                _(t), O(!0);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: t })
            }
          )
        ] }),
        a === "orca-plugin" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${A}`, "aria-hidden": "true" }),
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
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${V})` : `Proposals / Needs Me (${V})` })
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
              onClick: $,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${L ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": L,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: H,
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
              onClick: U,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${A}`, "aria-hidden": "true" }),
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
              onClick: F,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${L ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": L,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: H,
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
const dn = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function cn(t, s, a) {
  const n = a?.x ?? 0.5, o = a?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + n * 80),
      y: Math.round(555 + o * 24)
    };
  const d = dn[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(d.x + (n - 0.5) * 90),
    y: Math.round(d.y + (o - 0.5) * 40)
  };
}
function un(t, s, a) {
  if (t && typeof t.querySelector == "function") {
    const n = s.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (o) {
      const d = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const h = s.relativeOffset?.x ?? 0.5, k = s.relativeOffset?.y ?? 0.5, x = c.left - d.left + c.width * h, p = c.top - d.top + c.height * k, S = Math.max(24, d.width - 320), v = Math.max(24, d.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(S, x))),
          y: Math.round(Math.max(12, Math.min(v, p)))
        };
      }
    }
  }
  return cn(s.targetAnchor, a, s.relativeOffset);
}
function es(t, s) {
  const a = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - a <= n;
}
function si({
  presence: t,
  containerRef: s,
  hidden: a = !1,
  nowMs: n
}) {
  const [o, d] = r.useState(
    () => n ?? Date.now()
  ), [c, h] = r.useState(0), k = n ?? o;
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
    const S = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), S !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(S);
    };
  }, [t, a]);
  const x = r.useMemo(
    () => t.filter((p) => es(p, k)).map((p, S) => ({
      bot: p,
      point: un(s?.current, p, S)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, k, s, c]
  );
  return a || x.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: x.map(({ bot: p, point: S }) => /* @__PURE__ */ e.jsxs(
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
const mn = 8, Lt = 0.05, pn = 184;
function Fa(t) {
  let s = !0, a = !1;
  const n = () => {
    a || (a = !0, t.onEndTransaction?.());
  }, o = (k) => {
    s && t.onMove(k);
  }, d = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", h), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (s) {
      s = !1, d();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, h = () => {
    if (s) {
      s = !1, d();
      try {
        t.onCommit();
      } catch (k) {
        t.onCommitError?.(k);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", h), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => s,
    dispose: () => {
      c();
    }
  };
}
function hn() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (s, a, n) => s === "Enter" ? t ? !1 : (t = !0, a(), !0) : s === "Escape" ? t ? !1 : (t = !0, n(), !0) : !1,
    handleExplicitSave: (s) => t ? !1 : (t = !0, s(), !0),
    handleBlur: (s, a) => t || s ? !1 : (t = !0, a(), !0)
  };
}
function bn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function xn(t, s) {
  const a = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const o of t) {
    a[o.kind] += 1;
    const d = a[o.kind];
    if (o.kind === "video") {
      const c = `V${d}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? d === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${d}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${d}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? d === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${d}`;
      n.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return n;
}
function fn(t) {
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
function vn(t, s) {
  const a = Math.max(1, kt(t, s)), o = Math.max(0, t.sourceRange.startTime.value) + a;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const d = t.metadata?.mediaDurationFrames;
  return typeof d == "number" && Number.isFinite(d) && d > 0 ? Math.max(o, Math.round(d)) : o;
}
function gn(t, s) {
  const a = t >= 0 ? "+" : "", n = (t / Math.max(1, s)).toFixed(2);
  return `${a}${t}f / ${a}${n}s`;
}
function Da(t) {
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
function ni({
  locale: t,
  project: s,
  tracks: a,
  playhead: n,
  selectedClipId: o,
  botPresence: d,
  botActions: c,
  canUndo: h = !1,
  canRedo: k = !1,
  lastTimelineError: x = null,
  nowMs: p,
  onSelectClip: S,
  onScrubPlayhead: v,
  onSplitAtPlayhead: g,
  onSplitClipAtFrame: E,
  onMoveClip: L,
  onTrimClip: R,
  onRippleDeleteClip: U,
  onCloseTrackGaps: K,
  onSnapCutsToBeats: B,
  onToggleTrackSolo: J,
  onToggleTrackMute: $,
  onToggleTrackLock: F,
  onAddVideoTrack: H,
  onAddAudioTrack: Y,
  onInsertMediaClip: O,
  onUpsertSubtitleCue: w,
  onUndo: _,
  onRedo: Q,
  onBeginTimelineTransaction: A,
  onEndTimelineTransaction: Z,
  trackDensity: G,
  onChangeTrackDensity: V,
  isExpanded: q = !1,
  onToggleExpand: te
}) {
  const [ie, ce] = r.useState("select"), [ge, Ne] = r.useState(!0), [j, _e] = r.useState(1), [Ce, Ke] = r.useState("standard"), ze = G ?? Ce, Xe = r.useCallback(
    (l) => {
      V ? V(l) : Ke(l);
    },
    [V]
  ), fe = r.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const M = Math.max($t, Math.min(Ft, l)), i = Math.round(M / Lt) * Lt, b = Math.max($t, Math.min(Ft, i));
    return Number(b.toFixed(2));
  }, []), [Ye, Ge] = r.useState(!1), [Fe, Re] = r.useState(null), [Te, je] = r.useState(
    null
  ), [X, le] = r.useState(null), [ue, he] = r.useState(null), [qe, ve] = r.useState(null), [ke, ye] = r.useState(
    () => p ?? Date.now()
  ), be = r.useRef(null), we = r.useRef(null), Se = r.useRef(null), Le = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Be = r.useRef(null), y = r.useRef(null), ee = r.useRef(null);
  ee.current = X;
  const se = r.useRef(null);
  se.current = ue;
  const oe = r.useRef(
    hn()
  ), Ee = r.useRef(null), Qe = r.useRef(null), st = p ?? ke;
  r.useEffect(() => {
    if (p !== void 0 || d.length === 0) return;
    ye(Date.now());
    const l = setInterval(() => {
      ye(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [p, d]), r.useEffect(() => () => {
    Ee.current?.dispose(), Ee.current = null, Be.current && clearTimeout(Be.current), y.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(y.current);
  }, []);
  const f = r.useCallback((l) => {
    ve(l), Be.current && clearTimeout(Be.current), Be.current = setTimeout(() => {
      ve(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!x) {
      Qe.current = null;
      return;
    }
    x !== Qe.current && (Qe.current = x, f(x));
  }, [x, f]);
  const T = s.settings.fps, ne = Us(s, 15), W = j < 1 ? Math.max(ne, Math.round(ne / j)) : ne, De = r.useMemo(
    () => a.reduce((l, M) => l + M.clips.length, 0),
    [a]
  ) === 0, Ae = r.useMemo(
    () => xn(a, t),
    [a, t]
  ), Oe = r.useMemo(() => Zs(s), [s]), et = r.useMemo(
    () => Oe.filter((l) => l.isDownbeat).map((l) => l.frame),
    [Oe]
  ), Me = r.useMemo(
    () => cs(s),
    [s]
  ), $e = r.useMemo(
    () => Ks(W, T, j),
    [W, T, j]
  ), tt = Math.min(
    100,
    Math.max(0, n.value / Math.max(1, W) * 100)
  );
  Le.current = { zoom: j, displayTotalFrames: W, playheadPct: tt };
  const Ve = r.useCallback(
    (l, M) => {
      const i = l.getBoundingClientRect(), b = be.current?.getBoundingClientRect() ?? null, D = l.scrollLeft, I = l.clientWidth > 0 ? l.clientWidth : i.width, C = b && b.width > 0 ? Math.max(0, b.left - i.left + D) : pn, re = b && b.width > 0 ? b.width : l.scrollWidth > C ? l.scrollWidth - C : I > C ? Math.max(
        1,
        (M > 1 ? I * M : I) - C
      ) : 0, Pe = l.scrollWidth > I ? l.scrollWidth - I : M > 1 && I > 0 ? Math.max(0, Math.round(I * M) - I) : 0;
      return {
        scrollRect: i,
        rulerRect: b,
        oldScrollLeft: D,
        viewportWidth: I,
        gutterWidth: C,
        trackWidth: re,
        maxScrollLeft: Pe
      };
    },
    []
  ), nt = r.useCallback(
    (l) => {
      const M = we.current;
      if (!M) return;
      const i = Le.current, b = Ve(M, i.zoom);
      if (b.trackWidth <= 0) return;
      let D;
      if (typeof l == "number" && Number.isFinite(l))
        D = l;
      else {
        const Pe = b.scrollRect.left + b.gutterWidth - b.oldScrollLeft + i.playheadPct / 100 * b.trackWidth, it = b.scrollRect.left + b.gutterWidth, xt = b.scrollRect.left + b.viewportWidth;
        Pe >= it && Pe <= xt ? D = Pe : D = it + Math.max(0, xt - it) / 2;
      }
      const I = D - b.scrollRect.left - b.gutterWidth, re = (b.oldScrollLeft + I) / b.trackWidth * Math.max(1, i.displayTotalFrames);
      Se.current = {
        anchorFrame: re,
        anchorViewportOffset: I,
        gutterWidth: b.gutterWidth
      };
    },
    [Ve]
  ), Je = r.useCallback(
    (l, M) => {
      Se.current || nt(M), _e((i) => {
        const b = typeof l == "function" ? l(i) : l;
        return fe(b);
      });
    },
    [nt, fe]
  );
  r.useLayoutEffect(() => {
    const l = Se.current;
    if (!l) return;
    Se.current = null;
    const M = we.current;
    if (!M) return;
    const i = Ve(M, j);
    if (i.trackWidth <= 0) return;
    const D = l.anchorFrame / Math.max(1, W) * i.trackWidth - l.anchorViewportOffset, I = Math.max(
      0,
      Math.min(i.maxScrollLeft, Math.round(D))
    );
    M.scrollLeft = I;
  }, [j, W, Ve]), r.useEffect(() => {
    const l = we.current;
    if (!l) return;
    const M = (i) => {
      if (!(i.ctrlKey || i.metaKey)) return;
      i.preventDefault();
      const b = i.deltaY < 0, D = b ? 1.2 : 1 / 1.2;
      Je((I) => {
        let C = fe(I * D);
        return b && C <= I && I < Ft ? C = fe(I + Lt) : !b && C >= I && I > $t && (C = fe(I - Lt)), C;
      }, i.clientX);
    };
    return l.addEventListener("wheel", M, { passive: !1 }), () => {
      l.removeEventListener("wheel", M);
    };
  }, [fe, Je]);
  const ot = r.useCallback(
    (l) => {
      const M = l && l > 0 ? l : be.current?.getBoundingClientRect().width || 960, i = Math.max(1, W / Math.max(1, T));
      return Math.max(10, M / i);
    },
    [W, T]
  ), lt = r.useCallback(
    (l) => {
      const M = [];
      for (const i of a)
        for (const b of i.clips) {
          if (l && b.id === l) continue;
          const D = b.timelineStart.value, I = D + kt(b, T);
          M.push(D, I);
        }
      return M;
    },
    [a, T]
  ), at = r.useCallback(
    (l, M) => us({
      rawFrame: l,
      snappingEnabled: ge,
      snapTolerancePx: mn,
      zoomPxPerSec: ot(M?.laneWidthPx),
      fps: T,
      playheadFrame: M?.excludePlayhead ? -1 : n.value,
      clipEdgeFrames: lt(M?.excludeClipId),
      downbeatFrames: et
    }),
    [
      ge,
      ot,
      T,
      n.value,
      lt,
      et
    ]
  ), Ue = r.useCallback(
    (l) => l ? a.find((M) => M.clips.some((i) => i.id === l)) ?? null : null,
    [a]
  ), pe = r.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const i = Ae.get(l.id)?.shortLabel ?? l.name;
      return f(
        t === "zh-CN" ? `「${i}」轨道已锁定，请先解锁后再编辑` : `Track "${i}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Ae, f, t]
  ), u = r.useCallback(() => {
    if (!o) return;
    const l = Ue(o);
    pe(l) || g(o);
  }, [o, Ue, pe, g]), P = r.useCallback(() => {
    if (!o || !U) return;
    const l = Ue(o);
    pe(l) || (U(o), f(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    U,
    Ue,
    pe,
    f,
    t
  ]), bt = r.useCallback(() => {
    const l = Ue(o), M = l && l.kind === "video" ? l : a.find((i) => i.kind === "video") ?? a[0];
    M && (pe(M) || K(M.id));
  }, [o, Ue, a, pe, K]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const l = (M) => {
      if (bn(M.target)) return;
      const i = M.key.toLowerCase();
      if ((M.metaKey || M.ctrlKey) && i === "b") {
        M.preventDefault(), u();
        return;
      }
      if (!(M.metaKey || M.ctrlKey || M.altKey)) {
        if (M.shiftKey && i === "z") {
          M.preventDefault(), _e(1);
          return;
        }
        if (i === "a" || i === "v") {
          M.preventDefault(), ce("select"), Re(null);
          return;
        }
        if (i === "b") {
          M.preventDefault(), ce("blade");
          return;
        }
        if (i === "n") {
          M.preventDefault(), Ne((b) => !b);
          return;
        }
        (M.key === "Delete" || M.key === "Backspace") && o && U && (M.preventDefault(), P());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    u,
    P,
    o,
    U
  ]);
  const Ct = r.useCallback(
    (l, M) => {
      const i = Math.max(1, M.width), b = Math.min(1, Math.max(0, (l - M.left) / i)), D = Math.min(ne, Math.round(b * W)), I = at(D, {
        excludePlayhead: !0,
        laneWidthPx: i
      });
      je(I.guideFrame), v(ht(I.frame, T));
    },
    [ne, W, at, v, T]
  ), Rt = (l) => {
    if (l.button !== 0) return;
    const M = be.current;
    if (!M) return;
    l.preventDefault(), Ee.current?.dispose(), Ee.current = null;
    let i = null;
    const b = () => {
      y.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(y.current), y.current = null), i = null;
    }, D = () => {
      y.current = null, !(i === null || !be.current) && (Ct(i, be.current.getBoundingClientRect()), i = null);
    }, I = Fa({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: A,
      onEndTransaction: () => {
        Ee.current = null, Z?.();
      },
      onMove: (C) => {
        i = C.clientX, typeof requestAnimationFrame == "function" ? y.current === null && (y.current = requestAnimationFrame(D)) : D();
      },
      onCommit: () => {
        const C = i;
        b(), C !== null && be.current && Ct(C, be.current.getBoundingClientRect()), je(null);
      },
      onAbort: () => {
        b(), je(null);
      },
      onCommitError: (C) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", C);
      }
    });
    Ee.current = I;
    try {
      const C = M.getBoundingClientRect();
      Ct(l.clientX, C);
    } catch (C) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", C), I.dispose();
    }
  }, vt = (l, M, i, b) => {
    if (l.button !== 0 || ie === "blade" && M === "move" || (l.stopPropagation(), pe(i))) return;
    Ee.current?.dispose(), Ee.current = null;
    const I = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), C = Math.max(1, I?.width ?? 960), re = b.timelineStart.value, Pe = Math.max(1, kt(b, T)), it = re + Pe, xt = Math.max(0, b.sourceRange.startTime.value), Ot = vn(b, T);
    let gt = 0, de;
    if (i.kind === "video" || i.kind === "subtitle")
      for (const xe of i.clips) {
        if (xe.id === b.id) continue;
        const ae = xe.timelineStart.value, St = ae + kt(xe, T);
        St <= re && St > gt && (gt = St), ae >= it && (de === void 0 || ae < de) && (de = ae);
      }
    S(b.id);
    const He = {
      kind: M,
      clipId: b.id,
      sourceTrackId: i.id,
      sourceTrackKind: i.kind,
      startClientX: l.clientX,
      origStartFrame: re,
      origDurationFrames: Pe,
      origSourceInFrame: xt,
      mediaDurationFrames: Ot,
      minNeighborStartFrame: gt,
      maxNeighborEndFrame: de,
      laneWidthPx: C,
      currentStartFrame: re,
      currentDurationFrames: Pe,
      targetTrackId: i.id,
      targetTrackKind: i.kind,
      deltaFrames: 0
    };
    le(He), ee.current = He;
    const Ie = (xe) => {
      const ae = ee.current;
      if (!ae) return;
      const St = xe.clientX - ae.startClientX, ea = Math.round(St / ae.laneWidthPx * W);
      if (ae.kind === "move") {
        const Mt = Math.max(0, ae.origStartFrame + ea), jt = at(Mt, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        });
        je(jt.guideFrame);
        let ut = ae.targetTrackId, ft = ae.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ss = document.elementsFromPoint(
            xe.clientX,
            xe.clientY
          );
          for (const ns of ss) {
            const xa = ns.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (xa) {
              const ta = a.find((is) => is.id === xa);
              ta && (ut = ta.id, ft = ta.kind);
              break;
            }
          }
        }
        const zt = {
          ...ae,
          currentStartFrame: jt.frame,
          targetTrackId: ut,
          targetTrackKind: ft,
          deltaFrames: jt.frame - ae.origStartFrame
        };
        ee.current = zt, le(zt);
      } else if (ae.kind === "trim-in") {
        const Mt = ae.origStartFrame + ea, jt = at(Mt, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        }), ut = ga({
          edge: "in",
          currentStartFrame: ae.origStartFrame,
          currentEndFrame: ae.origStartFrame + ae.origDurationFrames,
          currentSourceInFrame: ae.origSourceInFrame,
          currentSourceOutFrame: ae.origSourceInFrame + ae.origDurationFrames,
          mediaDurationFrames: ae.mediaDurationFrames,
          requestedFrame: jt.frame,
          fps: T,
          minStartFrame: ae.minNeighborStartFrame
        });
        je(jt.snapped ? ut.clampedFrame : null);
        const ft = {
          ...ae,
          currentStartFrame: ut.nextStartFrame,
          currentDurationFrames: ut.nextEndFrame - ut.nextStartFrame,
          deltaFrames: ut.nextStartFrame - ae.origStartFrame
        };
        ee.current = ft, le(ft);
      } else {
        const Mt = ae.origStartFrame + ae.origDurationFrames, jt = Mt + ea, ut = at(jt, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        }), ft = ga({
          edge: "out",
          currentStartFrame: ae.origStartFrame,
          currentEndFrame: Mt,
          currentSourceInFrame: ae.origSourceInFrame,
          currentSourceOutFrame: ae.origSourceInFrame + ae.origDurationFrames,
          mediaDurationFrames: ae.mediaDurationFrames,
          requestedFrame: ut.frame,
          fps: T,
          maxEndFrame: ae.maxNeighborEndFrame
        });
        je(ut.snapped ? ft.clampedFrame : null);
        const zt = {
          ...ae,
          currentDurationFrames: ft.nextEndFrame - ft.nextStartFrame,
          deltaFrames: ft.nextEndFrame - Mt
        };
        ee.current = zt, le(zt);
      }
    }, dt = Fa({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: A,
      onEndTransaction: () => {
        Ee.current = null, Z?.();
      },
      onMove: Ie,
      onAbort: () => {
        ee.current = null, le(null), je(null);
      },
      onCommit: () => {
        const xe = ee.current;
        if (ee.current = null, le(null), je(null), !!xe)
          if (xe.kind === "move") {
            const ae = a.find(
              (St) => St.id === xe.targetTrackId
            );
            ae && ae.kind !== xe.sourceTrackKind ? f(
              t === "zh-CN" ? `「${Da(xe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${xe.sourceTrackKind} clip onto ${ae.kind} track`
            ) : ae && ae.locked ? pe(ae) : L && (xe.currentStartFrame !== xe.origStartFrame || xe.targetTrackId !== xe.sourceTrackId) && L(
              xe.clipId,
              xe.targetTrackId,
              ht(xe.currentStartFrame, T)
            );
          } else xe.kind === "trim-in" && R ? xe.deltaFrames !== 0 && R(
            xe.clipId,
            "in",
            ht(xe.deltaFrames, T)
          ) : xe.kind === "trim-out" && R && xe.deltaFrames !== 0 && R(
            xe.clipId,
            "out",
            ht(xe.deltaFrames, T)
          );
      },
      onCommitError: (xe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", xe), f(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Ee.current = dt;
  }, wt = (l, M) => {
    const i = M.timelineStart.value, b = Math.max(1, kt(M, T)), D = i + b, C = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let re;
    if (C && C.width > 0) {
      const xt = Math.min(
        1,
        Math.max(0, (l.clientX - C.left) / C.width)
      );
      re = Math.round(xt * W);
    } else
      re = Math.round(i + b / 2);
    const Pe = at(re, {
      excludeClipId: M.id,
      laneWidthPx: C?.width
    }), it = va(T);
    return b >= it * 2 ? Math.min(D - it, Math.max(i + it, Pe.frame)) : Math.min(D - 1, Math.max(i + 1, Pe.frame));
  }, Et = (l, M, i) => {
    if (ie === "blade") {
      if (l.stopPropagation(), pe(M)) return;
      const b = i.timelineStart.value, D = Math.max(1, kt(i, T)), I = b + D, C = va(T), re = Fe && Fe.clipId === i.id ? Fe.frame : wt(l, i);
      if (D < C * 2 || re - b < C || I - re < C) {
        f(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${C} 帧` : `Cannot split: both resulting segments must be at least ${C} frames`
        ), Re(null);
        return;
      }
      E ? E(i.id, re) : (v(ht(re, T)), g(i.id)), Re(null);
      return;
    }
    S(i.id);
  }, m = (l, M, i) => {
    if (!O) return;
    const b = l.kind === "audio" ? "audio" : "video", D = M ? a.find((C) => C.id === M) : (() => {
      const C = a.filter((Pe) => Pe.kind === b);
      return C.find((Pe) => !Pe.locked) ?? C[0];
    })();
    if (!D) return;
    if (D.kind !== b) {
      f(
        t === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Da(D.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (pe(D)) return;
    O(D.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: i ?? n.value,
      durationFrames: Math.min(l.durationFrames, Math.round(T * 4)),
      mode: "insert"
    });
    const I = Ae.get(D.id);
    f(
      t === "zh-CN" ? `已将素材插入到 ${I?.shortLabel ?? D.name}` : `Inserted media onto ${I?.shortLabel ?? D.name}`
    );
  }, N = (l, M) => {
    l.preventDefault();
    const i = l.dataTransfer?.getData("application/x-ovs-media");
    if (i)
      try {
        const b = JSON.parse(i), D = l.currentTarget.getBoundingClientRect(), I = D.width > 0 ? Math.min(1, Math.max(0, (l.clientX - D.left) / D.width)) : 0, C = Math.round(I * W);
        m(b, M.id, C);
      } catch {
      }
  }, z = r.useCallback(() => {
    const l = se.current;
    if (!l || !w) {
      se.current = null, he(null);
      return;
    }
    const M = l.text.trim();
    if (!M) {
      se.current = null, he(null);
      return;
    }
    const i = Math.max(0, Math.round(l.startFrame)), b = Math.max(i + 1, Math.round(l.endFrame));
    se.current = null, he(null), w(l.trackId, l.clipId, {
      id: l.cueId,
      range: fa(
        ht(i, T),
        ht(b - i, T)
      ),
      text: M
    });
  }, [w, T]), me = r.useCallback(() => {
    se.current = null, he(null);
  }, []), ct = (l) => {
    if (pe(l) || !w) return;
    const M = l.clips[0];
    if (!M) return;
    const i = Math.max(0, n.value), b = Math.max(12, Math.round(T * 2)), D = `cue_custom_${Date.now().toString(36).slice(-5)}`, I = {
      id: D,
      range: fa(
        ht(i, T),
        ht(b, T)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    w(l.id, M.id, I), oe.current.open();
    const C = {
      trackId: l.id,
      clipId: M.id,
      cueId: D,
      text: I.text,
      startFrame: i,
      endFrame: i + b
    };
    se.current = C, he(C);
  }, Pt = d.filter(
    (l) => es(l, st)
  ), At = c.slice(-3).reverse(), Wt = At.length > 0 ? At.map((l) => ({
    id: l.id,
    name: Tt[l.role].displayNameZh,
    color: Tt[l.role].colorHex,
    text: l.summaryZh
  })) : Pt.map((l) => ({
    id: l.botId,
    name: l.displayNameZh,
    color: l.colorHex,
    text: l.actionBubbleZh
  })), yt = (l) => Pt.find((M) => M.targetAnchor === l) ?? null, Qt = (l) => {
    const M = Gs(l.id, 36), i = M.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${i} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: M.map((b, D) => {
          const I = Math.max(2, b * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: D * 4 + 0.5,
              y: (14 - I) / 2,
              width: 2.5,
              height: I,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            D
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${ie === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ie,
      "data-snapping-enabled": ge ? "true" : "false",
      "data-track-density": ze,
      style: {
        "--aio-track-row-height": `${Ja[ze]}px`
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
              qe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: qe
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
                  className: `aio-tool-btn ${ie === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ie === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ce("select"), Re(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ie === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ie === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ce("blade"),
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
                onClick: () => Ne((l) => !l),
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
                disabled: De || !o || !U,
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
                disabled: !h || !_,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => _?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !k || !Q,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Q?.(),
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
                onClick: () => Ge((l) => !l),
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
                max: ne,
                step: 1,
                value: n.value,
                onChange: (l) => v(ht(Number(l.target.value), T))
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
                    className: `aio-density-btn ${ze === l.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${l.id}`,
                    "aria-pressed": ze === l.id,
                    title: `${t === "zh-CN" ? l.zh : l.en} (${l.px}px)`,
                    onClick: () => Xe(l.id),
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
                  onClick: () => Je((l) => Ta(l, "out")),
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
                  onChange: (l) => Je(Number(l.target.value))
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
                  onClick: () => Je((l) => Ta(l, "in")),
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
                  onClick: () => _e(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${q ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": q,
                title: q ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => te?.(),
                children: q ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ye && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Me.map((l) => {
            const M = Dt(l.label), i = (l.durationFrames / Math.max(1, T)).toFixed(1);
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
                      onClick: () => m(l),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              l.mediaAssetId
            );
          }) })
        ] }),
        De && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: we, children: /* @__PURE__ */ e.jsxs(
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
                      disabled: !Y,
                      onClick: () => Y?.(),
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
                    "aria-valuemax": ne,
                    "aria-valuenow": n.value,
                    tabIndex: 0,
                    onPointerDown: Rt,
                    children: [
                      $e.map((l) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${l.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${l.pct}%` },
                          children: l.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: l.label })
                        },
                        l.frame
                      )),
                      Te !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Te / Math.max(1, W) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${tt}%` },
                          title: Gt(n)
                        }
                      )
                    ]
                  }
                )
              ] }),
              a.map((l) => {
                const M = Ae.get(l.id), i = M?.anchor ?? `track:${l.id}`, b = M?.shortLabel ?? l.name, D = yt(i), I = X !== null && X.kind === "move" && X.targetTrackId === l.id && X.sourceTrackId !== l.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${I ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": i,
                    style: D ? {
                      boxShadow: `inset 0 0 0 1.5px ${D.colorHex}`,
                      background: `${D.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: b }),
                          D && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${i}`,
                              style: { background: D.colorHex },
                              children: D.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          l.kind === "subtitle" && w && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => ct(l),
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
                              onClick: () => $(l.id),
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
                              onClick: () => F(l.id),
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
                          onDragOver: (C) => C.preventDefault(),
                          onDrop: (C) => N(C, l),
                          onMouseLeave: () => {
                            Fe?.trackId === l.id && Re(null);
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
                                `${l.id}-${C.id}`
                              );
                            }),
                            Te !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Te / Math.max(1, W) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Fe && Fe.trackId === l.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Fe.frame / Math.max(1, W) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${tt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            l.kind === "subtitle" ? l.clips.flatMap(
                              (C) => C.subtitleCues.map((re) => {
                                const Pe = re.range.startTime.value, it = Math.max(1, re.range.duration.value), xt = Pe / Math.max(1, W) * 100, Ot = Math.max(
                                  8,
                                  it / Math.max(1, W) * 100
                                ), gt = ue !== null && ue.cueId === re.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${gt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${re.id}`,
                                    style: {
                                      left: `${xt}%`,
                                      width: `${Ot}%`,
                                      opacity: l.muted ? 0.45 : 1
                                    },
                                    onClick: () => S(C.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), pe(l)) return;
                                      oe.current.open();
                                      const He = {
                                        trackId: l.id,
                                        clipId: C.id,
                                        cueId: re.id,
                                        text: re.text,
                                        startFrame: Pe,
                                        endFrame: Pe + it
                                      };
                                      se.current = He, he(He);
                                    },
                                    children: gt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (de) => de.stopPropagation(),
                                        onPointerDown: (de) => de.stopPropagation(),
                                        onBlur: (de) => {
                                          const He = de.relatedTarget, Ie = !!(He && de.currentTarget.contains(He));
                                          oe.current.handleBlur(
                                            Ie,
                                            z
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
                                              value: ue.text,
                                              onChange: (de) => {
                                                const He = de.target.value;
                                                he((Ie) => {
                                                  const dt = Ie ? { ...Ie, text: He } : null;
                                                  return se.current = dt, dt;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), oe.current.handleKeyDown(
                                                  de.key,
                                                  z,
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
                                              value: ue.startFrame,
                                              onChange: (de) => {
                                                const He = Number(de.target.value);
                                                he((Ie) => {
                                                  const dt = Ie ? { ...Ie, startFrame: He } : null;
                                                  return se.current = dt, dt;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), oe.current.handleKeyDown(
                                                  de.key,
                                                  z,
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
                                              value: ue.endFrame,
                                              onChange: (de) => {
                                                const He = Number(de.target.value);
                                                he((Ie) => {
                                                  const dt = Ie ? { ...Ie, endFrame: He } : null;
                                                  return se.current = dt, dt;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), oe.current.handleKeyDown(
                                                  de.key,
                                                  z,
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
                                                oe.current.handleExplicitSave(
                                                  z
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
                            ) : l.clips.map((C) => {
                              const re = X?.clipId === C.id, Pe = re ? X.currentStartFrame : C.timelineStart.value, it = re ? X.currentDurationFrames : Math.max(1, kt(C, T)), xt = Pe / Math.max(1, W) * 100, Ot = Math.max(
                                4,
                                it / Math.max(1, W) * 100
                              ), gt = C.id === o, de = `clip:${C.id}`, He = yt(de);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": gt,
                                  "data-testid": `timeline-clip-${C.id}`,
                                  "data-clip-start-frame": Pe,
                                  "data-clip-duration-frames": it,
                                  "data-ovs-target": de,
                                  className: `timeline-clip ${fn(l.kind)} ${gt ? "clip-selected" : ""} ${re ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${xt}%`,
                                    width: `${Ot}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...He ? {
                                      borderColor: He.colorHex,
                                      boxShadow: `0 0 0 1.5px ${He.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Ie) => vt(Ie, "move", l, C),
                                  onMouseMove: (Ie) => {
                                    if (ie !== "blade" || l.locked) return;
                                    const dt = wt(Ie, C);
                                    Re({
                                      trackId: l.id,
                                      clipId: C.id,
                                      frame: dt
                                    });
                                  },
                                  onClick: (Ie) => Et(Ie, l, C),
                                  onKeyDown: (Ie) => {
                                    (Ie.key === "Enter" || Ie.key === " ") && (Ie.preventDefault(), S(C.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${C.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Ie) => vt(Ie, "trim-in", l, C)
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
                                    l.kind === "audio" && Qt(C),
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
                                        children: gn(X.deltaFrames, T)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${C.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Ie) => vt(Ie, "trim-out", l, C)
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
const Nn = {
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
function yn(t, s) {
  return s ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function ts({
  locale: t,
  card: s,
  activePlan: a,
  conflictSession: n,
  autoApprovePolicy: o,
  conflictAuditLog: d,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: h,
  onSelectOption: k,
  onFreeformReply: x,
  onToggleSplitComparePatch: p,
  onToggleAutoApprovePolicy: S,
  onRollbackConflictAudit: v
}) {
  const [g, E] = r.useState(""), [L, R] = r.useState({}), U = Nn[s.triggerKind], K = o ?? ms, B = [...s.options].sort((w, _) => w.recommended && !_.recommended ? -1 : !w.recommended && _.recommended ? 1 : 0), J = a ? Math.round(
    a.steps.reduce((w, _) => {
      const Q = L[_.stepId], A = Q?.enabledByUser ?? _.enabledByUser, Z = !!Q?.downgradeToLocal;
      return !A || Z || _.routeTier !== "external_paid_hero" ? w : w + _.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (w) => {
    w.preventDefault();
    const _ = g.trim();
    _ && (x(s, _), E(""));
  }, F = n?.candidates[0] ?? null, H = Dt(s.pausedNodeId), Y = new Set(c), O = (d ?? []).filter(
    (w) => !Y.has(w.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${U.toneClass}`,
      "data-testid": `needs-me-card-${s.triggerKind}`,
      "data-decision-id": s.decisionId,
      "data-paused-node": s.pausedNodeId,
      "data-orca-needs-you-sync": s.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": U.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? U.badgeZh : U.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${H}` : `Paused: ${H}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: s.contextSummaryZh }),
        s.triggerKind === "pre_generation_cost_approval" && a && /* @__PURE__ */ e.jsxs(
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
                    (J ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((w) => {
                const _ = L[w.stepId], Q = _?.enabledByUser ?? w.enabledByUser, A = !!_?.downgradeToLocal, Z = yn(w, A);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": A ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Q,
                            onChange: (G) => R((V) => ({
                              ...V,
                              [w.stepId]: {
                                ...V[w.stepId],
                                enabledByUser: G.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${Z.cls}`, children: Z.label }),
                        w.routeTier === "external_paid_hero" && !A && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => R((G) => ({
                              ...G,
                              [w.stepId]: {
                                ...G[w.stepId],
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
        s.triggerKind === "multi_bot_conflict_decision" && n && /* @__PURE__ */ e.jsxs(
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
              F && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    F.score.weightedTotal,
                    " 分"
                  ] }),
                  p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === F.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => p(
                        F.candidateId,
                        F.patchPayload
                      ),
                      children: h === F.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: F.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: F.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: F.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: F.score.narrativeIntegrityScore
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((w, _) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      _ + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((Q) => Dt(Q)).join(" + "),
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
                        checked: K.mode === "authorized_bot_auto",
                        onChange: (w) => S(w.target.checked)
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
              O.length > 0 && v && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: O.slice(-2).map((w, _) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  _ + 1,
                  " · ",
                  w.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${w.auditId}`,
                    onClick: () => v(w.auditId),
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
            onClick: () => k(s, w, L),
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
              value: g,
              onChange: (w) => E(w.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const jn = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], kn = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Cn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ra(t) {
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function wn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function ii({
  locale: t,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: n,
  takeProposals: o,
  activeComparePatchId: d,
  activeCompareCandidateId: c = null,
  guardrailMessage: h,
  permissionMode: k = "ask_before_generating",
  budgetGuard: x = Va,
  costLedger: p = [],
  activeExecutionPlan: S = null,
  pendingNeedsMeCards: v = [],
  conflictSessions: g = [],
  autoApprovePolicy: E,
  conflictAuditLog: L = [],
  rolledBackAuditIds: R = [],
  initialCostLedgerOpen: U = !1,
  roomTitle: K = null,
  roomMode: B = "local_builtin_studio",
  orcaConnected: J = !1,
  discoveredBots: $,
  defaultResponderBotId: F = "director-bot",
  roomMessages: H = [],
  harnessManifest: Y,
  continueInOrcaNote: O = null,
  queuedFollowUps: w = [],
  initialTeamMenuOpen: _ = !1,
  initialMoreMenuOpen: Q = !1,
  initialMembersPopoverOpen: A = !1,
  onSetDefaultResponderBotId: Z,
  onOpenManageBotsDrawer: G,
  onOpenImportOrcaGroupWizard: V,
  onOpenCreateTeamTemplateWizard: q,
  onContinueInOrca: te,
  onSendRoomMessage: ie,
  onInterruptTurn: ce,
  onQueueFollowUp: ge,
  onRunFourBotDemo: Ne,
  onSendInstruction: j,
  onAcceptPatch: _e,
  onRetryPatch: Ce,
  onRejectPatch: Ke,
  onToggleComparePatch: ze,
  onPromoteTakeProposal: Xe,
  onChangePermissionMode: fe,
  onUpdateBudgetCap: Ye,
  onSelectNeedsMeOption: Ge,
  onFreeformNeedsMeReply: Fe,
  onToggleSplitCompareCandidate: Re,
  onToggleAutoApprovePolicy: Te,
  onRollbackConflictAudit: je,
  shotRoutingPreview: X = null,
  onOpenModelSettings: le
}) {
  const [ue, he] = r.useState(""), [qe, ve] = r.useState(_), [ke, ye] = r.useState(Q), [be, we] = r.useState(
    A
  ), [Se, Le] = r.useState(U), [Be, y] = r.useState([]), [ee, se] = r.useState(!1), [oe, Ee] = r.useState(""), [Qe, st] = r.useState(!1), [f, T] = r.useState(!1), [ne, W] = r.useState(!1), [We, De] = r.useState({}), Ae = r.useRef(null), Oe = r.useRef(null), et = r.useRef(null), Me = r.useRef(null), $e = Wa(p), tt = $ && $.length > 0 ? $ : ps(F), Ve = B === "orca_linked_group" ? tt.filter(
    (i) => i.origin === "orca_real_bot" && (i.linkState === "linked_ready" || i.linkState === "needs_mcp_setup")
  ) : tt.filter((i) => i.origin === "builtin_local_perspective"), nt = Ve.filter(
    (i) => i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused
  ).length, Je = nt > 0 ? "orca_linked_group" : "local_builtin_studio", ot = Ve.find((i) => i.botId === F) ?? Ve[0] ?? null, lt = Y ?? hs({
    roomMode: Je,
    orcaConnected: J,
    linkedBotCount: nt
  }), at = [...H].reverse().find(
    (i) => i.turnTrace && (i.turnTrace.state === "working" || i.turnTrace.state === "thinking" || i.turnTrace.state === "queued")
  ), Ue = () => {
    ve(!1), ye(!1), we(!1);
  }, pe = () => {
    se(!1), W(!1), st(!1), T(!1), Le(!1);
  }, u = qe || ke || be || ee || ne || Qe || f || Se;
  r.useEffect(() => {
    if (!u) return;
    const i = (D) => {
      D.key === "Escape" && (Ue(), pe());
    }, b = (D) => {
      const I = D.target;
      if (I instanceof Node) {
        if (!Ae.current?.contains(I)) {
          Ue(), pe();
          return;
        }
        Oe.current?.contains(I) || Ue(), et.current?.contains(I) || pe();
      }
    };
    return document.addEventListener("keydown", i), document.addEventListener("mousedown", b), () => {
      document.removeEventListener("keydown", i), document.removeEventListener("mousedown", b);
    };
  }, [u]);
  const P = (i) => {
    i && (i.style.height = "auto", i.style.height = `${Math.min(120, Math.max(40, i.scrollHeight))}px`);
  }, bt = (i) => {
    he(i), i.startsWith("/") ? (st(!0), W(!1), T(!1), Le(!1)) : st(!1), /(?:^|\s)@[^\s"]*$/.test(i) ? (W(!0), T(!1), Le(!1)) : W(!1);
  }, Ct = (i) => {
    const b = i.trim().replace(/^["']|["']$/g, "");
    if (!b) return;
    const D = b.split(/[/\\]/).pop() ?? b, I = {
      attachmentId: `att_${Date.now()}_${Be.length + 1}`,
      kind: Ra(D),
      filePath: b,
      displayName: D
    };
    y(
      (C) => C.some((re) => re.filePath === b) ? C : [...C, I]
    ), Ee(""), se(!1);
  }, Rt = (i) => {
    i.preventDefault();
    const b = Array.from(i.dataTransfer?.files ?? []);
    if (b.length === 0) return;
    const D = b.map((I, C) => ({
      attachmentId: `att_drop_${Date.now()}_${C}`,
      kind: Ra(I.name),
      filePath: I.path || `/dropped/${I.name}`,
      displayName: I.name,
      ...I.type ? { mimeType: I.type } : {},
      ...Number.isFinite(I.size) ? { sizeBytes: I.size } : {}
    }));
    y((I) => [...I, ...D]);
  }, vt = (i = !1) => {
    const b = ue.trim();
    if (!(!b && Be.length === 0)) {
      if (i && ge) {
        ge(b), he(""), Me.current && (Me.current.style.height = "auto");
        return;
      }
      ie ? ie({
        content: b,
        ...Be.length > 0 ? { attachments: Be } : {}
      }) : j(b), he(""), y([]), pe(), Me.current && (Me.current.style.height = "auto");
    }
  }, wt = (i) => {
    i.preventDefault(), vt(!1);
  }, Et = (i) => {
    i.key === "Enter" && !i.shiftKey && !i.nativeEvent.isComposing && (i.preventDefault(), vt(!!at));
  }, m = (i) => {
    const b = i.displayName.replace(/\s+/g, ""), D = ue.replace(
      /(?:^|\s)@[^\s"]*$/,
      (I) => I.startsWith(" ") ? ` @${b} ` : `@${b} `
    );
    he(
      D === ue ? `${ue}@${b} ` : D
    ), W(!1);
  }, N = (i) => {
    De((b) => ({
      ...b,
      [i]: !b[i]
    }));
  }, z = () => {
    fe?.(k === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, me = ot ? ot.displayName : "分镜导演", ct = lt.mcpServers[0], Pt = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), At = Je === "orca_linked_group" ? `${nt} 位真实 Bot 已连接 · 默认负责人：${me}` : `本地协作模式 · 默认负责人：${me}（连接 Orca 后可切换真实团队）`, Wt = new Set(R), yt = [...L].reverse().find((i) => !Wt.has(i.auditId)), Qt = n.length > 0 || o.length > 0, l = H.length > 0 || v.length > 0 || !!(X && X.length > 0) || !!(yt && je), M = `$${$e.toFixed(2)}/$${wn(
    x.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: Ae,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Je,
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
                    className: `aio-status-dot ${Je === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Je === "orca_linked_group" ? "green" : "muted",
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
                      Ue(), we(i);
                    },
                    children: [
                      Ve.length,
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
                    className: `ovs-header-icon-btn ${qe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": qe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const i = !qe;
                      Ue(), ve(i);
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
                      Ue(), ye(i);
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
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Je === "orca_linked_group" ? `${nt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ve.map((i) => {
                      const b = i.botId === ot?.botId, D = i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused, I = D ? "dot-ok" : i.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${b ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${i.botId}`,
                          "data-origin": i.origin,
                          "data-link-state": i.linkState,
                          "data-default-lead": String(b),
                          "data-online-dot": D ? "green" : "muted",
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
                                  Z?.(i.botId), we(!1);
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
              qe && /* @__PURE__ */ e.jsxs(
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
                          ve(!1), V?.();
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
                          ve(!1), q?.();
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
                          ve(!1), G?.();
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
                          ve(!1), te?.();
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
                        disabled: s,
                        onClick: () => {
                          ye(!1), Ne("brand-15s-flagship");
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
                          ye(!1), Ne("tech-unboxing-15s");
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
                          ye(!1), Ne("mood-color-demo");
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
                          ye(!1), pe(), Le((i) => !i);
                        },
                        children: [
                          "费用账本（",
                          M,
                          "）"
                        ]
                      }
                    ),
                    le && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          ye(!1), le();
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
            onClick: Ue,
            children: [
              O && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: O
                }
              ),
              a && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: a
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: jn.map((i) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ie ? ie({ content: i }) : j(i);
                    },
                    children: i
                  },
                  i
                )) })
              ] }),
              H.map((i) => {
                const b = i.turnTrace, D = !!We[i.messageId];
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
                            children: kn[b.state]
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
                            "aria-expanded": D,
                            onClick: () => N(i.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                b.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: D ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        D && /* @__PURE__ */ e.jsx(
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
                          onClick: () => ce?.(i.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  i.messageId
                );
              }),
              X && X.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        X.reduce((i, b) => i + b.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: X.map((i, b) => {
                      const D = i.chosenChannel === "local_motion_graphic_ae";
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
                                className: D ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: D ? "本地动效 / AE · $0.00" : `${i.selectedModelIds.map((I) => Dt(I)).join(" + ")} · $${i.estimatedCostUsd.toFixed(2)}`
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
                const b = i.conflictId ? g.find(
                  (I) => I.conflictId === i.conflictId
                ) ?? null : null, D = (i.planId && S?.planId === i.planId, S);
                return /* @__PURE__ */ e.jsx(
                  ts,
                  {
                    locale: t,
                    card: i,
                    activePlan: D,
                    conflictSession: b,
                    autoApprovePolicy: E,
                    conflictAuditLog: L,
                    rolledBackAuditIds: R,
                    activeCompareCandidateId: c,
                    onSelectOption: (I, C, re) => Ge?.(I, C, re),
                    onFreeformReply: (I, C) => Fe?.(I, C),
                    onToggleSplitComparePatch: Re,
                    onToggleAutoApprovePolicy: Te,
                    onRollbackConflictAudit: je
                  },
                  i.decisionId
                );
              }) }),
              yt && je && /* @__PURE__ */ e.jsxs(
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
                        onClick: () => je(yt.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              l && Qt && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + o.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((i) => {
                    const b = Cn(i.authorBotId), D = d === i.patchId;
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
                                onClick: () => _e(i.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${D ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${i.patchId}`,
                                onClick: () => ze(i.patchId),
                                children: D ? "退出对比" : "分屏对比"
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
                                onClick: () => Ke(i.patchId),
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
            ref: et,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: wt,
            onDragOver: (i) => i.preventDefault(),
            onDrop: Rt,
            children: [
              Se && /* @__PURE__ */ e.jsxs(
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
                    Ye && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((i) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${x.runCostCapUsd === i.run ? "aio-btn-active" : ""}`,
                          onClick: () => Ye(i.run, i.proj),
                          children: i.label
                        },
                        i.label
                      )),
                      le && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: le,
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
              ee && /* @__PURE__ */ e.jsxs(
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
                        value: oe,
                        onChange: (i) => Ee(i.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => Ct(oe),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              ne && /* @__PURE__ */ e.jsx(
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
              Qe && /* @__PURE__ */ e.jsx(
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
                        he(`${i.command} `), st(!1);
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
              f && /* @__PURE__ */ e.jsx(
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
                        he(i.triggerPromptZh), T(!1);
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
                              onClick: () => y(
                                (b) => b.filter(
                                  (D) => D.attachmentId !== i.attachmentId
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
                    ref: Me,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${me}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ue,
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
                            className: `ovs-composer-icon-btn ${ee ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const i = !ee;
                              pe(), se(i);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${ne ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const i = !ne;
                              pe(), W(i);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Qe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const i = !Qe;
                              pe(), st(i);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${f ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const i = !f;
                              pe(), T(i);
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
                            className: `ovs-composer-pill-btn ${k === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": k,
                            "aria-pressed": k === "generate_without_asking",
                            title: k === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: z,
                            children: k === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Se ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Se,
                            title: `点击展开费用账本（单次上限 $${x.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const i = !Se;
                              pe(), Le(i);
                            },
                            children: M
                          }
                        ),
                        at ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ce?.(at.messageId),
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
const ha = 0.25, ba = 4, la = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Pa = [0.5, 1, 1.5, 2, 3], mt = 480, pt = 270;
function Aa(t) {
  if (!Number.isFinite(t)) return 1;
  const s = Math.max(ha, Math.min(ba, t));
  return Math.round(s * 100) / 100;
}
function Oa(t, s) {
  if (s === "in")
    return la.find((n) => n > t + 1e-4) ?? ba;
  for (let a = la.length - 1; a >= 0; a -= 1) {
    const n = la[a];
    if (n < t - 1e-4)
      return n;
  }
  return ha;
}
function Sn(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function da(t, s) {
  const a = qt(t.rate), n = qt(s);
  return a.num === n.num && a.den === n.den ? t.value : Ha(t, s, "nearest").value;
}
function Mn(t, s, a) {
  const n = Number.isFinite(a) && a > 0 ? a : 24, o = Math.max(0, da(s, n)), d = t.filter((x) => x.kind === "subtitle");
  if (d.length === 0) return [];
  const c = d.some((x) => x.solo), h = d.filter(
    (x) => !x.muted && (!c || x.solo)
  ), k = [];
  for (const x of h)
    for (const p of x.clips)
      if (p.enabled)
        for (const S of p.subtitleCues) {
          if (!S.text || S.text.trim().length === 0) continue;
          const v = Math.max(0, da(S.range.startTime, n)), g = Math.max(1, da(S.range.duration, n)), E = v + g;
          v <= o && o < E && k.push(S);
        }
  return k;
}
function In(t, s, a) {
  const n = Math.max(0, Ze(a));
  let o = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || g.muted)) {
      for (const E of g.clips) {
        if (!E.enabled) continue;
        const L = Ze(E.timelineStart), R = L + Math.max(0.04, Ze(E.sourceRange.duration));
        if (n >= L - 1e-4 && n <= R + 1e-4) {
          if (E.transitionIn || E.transitionOut) {
            o = E;
            break;
          }
          o || (o = E);
        }
      }
      if (o && (o.transitionIn || o.transitionOut))
        break;
    }
  if (o || (o = s), !o || !o.transitionIn && !o.transitionOut)
    return null;
  const d = Ze(o.timelineStart), c = Math.max(0.04, Ze(o.sourceRange.duration)), h = d + c;
  if (n < d - 1e-4 || n > h + 1e-4)
    return null;
  const k = t.tracks.find(
    (g) => g.clips.some((E) => E.id === o.id)
  ), x = k ? [...k.clips].sort(
    (g, E) => Ze(g.timelineStart) - Ze(E.timelineStart)
  ) : [], p = x.findIndex((g) => g.id === o.id), S = p > 0 ? x[p - 1] ?? null : null, v = p >= 0 && p < x.length - 1 ? x[p + 1] ?? null : null;
  if (o.transitionIn) {
    const g = o.transitionIn, E = Math.max(0.04, Math.min(g.durationSec, c * 0.5)), L = n - d;
    if (L >= -1e-4 && L <= E + 1e-4) {
      const R = Math.max(0.02, Math.min(0.98, L / E)), U = Na(g.presetId);
      return {
        edge: "in",
        clipId: o.id,
        transition: g,
        progress: R,
        displayNameZh: U.displayNameZh,
        displayNameEn: U.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: R,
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
    const g = o.transitionOut, E = Math.max(0.04, Math.min(g.durationSec, c * 0.5)), L = h - E;
    if (n >= L - 1e-4 && n <= h + 1e-4) {
      const R = Math.max(0.02, Math.min(0.98, (n - L) / E)), U = Na(g.presetId);
      return {
        edge: "out",
        clipId: o.id,
        transition: g,
        progress: R,
        displayNameZh: U.displayNameZh,
        displayNameEn: U.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: R,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: o.id,
          toSeed: v?.id,
          fadeToBlack: v === null
        }
      };
    }
  }
  return null;
}
function za(t) {
  const s = t?.metadata?.commercialMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const a = s, n = Ds.safeParse(a.templateId);
  if (!n.success) return null;
  const o = Ua(n.data), d = Rs.safeParse({
    ...o.defaultParams,
    ...typeof a.params == "object" && a.params !== null ? a.params : {}
  });
  return {
    templateId: n.data,
    nameZh: o.nameZh,
    nameEn: o.nameEn,
    params: d.success ? d.data : o.defaultParams
  };
}
function _n(t, s, a, n) {
  const o = Math.max(0, Ze(a));
  let d = null, c = null;
  for (const x of t.tracks)
    if (!(x.kind !== "video" || x.muted)) {
      for (const p of x.clips) {
        if (!p.enabled) continue;
        const S = Ze(p.timelineStart), v = Math.max(0.04, Ze(p.sourceRange.duration)), g = S + v;
        if (o >= S - 1e-4 && o <= g + 1e-4) {
          const E = za(p);
          if (E) {
            d = p, c = E;
            break;
          }
        }
      }
      if (d && c)
        break;
    }
  if (d && c) {
    const x = Ze(d.timelineStart), p = Math.max(0, o - x), S = Math.min(c.params.durationSec, p);
    return {
      ...c,
      clipId: d.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: S
    };
  }
  if (n)
    return null;
  const h = za(s);
  if (!s || !h)
    return null;
  const k = Math.min(
    h.params.durationSec,
    Math.max(0.35, h.params.durationSec * 0.35)
  );
  return {
    ...h,
    clipId: s.id,
    mode: "audition",
    localTimeSec: k
  };
}
function La(t) {
  const s = t?.metadata?.programmaticMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const a = s, n = xs.safeParse(a.templateId);
  if (!n.success) return null;
  const o = Za(n.data), d = fs.safeParse({
    ...o.defaultParams,
    ...typeof a.params == "object" && a.params !== null ? a.params : {}
  });
  return {
    templateId: n.data,
    titleZh: o.title,
    titleEn: o.titleEn,
    params: d.success ? d.data : o.defaultParams
  };
}
function Tn(t, s, a, n) {
  const o = Math.max(0, Ze(a));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const h of c.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const k = Ze(h.timelineStart), x = Math.max(0.04, Ze(h.sourceRange.duration));
        if (o >= k - 1e-4 && o <= k + x + 1e-4) {
          const p = Yt(h.mathExplainer.templateId);
          return {
            clipId: h.id,
            scene: h.mathExplainer,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              h.mathExplainer.durationSec,
              Math.max(0, o - k)
            )
          };
        }
      }
  if (n || !s?.mathExplainer) return null;
  const d = Yt(s.mathExplainer.templateId);
  return {
    clipId: s.id,
    scene: s.mathExplainer,
    titleZh: d.title,
    titleEn: d.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      s.mathExplainer.durationSec,
      Math.max(0.45, s.mathExplainer.durationSec * 0.45)
    )
  };
}
function En(t, s, a, n) {
  const o = Math.max(0, Ze(a));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const h of c.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const k = Ze(h.timelineStart), x = Math.max(0.04, Ze(h.sourceRange.duration));
        if (o >= k - 1e-4 && o <= k + x + 1e-4) {
          const p = Xt(h.motion3D.presetId);
          return {
            clipId: h.id,
            scene: h.motion3D,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(h.motion3D.durationSec, Math.max(0, o - k))
          };
        }
      }
  if (n || !s?.motion3D) return null;
  const d = Xt(s.motion3D.presetId);
  return {
    clipId: s.id,
    scene: s.motion3D,
    titleZh: d.title,
    titleEn: d.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      s.motion3D.durationSec,
      Math.max(0.4, s.motion3D.durationSec * 0.4)
    )
  };
}
function $n(t, s, a, n) {
  const o = Math.max(0, Ze(a));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const h of c.clips) {
        if (!h.enabled) continue;
        const k = Ze(h.timelineStart), x = Math.max(0.04, Ze(h.sourceRange.duration));
        if (o >= k - 1e-4 && o <= k + x + 1e-4) {
          const p = La(h);
          if (p)
            return {
              clipId: h.id,
              ...p,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(p.params.durationSec, Math.max(0, o - k))
            };
        }
      }
  if (n) return null;
  const d = La(s);
  return !s || !d ? null : {
    clipId: s.id,
    ...d,
    mode: "audition",
    localTimeSec: Math.min(
      d.params.durationSec,
      Math.max(0.45, d.params.durationSec * 0.45)
    )
  };
}
function oi({
  locale: t,
  project: s,
  activeClip: a,
  activeGraph: n,
  luts: o,
  playhead: d,
  isPlaying: c,
  canUndo: h,
  canRedo: k,
  cursorsHidden: x,
  splitCompareOpen: p,
  splitPositionPct: S,
  comparePatch: v,
  isExpanded: g = !1,
  onToggleExpand: E,
  onTogglePlay: L,
  onUndo: R,
  onRedo: U,
  onToggleCursorsHidden: K,
  onToggleSplitCompare: B,
  onChangeSplitPosition: J
}) {
  const [$, F] = r.useState("16:9"), [H, Y] = r.useState(!1), [O, w] = r.useState("fit"), [_, Q] = r.useState(1), [A, Z] = r.useState({
    x: 0,
    y: 0
  }), [G, V] = r.useState(!1), [q, te] = r.useState({ width: 0, height: 0 }), ie = r.useRef(null), ce = r.useRef(null), ge = r.useRef(null), Ne = r.useRef(null), j = r.useRef(null), _e = r.useRef(null), Ce = r.useRef(null), Ke = r.useRef(null), ze = r.useRef(null), Xe = r.useRef(null), [fe, Ye] = r.useState(!1);
  r.useEffect(() => {
    const f = ie.current;
    if (!f) return;
    (() => {
      const W = f.getBoundingClientRect();
      if (W.width > 0 && W.height > 0) {
        const We = Math.floor(W.width), De = Math.floor(W.height);
        te(
          (Ae) => Ae.width === We && Ae.height === De ? Ae : { width: We, height: De }
        );
      }
    })();
    let ne = null;
    return typeof ResizeObserver < "u" && (ne = new ResizeObserver((W) => {
      const We = W[0];
      if (!We) return;
      const De = Math.floor(We.contentRect.width), Ae = Math.floor(We.contentRect.height);
      De > 0 && Ae > 0 && te(
        (Oe) => Oe.width === De && Oe.height === Ae ? Oe : { width: De, height: Ae }
      );
    }), ne.observe(f)), () => {
      ne?.disconnect();
    };
  }, []);
  const Ge = r.useMemo(() => {
    if (q.width <= 0 || q.height <= 0) return null;
    const f = Sn($), T = Math.max(1, q.width - 4), ne = Math.max(1, q.height - 4), W = Math.max(1, Math.floor(Math.min(T, ne * f))), We = Math.max(1, Math.floor(W / f));
    return { width: W, height: We };
  }, [q.width, q.height, $]), Fe = O === "fit" ? 1 : _, Re = O === "custom" && _ > 1, Te = r.useMemo(() => {
    if (!Re) return { maxX: 0, maxY: 0 };
    const f = Ge?.width ?? mt, T = Ge?.height ?? pt, ne = q.width > 0 ? q.width : f, W = q.height > 0 ? q.height : T;
    return {
      maxX: Math.max(0, Math.round((f * _ - ne) / 2)),
      maxY: Math.max(0, Math.round((T * _ - W) / 2))
    };
  }, [Re, Ge, q.width, q.height, _]), je = r.useCallback(
    (f, T) => ({
      x: Math.max(-Te.maxX, Math.min(Te.maxX, Math.round(f))),
      y: Math.max(-Te.maxY, Math.min(Te.maxY, Math.round(T)))
    }),
    [Te.maxX, Te.maxY]
  ), X = r.useMemo(
    () => Re ? je(A.x, A.y) : { x: 0, y: 0 },
    [Re, je, A.x, A.y]
  ), le = r.useCallback(() => {
    w("fit"), Q(1), Z({ x: 0, y: 0 });
  }, []), ue = r.useCallback((f) => {
    const T = Aa(f);
    w("custom"), Q(T), T <= 1 && Z({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const f = ie.current;
    if (!f) return;
    const T = (ne) => {
      if (!(ne.ctrlKey || ne.metaKey)) return;
      ne.preventDefault();
      const W = ne.deltaY < 0 ? 1.2 : 1 / 1.2;
      w("custom"), Q((We) => {
        const De = Aa(We * W);
        return De <= 1 && Z({ x: 0, y: 0 }), De;
      });
    };
    return f.addEventListener("wheel", T, { passive: !1 }), () => {
      f.removeEventListener("wheel", T);
    };
  }, []), r.useEffect(() => () => {
    Ke.current?.(), Ke.current = null;
  }, []);
  const he = r.useMemo(() => Jt(o), [o]), qe = r.useMemo(
    () => Mn(
      s.tracks,
      d,
      s.settings.fps
    ),
    [s.tracks, d, s.settings.fps]
  ), ve = r.useMemo(
    () => In(s, a, d),
    [s, a, d]
  ), ke = r.useMemo(
    () => _n(
      s,
      a,
      d,
      c
    ),
    [s, a, d, c]
  ), ye = r.useMemo(
    () => En(s, a, d, c),
    [s, a, d, c]
  ), be = r.useMemo(
    () => Tn(
      s,
      a,
      d,
      c
    ),
    [s, a, d, c]
  ), we = r.useMemo(
    () => $n(
      s,
      a,
      d,
      c
    ),
    [s, a, d, c]
  ), Se = r.useMemo(() => {
    if (!p || !n)
      return null;
    const f = v ?? {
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
      const T = bs(s, {
        ...f,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: T.nodeGraphs.find((W) => W.id === n.id) ?? T.nodeGraphs[0] ?? n,
        luts: Jt(T.luts),
        label: f.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: n,
        luts: he,
        label: f.summaryZh ?? "Bot 新方案"
      };
    }
  }, [p, n, v, s, he]);
  r.useEffect(() => {
    let f = !1;
    const T = Ma(), ne = Ma();
    return _e.current = T, Ce.current = ne, Promise.all([
      T.initialize(ge.current),
      ne.initialize(j.current)
    ]).then(() => {
      f || Ye(!0);
    }), () => {
      f = !0, T.dispose(), ne.dispose(), _e.current = null, Ce.current = null;
    };
  }, []), r.useEffect(() => {
    !fe || !n || !Sa(n)?.ok || (Ia({
      graph: n,
      luts: he,
      activeClip: a,
      playhead: d,
      width: mt,
      height: pt,
      renderer: _e.current ?? void 0,
      transitionBlend: ve?.blendOptions ?? null
    }), p && Se && j.current && (Ce.current?.attachFallbackCanvas(j.current), Sa(Se.graph)?.ok && Ia({
      graph: Se.graph,
      luts: Se.luts,
      activeClip: a,
      playhead: d,
      width: mt,
      height: pt,
      renderer: Ce.current ?? void 0,
      transitionBlend: ve?.blendOptions ?? null
    })));
  }, [
    fe,
    n,
    he,
    a,
    d,
    p,
    Se,
    ve
  ]), r.useEffect(() => {
    const f = Ne.current;
    if (!f) return;
    const T = f.getContext("2d");
    if (!T) return;
    if (be) {
      const W = Ps({
        scene: be.scene,
        timeSec: be.localTimeSec,
        width: mt,
        height: pt
      });
      Ut(T, W);
      return;
    }
    if (ye) {
      const W = As({
        scene: ye.scene,
        timeSec: ye.localTimeSec,
        width: mt,
        height: pt
      });
      Ut(T, W);
      return;
    }
    if (we) {
      const W = Os({
        templateId: we.templateId,
        timeSec: we.localTimeSec,
        params: we.params,
        width: mt,
        height: pt
      });
      Ut(T, W);
      return;
    }
    if (!ke) {
      T.clearRect(0, 0, mt, pt);
      return;
    }
    const ne = zs({
      templateId: ke.templateId,
      timeSec: ke.localTimeSec,
      params: ke.params,
      width: mt,
      height: pt
    });
    Ut(T, ne);
  }, [be, ye, we, ke]);
  const Le = (f) => {
    const T = ce.current;
    if (!T) return;
    const ne = T.getBoundingClientRect();
    if (ne.width <= 0) return;
    const W = Math.round(
      Math.max(0, Math.min(100, (f - ne.left) / ne.width * 100))
    );
    J(W);
  }, Be = (f) => {
    if (f.stopPropagation(), f.preventDefault(), Xe.current = f.pointerId, Y(!0), typeof f.currentTarget.setPointerCapture == "function")
      try {
        f.currentTarget.setPointerCapture(f.pointerId);
      } catch {
      }
    Le(f.clientX);
  }, y = (f) => {
    H && (Xe.current !== null && typeof f.pointerId == "number" && f.pointerId !== Xe.current || (f.stopPropagation(), Le(f.clientX)));
  }, ee = (f) => {
    if (H && !(Xe.current !== null && typeof f.pointerId == "number" && f.pointerId !== Xe.current) && (f.stopPropagation(), Xe.current = null, Y(!1), typeof f.currentTarget.releasePointerCapture == "function"))
      try {
        f.currentTarget.releasePointerCapture(f.pointerId);
      } catch {
      }
  }, se = (f) => {
    if (!Re || typeof f.button == "number" && f.button !== 0 || f.target instanceof Element && f.target.closest('[data-testid="split-compare-divider"]'))
      return;
    f.preventDefault(), Ke.current?.(), Ke.current = null;
    const T = f.currentTarget, ne = f.pointerId;
    if (ze.current = ne, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(ne);
      } catch {
      }
    const W = f.clientX, We = f.clientY, De = X.x, Ae = X.y, Oe = ($e) => {
      const tt = $e;
      if (ze.current !== null && typeof tt.pointerId == "number" && tt.pointerId !== ze.current || !Number.isFinite(tt.clientX) || !Number.isFinite(tt.clientY))
        return;
      const Ve = tt.clientX - W, nt = tt.clientY - We;
      Z(je(De + Ve, Ae + nt));
    }, et = () => {
      if (ze.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Oe), window.removeEventListener("pointerup", Me), window.removeEventListener("pointercancel", Me), window.removeEventListener("blur", Me)), typeof T.releasePointerCapture == "function")
        try {
          T.releasePointerCapture(ne);
        } catch {
        }
    }, Me = ($e) => {
      $e.type !== "blur" && ze.current !== null && typeof $e.pointerId == "number" && $e.pointerId !== ze.current || (Ke.current = null, et(), V(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Oe), window.addEventListener("pointerup", Me), window.addEventListener("pointercancel", Me), window.addEventListener("blur", Me)), Ke.current = et, V(!0);
  }, oe = Math.max(0, Math.min(100, S)), Ee = O === "custom" && Pa.some((f) => Math.abs(f - _) < 1e-4), Qe = O === "fit" ? "fit" : String(_), st = {
    ...Ge ? {
      width: `${Ge.width}px`,
      height: `${Ge.height}px`
    } : {},
    ...O === "custom" ? {
      transform: `translate3d(${X.x}px, ${X.y}px, 0) scale(${Fe})`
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: a?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: O === "custom" && _ <= ha,
                  onClick: () => ue(Oa(Fe, "out")),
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
                  onChange: (f) => {
                    const T = f.target.value;
                    T === "fit" ? le() : ue(Number(T));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    O === "custom" && !Ee && /* @__PURE__ */ e.jsxs("option", { value: String(_), children: [
                      Math.round(_ * 100),
                      "%"
                    ] }),
                    Pa.map((f) => /* @__PURE__ */ e.jsxs("option", { value: String(f), children: [
                      Math.round(f * 100),
                      "%"
                    ] }, f))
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
                  disabled: O === "custom" && _ >= ba,
                  onClick: () => ue(Oa(Fe, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${O === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: le,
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
                "aria-pressed": !x,
                onClick: K,
                children: x ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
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
                onClick: () => E?.(),
                children: g ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: ie,
              className: `aio-viewport-stage-box ${Re ? "aio-viewport-pannable" : ""} ${G ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: ce,
                  className: `aio-viewport-frame aio-aspect-${$.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": O,
                  "data-preview-zoom-scale": Fe.toFixed(2),
                  "data-preview-pan-x": String(X.x),
                  "data-preview-pan-y": String(X.y),
                  style: st,
                  onPointerDown: se,
                  onDoubleClick: (f) => {
                    f.target instanceof Element && f.target.closest('[data-testid="split-compare-divider"]') || le();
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
                        ref: Ne,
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
                    !ve && !be && ye && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${ye.titleZh}` : `3D · ${ye.titleEn}`
                      }
                    ),
                    !ve && !be && !ye && we && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${we.titleZh}` : `Motion Canvas · ${we.titleEn}`
                      }
                    ),
                    !ve && !be && !ye && !we && ke && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${ke.nameZh}` : `Motion · ${ke.nameEn}`
                      }
                    ),
                    qe.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: qe.map((f) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${f.id}`,
                            children: f.text
                          },
                          f.id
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
                              style: { clipPath: `inset(0 0 0 ${oe}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: j,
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
                              "aria-valuenow": oe,
                              tabIndex: 0,
                              style: { left: `${oe}%` },
                              onMouseDown: (f) => f.stopPropagation(),
                              onDoubleClick: (f) => f.stopPropagation(),
                              onPointerDown: Be,
                              onPointerMove: y,
                              onPointerUp: ee,
                              onPointerCancel: ee,
                              onKeyDown: (f) => {
                                f.key === "ArrowLeft" ? (f.preventDefault(), J(Math.max(0, oe - 5))) : f.key === "ArrowRight" && (f.preventDefault(), J(Math.min(100, oe + 5)));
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
                value: oe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (f) => J(Number(f.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              oe,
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
                onClick: R,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !k,
                title: "重做 (Cmd+Shift+Z)",
                onClick: U,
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
                onClick: L,
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Gt(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((f) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${$ === f ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${f}`,
              onClick: () => F(f),
              children: f
            },
            f
          )) })
        ] })
      ]
    }
  );
}
function ri({
  locale: t,
  open: s,
  project: a,
  activeClip: n,
  activeGraph: o,
  luts: d,
  onToggleOpen: c,
  onUpdateColorGrade: h,
  onUpdateLut3d: k,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: p,
  onApplyMotionTemplate: S,
  onSetClipTransition: v,
  onApplyCommercialMotion: g,
  onClearCommercialMotion: E,
  onApplyMotion3D: L,
  onClearMotion3D: R,
  onApplyProgrammaticMotion: U,
  onClearProgrammaticMotion: K,
  manimProbe: B = null,
  onApplyMathExplainer: J,
  onClearMathExplainer: $,
  onUpdateSubtitleCue: F
}) {
  const [H, Y] = r.useState(
    Ea[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [O, w] = r.useState("in"), [_, Q] = r.useState("circleopen"), [A, Z] = r.useState(0.6), [G, V] = r.useState("kinetic_title"), [q, te] = r.useState(
    na[0].defaultParams.title
  ), [ie, ce] = r.useState(
    na[0].defaultParams.subtitle
  ), [ge, Ne] = r.useState(320), [j, _e] = r.useState("#38BDF8"), Ce = ka[0], [Ke, ze] = r.useState(Ce.id), [Xe, fe] = r.useState(
    Ce.defaultScene.headline
  ), [Ye, Ge] = r.useState(
    Ce.defaultScene.subtitle
  ), [Fe, Re] = r.useState(
    Ce.defaultScene.accentColor
  ), [Te, je] = r.useState(
    Ce.defaultScene.cameraOrbitDeg
  ), [X, le] = r.useState(
    Ce.defaultPostprocessing
  ), ue = Ca[0], [he, qe] = r.useState(ue.id), [ve, ke] = r.useState(
    ue.defaultParams.title
  ), [ye, be] = r.useState(
    ue.defaultParams.subtitle
  ), [we, Se] = r.useState(ue.defaultParams.bpm), [Le, Be] = r.useState(
    ue.defaultParams.accentColor
  ), y = wa[0], [ee, se] = r.useState(y.id), [oe, Ee] = r.useState(
    y.defaultScene.title
  ), [Qe, st] = r.useState(
    y.defaultScene.subtitle
  ), [f, T] = r.useState(
    y.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [ne, W] = r.useState(
    y.defaultScene.accentColor
  ), We = (u) => {
    se(u);
    const P = Yt(u);
    Ee(P.defaultScene.title), st(P.defaultScene.subtitle), T(
      P.defaultScene.equations[0] ?? P.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), W(P.defaultScene.accentColor);
  }, De = (u) => {
    ze(u);
    const P = Xt(u);
    fe(P.defaultScene.headline), Ge(P.defaultScene.subtitle), Re(P.defaultScene.accentColor), je(P.defaultScene.cameraOrbitDeg), le(P.defaultPostprocessing);
  }, Ae = (u) => {
    qe(u);
    const P = Za(u);
    ke(P.defaultParams.title), be(P.defaultParams.subtitle), Se(P.defaultParams.bpm), Be(P.defaultParams.accentColor);
  }, Oe = (u) => {
    V(u);
    const P = Ua(u);
    te(P.defaultParams.title), ce(P.defaultParams.subtitle), Ne(P.defaultParams.kpiValue), _e(P.defaultParams.accentColor);
  }, et = o?.nodes.find((u) => u.kind === "color_grade"), Me = o?.nodes.find((u) => u.kind === "lut_3d"), $e = et && et.kind === "color_grade" ? et.params : vs, tt = Jt(d), Ve = a.audioMixSpec, nt = Ve && Ve.targetLufs <= -15 ? -16 : -14, Je = Ve?.ducking.enabled ?? !0, ot = Ve?.ducking.attenuationDb ?? -8, lt = a.tracks.find((u) => u.kind === "subtitle"), at = lt?.clips[0] ?? null, Ue = at?.subtitleCues[0] ?? null, pe = (u) => {
    !o || !et || et.kind !== "color_grade" || h(o.id, et.id, {
      ...$e,
      ...u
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
                      onChange: (u) => pe({ exposure: Number(u.target.value) })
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
                      onChange: (u) => pe({ contrast: Number(u.target.value) })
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
                      onChange: (u) => pe({ saturation: Number(u.target.value) })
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
                      onChange: (u) => pe({ temperature: Number(u.target.value) })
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
                        pe({ lift: [P, P, P] });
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
                        pe({ gamma: [P, P, P] });
                      }
                    }
                  )
                ] }),
                Me && Me.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Me.params.lutId ?? "__none__",
                        onChange: (u) => k(
                          o.id,
                          Me.id,
                          u.target.value === "__none__" ? null : u.target.value,
                          Me.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          tt.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.id, children: u.title }, u.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Me.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Me.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (u) => k(
                          o.id,
                          Me.id,
                          Me.params.lutId,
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
                      onClick: () => x(-14, Je, ot),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${nt === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, Je, ot),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Je,
                      onChange: (u) => x(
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
                            className: `btn btn-secondary btn-compact ${O === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => w("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${O === "out" ? "aio-btn-active" : ""}`,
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
                            value: _,
                            onChange: (u) => Q(
                              u.target.value
                            ),
                            children: gs.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.presetId, children: t === "zh-CN" ? `${u.displayNameZh} (${u.presetId})` : u.displayNameEn }, u.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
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
                            onChange: (u) => Z(Number(u.target.value))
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
                              n && v?.(n.id, O, {
                                id: `tr_${n.id}_${O}`,
                                presetId: _,
                                durationSec: A,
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
                            disabled: !n || !(O === "in" ? n.transitionIn : n.transitionOut),
                            onClick: () => {
                              n && v?.(n.id, O, null);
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
                          children: na.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${G === u.id ? "aio-pro-motion-chip-active" : ""}`,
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
                            value: q,
                            onChange: (u) => te(u.target.value)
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
                            onChange: (u) => ce(u.target.value)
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
                              onChange: (u) => Ne(Math.max(0, Number(u.target.value) || 0))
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
                              value: j,
                              onChange: (u) => _e(u.target.value)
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
                              n && g?.(n.id, G, {
                                title: q.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ie,
                                kpiValue: ge,
                                accentColor: j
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
                              n && E?.(n.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ka.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Ke === u.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                  onChange: (u) => Ge(u.target.value)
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
                                  value: Fe,
                                  onChange: (u) => Re(u.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              t === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Te,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Te,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (u) => je(Number(u.target.value))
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
                                  onChange: (u) => le((P) => ({
                                    ...P,
                                    bloom: { ...P.bloom, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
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
                                onChange: (u) => le((P) => ({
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
                                  checked: X.glitch.enabled,
                                  onChange: (u) => le((P) => ({
                                    ...P,
                                    glitch: { ...P.glitch, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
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
                                onChange: (u) => le((P) => ({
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
                                  checked: X.noise.enabled,
                                  onChange: (u) => le((P) => ({
                                    ...P,
                                    noise: { ...P.noise, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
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
                                onChange: (u) => le((P) => ({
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
                                  checked: X.depthOfField.enabled,
                                  onChange: (u) => le((P) => ({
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
                                onChange: (u) => le((P) => ({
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
                                  checked: X.vignette.enabled,
                                  onChange: (u) => le((P) => ({
                                    ...P,
                                    vignette: { ...P.vignette, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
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
                                onChange: (u) => le((P) => ({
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
                                  checked: X.godRays.enabled,
                                  onChange: (u) => le((P) => ({
                                    ...P,
                                    godRays: { ...P.godRays, enabled: u.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                t === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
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
                                onChange: (u) => le((P) => ({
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
                                  const u = Xt(Ke);
                                  L?.(n.id, {
                                    ...u.defaultScene,
                                    presetId: Ke,
                                    headline: Xe.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ye,
                                    accentColor: Fe,
                                    cameraOrbitDeg: Te,
                                    postprocessing: X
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
                                  n && R?.(n.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ca.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${he === u.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                  value: we,
                                  onChange: (u) => Se(Math.max(40, Math.min(240, Number(u.target.value) || 120)))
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
                                  n && U?.(n.id, he, {
                                    title: ve.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: ye,
                                    bpm: we,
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
                                  n && K?.(n.id);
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
                              className: `aio-manim-readiness-badge ${B?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": B?.healthy ? "true" : "false",
                              title: B?.healthy ? `Manim ${B.version ?? ""} (${B.binaryPath ?? "manim"})` : B?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: B?.healthy ? t === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : t === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: wa.map((u) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ee === u.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${u.id}`,
                              onClick: () => We(u.id),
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
                                value: oe,
                                onChange: (u) => Ee(u.target.value)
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
                                  value: f,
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
                                  value: ne,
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
                                  const u = Yt(ee), P = f.trim(), bt = P ? [P, ...u.defaultScene.equations.slice(1)] : [...u.defaultScene.equations];
                                  J?.(n.id, {
                                    ...u.defaultScene,
                                    templateId: ee,
                                    title: oe.trim() || u.defaultScene.title,
                                    subtitle: Qe,
                                    equations: bt,
                                    accentColor: ne,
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
                                  n && $?.(n.id);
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
                          value: H,
                          onChange: (u) => Y(u.target.value),
                          children: Ea.map((u) => /* @__PURE__ */ e.jsx("option", { value: u.id, children: u.name }, u.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !n,
                          onClick: () => {
                            n && S(n.id, H);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    lt && at && Ue && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: Ue.text,
                          onChange: (u) => F(lt.id, at.id, {
                            ...Ue,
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
const Fn = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function li({
  open: t,
  locale: s,
  projectName: a,
  orcaHostProbe: n,
  orcaConnection: o,
  botPresence: d,
  boundProjectPath: c,
  probing: h,
  onClose: k,
  onRecheckHost: x,
  onOpenOrcaApp: p,
  onBindAndWatchProject: S,
  onCopyText: v
}) {
  const [g, E] = r.useState(null), [L, R] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const U = n?.status ?? "not_installed", K = n?.installPluginCommand ?? Ns, B = c ?? o?.boundProjectPath ?? null, J = o?.liveSyncPhase ?? (B ? "watching" : "unbound"), $ = async () => {
    const H = await v(K);
    E(
      H ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${K}`
    );
  }, F = async () => {
    let H = B;
    H || (H = await S());
    const Y = H ?? "/Users/creator/Projects/brand-promo.ovs.json", O = ys({
      projectFilePath: Y,
      projectName: a,
      userIntentZh: L.trim() || "请四位 Bot 协同优化当前视频工程"
    }), w = await v(O);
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
      "data-orca-readiness": U,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: n?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: k,
              children: "×"
            }
          )
        ] }),
        U === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
              disabled: h,
              onClick: x,
              children: h ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        U === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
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
        U === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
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
              disabled: h,
              onClick: x,
              children: h ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        U === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: Fn[J] ?? J })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (H) => {
              const Y = Tt[H], O = d.find((w) => w.role === H);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: O ? O.status === "waiting_approval" ? "待采纳" : O.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, H);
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
                value: L,
                onChange: (H) => R(H.target.value)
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
                  S().then((H) => {
                    H && E(`已绑定并开启 Live Sync：${H}`);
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
                onClick: () => void F(),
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
const Dn = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, as = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Rn(t, s) {
  const a = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", n = `${s ?? ""} ${a}`.replace(/`/g, "").trim(), o = n.toUpperCase(), d = n.toLowerCase();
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
  const c = a.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || as.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function Bt(t, s) {
  const a = s.repoSlug.trim(), n = s.commitMessage.trim(), o = s.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...n ? { commitMessage: n } : {},
        ...a ? { repoFullName: a } : {}
      };
    case "connect_repo":
      return {
        ...a ? { repoFullName: a } : {},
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
function di({
  open: t,
  locale: s,
  githubBinding: a,
  boundProjectPath: n,
  busy: o,
  statusMessage: d,
  onClose: c,
  onBindProject: h,
  onRunAction: k
}) {
  const [x, p] = r.useState(a?.repoFullName ?? ""), [S, v] = r.useState("variant/warm-cut"), [g, E] = r.useState("保存 15s 品牌大片剪辑版本"), L = r.useRef(a?.repoFullName);
  if (r.useEffect(() => {
    const $ = a?.repoFullName;
    $ && $ !== L.current && (L.current = $, p((F) => F.trim().length === 0 ? $ : F));
  }, [a?.repoFullName]), !t) return null;
  const R = a?.status ?? "not_connected", U = a?.pendingChangeSummary ?? [], K = {
    repoSlug: x,
    commitMessage: g,
    branchName: S
  }, B = a?.repoFullName ? `ovs-offline://github.com/${a.repoFullName}` : null, J = d ? as.test(d) ? Rn(d) : d.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": R,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Dn[R] ?? R })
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
        R === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: a?.authGuidanceText ? a.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: a?.repoFullName ?? "未关联" })
          ] }),
          B && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: B })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: a?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              U.length,
              " 项"
            ] })
          ] }),
          a?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: a.lastCommitSha.slice(0, 10) })
          ] }),
          a?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: a.openPrUrl })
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
                value: g,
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
                value: S,
                onChange: ($) => v($.target.value)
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
              onClick: () => k(
                "init_backup",
                Bt("init_backup", K)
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
              onClick: () => k(
                "connect_repo",
                Bt("connect_repo", K)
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
              onClick: () => k(
                "commit_version",
                Bt("commit_version", K)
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
              onClick: () => k(
                "create_variant_branch",
                Bt("create_variant_branch", K)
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
              onClick: () => k(
                "open_review_pr",
                Bt("open_review_pr", K)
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
function ci({
  open: t,
  locale: s,
  revision: a,
  invariantsValid: n,
  boundProjectPath: o,
  diagnostics: d,
  statusNote: c,
  onClose: h,
  onOpenProjectFile: k,
  onSaveProjectFile: x,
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
              onClick: h,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: k,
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
              a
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
const Pn = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function ui({
  project: t,
  open: s,
  initialFormat: a = "otio",
  manifests: n = t.exportManifests,
  outputDir: o = ".work/renders",
  overlayAssets: d,
  captureOverlayAssets: c,
  provider: h,
  onClose: k,
  onPlanExport: x
}) {
  const [p, S] = r.useState(a), [v, g] = r.useState(!0), [E, L] = r.useState(!0), [R, U] = r.useState(
    "relative"
  ), [K, B] = r.useState("h264_videotoolbox"), [J, $] = r.useState(!1), F = K === "prores_ks" && J, H = r.useMemo(
    () => Kt(t, p, {
      otio: { includeTakeCandidates: v },
      fcpxml: { includeSubtitles: E, mediaPathMode: R },
      localRender: {
        videoCodec: K,
        container: K === "prores_ks" ? "mov" : "mp4",
        audioCodec: K === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${K === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: F ? "straight" : "none",
      outputDir: o,
      overlayAssets: d,
      provider: h
    }),
    [
      t,
      p,
      v,
      E,
      R,
      K,
      F,
      o,
      d,
      h
    ]
  ), [Y, O] = r.useState(
    null
  ), [w, _] = r.useState(!1);
  r.useEffect(() => {
    if (!s || p !== "local-render" || !c || d) {
      O(null), _(!1);
      return;
    }
    let A = !1;
    const Z = typeof AbortController < "u" ? new AbortController() : null;
    return O(null), _(!0), Ws(t, p, {
      otio: { includeTakeCandidates: v },
      fcpxml: { includeSubtitles: E, mediaPathMode: R },
      localRender: {
        videoCodec: K,
        container: K === "prores_ks" ? "mov" : "mp4",
        audioCodec: K === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${K === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: F ? "straight" : "none",
      outputDir: o,
      captureOverlayAssets: c,
      ...Z ? { signal: Z.signal } : {},
      provider: h
    }).then((G) => {
      A || Z?.signal.aborted || O(G);
    }).catch(() => {
      A || Z?.signal.aborted || O(null);
    }).finally(() => {
      A || Z?.signal.aborted || _(!1);
    }), () => {
      A = !0, Z?.abort();
    };
  }, [
    s,
    t,
    p,
    v,
    E,
    R,
    K,
    F,
    o,
    d,
    c,
    h
  ]);
  const Q = Y ?? H;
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
                        className: `badge ${Q.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: Q.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    k && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: k,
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
                children: Bs.map((A) => {
                  const Z = A.format === p;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": Z,
                      className: `btn ${Z ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => S(A.format),
                      children: A.label
                    },
                    A.format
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
                        onChange: (A) => g(A.target.checked)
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
                          checked: E,
                          onChange: (A) => L(A.target.checked)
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
                          onChange: (A) => U(
                            A.target.value === "absolute" ? "absolute" : "relative"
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
                          value: K,
                          onChange: (A) => B(
                            A.target.value
                          ),
                          children: Pn.map((A) => /* @__PURE__ */ e.jsx("option", { value: A.value, children: A.label }, A.value))
                        }
                      )
                    ] }),
                    K === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: J,
                          onChange: (A) => $(A.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              Q.metrics.map((A) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                A.label,
                ": ",
                A.value
              ] }, A.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                Q.fileName
              ] })
            ] }),
            Q.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: Q.warnings.map((A, Z) => /* @__PURE__ */ e.jsx("div", { children: A }, Z))
              }
            ),
            Q.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: Q.validationIssues.map((A, Z) => /* @__PURE__ */ e.jsx("div", { children: A }, Z))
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
                children: Q.content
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
                    Q.title,
                    " (",
                    Q.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: x && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Q.validationValid,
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
const An = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ca = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function On(t) {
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
function mi({
  open: t,
  locale: s,
  modelPoolConfig: a = ks,
  budgetGuard: n = Va,
  costLedger: o = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: h,
  initialEncryptionAvailable: k = !0,
  onClose: x,
  onUpdateModelPool: p,
  onUpdateBudgetGuard: S,
  onListVaultSecrets: v,
  onUpsertVaultSecret: g,
  onDeleteVaultSecret: E,
  onVerifyVaultSecret: L
}) {
  const [R, U] = r.useState("fal"), [K, B] = r.useState(h ?? []), [J, $] = r.useState(
    k
  ), [F, H] = r.useState(""), [Y, O] = r.useState(!1), [w, _] = r.useState(null), [Q, A] = r.useState(!1), [Z, G] = r.useState(""), [V, q] = r.useState(""), [te, ie] = r.useState(
    "video"
  ), [ce, ge] = r.useState("0.28"), [Ne, j] = r.useState(
    null
  ), [_e, Ce] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [Ke, ze] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [Xe, fe] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Ye, Ge] = r.useState(
    n.cyclePeriod
  ), [Fe, Re] = r.useState(null);
  r.useEffect(() => {
    Ce(n.runCostCapUsd.toFixed(2)), ze(n.projectCostCapUsd.toFixed(2)), fe(n.cycleCostCapUsd.toFixed(2)), Ge(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !v) return;
    let y = !0;
    return v().then((ee) => {
      y && ($(ee.encryptionAvailable), B(ee.records));
    }).catch(() => {
    }), () => {
      y = !1;
    };
  }, [t, v]);
  const Te = r.useMemo(
    () => js(
      a.customFalEndpoints,
      ws
    ),
    [a.customFalEndpoints]
  ), je = r.useMemo(
    () => Wa(o),
    [o]
  ), X = Math.max(d ?? 0, je), le = r.useMemo(
    () => Cs({
      budgetGuard: n,
      runSpentUsd: c,
      projectSpentUsd: je,
      cycleSpentUsd: X
    }),
    [n, c, je, X]
  );
  if (!t) return null;
  const ue = K.find((y) => y.providerId === R) ?? null, he = async () => {
    if (!v) return;
    const y = await v();
    $(y.encryptionAvailable), B(y.records);
  }, qe = async () => {
    const y = F.trim();
    if (!y) {
      _("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!g) {
      _("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    O(!0), _(null);
    try {
      const ee = await g({
        providerId: R,
        rawApiKey: y
      });
      H(""), _(ee.messageZh), ee.ok && ee.record ? B((se) => [
        ...se.filter((oe) => oe.providerId !== ee.record.providerId),
        ee.record
      ]) : await he();
    } finally {
      O(!1);
    }
  }, ve = async () => {
    if (!L) {
      _("当前预览环境未连接连通性测试通道。");
      return;
    }
    O(!0), _(null);
    try {
      const y = await L(R);
      _(y.messageZh), y.record ? B((ee) => [
        ...ee.filter((se) => se.providerId !== y.record.providerId),
        y.record
      ]) : await he();
    } finally {
      O(!1);
    }
  }, ke = async () => {
    if (E) {
      O(!0), _(null);
      try {
        await E(R), B(
          (y) => y.filter((ee) => ee.providerId !== R)
        ), H(""), _(`已清除 ${R} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        O(!1);
      }
    }
  }, ye = (y) => {
    const se = a.enabledModelIds.includes(y) ? a.enabledModelIds.filter((oe) => oe !== y) : [...a.enabledModelIds, y];
    p({ enabledModelIds: se });
  }, be = () => {
    j(null);
    const y = Z.trim().toLowerCase();
    if (!Ss(y)) {
      j(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const ee = Number(ce);
    if (!Number.isFinite(ee) || ee < 0 || ee > 100) {
      j("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const se = Ms.parse({
      modelId: y,
      displayName: V.trim() || `自定义 · ${y}`,
      modality: te,
      isCustomEndpoint: !0,
      supportsImageToVideo: te === "video",
      estimatedUnitCostUsd: ee,
      typicalLatencySec: te === "video" ? 30 : 6,
      strengthTags: te === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), oe = [
      ...a.customFalEndpoints.filter(
        (Qe) => Qe.modelId !== se.modelId
      ),
      se
    ], Ee = a.enabledModelIds.includes(se.modelId) ? a.enabledModelIds : [...a.enabledModelIds, se.modelId];
    p({
      customFalEndpoints: oe,
      enabledModelIds: Ee
    }), G(""), q(""), A(!1);
  }, we = (y) => {
    p(y === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : y === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Se = () => {
    const y = Number(_e), ee = Number(Ke), se = Number(Xe), oe = Is.safeParse({
      ...n,
      runCostCapUsd: y,
      projectCostCapUsd: ee,
      cycleCostCapUsd: se,
      cyclePeriod: Ye,
      autoFallbackToAskOnCap: !0
    });
    if (!oe.success) {
      Re({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    S(oe.data), Re({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${oe.data.runCostCapUsd.toFixed(2)} / 工程 $${oe.data.projectCostCapUsd.toFixed(2)} / ${ca[oe.data.cyclePeriod]} $${oe.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Le = a.defaultDispatchMode === "single" ? "single" : a.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Be = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: le.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: le.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ca[le.cyclePeriod]}）`,
      usage: le.cycle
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
                      className: `ovs-vault-hw-badge ${J ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: J ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: An.map((y) => {
                  const ee = K.find((se) => se.providerId === y.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": R === y.id,
                      "data-testid": `vault-provider-tab-${y.id}`,
                      className: `ovs-provider-tab ${R === y.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        U(y.id), H(""), _(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: y.labelZh }),
                        ee && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    y.id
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
                        const y = On(
                          ue.verifyStatus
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
                      value: F,
                      onChange: (y) => H(y.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: Y,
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
                      disabled: Y,
                      onClick: () => void ve(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: Y || !ue,
                      onClick: () => void ke(),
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
                        checked: a.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (y) => p({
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
                          className: `ovs-mode-pill ${Le === y.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => we(y.id),
                          children: y.label
                        },
                        y.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Te.map((y) => {
                  const ee = a.enabledModelIds.includes(
                    y.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${ee ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${y.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ee,
                            onChange: () => ye(y.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: y.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              y.modality === "image" ? "图像" : "视频",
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
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              y.estimatedUnitCostUsd !== null ? `约 $${y.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              y.typicalLatencySec,
                              "s"
                            ] })
                          ] })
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
                      onClick: () => {
                        A((y) => !y), j(null);
                      },
                      children: "+ 添加自定义 fal-ai/... 模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    a.enabledModelIds.length,
                    " 个云端模型（Agent 严禁越权调用未勾选模型）"
                  ] })
                ] }),
                Q && /* @__PURE__ */ e.jsxs(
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
                          value: Z,
                          onChange: (y) => G(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: V,
                          onChange: (y) => q(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: te,
                          onChange: (y) => ie(y.target.value),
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
                          value: ce,
                          onChange: (y) => ge(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: be,
                          children: "确认添加"
                        }
                      ),
                      Ne && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: Ne })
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
                      children: ["daily", "weekly", "monthly"].map((y) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${y}`,
                          className: `ovs-mode-pill ${Ye === y ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ge(y),
                          children: ca[y]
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
                        value: _e,
                        onChange: (y) => Ce(y.target.value)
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
                        value: Ke,
                        onChange: (y) => ze(y.target.value)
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
                        value: Xe,
                        onChange: (y) => fe(y.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Se,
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Be.map(({ key: y, labelZh: ee, usage: se }) => {
                  const oe = Math.min(100, Math.round(se.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${y}`,
                      "data-tone": se.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: ee }),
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
                            style: { width: `${oe}%` }
                          }
                        ) })
                      ]
                    },
                    y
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
function pi({
  open: t,
  locale: s,
  discoveredBots: a,
  defaultResponderBotId: n,
  probeDurationMs: o,
  refreshing: d = !1,
  statusMessage: c = null,
  statusTone: h = "info",
  handoffPromptText: k = null,
  autoExpandPrompt: x = !1,
  onClose: p,
  onRefresh: S,
  onAuthorizeBot: v,
  onSetDefaultLead: g,
  onProposeNewBot: E,
  onCopyPrompt: L
}) {
  const [R, U] = r.useState(!1), [K, B] = r.useState(!1), [J, $] = r.useState(x), [F, H] = r.useState(x);
  x && !F ? (H(!0), $(!0)) : !x && F && H(!1);
  const [Y, O] = r.useState("idle"), [w, _] = r.useState("VideoDirectorBot"), [Q, A] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    O("idle");
  }, [k]), !t) return null;
  const Z = Array.isArray(a) ? a : [], G = Z.filter((j) => j.origin === "orca_real_bot"), V = G.filter(
    (j) => j.linkState === "linked_ready" || j.linkState === "needs_mcp_setup"
  ), q = G.filter(
    (j) => j.linkState === "capable_unbound"
  ), te = G.filter(
    (j) => j.linkState === "unrelated_hidden"
  ), ie = Z.filter(
    (j) => j.origin === "builtin_local_perspective"
  ), ce = (j) => {
    j.preventDefault();
    const _e = w.trim(), Ce = Q.trim();
    !_e || !Ce || (O("idle"), E(_e, Ce));
  }, ge = async () => {
    if (!k || !L) return;
    let j = !1;
    try {
      j = !!await L(k);
    } catch {
      j = !1;
    }
    j ? O("copied") : (O("failed"), $(!0));
  }, Ne = (j) => {
    const _e = j.hostLabel ?? (j.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${j.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${j.botId}`,
        children: _e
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
            className: `aio-hub-banner aio-hub-banner-${h}`,
            role: h === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": h,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              k && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": J,
                    onClick: () => $((j) => !j),
                    children: J ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                J && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: k
                    }
                  ),
                  L && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: Y === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": Y,
                      onClick: () => {
                        ge();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: V.length })
                ] }),
                V.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ie.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: V.map((j) => {
                  const _e = j.botId === n, Ce = j.linkState === "linked_ready" && !j.paused;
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
                              className: `aio-status-dot ${Ce ? "dot-ok" : j.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                              Ne(j),
                              _e && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              j.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              j.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          j.linkState === "linked_ready" && !_e && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${j.botId}`,
                              onClick: () => g(j.botId),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: q.length })
                ] }),
                q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: q.map((j) => /* @__PURE__ */ e.jsxs(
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
                            Ne(j),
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
                    "aria-expanded": R,
                    onClick: () => U((j) => !j),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        te.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: R ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                R && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: te.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : te.map((j) => /* @__PURE__ */ e.jsxs(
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
                                Ne(j),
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
                    onChange: (j) => _(j.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: Q,
                    onChange: (j) => A(j.target.value)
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
const zn = Object.freeze([]), Ba = Object.freeze({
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
function Ln(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function Bn(t) {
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
function Nt(t, s, a) {
  if (s.length === 0) return "";
  if (a && s.includes(a))
    return a;
  const n = new Set(s), o = t.filter((d) => n.has(d.botId));
  return o.find((d) => d.hasVideoStudioMcp)?.botId ?? o[0]?.botId ?? s[0] ?? "";
}
function Zt(t) {
  return t.filter((s) => !s.isRemoteHost && Ln(s)).map((s) => s.botId);
}
function hi({
  open: t,
  initialTab: s = "import-group",
  locale: a,
  provisioningMode: n,
  existingGroups: o,
  discoveredBots: d = zn,
  loadingGroups: c = !1,
  busy: h = !1,
  provisioningResult: k = null,
  statusMessage: x = null,
  statusTone: p = "info",
  errorMessage: S = null,
  autoExpandPrompt: v = !1,
  onClose: g,
  onRefreshGroups: E,
  onImportGroup: L,
  onProvisionTemplate: R,
  onRefreshTemplateStatus: U,
  onCopyGuidedSetup: K
}) {
  const B = r.useMemo(
    () => o.filter((m) => m.groupKind !== "custom_bots"),
    [o]
  ), J = r.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const N of d)
      N.origin === "orca_real_bot" && !m.has(N.botId) && m.set(N.botId, Bn(N));
    for (const N of o)
      for (const z of N.members)
        m.has(z.botId) || m.set(z.botId, z);
    return Array.from(m.values());
  }, [d, o]), $ = B.length > 0, F = B.find((m) => m.isVideoStudioCapable !== !1) ?? B[0] ?? null, [H, Y] = r.useState(s), [O, w] = r.useState(
    () => $ ? "orca-group" : "custom-bots"
  ), [_, Q] = r.useState(!1), [A, Z] = r.useState("all"), [G, V] = r.useState(
    () => F?.groupId ?? ""
  ), [q, te] = r.useState(
    () => $ && F ? F.members.map((m) => m.botId) : Zt(J)
  ), [ie, ce] = r.useState(() => {
    const m = $ && F ? F.members.map((z) => z.botId) : Zt(J), N = $ && F ? F.members : J;
    return Nt(N, m, "");
  }), [ge, Ne] = r.useState(!0), [j, _e] = r.useState(!1), [Ce, Ke] = r.useState(""), [ze, Xe] = r.useState("ai-ad-4bot-crew"), fe = r.useMemo(
    () => Vt.find(
      (m) => m.templateId === ze
    ) ?? Vt[0],
    [ze]
  ), [Ye, Ge] = r.useState(
    fe.defaultGroupName
  ), [Fe, Re] = r.useState(""), [Te, je] = r.useState(
    () => fe.members.map((m) => m.roleKey)
  ), [X, le] = r.useState(
    () => Object.fromEntries(
      fe.members.map((m) => [m.roleKey, m.defaultName])
    )
  ), [ue, he] = r.useState(
    () => fe.members.find((m) => m.isDefaultLead)?.roleKey ?? fe.members[0].roleKey
  ), [qe, ve] = r.useState(!1), [ke, ye] = r.useState(v), [be, we] = r.useState(v);
  v && !be ? (we(!0), ye(!0)) : !v && be && we(!1);
  const [Se, Le] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (Y(s), Q(!1));
  }, [t, s]);
  const Be = r.useMemo(() => {
    const m = B.map((z) => `${z.groupId}:${z.members.map((me) => me.botId).join(",")}`).join("|"), N = J.map((z) => z.botId).join(",");
    return `${m}::${N}`;
  }, [B, J]);
  r.useEffect(() => {
    if (!_) {
      const m = B.length > 0 ? "orca-group" : "custom-bots";
      if (w(m), m === "orca-group") {
        const N = B.find((z) => z.groupId === G) ?? B.find((z) => z.isVideoStudioCapable !== !1) ?? B[0];
        if (N) {
          V(N.groupId);
          const z = N.members.map((me) => me.botId);
          te(z), ce(
            (me) => Nt(N.members, z, me)
          );
        }
      } else {
        const N = Zt(J);
        te(N), ce(
          (z) => Nt(J, N, z)
        );
      }
    }
  }, [Be, _]);
  const y = (m) => {
    const N = Vt.find(
      (z) => z.templateId === m
    );
    N && (Xe(N.templateId), Ge(N.defaultGroupName), je(N.members.map((z) => z.roleKey)), le(
      Object.fromEntries(N.members.map((z) => [z.roleKey, z.defaultName]))
    ), he(
      N.members.find((z) => z.isDefaultLead)?.roleKey ?? N.members[0].roleKey
    ), Le("idle"));
  }, ee = (m) => {
    je((N) => {
      if (N.includes(m)) {
        if (N.length <= 1) return N;
        const z = N.filter((me) => me !== m);
        return ue === m && z[0] && he(z[0]), z;
      }
      return [...N, m];
    });
  };
  if (!t) return null;
  const se = B.filter(
    (m) => m.isVideoStudioCapable !== !1
  ), oe = B.filter(
    (m) => m.isVideoStudioCapable === !1
  ), Ee = Ce.trim().toLowerCase(), Qe = Ee ? oe.map((m) => ({
    ...m,
    members: m.members.filter(
      (N) => N.displayName.toLowerCase().includes(Ee) || N.specialtySummary.toLowerCase().includes(Ee)
    )
  })).filter(
    (m) => m.name.toLowerCase().includes(Ee) || m.members.length > 0
  ) : oe, st = se.length > 0 ? j ? [...se, ...Qe] : se : j ? Qe : [], f = st.find((m) => m.groupId === G) ?? st[0] ?? null, T = (m) => {
    if (Q(!0), w(m), m === "custom-bots") {
      const N = Zt(J);
      te(N), ce(Nt(J, N, ""));
    } else if (f) {
      const N = f.members.map((z) => z.botId);
      te(N), ce(Nt(f.members, N, ""));
    }
  }, ne = (m) => {
    V(m.groupId);
    const N = m.members.map((z) => z.botId);
    te(N), ce(Nt(m.members, N, ""));
  }, W = O === "orca-group" ? f?.members ?? [] : J, We = O === "custom-bots" && A === "local" ? J.filter((m) => !m.isRemoteHost) : W, De = new Set(q), Ae = W.filter(
    (m) => De.has(m.botId)
  ), Oe = Ae.length, et = W.length, Me = W.some((m) => !m.isRemoteHost), $e = W.some((m) => m.isRemoteHost === !0), tt = Me && $e, Ve = (m) => {
    te((N) => {
      const z = N.includes(m), me = z ? N.filter((ct) => ct !== m) : [...N, m];
      return z && ie === m ? ce(Nt(W, me, "")) : !z && !ie && ce(m), me;
    });
  }, nt = (m) => {
    te((N) => N.includes(m) ? N : [...N, m]), ce(m);
  }, Je = () => {
    const m = We.map((N) => N.botId);
    te((N) => {
      const z = Array.from(/* @__PURE__ */ new Set([...N, ...m]));
      return ce(
        (me) => Nt(W, z, me)
      ), z;
    });
  }, ot = () => {
    te([]), ce("");
  }, lt = () => {
    const m = W.filter((N) => !N.isRemoteHost).map((N) => N.botId);
    te(m), ce(
      (N) => Nt(W, m, N)
    );
  }, at = () => {
    if (Oe === 0) return;
    const m = Ae.map((z) => z.botId), N = ie && m.includes(ie) ? ie : m[0] ?? null;
    if (O === "orca-group" && f) {
      L({
        groupId: f.groupId,
        groupName: f.name,
        memberBotIds: m,
        defaultResponderBotId: N,
        attachMissingMcp: ge
      });
      return;
    }
    L({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: m,
      defaultResponderBotId: N,
      attachMissingMcp: ge
    });
  }, Ue = () => {
    const m = {};
    for (const z of Te) {
      const me = (X[z] ?? "").trim();
      me && (m[z] = me);
    }
    const N = Fe.trim();
    Le("idle"), R({
      templateId: fe.templateId,
      groupName: Ye.trim() || fe.defaultGroupName,
      selectedRoleKeys: [...Te],
      memberNameOverrides: m,
      defaultLeadRoleKey: ue,
      ...N ? { worktreeSelector: N } : {},
      attachMissingMcp: !0
    });
  }, pe = () => {
    const m = fe.members.filter((N) => Te.includes(N.roleKey)).map((N) => ({
      roleKey: N.roleKey,
      requestedName: (X[N.roleKey] ?? N.defaultName).trim(),
      isDefaultLead: N.roleKey === ue
    }));
    U({
      templateId: fe.templateId,
      groupName: Ye.trim() || fe.defaultGroupName,
      memberRequests: m,
      attachMissingMcp: !0
    });
  }, u = k?.botPromptText ?? k?.guidedGroupSetupPayload?.starterPromptZh ?? null, P = async () => {
    if (!u || !K) return;
    let m = !1;
    try {
      m = !!await K(u);
    } catch {
      m = !1;
    }
    m ? Le("copied") : (Le("failed"), ye(!0));
  }, bt = k?.memberStatuses ?? [], Ct = bt.filter(
    (m) => m.state === "ready_linked"
  ).length, Rt = bt.length, vt = B.length === 0 && J.length === 0, wt = h ? "正在接入本工程…" : O === "orca-group" && f ? `导入「${f.name}」（${Oe} 位成员）` : `接入已选 ${Oe} 位 Bot`, Et = (m) => /* @__PURE__ */ e.jsxs(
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
                onClick: Je,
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
            tt && /* @__PURE__ */ e.jsx(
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
            et,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: We.map((N) => {
          const z = De.has(N.botId), me = z && N.botId === ie, ct = N.hostLabel ?? (N.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${z ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${N.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${N.botId}`,
                      "aria-label": `选择 ${N.displayName}`,
                      checked: z,
                      onChange: () => Ve(N.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${N.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: N.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${N.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${N.botId}`,
                          children: ct
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${N.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: N.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: N.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${me ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${N.botId}`,
                    "aria-pressed": me,
                    onClick: () => nt(N.botId),
                    children: me ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            N.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: ge,
              onChange: (N) => Ne(N.target.checked)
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
      "aria-label": a === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": n,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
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
              "aria-selected": H === "import-group",
              className: `ovs-wizard-tab-btn ${H === "import-group" ? "ovs-wizard-tab-active" : ""}`,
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
              "aria-selected": H === "create-template",
              className: `ovs-wizard-tab-btn ${H === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => Y("create-template"),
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
        H === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${O === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": O === "orca-group",
                          onClick: () => T("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${O === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": O === "custom-bots",
                          onClick: () => T("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  O === "orca-group" && oe.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    j && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Ce,
                        onChange: (m) => Ke(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": j,
                        onClick: () => _e((m) => !m),
                        children: j ? "收起其他项目群组" : `展开其他项目群组 (${oe.length})`
                      }
                    )
                  ] }),
                  O === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${A === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": A === "local",
                            onClick: () => Z("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${A === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": A === "all",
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
                      onClick: E,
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
                        onClick: () => Y("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : O === "orca-group" ? st.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                    children: st.map((m) => {
                      const N = f?.groupId === m.groupId, z = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${N ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${m.groupId}`,
                          "aria-pressed": N,
                          onClick: () => ne(m),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${m.groupId}`,
                                    children: z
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
                f && Et(`成员勾选：${f.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: h || !f || Oe === 0,
                    onClick: at,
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
                    disabled: h || Oe === 0,
                    onClick: at,
                    children: wt
                  }
                ) })
              ] })
            ]
          }
        ),
        H === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Vt.map((m) => {
                    const N = m.templateId === fe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${N ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${m.templateId}`,
                        "aria-pressed": N,
                        onClick: () => y(m.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: m.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              m.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: m.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: m.members.map((z) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: z.isDefaultLead ? `★ ${z.defaultName}` : z.defaultName }, z.roleKey)) })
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
                  "aria-expanded": qe,
                  onClick: () => ve((m) => !m),
                  children: qe ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              qe && /* @__PURE__ */ e.jsxs(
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
                            onChange: (m) => Ge(m.target.value),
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
                            value: Fe,
                            onChange: (m) => Re(m.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: fe.members.map((m) => {
                      const N = Te.includes(m.roleKey), z = m.roleKey === ue;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${N ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${m.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${m.roleKey}`,
                                checked: N,
                                onChange: () => ee(m.roleKey)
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
                                    disabled: !N,
                                    value: X[m.roleKey] ?? m.defaultName,
                                    onChange: (me) => le((ct) => ({
                                      ...ct,
                                      [m.roleKey]: me.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !N,
                                    className: `ovs-crown-btn ${z ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${m.roleKey}`,
                                    onClick: () => he(m.roleKey),
                                    children: z ? "★ 默认" : "☆"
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
                    disabled: h || Te.length === 0,
                    onClick: Ue,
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
                    onClick: pe,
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
                      const N = Ba[m.state] ?? Ba.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${m.roleKey}`,
                          "data-approval-state": m.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: m.isDefaultLead ? `★ ${m.displayName}` : m.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${N.cls}`, children: N.label })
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
                    onClick: () => ye((m) => !m),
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
                          className: Se === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Se,
                          onClick: () => {
                            P();
                          },
                          children: Se === "copied" ? "已重新复制 ✓" : Se === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Hn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function bi({
  open: t,
  locale: s,
  pendingPatches: a,
  pendingNeedsMeCards: n,
  activeExecutionPlan: o,
  conflictSessions: d,
  autoApprovePolicy: c,
  conflictAuditLog: h,
  rolledBackAuditIds: k,
  activeComparePatchId: x,
  activeCompareCandidateId: p,
  onClose: S,
  onAcceptPatch: v,
  onRejectPatch: g,
  onToggleComparePatch: E,
  onSelectNeedsMeOption: L,
  onFreeformNeedsMeReply: R,
  onToggleSplitCompareCandidate: U,
  onToggleAutoApprovePolicy: K,
  onRollbackConflictAudit: B
}) {
  if (!t) return null;
  const J = new Set(k), $ = [...h].reverse().find((F) => !J.has(F.auditId));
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
        n.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: n.map((F) => {
              const H = F.conflictId ? d.find((Y) => Y.conflictId === F.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ts,
                {
                  locale: s,
                  card: F,
                  activePlan: o,
                  conflictSession: H,
                  autoApprovePolicy: c,
                  conflictAuditLog: h,
                  rolledBackAuditIds: k,
                  activeCompareCandidateId: p,
                  onSelectOption: L,
                  onFreeformReply: R,
                  onToggleSplitComparePatch: U,
                  onToggleAutoApprovePolicy: K,
                  onRollbackConflictAudit: B
                },
                F.decisionId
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
                  onClick: () => B($.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        a.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: a.map((F) => {
          const H = Hn(F.authorBotId), Y = x === F.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${F.patchId}`,
              style: { borderLeftColor: H.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${H.colorHex}26`,
                        color: H.colorHex,
                        borderColor: `${H.colorHex}66`
                      },
                      children: H.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: F.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${F.patchId}`,
                      onClick: () => v(F.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Y ? "aio-btn-active" : ""}`,
                      onClick: () => E(F.patchId),
                      children: Y ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => g(F.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            F.patchId
          );
        }) })
      ]
    }
  );
}
export {
  ai as A,
  Ls as B,
  Jn as D,
  ui as E,
  di as G,
  Yn as I,
  si as M,
  li as O,
  bi as P,
  ci as S,
  hi as T,
  Ea as W,
  qn as a,
  Kt as b,
  _a as c,
  Us as d,
  Xn as e,
  Gn as f,
  ii as g,
  ti as h,
  es as i,
  oi as j,
  ri as k,
  ni as l,
  mi as m,
  pi as n,
  Rn as o,
  Kn as p,
  In as q,
  Ia as r,
  Qn as s,
  za as t,
  ei as u
};
