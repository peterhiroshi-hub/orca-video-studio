/* Bundled offline from IcestoneTech/video-studio-core@a702b9d1bdd79868c32a81abbefc241753e982b8 (@ovs/workbench-ui) */
import { Y as ea, q as ns, x as is, Z as Kt, i as rt, E as La, y as Gt, _ as os, $ as rs, a0 as ls, a1 as ds, h as xa, a2 as Tt, a3 as Ft, a4 as fa, a5 as va, a6 as cs, a7 as Ba, a8 as us, a9 as ms, aa as Ha, B as Ze, D as ga, ab as ps, e as hs, d as bs, ac as xs, z as fs, ad as vs, ae as gs, af as Ns, ag as ys, ah as js, ai as ks, aj as Cs, ak as ws, al as Ss, am as Vt } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Ms, e as Is, N as _s, g as ta, a as Na, r as ya, W as Ts, p as Es, C as $s, b as Wa, d as Ds, f as Fs, h as aa, i as Rs, j as Ps, k as Xt, l as Va, m as sa, M as ja, P as ka } from "./ovs-engines.js";
const Os = Ms();
function qt(t) {
  const s = /* @__PURE__ */ new Set(), a = [];
  for (const i of [...t, ...Os])
    s.has(i.id) || (s.add(i.id), a.push(i));
  return a;
}
function Ca(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Is(t) };
  } catch (s) {
    return s instanceof _s ? {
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
function wa() {
  return new Ts();
}
function Wn(t) {
  return Es(t);
}
function Sa(t) {
  const s = t.width ?? 320, a = t.height ?? 180, i = ta(s, a, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = qt(t.luts), d = t.transitionBlend;
  if (d) {
    const c = d.fadeFromBlack ? Na(s, a, [10, 14, 24, 255]) : d.fromSeed && d.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? ta(s, a, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: d.fromSeed
    }) : i, b = d.fadeToBlack ? Na(s, a, [10, 14, 24, 255]) : d.toSeed && d.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? ta(s, a, {
      frameIndex: t.playhead.value + 8,
      clipSeed: d.toSeed,
      includeChromaPatch: !0
    }) : i, k = t.graph.nodes.find((p) => p.kind === "output"), x = k ? t.graph.edges.find((p) => p.toNodeId === k.id) : void 0;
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
        secondarySources: { secondary: b },
        luts: o
      }) : ya(
        {
          graph: p,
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
    sourceFrame: i,
    luts: o
  }) : ya(
    {
      graph: t.graph,
      sourceFrame: i,
      luts: o
    },
    t.capability
  );
}
const As = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let ua = null;
function ma(t, s = {}) {
  const a = s.videoCodec ?? "h264_videotoolbox", i = s.container ?? (a === "prores_ks" ? "mov" : "mp4");
  return {
    container: i,
    videoCodec: a,
    audioCodec: s.audioCodec ?? (a === "prores_ks" ? "pcm_s16le" : "aac"),
    width: s.width ?? t.settings.width,
    height: s.height ?? t.settings.height,
    fps: s.fps ?? t.settings.fps,
    bitrateKbps: s.bitrateKbps ?? 18e3,
    pixelFormat: s.pixelFormat ?? (a === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: s.outputFileName ?? `${t.id}-rev${t.revision}.${i}`
  };
}
function zs(t, s, a) {
  const i = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (S) => S.kind !== "take-candidates"
  ), d = t.tracks.length - o.length, c = o.reduce(
    (S, f) => S + f.clips.length,
    0
  ), b = t.tracks.reduce((S, f) => S + f.clips.length, 0);
  if (s === "otio") {
    const S = Ma(t, "otio", a);
    return {
      format: s,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${i}.otio`,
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
  if (s === "fcpxml") {
    const S = Ma(t, "fcpxml", a);
    return {
      format: s,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${i}.fcpxml`,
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
  const k = ma(t, a.localRender), x = a.alphaMode ?? "none", p = a.outputDir ?? ".work/renders";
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
function Zt(t, s, a = {}) {
  const i = a.provider !== void 0 ? a.provider : ua;
  if (!i)
    return zs(t, s, a);
  const o = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const f = i.serializeProjectToOtio(t, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), g = i.validateOtioDocument(f.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: f.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((_) => `${_.path}: ${_.message}`),
      warnings: f.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const f = i.exportProjectToFcpxml(t, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), g = i.validateFcpxmlDocument(
      f.xml,
      t
    );
    return {
      format: s,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: f.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((_) => `${_.path}: ${_.message}`),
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
  const d = i.createDefaultLocalRenderSpec(
    t,
    a.localRender
  ), c = a.outputDir ?? ".work/renders";
  let b = a.overlayAssets;
  if (!b && a.captureOverlayAssets) {
    const f = a.captureOverlayAssets(t, d, { outputDir: c });
    f && typeof f == "object" && !("then" in f && typeof f.then == "function") && (b = f);
  }
  const k = b !== void 0 && Object.keys(b).length > 0, x = i.planFfmpegRender(t, d, {
    outputDir: c,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...k ? { commercialMotionOverlayMap: b } : {}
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
async function Ls(t, s, a = {}) {
  if (s === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return Zt(t, s, {
        ...a,
        captureOverlayAssets: void 0
      });
    const i = a.provider !== void 0 ? a.provider : ua, o = i ? i.createDefaultLocalRenderSpec(t, a.localRender) : ma(t, a.localRender), d = a.outputDir ?? ".work/renders", b = {
      ...await a.captureOverlayAssets(t, o, {
        outputDir: d,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return Zt(t, s, {
      ...a,
      overlayAssets: b
    });
  }
  return Zt(t, s, a);
}
function Ma(t, s, a = {}) {
  const i = a.id ?? `exp_${s}_${t.exportManifests.length + 1}`, o = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (s === "otio")
    return ea.parse({
      id: i,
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
    return ea.parse({
      id: i,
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
  const d = a.provider !== void 0 ? a.provider : ua, c = d ? d.createDefaultLocalRenderSpec(t, a.localRender) : ma(t, a.localRender);
  return ea.parse({
    id: i,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: o
  });
}
const $t = 0.25, Dt = 8, na = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Bs(t, s) {
  const a = Gt(t), i = Gt(s);
  return a.num === i.num && a.den === i.den;
}
function ca(t, s) {
  return Bs(t.rate, s) ? { value: t.value, rate: s } : La(t, s, "nearest");
}
function Vn(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const a = s.clips.find((i) => i.id === t.selectedClipId);
    if (a) return a;
  }
  return null;
}
function jt(t, s) {
  return ca(t.sourceRange.duration, s).value;
}
function Hs(t, s = 15) {
  const a = t.settings.fps, i = Math.max(1, Math.round(a));
  let o = i * s;
  for (const d of t.tracks)
    for (const c of d.clips) {
      const b = c.timelineStart.value + jt(c, a);
      b > o && (o = b);
    }
  return Math.max(i, o);
}
function Ia(t, s) {
  if (s === "in")
    return na.find((i) => i > t + 1e-6) ?? Dt;
  for (let a = na.length - 1; a >= 0; a--) {
    const i = na[a];
    if (i < t - 1e-6)
      return i;
  }
  return $t;
}
function Ws(t) {
  const s = t.settings.fps, a = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const d = ca(o.time, s);
          d.value >= 0 && a.push({
            id: o.beat.id,
            frame: d.value,
            time: d,
            isDownbeat: o.beat.isDownbeat,
            strength: o.beat.strength,
            barIndex: o.beat.barIndex,
            beatIndex: o.beat.beatIndex,
            trackId: i.id,
            clipId: null
          });
        }
      for (const o of i.clips) {
        if (!o.enabled) continue;
        const d = ca(o.sourceRange.duration, s);
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || ns(c.time, d) > 0) continue;
          const b = is(o.timelineStart, c.time, s);
          b.value >= 0 && a.push({
            id: c.id,
            frame: b.value,
            time: b,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: i.id,
            clipId: o.id
          });
        }
      }
    }
  return a.sort((i, o) => i.frame !== o.frame ? i.frame - o.frame : i.isDownbeat !== o.isDownbeat ? i.isDownbeat ? -1 : 1 : i.strength !== o.strength ? o.strength - i.strength : i.id.localeCompare(o.id)), a;
}
function Vs(t, s, a) {
  const i = Math.max(0, Math.floor(t)), o = Math.max(1, i), d = Math.max(1, Math.round(s)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, b = Math.max(1, Math.round(d * c)), k = [4, 5, 3, 2].find(
    (f) => b >= f && b % f === 0
  ), x = k ?? (b >= 4 ? 4 : Math.max(1, b)), p = [];
  let S = -1;
  for (let f = 0; f <= i; f += b) {
    f !== S && (p.push({
      frame: f,
      pct: Math.min(100, f / o * 100),
      label: Kt(rt(f, s)),
      isMajor: !0
    }), S = f);
    for (let g = 1; g < x; g += 1) {
      const _ = k ? f + b / k * g : f + Math.round(b * g / x);
      _ <= S || _ >= f + b || _ > i || (p.push({
        frame: _,
        pct: Math.min(100, _ / o * 100),
        label: "",
        isMajor: !1
      }), S = _);
    }
  }
  return p;
}
function Us(t, s = 48) {
  let a = 2166136261;
  for (let d = 0; d < t.length; d++)
    a ^= t.charCodeAt(d), a = Math.imul(a, 16777619);
  const i = [], o = Math.max(8, s);
  for (let d = 0; d < o; d++) {
    a = Math.imul(a ^ d + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, b = 0.5 + 0.5 * Math.sin(d / o * Math.PI * 6), k = 0.2 + (0.45 * c + 0.3 * b);
    i.push(Number(Math.min(0.95, Math.max(0.18, k)).toFixed(3)));
  }
  return i;
}
function Un(t) {
  return os(t);
}
function Zn(t, s) {
  return rs(t, s);
}
const _a = Object.freeze([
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
]), Kn = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Gn = Object.freeze([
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
function Xn(t, s = 120, a = 48e3) {
  const i = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, s)), d = Math.round(i * a), c = new Float32Array(d), b = Math.round(60 / o * a), k = Math.round(0.025 * a);
  for (let x = 0; x < d; x += b) {
    const p = Math.min(d, x + k);
    for (let S = x; S < p; S += 1) {
      const f = 1 - (S - x) / k, g = (S - x) / a;
      c[S] = 0.85 * f * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return c;
}
const Ua = "ovs.workbench.layout.v1", Za = 356, It = 304, Zs = 580, Ka = 312, _t = 240, Ks = 540, Ga = 260, ia = 168, Gs = 52, Ht = 8, Xa = 42, Xs = 360, qs = 260, Ys = 300, qa = {
  compact: 38,
  standard: 52,
  wide: 74
};
function tt(t, s, a) {
  const i = Math.max(s, a), o = Math.round(t);
  return Math.max(s, Math.min(i, o));
}
function Ya(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Js(t, s, a) {
  const i = (s ? Ht : 0) + (a ? Ht : 0), c = (s ? It : 0) + (a ? _t : Xa) + i, b = Math.min(
    Xs,
    Math.max(qs, t - c)
  );
  return t < 480 ? Math.min(b, Math.max(180, Math.floor(t * 0.45))) : b;
}
function oa(t, s, a, i) {
  const o = Number.isFinite(t) && t > 0 ? t : 1440, d = Number.isFinite(s) && s > 0 ? s : 900, c = i?.leftHubActive ?? !0, b = i?.rightDrawerOpen ?? !0, k = (c ? Ht : 0) + (b ? Ht : 0), x = Js(
    o,
    c,
    b
  ), p = Math.max(
    180,
    Math.min(Zs, Math.floor(o * 0.45))
  ), S = Math.max(
    180,
    Math.min(Ks, Math.floor(o * 0.4))
  );
  let f, g, _, L, F, U;
  if (c && b) {
    const Y = Math.max(
      0,
      Math.floor(o - k - x)
    ), B = Math.min(It, p), w = Math.min(_t, S);
    f = tt(a.leftHubWidth, B, p), g = tt(
      a.rightDrawerWidth,
      w,
      S
    );
    let T = f + g - Y;
    if (T > 0) {
      const V = Math.max(0, g - w), G = Math.min(T, V);
      g -= G, T -= G;
    }
    if (T > 0) {
      const V = Math.max(0, f - B), G = Math.min(T, V);
      f -= G, T -= G;
    }
    if (T > 0) {
      const V = Math.min(T, Math.max(0, g - 160));
      g -= V, T -= V;
    }
    if (T > 0) {
      const V = Math.min(T, Math.max(0, f - 180));
      f -= V, T -= V;
    }
    if (T > 0) {
      const V = Math.min(T, g);
      g -= V, T -= V, f = Math.max(0, f - T);
    }
    const te = Math.max(
      0,
      Math.floor(o - g - k - x)
    ), A = Math.max(
      0,
      Math.floor(o - f - k - x)
    );
    L = Math.max(f, Math.min(p, te)), _ = Math.min(It, L), U = Math.max(g, Math.min(S, A)), F = Math.min(_t, U);
  } else if (c) {
    const Y = Math.max(
      0,
      Math.floor(
        o - Xa - k - x
      )
    );
    L = Math.max(
      Math.min(It, Y),
      Math.min(p, Y)
    ), _ = Math.min(It, L), f = tt(a.leftHubWidth, _, L), U = S, F = Math.min(_t, U), g = tt(a.rightDrawerWidth, F, U);
  } else if (b) {
    const Y = Math.max(
      0,
      Math.floor(o - k - x)
    );
    U = Math.max(
      Math.min(_t, Y),
      Math.min(S, Y)
    ), F = Math.min(_t, U), g = tt(a.rightDrawerWidth, F, U), L = p, _ = Math.min(It, L), f = tt(a.leftHubWidth, _, L);
  } else
    L = p, _ = Math.min(It, L), f = tt(a.leftHubWidth, _, L), U = S, F = Math.min(_t, U), g = tt(a.rightDrawerWidth, F, U);
  const K = Gs + Ht, q = Math.max(
    0,
    Math.floor(d - K - ia)
  ), Q = Math.min(
    Ys,
    q
  ), $ = Math.max(
    ia,
    Math.floor(d - K - Q)
  ), E = Math.min(ia, $), H = tt(
    a.timelineHeight,
    E,
    $
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: g,
    timelineHeight: H,
    bounds: {
      leftMin: _,
      leftMax: L,
      rightMin: F,
      rightMax: U,
      timelineMin: E,
      timelineMax: $
    }
  };
}
function Qs() {
  const t = {
    leftHubWidth: Za,
    rightDrawerWidth: Ka,
    timelineHeight: Ga,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const s = window.localStorage.getItem(Ua);
    if (!s) return t;
    const a = JSON.parse(s);
    if (!a || typeof a != "object") return t;
    const i = a, o = typeof i.leftHubWidth == "number" && Number.isFinite(i.leftHubWidth) && i.leftHubWidth > 0 ? Math.round(i.leftHubWidth) : t.leftHubWidth, d = typeof i.rightDrawerWidth == "number" && Number.isFinite(i.rightDrawerWidth) && i.rightDrawerWidth > 0 ? Math.round(i.rightDrawerWidth) : t.rightDrawerWidth, c = typeof i.timelineHeight == "number" && Number.isFinite(i.timelineHeight) && i.timelineHeight > 0 ? Math.round(i.timelineHeight) : t.timelineHeight, b = Ya(i.trackDensity) ? i.trackDensity : t.trackDensity;
    return {
      leftHubWidth: o,
      rightDrawerWidth: d,
      timelineHeight: c,
      trackDensity: b
    };
  } catch {
    return t;
  }
}
function en(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Ua,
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
function Ta() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, s = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: s };
}
function qn(t, s) {
  const a = s?.leftHubActive ?? !0, i = s?.rightDrawerOpen ?? !0, [o, d] = r.useState(
    () => Qs()
  ), [c, b] = r.useState(() => Ta()), [k, x] = r.useState("none"), [p, S] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const G = () => {
      const ae = t.current?.getBoundingClientRect(), ie = Ta(), de = ae && Number.isFinite(ae.width) && ae.width > 0 ? Math.round(ae.width) : ie.width, je = ae && Number.isFinite(ae.height) && ae.height > 0 ? Math.round(ae.height) : ie.height;
      b(
        (he) => he.width === de && he.height === je ? he : { width: de, height: je }
      );
    };
    G(), window.addEventListener("resize", G);
    let W = null;
    return typeof ResizeObserver < "u" && t.current && (W = new ResizeObserver((X) => {
      const ae = X[0];
      if (!ae) return;
      const { width: ie, height: de } = ae.contentRect;
      if (ie > 0 && de > 0) {
        const je = Math.round(ie), he = Math.round(de);
        b(
          (y) => y.width === je && y.height === he ? y : { width: je, height: he }
        );
      }
    }), W.observe(t.current)), () => {
      window.removeEventListener("resize", G), W?.disconnect();
    };
  }, [t]);
  const f = r.useMemo(
    () => oa(
      c.width,
      c.height,
      {
        leftHubWidth: o.leftHubWidth,
        rightDrawerWidth: o.rightDrawerWidth,
        timelineHeight: o.timelineHeight
      },
      { leftHubActive: a, rightDrawerOpen: i }
    ),
    [
      c.width,
      c.height,
      o.leftHubWidth,
      o.rightDrawerWidth,
      o.timelineHeight,
      a,
      i
    ]
  ), { bounds: g, leftHubWidth: _, rightDrawerWidth: L, timelineHeight: F } = f, U = o.trackDensity, K = qa[U], q = r.useCallback(
    (G) => {
      d((W) => {
        const X = G(W);
        return en(X), X;
      });
    },
    []
  ), Q = r.useCallback(
    (G) => {
      Number.isFinite(G) && q((W) => {
        const X = oa(
          c.width,
          c.height,
          {
            leftHubWidth: W.leftHubWidth,
            rightDrawerWidth: W.rightDrawerWidth,
            timelineHeight: W.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: i }
        ), ae = tt(
          G,
          X.bounds.leftMin,
          X.bounds.leftMax
        ), ie = a && i && W.rightDrawerWidth > X.rightDrawerWidth ? X.rightDrawerWidth : W.rightDrawerWidth;
        return W.leftHubWidth === ae && W.rightDrawerWidth === ie ? W : { ...W, leftHubWidth: ae, rightDrawerWidth: ie };
      });
    },
    [c.width, c.height, a, i, q]
  ), $ = r.useCallback(() => {
    Q(Za);
  }, [Q]), E = r.useCallback(
    (G) => {
      Number.isFinite(G) && q((W) => {
        const X = oa(
          c.width,
          c.height,
          {
            leftHubWidth: W.leftHubWidth,
            rightDrawerWidth: W.rightDrawerWidth,
            timelineHeight: W.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: i }
        ), ae = tt(
          G,
          X.bounds.rightMin,
          X.bounds.rightMax
        ), ie = a && i && W.leftHubWidth > X.leftHubWidth ? X.leftHubWidth : W.leftHubWidth;
        return W.rightDrawerWidth === ae && W.leftHubWidth === ie ? W : { ...W, leftHubWidth: ie, rightDrawerWidth: ae };
      });
    },
    [c.width, c.height, a, i, q]
  ), H = r.useCallback(() => {
    E(Ka);
  }, [E]), Y = r.useCallback(
    (G) => {
      if (!Number.isFinite(G)) return;
      const W = tt(
        G,
        g.timelineMin,
        g.timelineMax
      );
      q(
        (X) => X.timelineHeight === W ? X : { ...X, timelineHeight: W }
      );
    },
    [g.timelineMin, g.timelineMax, q]
  ), B = r.useCallback(() => {
    const G = tt(
      Ga,
      g.timelineMin,
      g.timelineMax
    );
    q((W) => ({ ...W, timelineHeight: G }));
  }, [g.timelineMin, g.timelineMax, q]), w = r.useCallback(
    (G) => {
      Ya(G) && q(
        (W) => W.trackDensity === G ? W : { ...W, trackDensity: G }
      );
    },
    [q]
  ), T = r.useCallback(() => {
    x((G) => G === "preview" ? "none" : "preview");
  }, []), te = r.useCallback(() => {
    x((G) => G === "timeline" ? "none" : "timeline");
  }, []), A = r.useCallback(() => {
    x("none");
  }, []), V = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${_}px`,
      "--aio-right-drawer-width": `${L}px`,
      "--aio-timeline-height": `${F}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [_, L, F, K]
  );
  return {
    leftHubWidth: _,
    rightDrawerWidth: L,
    timelineHeight: F,
    trackDensity: U,
    trackRowHeight: K,
    bounds: g,
    expandedZone: k,
    isResizing: p,
    layoutStyle: V,
    setLeftHubWidth: Q,
    resetLeftHubWidth: $,
    setRightDrawerWidth: E,
    resetRightDrawerWidth: H,
    setTimelineHeight: Y,
    resetTimelineHeight: B,
    setTrackDensity: w,
    toggleExpandPreview: T,
    toggleExpandTimeline: te,
    restoreExpandedZone: A,
    setIsResizing: S
  };
}
const tn = 16;
function Yn({
  testId: t,
  orientation: s,
  ariaLabel: a,
  value: i,
  min: o,
  max: d,
  reverseDelta: c = !1,
  stepPx: b = tn,
  title: k,
  onResizeStart: x,
  onResize: p,
  onResizeEnd: S,
  onReset: f
}) {
  const [g, _] = r.useState(!1), L = r.useRef(null), F = r.useRef(null), U = r.useRef({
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
      if (L.current = null, F.current = null, $.cleanup(), $.captureElement && typeof $.captureElement.releasePointerCapture == "function")
        try {
          $.captureElement.releasePointerCapture($.pointerId);
        } catch {
        }
      _(!1), U.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    K();
  }, [K]);
  const q = ($) => {
    if (typeof $.button == "number" && $.button !== 0) return;
    $.preventDefault(), $.stopPropagation(), K();
    const E = $.currentTarget, H = $.pointerId;
    if (F.current = H, typeof E.setPointerCapture == "function")
      try {
        E.setPointerCapture(H);
      } catch {
      }
    const Y = s === "vertical" ? $.clientX : $.clientY, B = i, w = (te) => {
      const A = te;
      if (F.current !== null && typeof A.pointerId == "number" && A.pointerId !== F.current)
        return;
      const V = U.current, G = V.orientation === "vertical" ? A.clientX : A.clientY;
      if (!Number.isFinite(G)) return;
      const W = G - Y, X = V.reverseDelta ? -W : W, ae = Math.max(
        V.min,
        Math.min(Math.max(V.min, V.max), Math.round(B + X))
      );
      V.onResize(ae);
    }, T = (te) => {
      te.type !== "blur" && F.current !== null && typeof te.pointerId == "number" && te.pointerId !== F.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T), window.addEventListener("blur", T)), L.current = {
      startPos: Y,
      startValue: B,
      pointerId: $.pointerId,
      captureElement: E,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), window.removeEventListener("blur", T));
      }
    }, _(!0), x?.();
  }, Q = ($) => {
    let E = 0;
    if (s === "vertical" ? $.key === "ArrowRight" ? E = 1 : $.key === "ArrowLeft" && (E = -1) : $.key === "ArrowDown" ? E = 1 : $.key === "ArrowUp" && (E = -1), E === 0) return;
    $.preventDefault();
    const H = (c ? -E : E) * b, Y = Math.max(
      o,
      Math.min(Math.max(o, d), Math.round(i + H))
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
      "aria-valuenow": Math.round(i),
      tabIndex: 0,
      title: k ?? a,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${s === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: q,
      onKeyDown: Q,
      onDoubleClick: ($) => {
        $.preventDefault(), $.stopPropagation(), f();
      }
    }
  );
}
function an(t, s) {
  const a = s?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function sn(t, s, a, i, o, d) {
  if (d > 0)
    return `Orca Bots · Needs Me ${d}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function nn(t, s) {
  const a = s?.status ?? "not_connected", i = s?.branch ? ` · ${s.branch}` : "", o = s?.pendingChangeSummary?.length ?? 0;
  switch (a) {
    case "bound_clean":
      return {
        label: `GitHub${i || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: o > 0 ? `GitHub${i} · ${o}` : `GitHub${i || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function Jn({
  projectName: t,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: o = null,
  splitCompareOpen: d = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: b,
  orcaHostProbe: k,
  activeBotCount: x,
  pendingProposalCount: p,
  pendingNeedsMeCount: S = 0,
  githubBinding: f,
  orcaPopoverOpen: g,
  githubPopoverOpen: _,
  systemPopoverOpen: L,
  onRenameProject: F,
  onToggleOrcaPopover: U,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: q,
  onTogglePluginProposals: Q,
  onOpenExportModal: $,
  onToggleLocale: E,
  onToggleSystemPopover: H
}) {
  const [Y, B] = r.useState(!1), [w, T] = r.useState(t), te = () => {
    B(!1);
    const X = w.trim();
    X && X !== t ? F(X) : T(t);
  }, A = an(k, b), V = sn(
    s,
    k,
    b,
    x,
    p,
    S
  ), G = nn(s, f), W = p + S;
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
              onChange: (X) => T(X.target.value),
              onBlur: te,
              onKeyDown: (X) => {
                X.key === "Enter" && te(), X.key === "Escape" && (T(t), B(!1));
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
                T(t), B(!0);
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
                  i ?? "Orca 原生协作群",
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
              onClick: Q,
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${W})` : `Proposals / Needs Me (${W})` })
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
              onClick: q,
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
                /* @__PURE__ */ e.jsx("span", { children: V })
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
              onClick: E,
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
const on = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function rn(t, s, a) {
  const i = a?.x ?? 0.5, o = a?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + i * 80),
      y: Math.round(555 + o * 24)
    };
  const d = on[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(d.x + (i - 0.5) * 90),
    y: Math.round(d.y + (o - 0.5) * 40)
  };
}
function ln(t, s, a) {
  if (t && typeof t.querySelector == "function") {
    const i = s.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (o) {
      const d = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const b = s.relativeOffset?.x ?? 0.5, k = s.relativeOffset?.y ?? 0.5, x = c.left - d.left + c.width * b, p = c.top - d.top + c.height * k, S = Math.max(24, d.width - 320), f = Math.max(24, d.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(S, x))),
          y: Math.round(Math.max(12, Math.min(f, p)))
        };
      }
    }
  }
  return rn(s.targetAnchor, a, s.relativeOffset);
}
function Ja(t, s) {
  const a = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - a <= i;
}
function Qn({
  presence: t,
  containerRef: s,
  hidden: a = !1,
  nowMs: i
}) {
  const [o, d] = r.useState(
    () => i ?? Date.now()
  ), [c, b] = r.useState(0), k = i ?? o;
  r.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    d(Date.now());
    const p = setInterval(() => {
      d(Date.now());
    }, 1e3);
    return () => clearInterval(p);
  }, [i, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const p = () => b((f) => f + 1);
    window.addEventListener("resize", p);
    const S = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), S !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(S);
    };
  }, [t, a]);
  const x = r.useMemo(
    () => t.filter((p) => Ja(p, k)).map((p, S) => ({
      bot: p,
      point: ln(s?.current, p, S)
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
const dn = 8, Lt = 0.05, cn = 184;
function Ea(t) {
  let s = !0, a = !1;
  const i = () => {
    a || (a = !0, t.onEndTransaction?.());
  }, o = (k) => {
    s && t.onMove(k);
  }, d = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", b), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (s) {
      s = !1, d();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, b = () => {
    if (s) {
      s = !1, d();
      try {
        t.onCommit();
      } catch (k) {
        t.onCommitError?.(k);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", b), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => s,
    dispose: () => {
      c();
    }
  };
}
function un() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (s, a, i) => s === "Enter" ? t ? !1 : (t = !0, a(), !0) : s === "Escape" ? t ? !1 : (t = !0, i(), !0) : !1,
    handleExplicitSave: (s) => t ? !1 : (t = !0, s(), !0),
    handleBlur: (s, a) => t || s ? !1 : (t = !0, a(), !0)
  };
}
function mn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function pn(t, s) {
  const a = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, i = /* @__PURE__ */ new Map();
  for (const o of t) {
    a[o.kind] += 1;
    const d = a[o.kind];
    if (o.kind === "video") {
      const c = `V${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? d === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? d === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return i;
}
function hn(t) {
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
function bn(t, s) {
  const a = Math.max(1, jt(t, s)), o = Math.max(0, t.sourceRange.startTime.value) + a;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const d = t.metadata?.mediaDurationFrames;
  return typeof d == "number" && Number.isFinite(d) && d > 0 ? Math.max(o, Math.round(d)) : o;
}
function xn(t, s) {
  const a = t >= 0 ? "+" : "", i = (t / Math.max(1, s)).toFixed(2);
  return `${a}${t}f / ${a}${i}s`;
}
function $a(t) {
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
function ei({
  locale: t,
  project: s,
  tracks: a,
  playhead: i,
  selectedClipId: o,
  botPresence: d,
  botActions: c,
  canUndo: b = !1,
  canRedo: k = !1,
  lastTimelineError: x = null,
  nowMs: p,
  onSelectClip: S,
  onScrubPlayhead: f,
  onSplitAtPlayhead: g,
  onSplitClipAtFrame: _,
  onMoveClip: L,
  onTrimClip: F,
  onRippleDeleteClip: U,
  onCloseTrackGaps: K,
  onSnapCutsToBeats: q,
  onToggleTrackSolo: Q,
  onToggleTrackMute: $,
  onToggleTrackLock: E,
  onAddVideoTrack: H,
  onAddAudioTrack: Y,
  onInsertMediaClip: B,
  onUpsertSubtitleCue: w,
  onUndo: T,
  onRedo: te,
  onBeginTimelineTransaction: A,
  onEndTimelineTransaction: V,
  trackDensity: G,
  onChangeTrackDensity: W,
  isExpanded: X = !1,
  onToggleExpand: ae
}) {
  const [ie, de] = r.useState("select"), [je, he] = r.useState(!0), [y, _e] = r.useState(1), [De, We] = r.useState("standard"), Fe = G ?? De, Ve = r.useCallback(
    (l) => {
      W ? W(l) : We(l);
    },
    [W]
  ), ge = r.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const M = Math.max($t, Math.min(Dt, l)), n = Math.round(M / Lt) * Lt, h = Math.max($t, Math.min(Dt, n));
    return Number(h.toFixed(2));
  }, []), [Ue, Ae] = r.useState(!1), [Te, ne] = r.useState(null), [ce, Ne] = r.useState(
    null
  ), [me, Me] = r.useState(null), [be, xe] = r.useState(null), [Le, ke] = r.useState(null), [Ce, ye] = r.useState(
    () => p ?? Date.now()
  ), fe = r.useRef(null), Re = r.useRef(null), Pe = r.useRef(null), Be = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), ze = r.useRef(null), v = r.useRef(null), J = r.useRef(null);
  J.current = me;
  const Z = r.useRef(null);
  Z.current = be;
  const ue = r.useRef(
    un()
  ), we = r.useRef(null), He = r.useRef(null), j = p ?? Ce;
  r.useEffect(() => {
    if (p !== void 0 || d.length === 0) return;
    ye(Date.now());
    const l = setInterval(() => {
      ye(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [p, d]), r.useEffect(() => () => {
    we.current?.dispose(), we.current = null, ze.current && clearTimeout(ze.current), v.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v.current);
  }, []);
  const O = r.useCallback((l) => {
    ke(l), ze.current && clearTimeout(ze.current), ze.current = setTimeout(() => {
      ke(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!x) {
      He.current = null;
      return;
    }
    x !== He.current && (He.current = x, O(x));
  }, [x, O]);
  const P = s.settings.fps, oe = Hs(s, 15), ee = y < 1 ? Math.max(oe, Math.round(oe / y)) : oe, m = r.useMemo(
    () => a.reduce((l, M) => l + M.clips.length, 0),
    [a]
  ) === 0, R = r.useMemo(
    () => pn(a, t),
    [a, t]
  ), Ke = r.useMemo(() => Ws(s), [s]), Je = r.useMemo(
    () => Ke.filter((l) => l.isDownbeat).map((l) => l.frame),
    [Ke]
  ), Xe = r.useMemo(
    () => ls(s),
    [s]
  ), at = r.useMemo(
    () => Vs(ee, P, y),
    [ee, P, y]
  ), lt = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, ee) * 100)
  );
  Be.current = { zoom: y, displayTotalFrames: ee, playheadPct: lt };
  const qe = r.useCallback(
    (l, M) => {
      const n = l.getBoundingClientRect(), h = fe.current?.getBoundingClientRect() ?? null, D = l.scrollLeft, I = l.clientWidth > 0 ? l.clientWidth : n.width, C = h && h.width > 0 ? Math.max(0, h.left - n.left + D) : cn, re = h && h.width > 0 ? h.width : l.scrollWidth > C ? l.scrollWidth - C : I > C ? Math.max(
        1,
        (M > 1 ? I * M : I) - C
      ) : 0, $e = l.scrollWidth > I ? l.scrollWidth - I : M > 1 && I > 0 ? Math.max(0, Math.round(I * M) - I) : 0;
      return {
        scrollRect: n,
        rulerRect: h,
        oldScrollLeft: D,
        viewportWidth: I,
        gutterWidth: C,
        trackWidth: re,
        maxScrollLeft: $e
      };
    },
    []
  ), pt = r.useCallback(
    (l) => {
      const M = Re.current;
      if (!M) return;
      const n = Be.current, h = qe(M, n.zoom);
      if (h.trackWidth <= 0) return;
      let D;
      if (typeof l == "number" && Number.isFinite(l))
        D = l;
      else {
        const $e = h.scrollRect.left + h.gutterWidth - h.oldScrollLeft + n.playheadPct / 100 * h.trackWidth, Ye = h.scrollRect.left + h.gutterWidth, dt = h.scrollRect.left + h.viewportWidth;
        $e >= Ye && $e <= dt ? D = $e : D = Ye + Math.max(0, dt - Ye) / 2;
      }
      const I = D - h.scrollRect.left - h.gutterWidth, re = (h.oldScrollLeft + I) / h.trackWidth * Math.max(1, n.displayTotalFrames);
      Pe.current = {
        anchorFrame: re,
        anchorViewportOffset: I,
        gutterWidth: h.gutterWidth
      };
    },
    [qe]
  ), Qe = r.useCallback(
    (l, M) => {
      Pe.current || pt(M), _e((n) => {
        const h = typeof l == "function" ? l(n) : l;
        return ge(h);
      });
    },
    [pt, ge]
  );
  r.useLayoutEffect(() => {
    const l = Pe.current;
    if (!l) return;
    Pe.current = null;
    const M = Re.current;
    if (!M) return;
    const n = qe(M, y);
    if (n.trackWidth <= 0) return;
    const D = l.anchorFrame / Math.max(1, ee) * n.trackWidth - l.anchorViewportOffset, I = Math.max(
      0,
      Math.min(n.maxScrollLeft, Math.round(D))
    );
    M.scrollLeft = I;
  }, [y, ee, qe]), r.useEffect(() => {
    const l = Re.current;
    if (!l) return;
    const M = (n) => {
      if (!(n.ctrlKey || n.metaKey)) return;
      n.preventDefault();
      const h = n.deltaY < 0, D = h ? 1.2 : 1 / 1.2;
      Qe((I) => {
        let C = ge(I * D);
        return h && C <= I && I < Dt ? C = ge(I + Lt) : !h && C >= I && I > $t && (C = ge(I - Lt)), C;
      }, n.clientX);
    };
    return l.addEventListener("wheel", M, { passive: !1 }), () => {
      l.removeEventListener("wheel", M);
    };
  }, [ge, Qe]);
  const ft = r.useCallback(
    (l) => {
      const M = l && l > 0 ? l : fe.current?.getBoundingClientRect().width || 960, n = Math.max(1, ee / Math.max(1, P));
      return Math.max(10, M / n);
    },
    [ee, P]
  ), vt = r.useCallback(
    (l) => {
      const M = [];
      for (const n of a)
        for (const h of n.clips) {
          if (l && h.id === l) continue;
          const D = h.timelineStart.value, I = D + jt(h, P);
          M.push(D, I);
        }
      return M;
    },
    [a, P]
  ), et = r.useCallback(
    (l, M) => ds({
      rawFrame: l,
      snappingEnabled: je,
      snapTolerancePx: dn,
      zoomPxPerSec: ft(M?.laneWidthPx),
      fps: P,
      playheadFrame: M?.excludePlayhead ? -1 : i.value,
      clipEdgeFrames: vt(M?.excludeClipId),
      downbeatFrames: Je
    }),
    [
      je,
      ft,
      P,
      i.value,
      vt,
      Je
    ]
  ), Ge = r.useCallback(
    (l) => l ? a.find((M) => M.clips.some((n) => n.id === l)) ?? null : null,
    [a]
  ), Ie = r.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const n = R.get(l.id)?.shortLabel ?? l.name;
      return O(
        t === "zh-CN" ? `「${n}」轨道已锁定，请先解锁后再编辑` : `Track "${n}" is locked. Unlock it before editing.`
      ), !0;
    },
    [R, O, t]
  ), nt = r.useCallback(() => {
    if (!o) return;
    const l = Ge(o);
    Ie(l) || g(o);
  }, [o, Ge, Ie, g]), kt = r.useCallback(() => {
    if (!o || !U) return;
    const l = Ge(o);
    Ie(l) || (U(o), O(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    U,
    Ge,
    Ie,
    O,
    t
  ]), gt = r.useCallback(() => {
    const l = Ge(o), M = l && l.kind === "video" ? l : a.find((n) => n.kind === "video") ?? a[0];
    M && (Ie(M) || K(M.id));
  }, [o, Ge, a, Ie, K]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const l = (M) => {
      if (mn(M.target)) return;
      const n = M.key.toLowerCase();
      if ((M.metaKey || M.ctrlKey) && n === "b") {
        M.preventDefault(), nt();
        return;
      }
      if (!(M.metaKey || M.ctrlKey || M.altKey)) {
        if (M.shiftKey && n === "z") {
          M.preventDefault(), _e(1);
          return;
        }
        if (n === "a" || n === "v") {
          M.preventDefault(), de("select"), ne(null);
          return;
        }
        if (n === "b") {
          M.preventDefault(), de("blade");
          return;
        }
        if (n === "n") {
          M.preventDefault(), he((h) => !h);
          return;
        }
        (M.key === "Delete" || M.key === "Backspace") && o && U && (M.preventDefault(), kt());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    nt,
    kt,
    o,
    U
  ]);
  const Ct = r.useCallback(
    (l, M) => {
      const n = Math.max(1, M.width), h = Math.min(1, Math.max(0, (l - M.left) / n)), D = Math.min(oe, Math.round(h * ee)), I = et(D, {
        excludePlayhead: !0,
        laneWidthPx: n
      });
      Ne(I.guideFrame), f(rt(I.frame, P));
    },
    [oe, ee, et, f, P]
  ), Rt = (l) => {
    if (l.button !== 0) return;
    const M = fe.current;
    if (!M) return;
    l.preventDefault(), we.current?.dispose(), we.current = null;
    let n = null;
    const h = () => {
      v.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(v.current), v.current = null), n = null;
    }, D = () => {
      v.current = null, !(n === null || !fe.current) && (Ct(n, fe.current.getBoundingClientRect()), n = null);
    }, I = Ea({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: A,
      onEndTransaction: () => {
        we.current = null, V?.();
      },
      onMove: (C) => {
        n = C.clientX, typeof requestAnimationFrame == "function" ? v.current === null && (v.current = requestAnimationFrame(D)) : D();
      },
      onCommit: () => {
        const C = n;
        h(), C !== null && fe.current && Ct(C, fe.current.getBoundingClientRect()), Ne(null);
      },
      onAbort: () => {
        h(), Ne(null);
      },
      onCommitError: (C) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", C);
      }
    });
    we.current = I;
    try {
      const C = M.getBoundingClientRect();
      Ct(l.clientX, C);
    } catch (C) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", C), I.dispose();
    }
  }, ht = (l, M, n, h) => {
    if (l.button !== 0 || ie === "blade" && M === "move" || (l.stopPropagation(), Ie(n))) return;
    we.current?.dispose(), we.current = null;
    const I = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), C = Math.max(1, I?.width ?? 960), re = h.timelineStart.value, $e = Math.max(1, jt(h, P)), Ye = re + $e, dt = Math.max(0, h.sourceRange.startTime.value), At = bn(h, P);
    let bt = 0, le;
    if (n.kind === "video" || n.kind === "subtitle")
      for (const ve of n.clips) {
        if (ve.id === h.id) continue;
        const se = ve.timelineStart.value, St = se + jt(ve, P);
        St <= re && St > bt && (bt = St), se >= Ye && (le === void 0 || se < le) && (le = se);
      }
    S(h.id);
    const Oe = {
      kind: M,
      clipId: h.id,
      sourceTrackId: n.id,
      sourceTrackKind: n.kind,
      startClientX: l.clientX,
      origStartFrame: re,
      origDurationFrames: $e,
      origSourceInFrame: dt,
      mediaDurationFrames: At,
      minNeighborStartFrame: bt,
      maxNeighborEndFrame: le,
      laneWidthPx: C,
      currentStartFrame: re,
      currentDurationFrames: $e,
      targetTrackId: n.id,
      targetTrackKind: n.kind,
      deltaFrames: 0
    };
    Me(Oe), J.current = Oe;
    const Se = (ve) => {
      const se = J.current;
      if (!se) return;
      const St = ve.clientX - se.startClientX, Jt = Math.round(St / se.laneWidthPx * ee);
      if (se.kind === "move") {
        const Mt = Math.max(0, se.origStartFrame + Jt), yt = et(Mt, {
          excludeClipId: se.clipId,
          laneWidthPx: se.laneWidthPx
        });
        Ne(yt.guideFrame);
        let ot = se.targetTrackId, ct = se.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ts = document.elementsFromPoint(
            ve.clientX,
            ve.clientY
          );
          for (const as of ts) {
            const ba = as.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ba) {
              const Qt = a.find((ss) => ss.id === ba);
              Qt && (ot = Qt.id, ct = Qt.kind);
              break;
            }
          }
        }
        const zt = {
          ...se,
          currentStartFrame: yt.frame,
          targetTrackId: ot,
          targetTrackKind: ct,
          deltaFrames: yt.frame - se.origStartFrame
        };
        J.current = zt, Me(zt);
      } else if (se.kind === "trim-in") {
        const Mt = se.origStartFrame + Jt, yt = et(Mt, {
          excludeClipId: se.clipId,
          laneWidthPx: se.laneWidthPx
        }), ot = va({
          edge: "in",
          currentStartFrame: se.origStartFrame,
          currentEndFrame: se.origStartFrame + se.origDurationFrames,
          currentSourceInFrame: se.origSourceInFrame,
          currentSourceOutFrame: se.origSourceInFrame + se.origDurationFrames,
          mediaDurationFrames: se.mediaDurationFrames,
          requestedFrame: yt.frame,
          fps: P,
          minStartFrame: se.minNeighborStartFrame
        });
        Ne(yt.snapped ? ot.clampedFrame : null);
        const ct = {
          ...se,
          currentStartFrame: ot.nextStartFrame,
          currentDurationFrames: ot.nextEndFrame - ot.nextStartFrame,
          deltaFrames: ot.nextStartFrame - se.origStartFrame
        };
        J.current = ct, Me(ct);
      } else {
        const Mt = se.origStartFrame + se.origDurationFrames, yt = Mt + Jt, ot = et(yt, {
          excludeClipId: se.clipId,
          laneWidthPx: se.laneWidthPx
        }), ct = va({
          edge: "out",
          currentStartFrame: se.origStartFrame,
          currentEndFrame: Mt,
          currentSourceInFrame: se.origSourceInFrame,
          currentSourceOutFrame: se.origSourceInFrame + se.origDurationFrames,
          mediaDurationFrames: se.mediaDurationFrames,
          requestedFrame: ot.frame,
          fps: P,
          maxEndFrame: se.maxNeighborEndFrame
        });
        Ne(ot.snapped ? ct.clampedFrame : null);
        const zt = {
          ...se,
          currentDurationFrames: ct.nextEndFrame - ct.nextStartFrame,
          deltaFrames: ct.nextEndFrame - Mt
        };
        J.current = zt, Me(zt);
      }
    }, st = Ea({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: A,
      onEndTransaction: () => {
        we.current = null, V?.();
      },
      onMove: Se,
      onAbort: () => {
        J.current = null, Me(null), Ne(null);
      },
      onCommit: () => {
        const ve = J.current;
        if (J.current = null, Me(null), Ne(null), !!ve)
          if (ve.kind === "move") {
            const se = a.find(
              (St) => St.id === ve.targetTrackId
            );
            se && se.kind !== ve.sourceTrackKind ? O(
              t === "zh-CN" ? `「${$a(ve.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${ve.sourceTrackKind} clip onto ${se.kind} track`
            ) : se && se.locked ? Ie(se) : L && (ve.currentStartFrame !== ve.origStartFrame || ve.targetTrackId !== ve.sourceTrackId) && L(
              ve.clipId,
              ve.targetTrackId,
              rt(ve.currentStartFrame, P)
            );
          } else ve.kind === "trim-in" && F ? ve.deltaFrames !== 0 && F(
            ve.clipId,
            "in",
            rt(ve.deltaFrames, P)
          ) : ve.kind === "trim-out" && F && ve.deltaFrames !== 0 && F(
            ve.clipId,
            "out",
            rt(ve.deltaFrames, P)
          );
      },
      onCommitError: (ve) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", ve), O(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    we.current = st;
  }, wt = (l, M) => {
    const n = M.timelineStart.value, h = Math.max(1, jt(M, P)), D = n + h, C = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let re;
    if (C && C.width > 0) {
      const dt = Math.min(
        1,
        Math.max(0, (l.clientX - C.left) / C.width)
      );
      re = Math.round(dt * ee);
    } else
      re = Math.round(n + h / 2);
    const $e = et(re, {
      excludeClipId: M.id,
      laneWidthPx: C?.width
    }), Ye = fa(P);
    return h >= Ye * 2 ? Math.min(D - Ye, Math.max(n + Ye, $e.frame)) : Math.min(D - 1, Math.max(n + 1, $e.frame));
  }, Et = (l, M, n) => {
    if (ie === "blade") {
      if (l.stopPropagation(), Ie(M)) return;
      const h = n.timelineStart.value, D = Math.max(1, jt(n, P)), I = h + D, C = fa(P), re = Te && Te.clipId === n.id ? Te.frame : wt(l, n);
      if (D < C * 2 || re - h < C || I - re < C) {
        O(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${C} 帧` : `Cannot split: both resulting segments must be at least ${C} frames`
        ), ne(null);
        return;
      }
      _ ? _(n.id, re) : (f(rt(re, P)), g(n.id)), ne(null);
      return;
    }
    S(n.id);
  }, u = (l, M, n) => {
    if (!B) return;
    const h = l.kind === "audio" ? "audio" : "video", D = M ? a.find((C) => C.id === M) : (() => {
      const C = a.filter(($e) => $e.kind === h);
      return C.find(($e) => !$e.locked) ?? C[0];
    })();
    if (!D) return;
    if (D.kind !== h) {
      O(
        t === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${$a(D.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (Ie(D)) return;
    B(D.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: n ?? i.value,
      durationFrames: Math.min(l.durationFrames, Math.round(P * 4)),
      mode: "insert"
    });
    const I = R.get(D.id);
    O(
      t === "zh-CN" ? `已将素材插入到 ${I?.shortLabel ?? D.name}` : `Inserted media onto ${I?.shortLabel ?? D.name}`
    );
  }, N = (l, M) => {
    l.preventDefault();
    const n = l.dataTransfer?.getData("application/x-ovs-media");
    if (n)
      try {
        const h = JSON.parse(n), D = l.currentTarget.getBoundingClientRect(), I = D.width > 0 ? Math.min(1, Math.max(0, (l.clientX - D.left) / D.width)) : 0, C = Math.round(I * ee);
        u(h, M.id, C);
      } catch {
      }
  }, z = r.useCallback(() => {
    const l = Z.current;
    if (!l || !w) {
      Z.current = null, xe(null);
      return;
    }
    const M = l.text.trim();
    if (!M) {
      Z.current = null, xe(null);
      return;
    }
    const n = Math.max(0, Math.round(l.startFrame)), h = Math.max(n + 1, Math.round(l.endFrame));
    Z.current = null, xe(null), w(l.trackId, l.clipId, {
      id: l.cueId,
      range: xa(
        rt(n, P),
        rt(h - n, P)
      ),
      text: M
    });
  }, [w, P]), pe = r.useCallback(() => {
    Z.current = null, xe(null);
  }, []), it = (l) => {
    if (Ie(l) || !w) return;
    const M = l.clips[0];
    if (!M) return;
    const n = Math.max(0, i.value), h = Math.max(12, Math.round(P * 2)), D = `cue_custom_${Date.now().toString(36).slice(-5)}`, I = {
      id: D,
      range: xa(
        rt(n, P),
        rt(h, P)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    w(l.id, M.id, I), ue.current.open();
    const C = {
      trackId: l.id,
      clipId: M.id,
      cueId: D,
      text: I.text,
      startFrame: n,
      endFrame: n + h
    };
    Z.current = C, xe(C);
  }, Pt = d.filter(
    (l) => Ja(l, j)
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
  })), Nt = (l) => Pt.find((M) => M.targetAnchor === l) ?? null, Yt = (l) => {
    const M = Us(l.id, 36), n = M.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${n} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: M.map((h, D) => {
          const I = Math.max(2, h * 12);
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
      "data-snapping-enabled": je ? "true" : "false",
      "data-track-density": Fe,
      style: {
        "--aio-track-row-height": `${qa[Fe]}px`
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
              Le && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Le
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
                    de("select"), ne(null);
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
                  onClick: () => de("blade"),
                  children: t === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${je ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": je,
                title: "磁吸对齐开关 (N)",
                onClick: () => he((l) => !l),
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
                disabled: m || !o || !U,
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
                onClick: q,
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
                disabled: !b || !T,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => T?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !k || !te,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => te?.(),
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
                children: Kt(i)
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
                value: i.value,
                onChange: (l) => f(rt(Number(l.target.value), P))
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
                    className: `aio-density-btn ${Fe === l.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${l.id}`,
                    "aria-pressed": Fe === l.id,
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
                  disabled: y <= $t,
                  onClick: () => Qe((l) => Ia(l, "out")),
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
                  value: y,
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
                  disabled: y >= Dt,
                  onClick: () => Qe((l) => Ia(l, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(y * 100),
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
                className: `btn btn-secondary btn-compact ${X ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": X,
                title: X ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ae?.(),
                children: X ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ue && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Xe.map((l) => {
            const M = Ft(l.label), n = (l.durationFrames / Math.max(1, P)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (h) => {
                  h.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(l)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: M }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    n,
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
            style: { width: y > 1 ? `${Math.round(y * 100)}%` : "100%" },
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
                    ref: fe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": oe,
                    "aria-valuenow": i.value,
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
                          title: Kt(i)
                        }
                      )
                    ]
                  }
                )
              ] }),
              a.map((l) => {
                const M = R.get(l.id), n = M?.anchor ?? `track:${l.id}`, h = M?.shortLabel ?? l.name, D = Nt(n), I = me !== null && me.kind === "move" && me.targetTrackId === l.id && me.sourceTrackId !== l.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${I ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": n,
                    style: D ? {
                      boxShadow: `inset 0 0 0 1.5px ${D.colorHex}`,
                      background: `${D.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: h }),
                          D && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${n}`,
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
                              onClick: () => Q?.(l.id),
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
                              onClick: () => E(l.id),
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
                            Ke.filter((C) => C.isDownbeat).map((C) => {
                              const re = Math.min(
                                100,
                                C.frame / Math.max(1, ee) * 100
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
                              (C) => C.subtitleCues.map((re) => {
                                const $e = re.range.startTime.value, Ye = Math.max(1, re.range.duration.value), dt = $e / Math.max(1, ee) * 100, At = Math.max(
                                  8,
                                  Ye / Math.max(1, ee) * 100
                                ), bt = be !== null && be.cueId === re.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${bt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${re.id}`,
                                    style: {
                                      left: `${dt}%`,
                                      width: `${At}%`,
                                      opacity: l.muted ? 0.45 : 1
                                    },
                                    onClick: () => S(C.id),
                                    onDoubleClick: (le) => {
                                      if (le.stopPropagation(), Ie(l)) return;
                                      ue.current.open();
                                      const Oe = {
                                        trackId: l.id,
                                        clipId: C.id,
                                        cueId: re.id,
                                        text: re.text,
                                        startFrame: $e,
                                        endFrame: $e + Ye
                                      };
                                      Z.current = Oe, xe(Oe);
                                    },
                                    children: bt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (le) => le.stopPropagation(),
                                        onPointerDown: (le) => le.stopPropagation(),
                                        onBlur: (le) => {
                                          const Oe = le.relatedTarget, Se = !!(Oe && le.currentTarget.contains(Oe));
                                          ue.current.handleBlur(
                                            Se,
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
                                              value: be.text,
                                              onChange: (le) => {
                                                const Oe = le.target.value;
                                                xe((Se) => {
                                                  const st = Se ? { ...Se, text: Oe } : null;
                                                  return Z.current = st, st;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), ue.current.handleKeyDown(
                                                  le.key,
                                                  z,
                                                  pe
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
                                              value: be.startFrame,
                                              onChange: (le) => {
                                                const Oe = Number(le.target.value);
                                                xe((Se) => {
                                                  const st = Se ? { ...Se, startFrame: Oe } : null;
                                                  return Z.current = st, st;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), ue.current.handleKeyDown(
                                                  le.key,
                                                  z,
                                                  pe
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
                                              value: be.endFrame,
                                              onChange: (le) => {
                                                const Oe = Number(le.target.value);
                                                xe((Se) => {
                                                  const st = Se ? { ...Se, endFrame: Oe } : null;
                                                  return Z.current = st, st;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), ue.current.handleKeyDown(
                                                  le.key,
                                                  z,
                                                  pe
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
                                                ue.current.handleExplicitSave(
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
                              const re = me?.clipId === C.id, $e = re ? me.currentStartFrame : C.timelineStart.value, Ye = re ? me.currentDurationFrames : Math.max(1, jt(C, P)), dt = $e / Math.max(1, ee) * 100, At = Math.max(
                                4,
                                Ye / Math.max(1, ee) * 100
                              ), bt = C.id === o, le = `clip:${C.id}`, Oe = Nt(le);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": bt,
                                  "data-testid": `timeline-clip-${C.id}`,
                                  "data-clip-start-frame": $e,
                                  "data-clip-duration-frames": Ye,
                                  "data-ovs-target": le,
                                  className: `timeline-clip ${hn(l.kind)} ${bt ? "clip-selected" : ""} ${re ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${dt}%`,
                                    width: `${At}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...Oe ? {
                                      borderColor: Oe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Oe.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Se) => ht(Se, "move", l, C),
                                  onMouseMove: (Se) => {
                                    if (ie !== "blade" || l.locked) return;
                                    const st = wt(Se, C);
                                    ne({
                                      trackId: l.id,
                                      clipId: C.id,
                                      frame: st
                                    });
                                  },
                                  onClick: (Se) => Et(Se, l, C),
                                  onKeyDown: (Se) => {
                                    (Se.key === "Enter" || Se.key === " ") && (Se.preventDefault(), S(C.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${C.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Se) => ht(Se, "trim-in", l, C)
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
                                      Oe && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${C.id}`,
                                          style: { background: Oe.colorHex },
                                          children: Oe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    l.kind === "audio" && Yt(C),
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
                                        children: xn(me.deltaFrames, P)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${C.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Se) => ht(Se, "trim-out", l, C)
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
const fn = {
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
function vn(t, s) {
  return s ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Qa({
  locale: t,
  card: s,
  activePlan: a,
  conflictSession: i,
  autoApprovePolicy: o,
  conflictAuditLog: d,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: b,
  onSelectOption: k,
  onFreeformReply: x,
  onToggleSplitComparePatch: p,
  onToggleAutoApprovePolicy: S,
  onRollbackConflictAudit: f
}) {
  const [g, _] = r.useState(""), [L, F] = r.useState({}), U = fn[s.triggerKind], K = o ?? cs, q = [...s.options].sort((w, T) => w.recommended && !T.recommended ? -1 : !w.recommended && T.recommended ? 1 : 0), Q = a ? Math.round(
    a.steps.reduce((w, T) => {
      const te = L[T.stepId], A = te?.enabledByUser ?? T.enabledByUser, V = !!te?.downgradeToLocal;
      return !A || V || T.routeTier !== "external_paid_hero" ? w : w + T.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (w) => {
    w.preventDefault();
    const T = g.trim();
    T && (x(s, T), _(""));
  }, E = i?.candidates[0] ?? null, H = Ft(s.pausedNodeId), Y = new Set(c), B = (d ?? []).filter(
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
                    (Q ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((w) => {
                const T = L[w.stepId], te = T?.enabledByUser ?? w.enabledByUser, A = !!T?.downgradeToLocal, V = vn(w, A);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${te ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": A ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: te,
                            onChange: (G) => F((W) => ({
                              ...W,
                              [w.stepId]: {
                                ...W[w.stepId],
                                enabledByUser: G.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${V.cls}`, children: V.label }),
                        w.routeTier === "external_paid_hero" && !A && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => F((G) => ({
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
        s.triggerKind === "multi_bot_conflict_decision" && i && /* @__PURE__ */ e.jsxs(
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
              E && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    E.score.weightedTotal,
                    " 分"
                  ] }),
                  p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${b === E.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => p(
                        E.candidateId,
                        E.patchPayload
                      ),
                      children: b === E.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: E.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: E.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: E.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: E.score.narrativeIntegrityScore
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((w, T) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      T + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((te) => Ft(te)).join(" + "),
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
              B.length > 0 && f && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: B.slice(-2).map((w, T) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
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
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: q.map((w) => /* @__PURE__ */ e.jsx(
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
              onChange: (w) => _(w.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const gn = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], Nn = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function yn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Da(t) {
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function jn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function ti({
  locale: t,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: o,
  activeComparePatchId: d,
  activeCompareCandidateId: c = null,
  guardrailMessage: b,
  permissionMode: k = "ask_before_generating",
  budgetGuard: x = Ha,
  costLedger: p = [],
  activeExecutionPlan: S = null,
  pendingNeedsMeCards: f = [],
  conflictSessions: g = [],
  autoApprovePolicy: _,
  conflictAuditLog: L = [],
  rolledBackAuditIds: F = [],
  initialCostLedgerOpen: U = !1,
  roomTitle: K = null,
  roomMode: q = "local_builtin_studio",
  orcaConnected: Q = !1,
  discoveredBots: $,
  defaultResponderBotId: E = "director-bot",
  roomMessages: H = [],
  harnessManifest: Y,
  continueInOrcaNote: B = null,
  queuedFollowUps: w = [],
  initialTeamMenuOpen: T = !1,
  initialMoreMenuOpen: te = !1,
  initialMembersPopoverOpen: A = !1,
  onSetDefaultResponderBotId: V,
  onOpenManageBotsDrawer: G,
  onOpenImportOrcaGroupWizard: W,
  onOpenCreateTeamTemplateWizard: X,
  onContinueInOrca: ae,
  onSendRoomMessage: ie,
  onInterruptTurn: de,
  onQueueFollowUp: je,
  onRunFourBotDemo: he,
  onSendInstruction: y,
  onAcceptPatch: _e,
  onRetryPatch: De,
  onRejectPatch: We,
  onToggleComparePatch: Fe,
  onPromoteTakeProposal: Ve,
  onChangePermissionMode: ge,
  onUpdateBudgetCap: Ue,
  onSelectNeedsMeOption: Ae,
  onFreeformNeedsMeReply: Te,
  onToggleSplitCompareCandidate: ne,
  onToggleAutoApprovePolicy: ce,
  onRollbackConflictAudit: Ne,
  shotRoutingPreview: me = null,
  onOpenModelSettings: Me
}) {
  const [be, xe] = r.useState(""), [Le, ke] = r.useState(T), [Ce, ye] = r.useState(te), [fe, Re] = r.useState(
    A
  ), [Pe, Be] = r.useState(U), [ze, v] = r.useState([]), [J, Z] = r.useState(!1), [ue, we] = r.useState(""), [He, j] = r.useState(!1), [O, P] = r.useState(!1), [oe, ee] = r.useState(!1), [Ee, m] = r.useState({}), R = r.useRef(null), Ke = r.useRef(null), Je = r.useRef(null), Xe = r.useRef(null), at = Ba(p), lt = $ && $.length > 0 ? $ : us(E), qe = q === "orca_linked_group" ? lt.filter(
    (n) => n.origin === "orca_real_bot" && (n.linkState === "linked_ready" || n.linkState === "needs_mcp_setup")
  ) : lt.filter((n) => n.origin === "builtin_local_perspective"), pt = qe.filter(
    (n) => n.origin === "orca_real_bot" && n.linkState === "linked_ready" && !n.paused
  ).length, Qe = pt > 0 ? "orca_linked_group" : "local_builtin_studio", ft = qe.find((n) => n.botId === E) ?? qe[0] ?? null, vt = Y ?? ms({
    roomMode: Qe,
    orcaConnected: Q,
    linkedBotCount: pt
  }), et = [...H].reverse().find(
    (n) => n.turnTrace && (n.turnTrace.state === "working" || n.turnTrace.state === "thinking" || n.turnTrace.state === "queued")
  ), Ge = () => {
    ke(!1), ye(!1), Re(!1);
  }, Ie = () => {
    Z(!1), ee(!1), j(!1), P(!1), Be(!1);
  }, nt = Le || Ce || fe || J || oe || He || O || Pe;
  r.useEffect(() => {
    if (!nt) return;
    const n = (D) => {
      D.key === "Escape" && (Ge(), Ie());
    }, h = (D) => {
      const I = D.target;
      if (I instanceof Node) {
        if (!R.current?.contains(I)) {
          Ge(), Ie();
          return;
        }
        Ke.current?.contains(I) || Ge(), Je.current?.contains(I) || Ie();
      }
    };
    return document.addEventListener("keydown", n), document.addEventListener("mousedown", h), () => {
      document.removeEventListener("keydown", n), document.removeEventListener("mousedown", h);
    };
  }, [nt]);
  const kt = (n) => {
    n && (n.style.height = "auto", n.style.height = `${Math.min(120, Math.max(40, n.scrollHeight))}px`);
  }, gt = (n) => {
    xe(n), n.startsWith("/") ? (j(!0), ee(!1), P(!1), Be(!1)) : j(!1), /(?:^|\s)@[^\s"]*$/.test(n) ? (ee(!0), P(!1), Be(!1)) : ee(!1);
  }, Ct = (n) => {
    const h = n.trim().replace(/^["']|["']$/g, "");
    if (!h) return;
    const D = h.split(/[/\\]/).pop() ?? h, I = {
      attachmentId: `att_${Date.now()}_${ze.length + 1}`,
      kind: Da(D),
      filePath: h,
      displayName: D
    };
    v(
      (C) => C.some((re) => re.filePath === h) ? C : [...C, I]
    ), we(""), Z(!1);
  }, Rt = (n) => {
    n.preventDefault();
    const h = Array.from(n.dataTransfer?.files ?? []);
    if (h.length === 0) return;
    const D = h.map((I, C) => ({
      attachmentId: `att_drop_${Date.now()}_${C}`,
      kind: Da(I.name),
      filePath: I.path || `/dropped/${I.name}`,
      displayName: I.name,
      ...I.type ? { mimeType: I.type } : {},
      ...Number.isFinite(I.size) ? { sizeBytes: I.size } : {}
    }));
    v((I) => [...I, ...D]);
  }, ht = (n = !1) => {
    const h = be.trim();
    if (!(!h && ze.length === 0)) {
      if (n && je) {
        je(h), xe(""), Xe.current && (Xe.current.style.height = "auto");
        return;
      }
      ie ? ie({
        content: h,
        ...ze.length > 0 ? { attachments: ze } : {}
      }) : y(h), xe(""), v([]), Ie(), Xe.current && (Xe.current.style.height = "auto");
    }
  }, wt = (n) => {
    n.preventDefault(), ht(!1);
  }, Et = (n) => {
    n.key === "Enter" && !n.shiftKey && !n.nativeEvent.isComposing && (n.preventDefault(), ht(!!et));
  }, u = (n) => {
    const h = n.displayName.replace(/\s+/g, ""), D = be.replace(
      /(?:^|\s)@[^\s"]*$/,
      (I) => I.startsWith(" ") ? ` @${h} ` : `@${h} `
    );
    xe(
      D === be ? `${be}@${h} ` : D
    ), ee(!1);
  }, N = (n) => {
    m((h) => ({
      ...h,
      [n]: !h[n]
    }));
  }, z = () => {
    ge?.(k === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, pe = ft ? ft.displayName : "分镜导演", it = vt.mcpServers[0], Pt = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ot = Qe === "orca_linked_group" ? `${pt} 位真实 Bot 已连接 · 默认负责人：${pe}` : `本地协作模式 · 默认负责人：${pe}（连接 Orca 后可切换真实团队）`, Wt = new Set(F), Nt = [...L].reverse().find((n) => !Wt.has(n.auditId)), Yt = i.length > 0 || o.length > 0, l = H.length > 0 || f.length > 0 || !!(me && me.length > 0) || !!(Nt && Ne), M = `$${at.toFixed(2)}/$${jn(
    x.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: R,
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
                    "aria-expanded": fe,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${pe}）`,
                    onClick: () => {
                      const n = !fe;
                      Ge(), Re(n);
                    },
                    children: [
                      qe.length,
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
                    className: `ovs-header-icon-btn ${Le ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Le,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const n = !Le;
                      Ge(), ke(n);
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
                      const n = !Ce;
                      Ge(), ye(n);
                    },
                    children: "···"
                  }
                )
              ] }),
              fe && /* @__PURE__ */ e.jsxs(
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
                        pe,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Qe === "orca_linked_group" ? `${pt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    qe.map((n) => {
                      const h = n.botId === ft?.botId, D = n.origin === "orca_real_bot" && n.linkState === "linked_ready" && !n.paused, I = D ? "dot-ok" : n.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${h ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${n.botId}`,
                          "data-origin": n.origin,
                          "data-link-state": n.linkState,
                          "data-default-lead": String(h),
                          "data-online-dot": D ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${I}`,
                                  "data-testid": `member-dot-${n.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: n.displayName })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${h ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${n.botId}`,
                                title: h ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${n.displayName}）`,
                                "aria-label": `设 ${n.displayName} 为默认负责人`,
                                "aria-pressed": h,
                                onClick: () => {
                                  V?.(n.botId), Re(!1);
                                },
                                children: h ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        n.botId
                      );
                    })
                  ]
                }
              ),
              Le && /* @__PURE__ */ e.jsxs(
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
                          ke(!1), W?.();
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
                          ke(!1), ae?.();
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
                        disabled: s,
                        onClick: () => {
                          ye(!1), he("brand-15s-flagship");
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
                          ye(!1), he("tech-unboxing-15s");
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
                          ye(!1), he("mood-color-demo");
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
                          ye(!1), Ie(), Be((n) => !n);
                        },
                        children: [
                          "费用账本（",
                          M,
                          "）"
                        ]
                      }
                    ),
                    Me && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          ye(!1), Me();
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
              b && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: b
                }
              ),
              !l && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: gn.map((n) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ie ? ie({ content: n }) : y(n);
                    },
                    children: n
                  },
                  n
                )) })
              ] }),
              H.map((n) => {
                const h = n.turnTrace, D = !!Ee[n.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${n.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${n.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: n.senderName }),
                        h && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${h.state}`,
                            "data-testid": `turn-state-pill-${n.messageId}`,
                            children: Nn[h.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: n.content }),
                      n.attachments && n.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: n.attachments.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        I.displayName
                      ] }, I.attachmentId)) }),
                      h?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${n.messageId}`,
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
                            "data-testid": `turn-tool-calls-toggle-${n.messageId}`,
                            "aria-expanded": D,
                            onClick: () => N(n.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                h.toolCalls.length,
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
                            "data-testid": `turn-tool-calls-drawer-${n.messageId}`,
                            children: h.toolCalls.map((I) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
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
                      h?.artifactLinks && h.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${n.messageId}`,
                          children: h.artifactLinks.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            I.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            I.labelZh
                          ] }, I.artifactId))
                        }
                      ),
                      h && (h.state === "working" || h.state === "thinking" || h.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${n.messageId}`,
                          onClick: () => de?.(n.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  n.messageId
                );
              }),
              me && me.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        me.reduce((n, h) => n + h.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: me.map((n, h) => {
                      const D = n.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${h + 1}`,
                          "data-channel": n.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              h + 1,
                              " 镜 ·",
                              " ",
                              n.shotSemanticClass === "title_typography" ? "标题字卡" : n.shotSemanticClass === "infographic_motion" ? "数据动效" : n.shotSemanticClass === "brand_endcard" ? "品牌落版" : n.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: D ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: D ? "本地动效 / AE · $0.00" : `${n.selectedModelIds.map((I) => Ft(I)).join(" + ")} · $${n.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        n.shotId
                      );
                    }) })
                  ]
                }
              ),
              f.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: f.map((n) => {
                const h = n.conflictId ? g.find(
                  (I) => I.conflictId === n.conflictId
                ) ?? null : null, D = (n.planId && S?.planId === n.planId, S);
                return /* @__PURE__ */ e.jsx(
                  Qa,
                  {
                    locale: t,
                    card: n,
                    activePlan: D,
                    conflictSession: h,
                    autoApprovePolicy: _,
                    conflictAuditLog: L,
                    rolledBackAuditIds: F,
                    activeCompareCandidateId: c,
                    onSelectOption: (I, C, re) => Ae?.(I, C, re),
                    onFreeformReply: (I, C) => Te?.(I, C),
                    onToggleSplitComparePatch: ne,
                    onToggleAutoApprovePolicy: ce,
                    onRollbackConflictAudit: Ne
                  },
                  n.decisionId
                );
              }) }),
              Nt && Ne && /* @__PURE__ */ e.jsxs(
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
                        onClick: () => Ne(Nt.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              l && Yt && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + o.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((n) => {
                    const h = yn(n.authorBotId), D = d === n.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${n.patchId}`,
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
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: n.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${n.patchId}`,
                                onClick: () => _e(n.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${D ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${n.patchId}`,
                                onClick: () => Fe(n.patchId),
                                children: D ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${n.patchId}`,
                                onClick: () => De(n.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${n.patchId}`,
                                onClick: () => We(n.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      n.patchId
                    );
                  }),
                  o.slice(0, 3).map((n) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${n.takeId}`,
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
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: n.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${n.takeId}`,
                            onClick: () => Ve(n.clipId, n.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    n.id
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
            onDragOver: (n) => n.preventDefault(),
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
                      ].map((n) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${x.runCostCapUsd === n.run ? "aio-btn-active" : ""}`,
                          onClick: () => Ue(n.run, n.proj),
                          children: n.label
                        },
                        n.label
                      )),
                      Me && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Me,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    p.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: p.slice(-6).map((n) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Ft(n.stepId),
                        " ·",
                        " ",
                        Ft(n.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (n.actualCostUsd ?? n.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, n.entryId)) })
                  ]
                }
              ),
              J && /* @__PURE__ */ e.jsxs(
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
                        value: ue,
                        onChange: (n) => we(n.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => Ct(ue),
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
                  children: qe.map((n) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${n.botId}`,
                      onClick: () => u(n),
                      children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "@",
                          n.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { children: n.specialtySummary })
                      ]
                    },
                    n.botId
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
                  children: vt.slashCommands.map((n) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${n.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${n.command.slice(1)}`,
                      disabled: !n.available,
                      onClick: () => {
                        xe(`${n.command} `), j(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: n.command }),
                          /* @__PURE__ */ e.jsx("span", { children: n.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: n.available ? n.descriptionZh : n.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    n.command
                  ))
                }
              ),
              O && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: vt.installedSkills.map((n) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${n.skillId}`,
                      onClick: () => {
                        xe(n.triggerPromptZh), P(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: n.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: n.descriptionZh })
                      ]
                    },
                    n.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                ze.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: ze.map((n) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${n.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            n.kind === "image" ? "🖼️" : n.kind === "video" ? "🎞️" : n.kind === "audio" ? "🎵" : "📄",
                            " ",
                            n.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${n.displayName}`,
                              onClick: () => v(
                                (h) => h.filter(
                                  (D) => D.attachmentId !== n.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      n.attachmentId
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
                    ref: Xe,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${pe}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: be,
                    onChange: (n) => {
                      gt(n.target.value), kt(n.target);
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
                            className: `ovs-composer-icon-btn ${J ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const n = !J;
                              Ie(), Z(n);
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
                              const n = !oe;
                              Ie(), ee(n);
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
                              const n = !He;
                              Ie(), j(n);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${O ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const n = !O;
                              Ie(), P(n);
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
                            className: `ovs-composer-pill-btn ${Pe ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Pe,
                            title: `点击展开费用账本（单次上限 $${x.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const n = !Pe;
                              Ie(), Be(n);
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
                              onClick: () => de?.(et.messageId),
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
const pa = 0.25, ha = 4, ra = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Fa = [0.5, 1, 1.5, 2, 3], ut = 480, mt = 270;
function Ra(t) {
  if (!Number.isFinite(t)) return 1;
  const s = Math.max(pa, Math.min(ha, t));
  return Math.round(s * 100) / 100;
}
function Pa(t, s) {
  if (s === "in")
    return ra.find((i) => i > t + 1e-4) ?? ha;
  for (let a = ra.length - 1; a >= 0; a -= 1) {
    const i = ra[a];
    if (i < t - 1e-4)
      return i;
  }
  return pa;
}
function kn(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function la(t, s) {
  const a = Gt(t.rate), i = Gt(s);
  return a.num === i.num && a.den === i.den ? t.value : La(t, s, "nearest").value;
}
function Cn(t, s, a) {
  const i = Number.isFinite(a) && a > 0 ? a : 24, o = Math.max(0, la(s, i)), d = t.filter((x) => x.kind === "subtitle");
  if (d.length === 0) return [];
  const c = d.some((x) => x.solo), b = d.filter(
    (x) => !x.muted && (!c || x.solo)
  ), k = [];
  for (const x of b)
    for (const p of x.clips)
      if (p.enabled)
        for (const S of p.subtitleCues) {
          if (!S.text || S.text.trim().length === 0) continue;
          const f = Math.max(0, la(S.range.startTime, i)), g = Math.max(1, la(S.range.duration, i)), _ = f + g;
          f <= o && o < _ && k.push(S);
        }
  return k;
}
function wn(t, s, a) {
  const i = Math.max(0, Ze(a));
  let o = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || g.muted)) {
      for (const _ of g.clips) {
        if (!_.enabled) continue;
        const L = Ze(_.timelineStart), F = L + Math.max(0.04, Ze(_.sourceRange.duration));
        if (i >= L - 1e-4 && i <= F + 1e-4) {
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
  if (o || (o = s), !o || !o.transitionIn && !o.transitionOut)
    return null;
  const d = Ze(o.timelineStart), c = Math.max(0.04, Ze(o.sourceRange.duration)), b = d + c;
  if (i < d - 1e-4 || i > b + 1e-4)
    return null;
  const k = t.tracks.find(
    (g) => g.clips.some((_) => _.id === o.id)
  ), x = k ? [...k.clips].sort(
    (g, _) => Ze(g.timelineStart) - Ze(_.timelineStart)
  ) : [], p = x.findIndex((g) => g.id === o.id), S = p > 0 ? x[p - 1] ?? null : null, f = p >= 0 && p < x.length - 1 ? x[p + 1] ?? null : null;
  if (o.transitionIn) {
    const g = o.transitionIn, _ = Math.max(0.04, Math.min(g.durationSec, c * 0.5)), L = i - d;
    if (L >= -1e-4 && L <= _ + 1e-4) {
      const F = Math.max(0.02, Math.min(0.98, L / _)), U = ga(g.presetId);
      return {
        edge: "in",
        clipId: o.id,
        transition: g,
        progress: F,
        displayNameZh: U.displayNameZh,
        displayNameEn: U.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: F,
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
    const g = o.transitionOut, _ = Math.max(0.04, Math.min(g.durationSec, c * 0.5)), L = b - _;
    if (i >= L - 1e-4 && i <= b + 1e-4) {
      const F = Math.max(0.02, Math.min(0.98, (i - L) / _)), U = ga(g.presetId);
      return {
        edge: "out",
        clipId: o.id,
        transition: g,
        progress: F,
        displayNameZh: U.displayNameZh,
        displayNameEn: U.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: F,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: o.id,
          toSeed: f?.id,
          fadeToBlack: f === null
        }
      };
    }
  }
  return null;
}
function Oa(t) {
  const s = t?.metadata?.commercialMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const a = s, i = $s.safeParse(a.templateId);
  if (!i.success) return null;
  const o = Wa(i.data), d = Ds.safeParse({
    ...o.defaultParams,
    ...typeof a.params == "object" && a.params !== null ? a.params : {}
  });
  return {
    templateId: i.data,
    nameZh: o.nameZh,
    nameEn: o.nameEn,
    params: d.success ? d.data : o.defaultParams
  };
}
function Sn(t, s, a, i) {
  const o = Math.max(0, Ze(a));
  let d = null, c = null;
  for (const x of t.tracks)
    if (!(x.kind !== "video" || x.muted)) {
      for (const p of x.clips) {
        if (!p.enabled) continue;
        const S = Ze(p.timelineStart), f = Math.max(0.04, Ze(p.sourceRange.duration)), g = S + f;
        if (o >= S - 1e-4 && o <= g + 1e-4) {
          const _ = Oa(p);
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
    const x = Ze(d.timelineStart), p = Math.max(0, o - x), S = Math.min(c.params.durationSec, p);
    return {
      ...c,
      clipId: d.id,
      mode: i ? "playback" : "scrub",
      localTimeSec: S
    };
  }
  if (i)
    return null;
  const b = Oa(s);
  if (!s || !b)
    return null;
  const k = Math.min(
    b.params.durationSec,
    Math.max(0.35, b.params.durationSec * 0.35)
  );
  return {
    ...b,
    clipId: s.id,
    mode: "audition",
    localTimeSec: k
  };
}
function Aa(t) {
  const s = t?.metadata?.programmaticMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const a = s, i = hs.safeParse(a.templateId);
  if (!i.success) return null;
  const o = Va(i.data), d = bs.safeParse({
    ...o.defaultParams,
    ...typeof a.params == "object" && a.params !== null ? a.params : {}
  });
  return {
    templateId: i.data,
    titleZh: o.title,
    titleEn: o.titleEn,
    params: d.success ? d.data : o.defaultParams
  };
}
function Mn(t, s, a, i) {
  const o = Math.max(0, Ze(a));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled || !b.motion3D) continue;
        const k = Ze(b.timelineStart), x = Math.max(0.04, Ze(b.sourceRange.duration));
        if (o >= k - 1e-4 && o <= k + x + 1e-4) {
          const p = Xt(b.motion3D.presetId);
          return {
            clipId: b.id,
            scene: b.motion3D,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: i ? "playback" : "scrub",
            localTimeSec: Math.min(b.motion3D.durationSec, Math.max(0, o - k))
          };
        }
      }
  if (i || !s?.motion3D) return null;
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
function In(t, s, a, i) {
  const o = Math.max(0, Ze(a));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || c.muted))
      for (const b of c.clips) {
        if (!b.enabled) continue;
        const k = Ze(b.timelineStart), x = Math.max(0.04, Ze(b.sourceRange.duration));
        if (o >= k - 1e-4 && o <= k + x + 1e-4) {
          const p = Aa(b);
          if (p)
            return {
              clipId: b.id,
              ...p,
              mode: i ? "playback" : "scrub",
              localTimeSec: Math.min(p.params.durationSec, Math.max(0, o - k))
            };
        }
      }
  if (i) return null;
  const d = Aa(s);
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
function ai({
  locale: t,
  project: s,
  activeClip: a,
  activeGraph: i,
  luts: o,
  playhead: d,
  isPlaying: c,
  canUndo: b,
  canRedo: k,
  cursorsHidden: x,
  splitCompareOpen: p,
  splitPositionPct: S,
  comparePatch: f,
  isExpanded: g = !1,
  onToggleExpand: _,
  onTogglePlay: L,
  onUndo: F,
  onRedo: U,
  onToggleCursorsHidden: K,
  onToggleSplitCompare: q,
  onChangeSplitPosition: Q
}) {
  const [$, E] = r.useState("16:9"), [H, Y] = r.useState(!1), [B, w] = r.useState("fit"), [T, te] = r.useState(1), [A, V] = r.useState({
    x: 0,
    y: 0
  }), [G, W] = r.useState(!1), [X, ae] = r.useState({ width: 0, height: 0 }), ie = r.useRef(null), de = r.useRef(null), je = r.useRef(null), he = r.useRef(null), y = r.useRef(null), _e = r.useRef(null), De = r.useRef(null), We = r.useRef(null), Fe = r.useRef(null), Ve = r.useRef(null), [ge, Ue] = r.useState(!1);
  r.useEffect(() => {
    const j = ie.current;
    if (!j) return;
    (() => {
      const oe = j.getBoundingClientRect();
      if (oe.width > 0 && oe.height > 0) {
        const ee = Math.floor(oe.width), Ee = Math.floor(oe.height);
        ae(
          (m) => m.width === ee && m.height === Ee ? m : { width: ee, height: Ee }
        );
      }
    })();
    let P = null;
    return typeof ResizeObserver < "u" && (P = new ResizeObserver((oe) => {
      const ee = oe[0];
      if (!ee) return;
      const Ee = Math.floor(ee.contentRect.width), m = Math.floor(ee.contentRect.height);
      Ee > 0 && m > 0 && ae(
        (R) => R.width === Ee && R.height === m ? R : { width: Ee, height: m }
      );
    }), P.observe(j)), () => {
      P?.disconnect();
    };
  }, []);
  const Ae = r.useMemo(() => {
    if (X.width <= 0 || X.height <= 0) return null;
    const j = kn($), O = Math.max(1, X.width - 4), P = Math.max(1, X.height - 4), oe = Math.max(1, Math.floor(Math.min(O, P * j))), ee = Math.max(1, Math.floor(oe / j));
    return { width: oe, height: ee };
  }, [X.width, X.height, $]), Te = B === "fit" ? 1 : T, ne = B === "custom" && T > 1, ce = r.useMemo(() => {
    if (!ne) return { maxX: 0, maxY: 0 };
    const j = Ae?.width ?? ut, O = Ae?.height ?? mt, P = X.width > 0 ? X.width : j, oe = X.height > 0 ? X.height : O;
    return {
      maxX: Math.max(0, Math.round((j * T - P) / 2)),
      maxY: Math.max(0, Math.round((O * T - oe) / 2))
    };
  }, [ne, Ae, X.width, X.height, T]), Ne = r.useCallback(
    (j, O) => ({
      x: Math.max(-ce.maxX, Math.min(ce.maxX, Math.round(j))),
      y: Math.max(-ce.maxY, Math.min(ce.maxY, Math.round(O)))
    }),
    [ce.maxX, ce.maxY]
  ), me = r.useMemo(
    () => ne ? Ne(A.x, A.y) : { x: 0, y: 0 },
    [ne, Ne, A.x, A.y]
  ), Me = r.useCallback(() => {
    w("fit"), te(1), V({ x: 0, y: 0 });
  }, []), be = r.useCallback((j) => {
    const O = Ra(j);
    w("custom"), te(O), O <= 1 && V({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const j = ie.current;
    if (!j) return;
    const O = (P) => {
      if (!(P.ctrlKey || P.metaKey)) return;
      P.preventDefault();
      const oe = P.deltaY < 0 ? 1.2 : 1 / 1.2;
      w("custom"), te((ee) => {
        const Ee = Ra(ee * oe);
        return Ee <= 1 && V({ x: 0, y: 0 }), Ee;
      });
    };
    return j.addEventListener("wheel", O, { passive: !1 }), () => {
      j.removeEventListener("wheel", O);
    };
  }, []), r.useEffect(() => () => {
    We.current?.(), We.current = null;
  }, []);
  const xe = r.useMemo(() => qt(o), [o]), Le = r.useMemo(
    () => Cn(
      s.tracks,
      d,
      s.settings.fps
    ),
    [s.tracks, d, s.settings.fps]
  ), ke = r.useMemo(
    () => wn(s, a, d),
    [s, a, d]
  ), Ce = r.useMemo(
    () => Sn(
      s,
      a,
      d,
      c
    ),
    [s, a, d, c]
  ), ye = r.useMemo(
    () => Mn(s, a, d, c),
    [s, a, d, c]
  ), fe = r.useMemo(
    () => In(
      s,
      a,
      d,
      c
    ),
    [s, a, d, c]
  ), Re = r.useMemo(() => {
    if (!p || !i)
      return null;
    const j = f ?? {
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
      const O = ps(s, {
        ...j,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: O.nodeGraphs.find((oe) => oe.id === i.id) ?? O.nodeGraphs[0] ?? i,
        luts: qt(O.luts),
        label: j.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: xe,
        label: j.summaryZh ?? "Bot 新方案"
      };
    }
  }, [p, i, f, s, xe]);
  r.useEffect(() => {
    let j = !1;
    const O = wa(), P = wa();
    return _e.current = O, De.current = P, Promise.all([
      O.initialize(je.current),
      P.initialize(y.current)
    ]).then(() => {
      j || Ue(!0);
    }), () => {
      j = !0, O.dispose(), P.dispose(), _e.current = null, De.current = null;
    };
  }, []), r.useEffect(() => {
    !ge || !i || !Ca(i)?.ok || (Sa({
      graph: i,
      luts: xe,
      activeClip: a,
      playhead: d,
      width: ut,
      height: mt,
      renderer: _e.current ?? void 0,
      transitionBlend: ke?.blendOptions ?? null
    }), p && Re && y.current && (De.current?.attachFallbackCanvas(y.current), Ca(Re.graph)?.ok && Sa({
      graph: Re.graph,
      luts: Re.luts,
      activeClip: a,
      playhead: d,
      width: ut,
      height: mt,
      renderer: De.current ?? void 0,
      transitionBlend: ke?.blendOptions ?? null
    })));
  }, [
    ge,
    i,
    xe,
    a,
    d,
    p,
    Re,
    ke
  ]), r.useEffect(() => {
    const j = he.current;
    if (!j) return;
    const O = j.getContext("2d");
    if (!O) return;
    if (ye) {
      const oe = Fs({
        scene: ye.scene,
        timeSec: ye.localTimeSec,
        width: ut,
        height: mt
      });
      aa(O, oe);
      return;
    }
    if (fe) {
      const oe = Rs({
        templateId: fe.templateId,
        timeSec: fe.localTimeSec,
        params: fe.params,
        width: ut,
        height: mt
      });
      aa(O, oe);
      return;
    }
    if (!Ce) {
      O.clearRect(0, 0, ut, mt);
      return;
    }
    const P = Ps({
      templateId: Ce.templateId,
      timeSec: Ce.localTimeSec,
      params: Ce.params,
      width: ut,
      height: mt
    });
    aa(O, P);
  }, [ye, fe, Ce]);
  const Pe = (j) => {
    const O = de.current;
    if (!O) return;
    const P = O.getBoundingClientRect();
    if (P.width <= 0) return;
    const oe = Math.round(
      Math.max(0, Math.min(100, (j - P.left) / P.width * 100))
    );
    Q(oe);
  }, Be = (j) => {
    if (j.stopPropagation(), j.preventDefault(), Ve.current = j.pointerId, Y(!0), typeof j.currentTarget.setPointerCapture == "function")
      try {
        j.currentTarget.setPointerCapture(j.pointerId);
      } catch {
      }
    Pe(j.clientX);
  }, ze = (j) => {
    H && (Ve.current !== null && typeof j.pointerId == "number" && j.pointerId !== Ve.current || (j.stopPropagation(), Pe(j.clientX)));
  }, v = (j) => {
    if (H && !(Ve.current !== null && typeof j.pointerId == "number" && j.pointerId !== Ve.current) && (j.stopPropagation(), Ve.current = null, Y(!1), typeof j.currentTarget.releasePointerCapture == "function"))
      try {
        j.currentTarget.releasePointerCapture(j.pointerId);
      } catch {
      }
  }, J = (j) => {
    if (!ne || typeof j.button == "number" && j.button !== 0 || j.target instanceof Element && j.target.closest('[data-testid="split-compare-divider"]'))
      return;
    j.preventDefault(), We.current?.(), We.current = null;
    const O = j.currentTarget, P = j.pointerId;
    if (Fe.current = P, typeof O.setPointerCapture == "function")
      try {
        O.setPointerCapture(P);
      } catch {
      }
    const oe = j.clientX, ee = j.clientY, Ee = me.x, m = me.y, R = (Xe) => {
      const at = Xe;
      if (Fe.current !== null && typeof at.pointerId == "number" && at.pointerId !== Fe.current || !Number.isFinite(at.clientX) || !Number.isFinite(at.clientY))
        return;
      const lt = at.clientX - oe, qe = at.clientY - ee;
      V(Ne(Ee + lt, m + qe));
    }, Ke = () => {
      if (Fe.current = null, typeof window < "u" && (window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", Je), window.removeEventListener("pointercancel", Je), window.removeEventListener("blur", Je)), typeof O.releasePointerCapture == "function")
        try {
          O.releasePointerCapture(P);
        } catch {
        }
    }, Je = (Xe) => {
      Xe.type !== "blur" && Fe.current !== null && typeof Xe.pointerId == "number" && Xe.pointerId !== Fe.current || (We.current = null, Ke(), W(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", R), window.addEventListener("pointerup", Je), window.addEventListener("pointercancel", Je), window.addEventListener("blur", Je)), We.current = Ke, W(!0);
  }, Z = Math.max(0, Math.min(100, S)), ue = B === "custom" && Fa.some((j) => Math.abs(j - T) < 1e-4), we = B === "fit" ? "fit" : String(T), He = {
    ...Ae ? {
      width: `${Ae.width}px`,
      height: `${Ae.height}px`
    } : {},
    ...B === "custom" ? {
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
                  disabled: B === "custom" && T <= pa,
                  onClick: () => be(Pa(Te, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: we,
                  onChange: (j) => {
                    const O = j.target.value;
                    O === "fit" ? Me() : be(Number(O));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    B === "custom" && !ue && /* @__PURE__ */ e.jsxs("option", { value: String(T), children: [
                      Math.round(T * 100),
                      "%"
                    ] }),
                    Fa.map((j) => /* @__PURE__ */ e.jsxs("option", { value: String(j), children: [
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
                  disabled: B === "custom" && T >= ha,
                  onClick: () => be(Pa(Te, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${B === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Me,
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
                onClick: q,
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
                onClick: () => _?.(),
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
              className: `aio-viewport-stage-box ${ne ? "aio-viewport-pannable" : ""} ${G ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: de,
                  className: `aio-viewport-frame aio-aspect-${$.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": B,
                  "data-preview-zoom-scale": Te.toFixed(2),
                  "data-preview-pan-x": String(me.x),
                  "data-preview-pan-y": String(me.y),
                  style: He,
                  onPointerDown: J,
                  onDoubleClick: (j) => {
                    j.target instanceof Element && j.target.closest('[data-testid="split-compare-divider"]') || Me();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: je,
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
                        ref: he,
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
                    !ke && !ye && fe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${fe.titleZh}` : `Motion Canvas · ${fe.titleEn}`
                      }
                    ),
                    !ke && !ye && !fe && Ce && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ce.nameZh}` : `Motion · ${Ce.nameEn}`
                      }
                    ),
                    Le.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: Le.map((j) => /* @__PURE__ */ e.jsx(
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
                              style: { clipPath: `inset(0 0 0 ${Z}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: y,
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
                              "aria-valuenow": Z,
                              tabIndex: 0,
                              style: { left: `${Z}%` },
                              onMouseDown: (j) => j.stopPropagation(),
                              onDoubleClick: (j) => j.stopPropagation(),
                              onPointerDown: Be,
                              onPointerMove: ze,
                              onPointerUp: v,
                              onPointerCancel: v,
                              onKeyDown: (j) => {
                                j.key === "ArrowLeft" ? (j.preventDefault(), Q(Math.max(0, Z - 5))) : j.key === "ArrowRight" && (j.preventDefault(), Q(Math.min(100, Z + 5)));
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
                value: Z,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (j) => Q(Number(j.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Z,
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
                onClick: F,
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
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Kt(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((j) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${$ === j ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${j}`,
              onClick: () => E(j),
              children: j
            },
            j
          )) })
        ] })
      ]
    }
  );
}
function si({
  locale: t,
  open: s,
  project: a,
  activeClip: i,
  activeGraph: o,
  luts: d,
  onToggleOpen: c,
  onUpdateColorGrade: b,
  onUpdateLut3d: k,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: p,
  onApplyMotionTemplate: S,
  onSetClipTransition: f,
  onApplyCommercialMotion: g,
  onClearCommercialMotion: _,
  onApplyMotion3D: L,
  onClearMotion3D: F,
  onApplyProgrammaticMotion: U,
  onClearProgrammaticMotion: K,
  onUpdateSubtitleCue: q
}) {
  const [Q, $] = r.useState(
    _a[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [E, H] = r.useState("in"), [Y, B] = r.useState("circleopen"), [w, T] = r.useState(0.6), [te, A] = r.useState("kinetic_title"), [V, G] = r.useState(
    sa[0].defaultParams.title
  ), [W, X] = r.useState(
    sa[0].defaultParams.subtitle
  ), [ae, ie] = r.useState(320), [de, je] = r.useState("#38BDF8"), he = ja[0], [y, _e] = r.useState(he.id), [De, We] = r.useState(
    he.defaultScene.headline
  ), [Fe, Ve] = r.useState(
    he.defaultScene.subtitle
  ), [ge, Ue] = r.useState(
    he.defaultScene.accentColor
  ), [Ae, Te] = r.useState(
    he.defaultScene.cameraOrbitDeg
  ), [ne, ce] = r.useState(
    he.defaultPostprocessing
  ), Ne = ka[0], [me, Me] = r.useState(Ne.id), [be, xe] = r.useState(
    Ne.defaultParams.title
  ), [Le, ke] = r.useState(
    Ne.defaultParams.subtitle
  ), [Ce, ye] = r.useState(Ne.defaultParams.bpm), [fe, Re] = r.useState(
    Ne.defaultParams.accentColor
  ), Pe = (m) => {
    _e(m);
    const R = Xt(m);
    We(R.defaultScene.headline), Ve(R.defaultScene.subtitle), Ue(R.defaultScene.accentColor), Te(R.defaultScene.cameraOrbitDeg), ce(R.defaultPostprocessing);
  }, Be = (m) => {
    Me(m);
    const R = Va(m);
    xe(R.defaultParams.title), ke(R.defaultParams.subtitle), ye(R.defaultParams.bpm), Re(R.defaultParams.accentColor);
  }, ze = (m) => {
    A(m);
    const R = Wa(m);
    G(R.defaultParams.title), X(R.defaultParams.subtitle), ie(R.defaultParams.kpiValue), je(R.defaultParams.accentColor);
  }, v = o?.nodes.find((m) => m.kind === "color_grade"), J = o?.nodes.find((m) => m.kind === "lut_3d"), Z = v && v.kind === "color_grade" ? v.params : xs, ue = qt(d), we = a.audioMixSpec, He = we && we.targetLufs <= -15 ? -16 : -14, j = we?.ducking.enabled ?? !0, O = we?.ducking.attenuationDb ?? -8, P = a.tracks.find((m) => m.kind === "subtitle"), oe = P?.clips[0] ?? null, ee = oe?.subtitleCues[0] ?? null, Ee = (m) => {
    !o || !v || v.kind !== "color_grade" || b(o.id, v.id, {
      ...Z,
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
                    Z.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Z.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (m) => Ee({ exposure: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Z.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Z.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (m) => Ee({ contrast: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Z.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Z.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (m) => Ee({ saturation: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Z.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Z.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (m) => Ee({ temperature: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Z.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Z.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (m) => {
                        const R = Number(m.target.value);
                        Ee({ lift: [R, R, R] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Z.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Z.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (m) => {
                        const R = Number(m.target.value);
                        Ee({ gamma: [R, R, R] });
                      }
                    }
                  )
                ] }),
                J && J.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: J.params.lutId ?? "__none__",
                        onChange: (m) => k(
                          o.id,
                          J.id,
                          m.target.value === "__none__" ? null : m.target.value,
                          J.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          ue.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.title }, m.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(J.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: J.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (m) => k(
                          o.id,
                          J.id,
                          J.params.lutId,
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
                      onClick: () => x(-14, j, O),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${He === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, j, O),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: j,
                      onChange: (m) => x(
                        He,
                        m.target.checked,
                        O
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    O,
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
                            className: `btn btn-secondary btn-compact ${E === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => H("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${E === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => H("out"),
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
                            value: Y,
                            onChange: (m) => B(
                              m.target.value
                            ),
                            children: fs.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.presetId, children: t === "zh-CN" ? `${m.displayNameZh} (${m.presetId})` : m.displayNameEn }, m.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          w.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: w,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (m) => T(Number(m.target.value))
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
                              i && f?.(i.id, E, {
                                id: `tr_${i.id}_${E}`,
                                presetId: Y,
                                durationSec: w,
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
                            disabled: !i || !(E === "in" ? i.transitionIn : i.transitionOut),
                            onClick: () => {
                              i && f?.(i.id, E, null);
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
                          children: sa.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${te === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${m.id}`,
                              onClick: () => ze(m.id),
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
                            value: V,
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
                            value: W,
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
                              value: ae,
                              onChange: (m) => ie(Math.max(0, Number(m.target.value) || 0))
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
                              value: de,
                              onChange: (m) => je(m.target.value)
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
                              i && g?.(i.id, te, {
                                title: V.trim() || "ORCA VIDEO STUDIO",
                                subtitle: W,
                                kpiValue: ae,
                                accentColor: de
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
                            disabled: !i || !i.metadata?.commercialMotion,
                            onClick: () => {
                              i && _?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ja.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${y === m.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: De,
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
                                  value: Fe,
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
                                  value: ge,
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
                                  onChange: (m) => ce((R) => ({
                                    ...R,
                                    bloom: { ...R.bloom, enabled: m.target.checked }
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
                                onChange: (m) => ce((R) => ({
                                  ...R,
                                  bloom: { ...R.bloom, intensity: Number(m.target.value) }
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
                                  onChange: (m) => ce((R) => ({
                                    ...R,
                                    glitch: { ...R.glitch, enabled: m.target.checked }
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
                                onChange: (m) => ce((R) => ({
                                  ...R,
                                  glitch: { ...R.glitch, intensity: Number(m.target.value) }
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
                                  onChange: (m) => ce((R) => ({
                                    ...R,
                                    noise: { ...R.noise, enabled: m.target.checked }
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
                                onChange: (m) => ce((R) => ({
                                  ...R,
                                  noise: { ...R.noise, opacity: Number(m.target.value) }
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
                                  onChange: (m) => ce((R) => ({
                                    ...R,
                                    depthOfField: {
                                      ...R.depthOfField,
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
                                onChange: (m) => ce((R) => ({
                                  ...R,
                                  depthOfField: {
                                    ...R.depthOfField,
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
                                  onChange: (m) => ce((R) => ({
                                    ...R,
                                    vignette: { ...R.vignette, enabled: m.target.checked }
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
                                onChange: (m) => ce((R) => ({
                                  ...R,
                                  vignette: { ...R.vignette, darkness: Number(m.target.value) }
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
                                  onChange: (m) => ce((R) => ({
                                    ...R,
                                    godRays: { ...R.godRays, enabled: m.target.checked }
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
                                onChange: (m) => ce((R) => ({
                                  ...R,
                                  godRays: { ...R.godRays, exposure: Number(m.target.value) }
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
                                  const m = Xt(y);
                                  L?.(i.id, {
                                    ...m.defaultScene,
                                    presetId: y,
                                    headline: De.trim() || "ORCA STUDIO 3D",
                                    subtitle: Fe,
                                    accentColor: ge,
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
                                disabled: !i || !i.motion3D,
                                onClick: () => {
                                  i && F?.(i.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ka.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${me === m.id ? "aio-pro-motion-chip-active" : ""}`,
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
                                value: be,
                                onChange: (m) => xe(m.target.value)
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
                                  value: fe,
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
                                disabled: !i,
                                onClick: () => {
                                  i && U?.(i.id, me, {
                                    title: be.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: Le,
                                    bpm: Ce,
                                    accentColor: fe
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
                                disabled: !i || !i.metadata?.programmaticMotion,
                                onClick: () => {
                                  i && K?.(i.id);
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
                          value: Q,
                          onChange: (m) => $(m.target.value),
                          children: _a.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.name }, m.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !i,
                          onClick: () => {
                            i && S(i.id, Q);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    P && oe && ee && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: ee.text,
                          onChange: (m) => q(P.id, oe.id, {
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
const _n = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ni({
  open: t,
  locale: s,
  projectName: a,
  orcaHostProbe: i,
  orcaConnection: o,
  botPresence: d,
  boundProjectPath: c,
  probing: b,
  onClose: k,
  onRecheckHost: x,
  onOpenOrcaApp: p,
  onBindAndWatchProject: S,
  onCopyText: f
}) {
  const [g, _] = r.useState(null), [L, F] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const U = i?.status ?? "not_installed", K = i?.installPluginCommand ?? vs, q = c ?? o?.boundProjectPath ?? null, Q = o?.liveSyncPhase ?? (q ? "watching" : "unbound"), $ = async () => {
    const H = await f(K);
    _(
      H ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${K}`
    );
  }, E = async () => {
    let H = q;
    H || (H = await S());
    const Y = H ?? "/Users/creator/Projects/brand-promo.ovs.json", B = gs({
      projectFilePath: Y,
      projectName: a,
      userIntentZh: L.trim() || "请四位 Bot 协同优化当前视频工程"
    }), w = await f(B);
    _(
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
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: i?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
              disabled: b,
              onClick: x,
              children: b ? "检测中…" : "安装好后重新检测"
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
                disabled: b,
                onClick: x,
                children: b ? "检测中…" : "重新检测"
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
              disabled: b,
              onClick: x,
              children: b ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        U === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: _n[Q] ?? Q })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (H) => {
              const Y = Tt[H], B = d.find((w) => w.role === H);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: B ? B.status === "waiting_approval" ? "待采纳" : B.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, H);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: q ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: L,
                onChange: (H) => F(H.target.value)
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
                    H && _(`已绑定并开启 Live Sync：${H}`);
                  });
                },
                children: q ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void E(),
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
const Tn = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, es = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function En(t, s) {
  const a = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${s ?? ""} ${a}`.replace(/`/g, "").trim(), o = i.toUpperCase(), d = i.toLowerCase();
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
  return !c || es.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function Bt(t, s) {
  const a = s.repoSlug.trim(), i = s.commitMessage.trim(), o = s.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...i ? { commitMessage: i } : {},
        ...a ? { repoFullName: a } : {}
      };
    case "connect_repo":
      return {
        ...a ? { repoFullName: a } : {},
        ...i ? { commitMessage: i } : {}
      };
    case "commit_version":
      return {
        ...i ? { commitMessage: i } : {}
      };
    case "create_variant_branch":
      return {
        branchName: o || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: i || "剪辑方案评审 PR"
      };
  }
}
function ii({
  open: t,
  locale: s,
  githubBinding: a,
  boundProjectPath: i,
  busy: o,
  statusMessage: d,
  onClose: c,
  onBindProject: b,
  onRunAction: k
}) {
  const [x, p] = r.useState(a?.repoFullName ?? ""), [S, f] = r.useState("variant/warm-cut"), [g, _] = r.useState("保存 15s 品牌大片剪辑版本"), L = r.useRef(a?.repoFullName);
  if (r.useEffect(() => {
    const $ = a?.repoFullName;
    $ && $ !== L.current && (L.current = $, p((E) => E.trim().length === 0 ? $ : E));
  }, [a?.repoFullName]), !t) return null;
  const F = a?.status ?? "not_connected", U = a?.pendingChangeSummary ?? [], K = {
    repoSlug: x,
    commitMessage: g,
    branchName: S
  }, q = a?.repoFullName ? `ovs-offline://github.com/${a.repoFullName}` : null, Q = d ? es.test(d) ? En(d) : d.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": F,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Tn[F] ?? F })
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
        F === "auth_required" && /* @__PURE__ */ e.jsxs(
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
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: a?.repoFullName ?? "未关联" })
          ] }),
          q && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: q })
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
                onChange: ($) => _($.target.value)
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
        Q && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: Q
          }
        )
      ]
    }
  );
}
function oi({
  open: t,
  locale: s,
  revision: a,
  invariantsValid: i,
  boundProjectPath: o,
  diagnostics: d,
  statusNote: c,
  onClose: b,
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
              onClick: b,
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
                b(), p();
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
            /* @__PURE__ */ e.jsx("span", { children: i ? "正常" : "需要修复" })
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
const $n = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function ri({
  project: t,
  open: s,
  initialFormat: a = "otio",
  manifests: i = t.exportManifests,
  outputDir: o = ".work/renders",
  overlayAssets: d,
  captureOverlayAssets: c,
  provider: b,
  onClose: k,
  onPlanExport: x
}) {
  const [p, S] = r.useState(a), [f, g] = r.useState(!0), [_, L] = r.useState(!0), [F, U] = r.useState(
    "relative"
  ), [K, q] = r.useState("h264_videotoolbox"), [Q, $] = r.useState(!1), E = K === "prores_ks" && Q, H = r.useMemo(
    () => Zt(t, p, {
      otio: { includeTakeCandidates: f },
      fcpxml: { includeSubtitles: _, mediaPathMode: F },
      localRender: {
        videoCodec: K,
        container: K === "prores_ks" ? "mov" : "mp4",
        audioCodec: K === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${K === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: E ? "straight" : "none",
      outputDir: o,
      overlayAssets: d,
      provider: b
    }),
    [
      t,
      p,
      f,
      _,
      F,
      K,
      E,
      o,
      d,
      b
    ]
  ), [Y, B] = r.useState(
    null
  ), [w, T] = r.useState(!1);
  r.useEffect(() => {
    if (!s || p !== "local-render" || !c || d) {
      B(null), T(!1);
      return;
    }
    let A = !1;
    const V = typeof AbortController < "u" ? new AbortController() : null;
    return B(null), T(!0), Ls(t, p, {
      otio: { includeTakeCandidates: f },
      fcpxml: { includeSubtitles: _, mediaPathMode: F },
      localRender: {
        videoCodec: K,
        container: K === "prores_ks" ? "mov" : "mp4",
        audioCodec: K === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${K === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: E ? "straight" : "none",
      outputDir: o,
      captureOverlayAssets: c,
      ...V ? { signal: V.signal } : {},
      provider: b
    }).then((G) => {
      A || V?.signal.aborted || B(G);
    }).catch(() => {
      A || V?.signal.aborted || B(null);
    }).finally(() => {
      A || V?.signal.aborted || T(!1);
    }), () => {
      A = !0, V?.abort();
    };
  }, [
    s,
    t,
    p,
    f,
    _,
    F,
    K,
    E,
    o,
    d,
    c,
    b
  ]);
  const te = Y ?? H;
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
                      i.length,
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
                        className: `badge ${te.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: te.validationValid ? "Validated" : "Validation Failed"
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
                children: As.map((A) => {
                  const V = A.format === p;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": V,
                      className: `btn ${V ? "btn-primary" : "btn-secondary"}`,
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
                        checked: f,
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
                          checked: _,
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
                          value: F,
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
                          onChange: (A) => q(
                            A.target.value
                          ),
                          children: $n.map((A) => /* @__PURE__ */ e.jsx("option", { value: A.value, children: A.label }, A.value))
                        }
                      )
                    ] }),
                    K === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: Q,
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
              te.metrics.map((A) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                A.label,
                ": ",
                A.value
              ] }, A.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                te.fileName
              ] })
            ] }),
            te.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: te.warnings.map((A, V) => /* @__PURE__ */ e.jsx("div", { children: A }, V))
              }
            ),
            te.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: te.validationIssues.map((A, V) => /* @__PURE__ */ e.jsx("div", { children: A }, V))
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
                children: te.content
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
                    te.title,
                    " (",
                    te.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: x && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !te.validationValid,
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
const Dn = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], da = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function Fn(t) {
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
function li({
  open: t,
  locale: s,
  modelPoolConfig: a = ys,
  budgetGuard: i = Ha,
  costLedger: o = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: b,
  initialEncryptionAvailable: k = !0,
  onClose: x,
  onUpdateModelPool: p,
  onUpdateBudgetGuard: S,
  onListVaultSecrets: f,
  onUpsertVaultSecret: g,
  onDeleteVaultSecret: _,
  onVerifyVaultSecret: L
}) {
  const [F, U] = r.useState("fal"), [K, q] = r.useState(b ?? []), [Q, $] = r.useState(
    k
  ), [E, H] = r.useState(""), [Y, B] = r.useState(!1), [w, T] = r.useState(null), [te, A] = r.useState(!1), [V, G] = r.useState(""), [W, X] = r.useState(""), [ae, ie] = r.useState(
    "video"
  ), [de, je] = r.useState("0.28"), [he, y] = r.useState(
    null
  ), [_e, De] = r.useState(
    i.runCostCapUsd.toFixed(2)
  ), [We, Fe] = r.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [Ve, ge] = r.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [Ue, Ae] = r.useState(
    i.cyclePeriod
  ), [Te, ne] = r.useState(null);
  r.useEffect(() => {
    De(i.runCostCapUsd.toFixed(2)), Fe(i.projectCostCapUsd.toFixed(2)), ge(i.cycleCostCapUsd.toFixed(2)), Ae(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !f) return;
    let v = !0;
    return f().then((J) => {
      v && ($(J.encryptionAvailable), q(J.records));
    }).catch(() => {
    }), () => {
      v = !1;
    };
  }, [t, f]);
  const ce = r.useMemo(
    () => Ns(
      a.customFalEndpoints,
      ks
    ),
    [a.customFalEndpoints]
  ), Ne = r.useMemo(
    () => Ba(o),
    [o]
  ), me = Math.max(d ?? 0, Ne), Me = r.useMemo(
    () => js({
      budgetGuard: i,
      runSpentUsd: c,
      projectSpentUsd: Ne,
      cycleSpentUsd: me
    }),
    [i, c, Ne, me]
  );
  if (!t) return null;
  const be = K.find((v) => v.providerId === F) ?? null, xe = async () => {
    if (!f) return;
    const v = await f();
    $(v.encryptionAvailable), q(v.records);
  }, Le = async () => {
    const v = E.trim();
    if (!v) {
      T("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!g) {
      T("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    B(!0), T(null);
    try {
      const J = await g({
        providerId: F,
        rawApiKey: v
      });
      H(""), T(J.messageZh), J.ok && J.record ? q((Z) => [
        ...Z.filter((ue) => ue.providerId !== J.record.providerId),
        J.record
      ]) : await xe();
    } finally {
      B(!1);
    }
  }, ke = async () => {
    if (!L) {
      T("当前预览环境未连接连通性测试通道。");
      return;
    }
    B(!0), T(null);
    try {
      const v = await L(F);
      T(v.messageZh), v.record ? q((J) => [
        ...J.filter((Z) => Z.providerId !== v.record.providerId),
        v.record
      ]) : await xe();
    } finally {
      B(!1);
    }
  }, Ce = async () => {
    if (_) {
      B(!0), T(null);
      try {
        await _(F), q(
          (v) => v.filter((J) => J.providerId !== F)
        ), H(""), T(`已清除 ${F} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        B(!1);
      }
    }
  }, ye = (v) => {
    const Z = a.enabledModelIds.includes(v) ? a.enabledModelIds.filter((ue) => ue !== v) : [...a.enabledModelIds, v];
    p({ enabledModelIds: Z });
  }, fe = () => {
    y(null);
    const v = V.trim().toLowerCase();
    if (!Cs(v)) {
      y(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const J = Number(de);
    if (!Number.isFinite(J) || J < 0 || J > 100) {
      y("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const Z = ws.parse({
      modelId: v,
      displayName: W.trim() || `自定义 · ${v}`,
      modality: ae,
      isCustomEndpoint: !0,
      supportsImageToVideo: ae === "video",
      estimatedUnitCostUsd: J,
      typicalLatencySec: ae === "video" ? 30 : 6,
      strengthTags: ae === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ue = [
      ...a.customFalEndpoints.filter(
        (He) => He.modelId !== Z.modelId
      ),
      Z
    ], we = a.enabledModelIds.includes(Z.modelId) ? a.enabledModelIds : [...a.enabledModelIds, Z.modelId];
    p({
      customFalEndpoints: ue,
      enabledModelIds: we
    }), G(""), X(""), A(!1);
  }, Re = (v) => {
    p(v === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : v === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Pe = () => {
    const v = Number(_e), J = Number(We), Z = Number(Ve), ue = Ss.safeParse({
      ...i,
      runCostCapUsd: v,
      projectCostCapUsd: J,
      cycleCostCapUsd: Z,
      cyclePeriod: Ue,
      autoFallbackToAskOnCap: !0
    });
    if (!ue.success) {
      ne({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    S(ue.data), ne({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ue.data.runCostCapUsd.toFixed(2)} / 工程 $${ue.data.projectCostCapUsd.toFixed(2)} / ${da[ue.data.cyclePeriod]} $${ue.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Be = a.defaultDispatchMode === "single" ? "single" : a.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", ze = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Me.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Me.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${da[Me.cyclePeriod]}）`,
      usage: Me.cycle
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
                      className: `ovs-vault-hw-badge ${Q ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: Q ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Dn.map((v) => {
                  const J = K.find((Z) => Z.providerId === v.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": F === v.id,
                      "data-testid": `vault-provider-tab-${v.id}`,
                      className: `ovs-provider-tab ${F === v.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        U(v.id), H(""), T(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: v.labelZh }),
                        J && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    v.id
                  );
                }) }),
                be ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${be.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: be.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: be.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const v = Fn(
                          be.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${v.tone}`,
                            "data-testid": "vault-verify-status",
                            children: v.text
                          }
                        );
                      })()
                    ]
                  }
                ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                  "当前未配置 ",
                  F,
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
                      placeholder: F === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${F} API Key（硬件加密，永不写入工程文件）`,
                      value: E,
                      onChange: (v) => H(v.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: Y,
                      onClick: () => void Le(),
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
                      disabled: Y || !be,
                      onClick: () => void Ce(),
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
                        onChange: (v) => p({
                          preferMotionGraphicForGraphics: v.target.checked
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
                      ].map((v) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${v.id}`,
                          className: `ovs-mode-pill ${Be === v.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Re(v.id),
                          children: v.label
                        },
                        v.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: ce.map((v) => {
                  const J = a.enabledModelIds.includes(
                    v.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${J ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${v.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: J,
                            onChange: () => ye(v.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: v.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              v.modality === "image" ? "图像" : "视频",
                              v.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: v.modelId,
                                children: v.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              v.estimatedUnitCostUsd !== null ? `约 $${v.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              v.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    v.modelId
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
                        A((v) => !v), y(null);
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
                te && /* @__PURE__ */ e.jsxs(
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
                          value: V,
                          onChange: (v) => G(v.target.value)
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
                          onChange: (v) => X(v.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ae,
                          onChange: (v) => ie(v.target.value),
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
                          value: de,
                          onChange: (v) => je(v.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: fe,
                          children: "确认添加"
                        }
                      ),
                      he && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: he })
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
                      children: ["daily", "weekly", "monthly"].map((v) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${v}`,
                          className: `ovs-mode-pill ${Ue === v ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ae(v),
                          children: da[v]
                        },
                        v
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
                        onChange: (v) => De(v.target.value)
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
                        value: We,
                        onChange: (v) => Fe(v.target.value)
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
                        value: Ve,
                        onChange: (v) => ge(v.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Pe,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Te && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Te.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Te.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: ze.map(({ key: v, labelZh: J, usage: Z }) => {
                  const ue = Math.min(100, Math.round(Z.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${v}`,
                      "data-tone": Z.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: J }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            Z.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            Z.capUsd.toFixed(2),
                            " · 剩余 $",
                            Z.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${Z.tone}`,
                            style: { width: `${ue}%` }
                          }
                        ) })
                      ]
                    },
                    v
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
function di({
  open: t,
  locale: s,
  discoveredBots: a,
  defaultResponderBotId: i,
  probeDurationMs: o,
  refreshing: d = !1,
  statusMessage: c = null,
  statusTone: b = "info",
  handoffPromptText: k = null,
  autoExpandPrompt: x = !1,
  onClose: p,
  onRefresh: S,
  onAuthorizeBot: f,
  onSetDefaultLead: g,
  onProposeNewBot: _,
  onCopyPrompt: L
}) {
  const [F, U] = r.useState(!1), [K, q] = r.useState(!1), [Q, $] = r.useState(x), [E, H] = r.useState(x);
  x && !E ? (H(!0), $(!0)) : !x && E && H(!1);
  const [Y, B] = r.useState("idle"), [w, T] = r.useState("VideoDirectorBot"), [te, A] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    B("idle");
  }, [k]), !t) return null;
  const V = Array.isArray(a) ? a : [], G = V.filter((y) => y.origin === "orca_real_bot"), W = G.filter(
    (y) => y.linkState === "linked_ready" || y.linkState === "needs_mcp_setup"
  ), X = G.filter(
    (y) => y.linkState === "capable_unbound"
  ), ae = G.filter(
    (y) => y.linkState === "unrelated_hidden"
  ), ie = V.filter(
    (y) => y.origin === "builtin_local_perspective"
  ), de = (y) => {
    y.preventDefault();
    const _e = w.trim(), De = te.trim();
    !_e || !De || (B("idle"), _(_e, De));
  }, je = async () => {
    if (!k || !L) return;
    let y = !1;
    try {
      y = !!await L(k);
    } catch {
      y = !1;
    }
    y ? B("copied") : (B("failed"), $(!0));
  }, he = (y) => {
    const _e = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${y.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${y.botId}`,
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
            className: `aio-hub-banner aio-hub-banner-${b}`,
            role: b === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": b,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              k && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": Q,
                    onClick: () => $((y) => !y),
                    children: Q ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Q && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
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
                        je();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: W.length })
                ] }),
                W.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ie.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: W.map((y) => {
                  const _e = y.botId === i, De = y.linkState === "linked_ready" && !y.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${y.botId}`,
                      "data-link-state": y.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${De ? "dot-ok" : y.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                              he(y),
                              _e && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              y.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              y.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          y.linkState === "linked_ready" && !_e && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${y.botId}`,
                              onClick: () => g(y.botId),
                              children: "设为默认"
                            }
                          ),
                          y.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${y.botId}`,
                              onClick: () => f(y.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${y.botId}`,
                              onClick: () => f(y.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    y.botId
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
                X.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.map((y) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${y.botId}`,
                    "data-link-state": y.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                            he(y),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: y.signals.hasVideoStudioMcp ? "视频工具已就绪" : y.signals.installedOvsSkills.length > 0 ? `含 ${y.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${y.botId}`,
                          onClick: () => f(
                            y.botId,
                            "bind",
                            !y.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  y.botId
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
                    "aria-expanded": F,
                    onClick: () => U((y) => !y),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        ae.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: F ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                F && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: ae.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : ae.map((y) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${y.botId}`,
                        "data-link-state": y.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                                he(y),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${y.botId}`,
                              onClick: () => f(y.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      y.botId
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
                    onChange: (y) => T(y.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: te,
                    onChange: (y) => A(y.target.value)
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
                    onClick: () => q(!1),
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
            onClick: () => q(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const Rn = Object.freeze([]), za = Object.freeze({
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
function Pn(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function On(t) {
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
function xt(t, s, a) {
  if (s.length === 0) return "";
  if (a && s.includes(a))
    return a;
  const i = new Set(s), o = t.filter((d) => i.has(d.botId));
  return o.find((d) => d.hasVideoStudioMcp)?.botId ?? o[0]?.botId ?? s[0] ?? "";
}
function Ut(t) {
  return t.filter((s) => !s.isRemoteHost && Pn(s)).map((s) => s.botId);
}
function ci({
  open: t,
  initialTab: s = "import-group",
  locale: a,
  provisioningMode: i,
  existingGroups: o,
  discoveredBots: d = Rn,
  loadingGroups: c = !1,
  busy: b = !1,
  provisioningResult: k = null,
  statusMessage: x = null,
  statusTone: p = "info",
  errorMessage: S = null,
  autoExpandPrompt: f = !1,
  onClose: g,
  onRefreshGroups: _,
  onImportGroup: L,
  onProvisionTemplate: F,
  onRefreshTemplateStatus: U,
  onCopyGuidedSetup: K
}) {
  const q = r.useMemo(
    () => o.filter((u) => u.groupKind !== "custom_bots"),
    [o]
  ), Q = r.useMemo(() => {
    const u = /* @__PURE__ */ new Map();
    for (const N of d)
      N.origin === "orca_real_bot" && !u.has(N.botId) && u.set(N.botId, On(N));
    for (const N of o)
      for (const z of N.members)
        u.has(z.botId) || u.set(z.botId, z);
    return Array.from(u.values());
  }, [d, o]), $ = q.length > 0, E = q.find((u) => u.isVideoStudioCapable !== !1) ?? q[0] ?? null, [H, Y] = r.useState(s), [B, w] = r.useState(
    () => $ ? "orca-group" : "custom-bots"
  ), [T, te] = r.useState(!1), [A, V] = r.useState("all"), [G, W] = r.useState(
    () => E?.groupId ?? ""
  ), [X, ae] = r.useState(
    () => $ && E ? E.members.map((u) => u.botId) : Ut(Q)
  ), [ie, de] = r.useState(() => {
    const u = $ && E ? E.members.map((z) => z.botId) : Ut(Q), N = $ && E ? E.members : Q;
    return xt(N, u, "");
  }), [je, he] = r.useState(!0), [y, _e] = r.useState(!1), [De, We] = r.useState(""), [Fe, Ve] = r.useState("ai-ad-4bot-crew"), ge = r.useMemo(
    () => Vt.find(
      (u) => u.templateId === Fe
    ) ?? Vt[0],
    [Fe]
  ), [Ue, Ae] = r.useState(
    ge.defaultGroupName
  ), [Te, ne] = r.useState(""), [ce, Ne] = r.useState(
    () => ge.members.map((u) => u.roleKey)
  ), [me, Me] = r.useState(
    () => Object.fromEntries(
      ge.members.map((u) => [u.roleKey, u.defaultName])
    )
  ), [be, xe] = r.useState(
    () => ge.members.find((u) => u.isDefaultLead)?.roleKey ?? ge.members[0].roleKey
  ), [Le, ke] = r.useState(!1), [Ce, ye] = r.useState(f), [fe, Re] = r.useState(f);
  f && !fe ? (Re(!0), ye(!0)) : !f && fe && Re(!1);
  const [Pe, Be] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (Y(s), te(!1));
  }, [t, s]);
  const ze = r.useMemo(() => {
    const u = q.map((z) => `${z.groupId}:${z.members.map((pe) => pe.botId).join(",")}`).join("|"), N = Q.map((z) => z.botId).join(",");
    return `${u}::${N}`;
  }, [q, Q]);
  r.useEffect(() => {
    if (!T) {
      const u = q.length > 0 ? "orca-group" : "custom-bots";
      if (w(u), u === "orca-group") {
        const N = q.find((z) => z.groupId === G) ?? q.find((z) => z.isVideoStudioCapable !== !1) ?? q[0];
        if (N) {
          W(N.groupId);
          const z = N.members.map((pe) => pe.botId);
          ae(z), de(
            (pe) => xt(N.members, z, pe)
          );
        }
      } else {
        const N = Ut(Q);
        ae(N), de(
          (z) => xt(Q, N, z)
        );
      }
    }
  }, [ze, T]);
  const v = (u) => {
    const N = Vt.find(
      (z) => z.templateId === u
    );
    N && (Ve(N.templateId), Ae(N.defaultGroupName), Ne(N.members.map((z) => z.roleKey)), Me(
      Object.fromEntries(N.members.map((z) => [z.roleKey, z.defaultName]))
    ), xe(
      N.members.find((z) => z.isDefaultLead)?.roleKey ?? N.members[0].roleKey
    ), Be("idle"));
  }, J = (u) => {
    Ne((N) => {
      if (N.includes(u)) {
        if (N.length <= 1) return N;
        const z = N.filter((pe) => pe !== u);
        return be === u && z[0] && xe(z[0]), z;
      }
      return [...N, u];
    });
  };
  if (!t) return null;
  const Z = q.filter(
    (u) => u.isVideoStudioCapable !== !1
  ), ue = q.filter(
    (u) => u.isVideoStudioCapable === !1
  ), we = De.trim().toLowerCase(), He = we ? ue.map((u) => ({
    ...u,
    members: u.members.filter(
      (N) => N.displayName.toLowerCase().includes(we) || N.specialtySummary.toLowerCase().includes(we)
    )
  })).filter(
    (u) => u.name.toLowerCase().includes(we) || u.members.length > 0
  ) : ue, j = Z.length > 0 ? y ? [...Z, ...He] : Z : y ? He : [], O = j.find((u) => u.groupId === G) ?? j[0] ?? null, P = (u) => {
    if (te(!0), w(u), u === "custom-bots") {
      const N = Ut(Q);
      ae(N), de(xt(Q, N, ""));
    } else if (O) {
      const N = O.members.map((z) => z.botId);
      ae(N), de(xt(O.members, N, ""));
    }
  }, oe = (u) => {
    W(u.groupId);
    const N = u.members.map((z) => z.botId);
    ae(N), de(xt(u.members, N, ""));
  }, ee = B === "orca-group" ? O?.members ?? [] : Q, Ee = B === "custom-bots" && A === "local" ? Q.filter((u) => !u.isRemoteHost) : ee, m = new Set(X), R = ee.filter(
    (u) => m.has(u.botId)
  ), Ke = R.length, Je = ee.length, Xe = ee.some((u) => !u.isRemoteHost), at = ee.some((u) => u.isRemoteHost === !0), lt = Xe && at, qe = (u) => {
    ae((N) => {
      const z = N.includes(u), pe = z ? N.filter((it) => it !== u) : [...N, u];
      return z && ie === u ? de(xt(ee, pe, "")) : !z && !ie && de(u), pe;
    });
  }, pt = (u) => {
    ae((N) => N.includes(u) ? N : [...N, u]), de(u);
  }, Qe = () => {
    const u = Ee.map((N) => N.botId);
    ae((N) => {
      const z = Array.from(/* @__PURE__ */ new Set([...N, ...u]));
      return de(
        (pe) => xt(ee, z, pe)
      ), z;
    });
  }, ft = () => {
    ae([]), de("");
  }, vt = () => {
    const u = ee.filter((N) => !N.isRemoteHost).map((N) => N.botId);
    ae(u), de(
      (N) => xt(ee, u, N)
    );
  }, et = () => {
    if (Ke === 0) return;
    const u = R.map((z) => z.botId), N = ie && u.includes(ie) ? ie : u[0] ?? null;
    if (B === "orca-group" && O) {
      L({
        groupId: O.groupId,
        groupName: O.name,
        memberBotIds: u,
        defaultResponderBotId: N,
        attachMissingMcp: je
      });
      return;
    }
    L({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: u,
      defaultResponderBotId: N,
      attachMissingMcp: je
    });
  }, Ge = () => {
    const u = {};
    for (const z of ce) {
      const pe = (me[z] ?? "").trim();
      pe && (u[z] = pe);
    }
    const N = Te.trim();
    Be("idle"), F({
      templateId: ge.templateId,
      groupName: Ue.trim() || ge.defaultGroupName,
      selectedRoleKeys: [...ce],
      memberNameOverrides: u,
      defaultLeadRoleKey: be,
      ...N ? { worktreeSelector: N } : {},
      attachMissingMcp: !0
    });
  }, Ie = () => {
    const u = ge.members.filter((N) => ce.includes(N.roleKey)).map((N) => ({
      roleKey: N.roleKey,
      requestedName: (me[N.roleKey] ?? N.defaultName).trim(),
      isDefaultLead: N.roleKey === be
    }));
    U({
      templateId: ge.templateId,
      groupName: Ue.trim() || ge.defaultGroupName,
      memberRequests: u,
      attachMissingMcp: !0
    });
  }, nt = k?.botPromptText ?? k?.guidedGroupSetupPayload?.starterPromptZh ?? null, kt = async () => {
    if (!nt || !K) return;
    let u = !1;
    try {
      u = !!await K(nt);
    } catch {
      u = !1;
    }
    u ? Be("copied") : (Be("failed"), ye(!0));
  }, gt = k?.memberStatuses ?? [], Ct = gt.filter(
    (u) => u.state === "ready_linked"
  ).length, Rt = gt.length, ht = q.length === 0 && Q.length === 0, wt = b ? "正在接入本工程…" : B === "orca-group" && O ? `导入「${O.name}」（${Ke} 位成员）` : `接入已选 ${Ke} 位 Bot`, Et = (u) => /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ee.map((N) => {
          const z = m.has(N.botId), pe = z && N.botId === ie, it = N.hostLabel ?? (N.isRemoteHost ? "远端主机" : "本机");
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
                      onChange: () => qe(N.botId)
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
                          children: it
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
                    className: `ovs-crown-btn ${pe ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${N.botId}`,
                    "aria-pressed": pe,
                    onClick: () => pt(N.botId),
                    children: pe ? "★ 默认负责人" : "☆ 设为默认"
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
              checked: je,
              onChange: (N) => he(N.target.checked)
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
      "data-provisioning-mode": i,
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
                          className: `ovs-import-mode-btn ${B === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": B === "orca-group",
                          onClick: () => P("orca-group"),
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
                          onClick: () => P("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  B === "orca-group" && ue.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    y && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: De,
                        onChange: (u) => We(u.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": y,
                        onClick: () => _e((u) => !u),
                        children: y ? "收起其他项目群组" : `展开其他项目群组 (${ue.length})`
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
                            className: `ovs-import-mode-btn ${A === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": A === "local",
                            onClick: () => V("local"),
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
                            onClick: () => V("all"),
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
                        onClick: () => Y("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : B === "orca-group" ? j.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      Q.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => P("custom-bots"),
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
                    children: j.map((u) => {
                      const N = O?.groupId === u.groupId, z = u.hostLabel ?? (u.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${N ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${u.groupId}`,
                          "aria-pressed": N,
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
                                    children: z
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  u.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: u.members.map((pe) => pe.displayName).join(" · ") })
                          ]
                        },
                        u.groupId
                      );
                    })
                  }
                ),
                O && Et(`成员勾选：${O.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || !O || Ke === 0,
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
                    disabled: b || Ke === 0,
                    onClick: et,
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
                  children: Vt.map((u) => {
                    const N = u.templateId === ge.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${N ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${u.templateId}`,
                        "aria-pressed": N,
                        onClick: () => v(u.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: u.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              u.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: u.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: u.members.map((z) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: z.isDefaultLead ? `★ ${z.defaultName}` : z.defaultName }, z.roleKey)) })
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
                  "aria-expanded": Le,
                  onClick: () => ke((u) => !u),
                  children: Le ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              Le && /* @__PURE__ */ e.jsxs(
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
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ge.members.map((u) => {
                      const N = ce.includes(u.roleKey), z = u.roleKey === be;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${N ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${u.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${u.roleKey}`,
                                checked: N,
                                onChange: () => J(u.roleKey)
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
                                    disabled: !N,
                                    value: me[u.roleKey] ?? u.defaultName,
                                    onChange: (pe) => Me((it) => ({
                                      ...it,
                                      [u.roleKey]: pe.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !N,
                                    className: `ovs-crown-btn ${z ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${u.roleKey}`,
                                    onClick: () => xe(u.roleKey),
                                    children: z ? "★ 默认" : "☆"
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
                    disabled: b || ce.length === 0,
                    onClick: Ge,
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
                      const N = za[u.state] ?? za.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${u.roleKey}`,
                          "data-approval-state": u.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: u.isDefaultLead ? `★ ${u.displayName}` : u.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${N.cls}`, children: N.label })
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
function An(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function ui({
  open: t,
  locale: s,
  pendingPatches: a,
  pendingNeedsMeCards: i,
  activeExecutionPlan: o,
  conflictSessions: d,
  autoApprovePolicy: c,
  conflictAuditLog: b,
  rolledBackAuditIds: k,
  activeComparePatchId: x,
  activeCompareCandidateId: p,
  onClose: S,
  onAcceptPatch: f,
  onRejectPatch: g,
  onToggleComparePatch: _,
  onSelectNeedsMeOption: L,
  onFreeformNeedsMeReply: F,
  onToggleSplitCompareCandidate: U,
  onToggleAutoApprovePolicy: K,
  onRollbackConflictAudit: q
}) {
  if (!t) return null;
  const Q = new Set(k), $ = [...b].reverse().find((E) => !Q.has(E.auditId));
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
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map((E) => {
              const H = E.conflictId ? d.find((Y) => Y.conflictId === E.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Qa,
                {
                  locale: s,
                  card: E,
                  activePlan: o,
                  conflictSession: H,
                  autoApprovePolicy: c,
                  conflictAuditLog: b,
                  rolledBackAuditIds: k,
                  activeCompareCandidateId: p,
                  onSelectOption: L,
                  onFreeformReply: F,
                  onToggleSplitComparePatch: U,
                  onToggleAutoApprovePolicy: K,
                  onRollbackConflictAudit: q
                },
                E.decisionId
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
                  onClick: () => q($.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        a.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: a.map((E) => {
          const H = An(E.authorBotId), Y = x === E.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${E.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: E.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${E.patchId}`,
                      onClick: () => f(E.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Y ? "aio-btn-active" : ""}`,
                      onClick: () => _(E.patchId),
                      children: Y ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => g(E.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            E.patchId
          );
        }) })
      ]
    }
  );
}
export {
  Jn as A,
  Os as B,
  Gn as D,
  ri as E,
  ii as G,
  Kn as I,
  Qn as M,
  ni as O,
  ui as P,
  oi as S,
  ci as T,
  _a as W,
  Un as a,
  Zt as b,
  Ma as c,
  Hs as d,
  Zn as e,
  Vn as f,
  ti as g,
  Yn as h,
  Ja as i,
  ai as j,
  si as k,
  ei as l,
  li as m,
  di as n,
  En as o,
  Wn as p,
  wn as q,
  Sa as r,
  Xn as s,
  Oa as t,
  qn as u
};
