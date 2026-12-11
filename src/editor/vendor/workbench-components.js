/* Bundled offline from IcestoneTech/video-studio-core@acea51aaf6593b6f5fcbd84c47d690013d015ff9 (@ovs/workbench-ui) */
import { $ as ya, u as Ks, z as Gs, a0 as ha, i as Ft, J as ys, B as ba, a1 as qs, a2 as Xs, a3 as Ys, a4 as Js, h as Wa, a5 as qt, a6 as Gt, a7 as Ua, a8 as Va, a9 as Qs, aa as js, ab as Za, ac as en, BROADCAST_MENTION_ALIASES as tn, ad as an, ae as ks, af as sn, ag as nn, E as He, I as Ka, ah as on, getMathExplainerTemplate as fa, e as rn, d as ln, MATH_EXPLAINER_TEMPLATES as Ga, ai as dn, D as cn, aj as un, ak as mn, al as pn, am as Oa, an as hn, ao as ja, ap as Cs, aq as bn, ar as fn, as as xn, at as ws, au as Ss, av as vn, aw as gn, ax as Nn, ay as yn, az as da, H as qa, k as Xa } from "./core-schema.js";
import { r as o, j as e } from "./react-vendor.js";
import { c as jn, e as Is, N as kn, C as Cn, a as ka, r as Ya, W as wn, p as Sn, b as In, g as Ms, d as Mn, f as _n, h as ca, i as Tn, j as En, k as $n, l as xa, m as _s, n as Ca, M as Ja, P as Qa } from "./ovs-engines.js";
const Fn = jn();
function va(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Fn])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function es(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Is(t) };
  } catch (a) {
    return a instanceof kn ? {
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
function ts() {
  return new wn();
}
function Qi(t) {
  return Sn(t);
}
function Ts(t, a, s) {
  const n = t ? a?.[t] : void 0;
  if (!n) return;
  const i = s?.fromSeed ? a?.[s.fromSeed] : n, r = s?.toSeed ? a?.[s.toSeed] : n;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: n, from: i, to: r };
}
function as(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = t.transitionBlend, i = Ts(t.activeClip?.id, t.decodedFrames, n);
  if (!i)
    return {
      frame: ka(a, s, [10, 14, 24, 255]),
      plan: Is(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? Cn,
      renderTimeMs: 0
    };
  const { source: r } = i, u = va(t.luts);
  if (n) {
    const f = i.from && !n.fadeFromBlack ? i.from : ka(a, s, [10, 14, 24, 255]), j = i.to && !n.fadeToBlack ? i.to : ka(a, s, [10, 14, 24, 255]), p = t.graph.nodes.find((b) => b.kind === "output"), c = p ? t.graph.edges.find((b) => b.toNodeId === p.id) : void 0;
    if (p && c) {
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
            label: `Transition (${n.presetId})`,
            position: { x: p.position.x - 120, y: p.position.y },
            enabled: !0,
            params: {
              presetId: n.presetId,
              progress: Math.max(0, Math.min(1, n.progress)),
              easing: n.easing ?? "easeInOut",
              smoothness: n.smoothness ?? 0.25,
              strength: n.strength ?? 0.4,
              squaresX: n.squaresX ?? 16,
              squaresY: n.squaresY ?? 10
            }
          }
        ],
        edges: [
          ...t.graph.edges.filter((x) => x.id !== c.id),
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
            toNodeId: p.id,
            toPort: c.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: b,
        sourceFrame: f,
        secondarySources: { secondary: j },
        luts: u
      }) : Ya(
        {
          graph: b,
          sourceFrame: f,
          secondarySources: { secondary: j },
          luts: u
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: r,
    luts: u
  }) : Ya(
    {
      graph: t.graph,
      sourceFrame: r,
      luts: u
    },
    t.capability
  );
}
const Dn = [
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
function Rn(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (b) => b.kind !== "take-candidates"
  ), r = t.tracks.length - i.length, u = i.reduce(
    (b, x) => b + x.clips.length,
    0
  ), f = t.tracks.reduce((b, x) => b + x.clips.length, 0);
  if (a === "otio") {
    const b = ss(t, "otio", s);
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
          manifest: b,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: f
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
        { label: "Clips", value: String(f) },
        { label: "Schema", value: `OTIO ${b.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const b = ss(t, "fcpxml", s);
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
          manifest: b,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: u,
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
        { label: "Committed Tracks", value: String(i.length) },
        { label: "Committed Clips", value: String(u) },
        {
          label: "Excluded Take Tracks",
          value: String(r)
        }
      ]
    };
  }
  const j = za(t, s.localRender), p = s.alphaMode ?? "none", c = s.outputDir ?? ".work/renders";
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
        outputDir: c,
        alphaMode: p,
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
      { label: "Alpha", value: p }
    ]
  };
}
function pa(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Pa;
  if (!n)
    return Rn(t, a, s);
  const i = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const b = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), x = n.validateOtioDocument(b.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: b.json,
      validationValid: x.valid,
      validationIssues: x.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: b.warnings,
      metrics: [
        { label: "Tracks", value: String(x.summary.trackCount) },
        { label: "Clips", value: String(x.summary.clipCount) },
        { label: "Gaps", value: String(x.summary.gapCount) },
        { label: "Markers", value: String(x.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const b = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), x = n.validateFcpxmlDocument(
      b.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: b.xml,
      validationValid: x.valid,
      validationIssues: x.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: b.warnings,
      metrics: [
        { label: "Resources", value: String(b.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            b.summary.committedVideoClips + b.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(b.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(b.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const r = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), u = s.outputDir ?? ".work/renders";
  let f = s.overlayAssets;
  if (!f && s.captureOverlayAssets) {
    const b = s.captureOverlayAssets(t, r, { outputDir: u });
    b && typeof b == "object" && !("then" in b && typeof b.then == "function") && (f = b);
  }
  const j = f !== void 0 && Object.keys(f).length > 0, p = n.planFfmpegRender(t, r, {
    outputDir: u,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...j ? { commercialMotionOverlayMap: f } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), c = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${p.outputPath}`,
    `# Codec: ${p.videoCodec} (${p.pixelFormat}, alpha=${p.alphaMode}) + ${p.audioCodec}`,
    `# Duration: ${p.durationSeconds.toFixed(2)}s @ ${p.fps} fps (${p.width}x${p.height})`,
    "",
    p.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(p.args, null, 2)
  ];
  return {
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: r.outputFileName,
    mimeType: "text/plain",
    content: c.join(`
`),
    validationValid: p.args.length > 0 && p.executable === "ffmpeg",
    validationIssues: [],
    warnings: p.warnings,
    metrics: [
      { label: "Codec", value: p.videoCodec },
      { label: "Pixel Format", value: p.pixelFormat },
      { label: "Alpha", value: p.alphaMode },
      { label: "argv Tokens", value: String(p.args.length) }
    ]
  };
}
async function An(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return pa(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : Pa, i = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : za(t, s.localRender), r = s.outputDir ?? ".work/renders", f = {
      ...await s.captureOverlayAssets(t, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return pa(t, a, {
      ...s,
      overlayAssets: f
    });
  }
  return pa(t, a, s);
}
function ss(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return ya.parse({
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
      createdAt: i
    });
  if (a === "fcpxml")
    return ya.parse({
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
      createdAt: i
    });
  const r = s.provider !== void 0 ? s.provider : Pa, u = r ? r.createDefaultLocalRenderSpec(t, s.localRender) : za(t, s.localRender);
  return ya.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: u,
    createdAt: i
  });
}
const Zt = 0.25, Kt = 8, wa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function On(t, a) {
  const s = ba(t), n = ba(a);
  return s.num === n.num && s.den === n.den;
}
function Fa(t, a) {
  return On(t.rate, a) ? { value: t.value, rate: a } : ys(t, a, "nearest");
}
function eo(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Lt(t, a) {
  return Fa(t.sourceRange.duration, a).value;
}
function Pn(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let i = n * a;
  for (const r of t.tracks)
    for (const u of r.clips) {
      const f = u.timelineStart.value + Lt(u, s);
      f > i && (i = f);
    }
  return Math.max(n, i);
}
function ns(t, a) {
  if (a === "in")
    return wa.find((n) => n > t + 1e-6) ?? Kt;
  for (let s = wa.length - 1; s >= 0; s--) {
    const n = wa[s];
    if (n < t - 1e-6)
      return n;
  }
  return Zt;
}
function zn(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const i of n.markers)
        if (i.kind === "beat" && i.beat) {
          const r = Fa(i.time, a);
          r.value >= 0 && s.push({
            id: i.beat.id,
            frame: r.value,
            time: r,
            isDownbeat: i.beat.isDownbeat,
            strength: i.beat.strength,
            barIndex: i.beat.barIndex,
            beatIndex: i.beat.beatIndex,
            trackId: n.id,
            clipId: null
          });
        }
      for (const i of n.clips) {
        if (!i.enabled) continue;
        const r = Fa(i.sourceRange.duration, a);
        for (const u of i.beatMarkers) {
          if (u.time.value < 0 || Ks(u.time, r) > 0) continue;
          const f = Gs(i.timelineStart, u.time, a);
          f.value >= 0 && s.push({
            id: u.id,
            frame: f.value,
            time: f,
            isDownbeat: u.isDownbeat,
            strength: u.strength,
            barIndex: u.barIndex,
            beatIndex: u.beatIndex,
            trackId: n.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((n, i) => n.frame !== i.frame ? n.frame - i.frame : n.isDownbeat !== i.isDownbeat ? n.isDownbeat ? -1 : 1 : n.strength !== i.strength ? i.strength - n.strength : n.id.localeCompare(i.id)), s;
}
function Ln(t, a, s) {
  const n = Math.max(0, Math.floor(t)), i = Math.max(1, n), r = Math.max(1, Math.round(a)), u = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, f = Math.max(1, Math.round(r * u)), j = [4, 5, 3, 2].find(
    (x) => f >= x && f % x === 0
  ), p = j ?? (f >= 4 ? 4 : Math.max(1, f)), c = [];
  let b = -1;
  for (let x = 0; x <= n; x += f) {
    x !== b && (c.push({
      frame: x,
      pct: Math.min(100, x / i * 100),
      label: ha(Ft(x, a)),
      isMajor: !0
    }), b = x);
    for (let g = 1; g < p; g += 1) {
      const w = j ? x + f / j * g : x + Math.round(f * g / p);
      w <= b || w >= x + f || w > n || (c.push({
        frame: w,
        pct: Math.min(100, w / i * 100),
        label: "",
        isMajor: !1
      }), b = w);
    }
  }
  return c;
}
function Bn(t, a = 48) {
  let s = 2166136261;
  for (let r = 0; r < t.length; r++)
    s ^= t.charCodeAt(r), s = Math.imul(s, 16777619);
  const n = [], i = Math.max(8, a);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const u = (s >>> 0) % 1e3 / 1e3, f = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), j = 0.2 + (0.45 * u + 0.3 * f);
    n.push(Number(Math.min(0.95, Math.max(0.18, j)).toFixed(3)));
  }
  return n;
}
function to(t) {
  return qs(t);
}
function ao(t, a) {
  return Xs(t, a);
}
const is = Object.freeze([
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
]), so = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), no = Object.freeze([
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
function io(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, a)), r = Math.round(n * s), u = new Float32Array(r), f = Math.round(60 / i * s), j = Math.round(0.025 * s);
  for (let p = 0; p < r; p += f) {
    const c = Math.min(r, p + j);
    for (let b = p; b < c; b += 1) {
      const x = 1 - (b - p) / j, g = (b - p) / s;
      u[b] = 0.85 * x * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return u;
}
const Es = "ovs.workbench.layout.v1", $s = 356, Ut = 304, Hn = 580, Fs = 312, Vt = 240, Wn = 540, Ds = 260, Sa = 168, Un = 52, oa = 8, Rs = 42, Vn = 360, Zn = 260, Kn = 300, As = {
  compact: 38,
  standard: 52,
  wide: 74
};
function St(t, a, s) {
  const n = Math.max(a, s), i = Math.round(t);
  return Math.max(a, Math.min(n, i));
}
function Os(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Gn(t, a, s) {
  const n = (a ? oa : 0) + (s ? oa : 0), u = (a ? Ut : 0) + (s ? Vt : Rs) + n, f = Math.min(
    Vn,
    Math.max(Zn, t - u)
  );
  return t < 480 ? Math.min(f, Math.max(180, Math.floor(t * 0.45))) : f;
}
function Ia(t, a, s, n) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, r = Number.isFinite(a) && a > 0 ? a : 900, u = n?.leftHubActive ?? !0, f = n?.rightDrawerOpen ?? !0, j = (u ? oa : 0) + (f ? oa : 0), p = Gn(
    i,
    u,
    f
  ), c = Math.max(
    180,
    Math.min(Hn, Math.floor(i * 0.45))
  ), b = Math.max(
    180,
    Math.min(Wn, Math.floor(i * 0.4))
  );
  let x, g, w, T, L, P;
  if (u && f) {
    const ee = Math.max(
      0,
      Math.floor(i - j - p)
    ), W = Math.min(Ut, c), $ = Math.min(Vt, b);
    x = St(s.leftHubWidth, W, c), g = St(
      s.rightDrawerWidth,
      $,
      b
    );
    let k = x + g - ee;
    if (k > 0) {
      const G = Math.max(0, g - $), U = Math.min(k, G);
      g -= U, k -= U;
    }
    if (k > 0) {
      const G = Math.max(0, x - W), U = Math.min(k, G);
      x -= U, k -= U;
    }
    if (k > 0) {
      const G = Math.min(k, Math.max(0, g - 160));
      g -= G, k -= G;
    }
    if (k > 0) {
      const G = Math.min(k, Math.max(0, x - 180));
      x -= G, k -= G;
    }
    if (k > 0) {
      const G = Math.min(k, g);
      g -= G, k -= G, x = Math.max(0, x - k);
    }
    const q = Math.max(
      0,
      Math.floor(i - g - j - p)
    ), J = Math.max(
      0,
      Math.floor(i - x - j - p)
    );
    T = Math.max(x, Math.min(c, q)), w = Math.min(Ut, T), P = Math.max(g, Math.min(b, J)), L = Math.min(Vt, P);
  } else if (u) {
    const ee = Math.max(
      0,
      Math.floor(
        i - Rs - j - p
      )
    );
    T = Math.max(
      Math.min(Ut, ee),
      Math.min(c, ee)
    ), w = Math.min(Ut, T), x = St(s.leftHubWidth, w, T), P = b, L = Math.min(Vt, P), g = St(s.rightDrawerWidth, L, P);
  } else if (f) {
    const ee = Math.max(
      0,
      Math.floor(i - j - p)
    );
    P = Math.max(
      Math.min(Vt, ee),
      Math.min(b, ee)
    ), L = Math.min(Vt, P), g = St(s.rightDrawerWidth, L, P), T = c, w = Math.min(Ut, T), x = St(s.leftHubWidth, w, T);
  } else
    T = c, w = Math.min(Ut, T), x = St(s.leftHubWidth, w, T), P = b, L = Math.min(Vt, P), g = St(s.rightDrawerWidth, L, P);
  const K = Un + oa, D = Math.max(
    0,
    Math.floor(r - K - Sa)
  ), B = Math.min(
    Kn,
    D
  ), E = Math.max(
    Sa,
    Math.floor(r - K - B)
  ), R = Math.min(Sa, E), A = St(
    s.timelineHeight,
    R,
    E
  );
  return {
    leftHubWidth: x,
    rightDrawerWidth: g,
    timelineHeight: A,
    bounds: {
      leftMin: w,
      leftMax: T,
      rightMin: L,
      rightMax: P,
      timelineMin: R,
      timelineMax: E
    }
  };
}
function qn() {
  const t = {
    leftHubWidth: $s,
    rightDrawerWidth: Fs,
    timelineHeight: Ds,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(Es);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const n = s, i = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, r = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, u = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, f = Os(n.trackDensity) ? n.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: r,
      timelineHeight: u,
      trackDensity: f
    };
  } catch {
    return t;
  }
}
function Xn(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Es,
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
function os() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function oo(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [i, r] = o.useState(
    () => qn()
  ), [u, f] = o.useState(() => os()), [j, p] = o.useState("none"), [c, b] = o.useState(!1);
  o.useEffect(() => {
    if (typeof window > "u") return;
    const U = () => {
      const X = t.current?.getBoundingClientRect(), te = os(), Y = X && Number.isFinite(X.width) && X.width > 0 ? Math.round(X.width) : te.width, oe = X && Number.isFinite(X.height) && X.height > 0 ? Math.round(X.height) : te.height;
      f(
        (he) => he.width === Y && he.height === oe ? he : { width: Y, height: oe }
      );
    };
    U(), window.addEventListener("resize", U);
    let H = null;
    return typeof ResizeObserver < "u" && t.current && (H = new ResizeObserver((V) => {
      const X = V[0];
      if (!X) return;
      const { width: te, height: Y } = X.contentRect;
      if (te > 0 && Y > 0) {
        const oe = Math.round(te), he = Math.round(Y);
        f(
          (S) => S.width === oe && S.height === he ? S : { width: oe, height: he }
        );
      }
    }), H.observe(t.current)), () => {
      window.removeEventListener("resize", U), H?.disconnect();
    };
  }, [t]);
  const x = o.useMemo(
    () => Ia(
      u.width,
      u.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: n }
    ),
    [
      u.width,
      u.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      n
    ]
  ), { bounds: g, leftHubWidth: w, rightDrawerWidth: T, timelineHeight: L } = x, P = i.trackDensity, K = As[P], D = o.useCallback(
    (U) => {
      r((H) => {
        const V = U(H);
        return Xn(V), V;
      });
    },
    []
  ), B = o.useCallback(
    (U) => {
      Number.isFinite(U) && D((H) => {
        const V = Ia(
          u.width,
          u.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), X = St(
          U,
          V.bounds.leftMin,
          V.bounds.leftMax
        ), te = s && n && H.rightDrawerWidth > V.rightDrawerWidth ? V.rightDrawerWidth : H.rightDrawerWidth;
        return H.leftHubWidth === X && H.rightDrawerWidth === te ? H : { ...H, leftHubWidth: X, rightDrawerWidth: te };
      });
    },
    [u.width, u.height, s, n, D]
  ), E = o.useCallback(() => {
    B($s);
  }, [B]), R = o.useCallback(
    (U) => {
      Number.isFinite(U) && D((H) => {
        const V = Ia(
          u.width,
          u.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), X = St(
          U,
          V.bounds.rightMin,
          V.bounds.rightMax
        ), te = s && n && H.leftHubWidth > V.leftHubWidth ? V.leftHubWidth : H.leftHubWidth;
        return H.rightDrawerWidth === X && H.leftHubWidth === te ? H : { ...H, leftHubWidth: te, rightDrawerWidth: X };
      });
    },
    [u.width, u.height, s, n, D]
  ), A = o.useCallback(() => {
    R(Fs);
  }, [R]), ee = o.useCallback(
    (U) => {
      if (!Number.isFinite(U)) return;
      const H = St(
        U,
        g.timelineMin,
        g.timelineMax
      );
      D(
        (V) => V.timelineHeight === H ? V : { ...V, timelineHeight: H }
      );
    },
    [g.timelineMin, g.timelineMax, D]
  ), W = o.useCallback(() => {
    const U = St(
      Ds,
      g.timelineMin,
      g.timelineMax
    );
    D((H) => ({ ...H, timelineHeight: U }));
  }, [g.timelineMin, g.timelineMax, D]), $ = o.useCallback(
    (U) => {
      Os(U) && D(
        (H) => H.trackDensity === U ? H : { ...H, trackDensity: U }
      );
    },
    [D]
  ), k = o.useCallback(() => {
    p((U) => U === "preview" ? "none" : "preview");
  }, []), q = o.useCallback(() => {
    p((U) => U === "timeline" ? "none" : "timeline");
  }, []), J = o.useCallback(() => {
    p("none");
  }, []), G = o.useMemo(
    () => ({
      "--aio-left-hub-width": `${w}px`,
      "--aio-right-drawer-width": `${T}px`,
      "--aio-timeline-height": `${L}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [w, T, L, K]
  );
  return {
    leftHubWidth: w,
    rightDrawerWidth: T,
    timelineHeight: L,
    trackDensity: P,
    trackRowHeight: K,
    bounds: g,
    expandedZone: j,
    isResizing: c,
    layoutStyle: G,
    setLeftHubWidth: B,
    resetLeftHubWidth: E,
    setRightDrawerWidth: R,
    resetRightDrawerWidth: A,
    setTimelineHeight: ee,
    resetTimelineHeight: W,
    setTrackDensity: $,
    toggleExpandPreview: k,
    toggleExpandTimeline: q,
    restoreExpandedZone: J,
    setIsResizing: b
  };
}
const Yn = 16;
function ro({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: i,
  max: r,
  reverseDelta: u = !1,
  stepPx: f = Yn,
  title: j,
  onResizeStart: p,
  onResize: c,
  onResizeEnd: b,
  onReset: x
}) {
  const [g, w] = o.useState(!1), T = o.useRef(null), L = o.useRef(null), P = o.useRef({
    min: i,
    max: r,
    reverseDelta: u,
    orientation: a,
    onResize: c,
    onResizeEnd: b
  });
  P.current = {
    min: i,
    max: r,
    reverseDelta: u,
    orientation: a,
    onResize: c,
    onResizeEnd: b
  };
  const K = o.useCallback(() => {
    const E = T.current;
    if (E) {
      if (T.current = null, L.current = null, E.cleanup(), E.captureElement && typeof E.captureElement.releasePointerCapture == "function")
        try {
          E.captureElement.releasePointerCapture(E.pointerId);
        } catch {
        }
      w(!1), P.current.onResizeEnd?.();
    }
  }, []);
  o.useEffect(() => () => {
    K();
  }, [K]);
  const D = (E) => {
    if (typeof E.button == "number" && E.button !== 0) return;
    E.preventDefault(), E.stopPropagation(), K();
    const R = E.currentTarget, A = E.pointerId;
    if (L.current = A, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(A);
      } catch {
      }
    const ee = a === "vertical" ? E.clientX : E.clientY, W = n, $ = (q) => {
      const J = q;
      if (L.current !== null && typeof J.pointerId == "number" && J.pointerId !== L.current)
        return;
      const G = P.current, U = G.orientation === "vertical" ? J.clientX : J.clientY;
      if (!Number.isFinite(U)) return;
      const H = U - ee, V = G.reverseDelta ? -H : H, X = Math.max(
        G.min,
        Math.min(Math.max(G.min, G.max), Math.round(W + V))
      );
      G.onResize(X);
    }, k = (q) => {
      q.type !== "blur" && L.current !== null && typeof q.pointerId == "number" && q.pointerId !== L.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", $), window.addEventListener("pointerup", k), window.addEventListener("pointercancel", k), window.addEventListener("blur", k)), T.current = {
      startPos: ee,
      startValue: W,
      pointerId: E.pointerId,
      captureElement: R,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", $), window.removeEventListener("pointerup", k), window.removeEventListener("pointercancel", k), window.removeEventListener("blur", k));
      }
    }, w(!0), p?.();
  }, B = (E) => {
    let R = 0;
    if (a === "vertical" ? E.key === "ArrowRight" ? R = 1 : E.key === "ArrowLeft" && (R = -1) : E.key === "ArrowDown" ? R = 1 : E.key === "ArrowUp" && (R = -1), R === 0) return;
    E.preventDefault();
    const A = (u ? -R : R) * f, ee = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(n + A))
    );
    c(ee);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, r),
      "aria-valuenow": Math.round(n),
      tabIndex: 0,
      title: j ?? s,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: D,
      onKeyDown: B,
      onDoubleClick: (E) => {
        E.preventDefault(), E.stopPropagation(), x();
      }
    }
  );
}
function Jn(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Qn(t, a, s, n, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const u = s?.liveSyncPhase;
  return u === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : u === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : u === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function ei(t, a) {
  const s = a?.status ?? "not_connected", n = a?.branch ? ` · ${a.branch}` : "", i = a?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${n || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: i > 0 ? `GitHub${n} · ${i}` : `GitHub${n || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function lo({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: i = null,
  splitCompareOpen: r = !1,
  pluginProposalsOpen: u = !1,
  orcaConnection: f,
  orcaHostProbe: j,
  activeBotCount: p,
  pendingProposalCount: c,
  pendingNeedsMeCount: b = 0,
  githubBinding: x,
  orcaPopoverOpen: g,
  githubPopoverOpen: w,
  systemPopoverOpen: T,
  onRenameProject: L,
  onToggleOrcaPopover: P,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: D,
  onTogglePluginProposals: B,
  onOpenExportModal: E,
  onToggleLocale: R,
  onToggleSystemPopover: A
}) {
  const [ee, W] = o.useState(!1), [$, k] = o.useState(t), q = () => {
    W(!1);
    const V = $.trim();
    V && V !== t ? L(V) : k(t);
  }, J = Jn(j, f), G = Qn(
    a,
    j,
    f,
    p,
    c,
    b
  ), U = ei(a, x), H = c + b;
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
              value: $,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (V) => k(V.target.value),
              onBlur: q,
              onKeyDown: (V) => {
                V.key === "Enter" && q(), V.key === "Escape" && (k(t), W(!1));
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
                k(t), W(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${J}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  n ?? "Orca 原生协作群",
                  i ? ` · ★ ${i}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${u ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": u,
              "aria-haspopup": "dialog",
              onClick: B,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${H})` : `Proposals / Needs Me (${H})` })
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
              onClick: D,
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
              className: `aio-icon-btn ${T ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": T,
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
              className: `aio-pill-btn ${g ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": g,
              "aria-haspopup": "dialog",
              onClick: P,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${J}`, "aria-hidden": "true" }),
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
              onClick: K,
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
              onClick: R,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${T ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": T,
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
const ti = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function ai(t, a, s) {
  const n = s?.x ?? 0.5, i = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + i * 24)
    };
  const r = ti[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(r.x + (n - 0.5) * 90),
    y: Math.round(r.y + (i - 0.5) * 40)
  };
}
function si(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (i) {
      const r = t.getBoundingClientRect(), u = i.getBoundingClientRect();
      if (u.width > 0 && u.height > 0) {
        const f = a.relativeOffset?.x ?? 0.5, j = a.relativeOffset?.y ?? 0.5, p = u.left - r.left + u.width * f, c = u.top - r.top + u.height * j, b = Math.max(24, r.width - 320), x = Math.max(24, r.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(b, p))),
          y: Math.round(Math.max(12, Math.min(x, c)))
        };
      }
    }
  }
  return ai(a.targetAnchor, s, a.relativeOffset);
}
function Ps(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function co({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [i, r] = o.useState(
    () => n ?? Date.now()
  ), [u, f] = o.useState(0), j = n ?? i;
  o.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    r(Date.now());
    const c = setInterval(() => {
      r(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [n, t]), o.useEffect(() => {
    if (typeof window > "u") return;
    const c = () => f((x) => x + 1);
    window.addEventListener("resize", c);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(c) : null;
    return () => {
      window.removeEventListener("resize", c), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [t, s]);
  const p = o.useMemo(
    () => t.filter((c) => Ps(c, j)).map((c, b) => ({
      bot: c,
      point: si(a?.current, c, b)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, j, a, u]
  );
  return s || p.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: p.map(({ bot: c, point: b }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${c.status}`,
          "data-testid": `bot-cursor-${c.botId}`,
          "data-bot-role": c.role,
          "data-target-anchor": c.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${b.x}px, ${b.y}px, 0)`,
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
                    fill: c.colorHex,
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
                  background: c.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: c.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: c.actionBubbleZh })
                ]
              }
            )
          ]
        },
        c.botId
      ))
    }
  );
}
const ni = 8, sa = 0.05, ii = 184;
function rs(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, i = (j) => {
    a && t.onMove(j);
  }, r = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", f), t.windowTarget.removeEventListener("pointercancel", u), t.windowTarget.removeEventListener("blur", u), t.windowTarget.removeEventListener("lostpointercapture", u), t.captureTarget?.removeEventListener("lostpointercapture", u);
  }, u = () => {
    if (a) {
      a = !1, r();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, f = () => {
    if (a) {
      a = !1, r();
      try {
        t.onCommit();
      } catch (j) {
        t.onCommitError?.(j);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", f), t.windowTarget.addEventListener("pointercancel", u), t.windowTarget.addEventListener("blur", u), t.windowTarget.addEventListener("lostpointercapture", u), t.captureTarget?.addEventListener("lostpointercapture", u), {
    isActive: () => a,
    dispose: () => {
      u();
    }
  };
}
function oi() {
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
function ri(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function li(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const i of t) {
    s[i.kind] += 1;
    const r = s[i.kind];
    if (i.kind === "video") {
      const u = `V${r}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? r === 1 ? "V1 主画面" : `${u} 叠加画面` : `${u} Video`
      });
    } else if (i.kind === "take-candidates") {
      const u = `T${r}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? `${u} 候选镜头` : `${u} Takes`
      });
    } else if (i.kind === "audio") {
      const u = `A${r}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? r === 1 ? i.markers.some((f) => f.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${u} 辅助音频` : `${u} Audio`
      });
    } else {
      const u = `S${r}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? `${u} 字幕` : `${u} Captions`
      });
    }
  }
  return n;
}
function di(t) {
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
function ci(t, a) {
  const s = Math.max(1, Lt(t, a)), i = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const u = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, u);
  }
  const r = t.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function ui(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function ls(t) {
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
function uo({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: n,
  tracks: i,
  playhead: r,
  selectedClipId: u,
  botPresence: f,
  botActions: j,
  canUndo: p = !1,
  canRedo: c = !1,
  lastTimelineError: b = null,
  nowMs: x,
  onSelectClip: g,
  onScrubPlayhead: w,
  onSplitAtPlayhead: T,
  onSplitClipAtFrame: L,
  onMoveClip: P,
  onTrimClip: K,
  onRippleDeleteClip: D,
  onCloseTrackGaps: B,
  onSnapCutsToBeats: E,
  onToggleTrackSolo: R,
  onToggleTrackMute: A,
  onToggleTrackLock: ee,
  onAddVideoTrack: W,
  onAddAudioTrack: $,
  onInsertMediaClip: k,
  onUpsertSubtitleCue: q,
  onUndo: J,
  onRedo: G,
  onBeginTimelineTransaction: U,
  onEndTimelineTransaction: H,
  trackDensity: V,
  onChangeTrackDensity: X,
  isExpanded: te = !1,
  onToggleExpand: Y
}) {
  const [oe, he] = o.useState("select"), [S, ke] = o.useState(!0), [M, ge] = o.useState(1), [le, Pe] = o.useState("standard"), et = V ?? le, st = o.useCallback(
    (d) => {
      X ? X(d) : Pe(d);
    },
    [X]
  ), Ce = o.useCallback((d) => {
    if (!Number.isFinite(d)) return 1;
    const F = Math.max(Zt, Math.min(Kt, d)), _ = Math.round(F / sa) * sa, z = Math.max(Zt, Math.min(Kt, _));
    return Number(z.toFixed(2));
  }, []), [Ye, ot] = o.useState(!1), [Fe, Z] = o.useState(null), [de, je] = o.useState(
    null
  ), [re, Se] = o.useState(null), [ze, De] = o.useState(null), [Ke, Le] = o.useState(null), [Ge, Je] = o.useState(
    () => x ?? Date.now()
  ), We = o.useRef(null), tt = o.useRef(null), at = o.useRef(null), Te = o.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ue = o.useRef(null), Re = o.useRef(null), qe = o.useRef(null);
  qe.current = re;
  const pe = o.useRef(null);
  pe.current = ze;
  const N = o.useRef(
    oi()
  ), se = o.useRef(null), ce = o.useRef(null), xe = x ?? Ge;
  o.useEffect(() => {
    if (x !== void 0 || f.length === 0) return;
    Je(Date.now());
    const d = setInterval(() => {
      Je(Date.now());
    }, 1e3);
    return () => clearInterval(d);
  }, [x, f]), o.useEffect(() => () => {
    se.current?.dispose(), se.current = null, Ue.current && clearTimeout(Ue.current), Re.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Re.current);
  }, []);
  const Be = o.useCallback((d) => {
    Le(d), Ue.current && clearTimeout(Ue.current), Ue.current = setTimeout(() => {
      Le(null);
    }, 3200);
  }, []);
  o.useEffect(() => {
    if (!b) {
      ce.current = null;
      return;
    }
    b !== ce.current && (ce.current = b, Be(b));
  }, [b, Be]);
  const ue = n.settings.fps, rt = Pn(n, 15), Ne = M < 1 ? Math.max(rt, Math.round(rt / M)) : rt, lt = o.useMemo(
    () => i.reduce((d, F) => d + F.clips.length, 0),
    [i]
  ) === 0, nt = o.useMemo(
    () => li(i, s),
    [i, s]
  ), Ae = o.useMemo(() => zn(n), [n]), Ee = o.useMemo(
    () => Ae.filter((d) => d.isDownbeat).map((d) => d.frame),
    [Ae]
  ), _e = o.useMemo(
    () => Ys(n),
    [n]
  ), $e = o.useMemo(
    () => Ln(Ne, ue, M),
    [Ne, ue, M]
  ), xt = Math.min(
    100,
    Math.max(0, r.value / Math.max(1, Ne) * 100)
  );
  Te.current = { zoom: M, displayTotalFrames: Ne, playheadPct: xt };
  const ht = o.useCallback(
    (d, F) => {
      const _ = d.getBoundingClientRect(), z = We.current?.getBoundingClientRect() ?? null, ae = d.scrollLeft, ne = d.clientWidth > 0 ? d.clientWidth : _.width, I = z && z.width > 0 ? Math.max(0, z.left - _.left + ae) : ii, be = z && z.width > 0 ? z.width : d.scrollWidth > I ? d.scrollWidth - I : ne > I ? Math.max(
        1,
        (F > 1 ? ne * F : ne) - I
      ) : 0, we = d.scrollWidth > ne ? d.scrollWidth - ne : F > 1 && ne > 0 ? Math.max(0, Math.round(ne * F) - ne) : 0;
      return {
        scrollRect: _,
        rulerRect: z,
        oldScrollLeft: ae,
        viewportWidth: ne,
        gutterWidth: I,
        trackWidth: be,
        maxScrollLeft: we
      };
    },
    []
  ), ut = o.useCallback(
    (d) => {
      const F = tt.current;
      if (!F) return;
      const _ = Te.current, z = ht(F, _.zoom);
      if (z.trackWidth <= 0) return;
      let ae;
      if (typeof d == "number" && Number.isFinite(d))
        ae = d;
      else {
        const we = z.scrollRect.left + z.gutterWidth - z.oldScrollLeft + _.playheadPct / 100 * z.trackWidth, ct = z.scrollRect.left + z.gutterWidth, Mt = z.scrollRect.left + z.viewportWidth;
        we >= ct && we <= Mt ? ae = we : ae = ct + Math.max(0, Mt - ct) / 2;
      }
      const ne = ae - z.scrollRect.left - z.gutterWidth, be = (z.oldScrollLeft + ne) / z.trackWidth * Math.max(1, _.displayTotalFrames);
      at.current = {
        anchorFrame: be,
        anchorViewportOffset: ne,
        gutterWidth: z.gutterWidth
      };
    },
    [ht]
  ), vt = o.useCallback(
    (d, F) => {
      at.current || ut(F), ge((_) => {
        const z = typeof d == "function" ? d(_) : d;
        return Ce(z);
      });
    },
    [ut, Ce]
  );
  o.useLayoutEffect(() => {
    const d = at.current;
    if (!d) return;
    at.current = null;
    const F = tt.current;
    if (!F) return;
    const _ = ht(F, M);
    if (_.trackWidth <= 0) return;
    const ae = d.anchorFrame / Math.max(1, Ne) * _.trackWidth - d.anchorViewportOffset, ne = Math.max(
      0,
      Math.min(_.maxScrollLeft, Math.round(ae))
    );
    F.scrollLeft = ne;
  }, [M, Ne, ht]), o.useEffect(() => {
    const d = tt.current;
    if (!d) return;
    const F = (_) => {
      if (!(_.ctrlKey || _.metaKey)) return;
      _.preventDefault();
      const z = _.deltaY < 0, ae = z ? 1.2 : 1 / 1.2;
      vt((ne) => {
        let I = Ce(ne * ae);
        return z && I <= ne && ne < Kt ? I = Ce(ne + sa) : !z && I >= ne && ne > Zt && (I = Ce(ne - sa)), I;
      }, _.clientX);
    };
    return d.addEventListener("wheel", F, { passive: !1 }), () => {
      d.removeEventListener("wheel", F);
    };
  }, [Ce, vt]);
  const yt = o.useCallback(
    (d) => {
      const F = d && d > 0 ? d : We.current?.getBoundingClientRect().width || 960, _ = Math.max(1, Ne / Math.max(1, ue));
      return Math.max(10, F / _);
    },
    [Ne, ue]
  ), bt = o.useCallback(
    (d) => {
      const F = [];
      for (const _ of i)
        for (const z of _.clips) {
          if (d && z.id === d) continue;
          const ae = z.timelineStart.value, ne = ae + Lt(z, ue);
          F.push(ae, ne);
        }
      return F;
    },
    [i, ue]
  ), Qe = o.useCallback(
    (d, F) => Js({
      rawFrame: d,
      snappingEnabled: S,
      snapTolerancePx: ni,
      zoomPxPerSec: yt(F?.laneWidthPx),
      fps: ue,
      playheadFrame: F?.excludePlayhead ? -1 : r.value,
      clipEdgeFrames: bt(F?.excludeClipId),
      downbeatFrames: Ee
    }),
    [
      S,
      yt,
      ue,
      r.value,
      bt,
      Ee
    ]
  ), it = o.useCallback(
    (d) => d ? i.find((F) => F.clips.some((_) => _.id === d)) ?? null : null,
    [i]
  ), Ve = o.useCallback(
    (d) => {
      if (!d || !d.locked) return !1;
      const _ = nt.get(d.id)?.shortLabel ?? d.name;
      return Be(
        s === "zh-CN" ? `「${_}」轨道已锁定，请先解锁后再编辑` : `Track "${_}" is locked. Unlock it before editing.`
      ), !0;
    },
    [nt, Be, s]
  ), v = o.useCallback(() => {
    if (!u) return;
    const d = it(u);
    Ve(d) || T(u);
  }, [u, it, Ve, T]), m = o.useCallback(() => {
    if (!u || !D) return;
    const d = it(u);
    Ve(d) || (D(u), Be(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    u,
    D,
    it,
    Ve,
    Be,
    s
  ]), Q = o.useCallback(() => {
    const d = it(u), F = d && d.kind === "video" ? d : i.find((_) => _.kind === "video") ?? i[0];
    F && (Ve(F) || B(F.id));
  }, [u, it, i, Ve, B]);
  o.useEffect(() => {
    if (typeof window > "u") return;
    const d = (F) => {
      if (ri(F.target)) return;
      const _ = F.key.toLowerCase();
      if ((F.metaKey || F.ctrlKey) && _ === "b") {
        F.preventDefault(), v();
        return;
      }
      if (!(F.metaKey || F.ctrlKey || F.altKey)) {
        if (F.shiftKey && _ === "z") {
          F.preventDefault(), ge(1);
          return;
        }
        if (_ === "a" || _ === "v") {
          F.preventDefault(), he("select"), Z(null);
          return;
        }
        if (_ === "b") {
          F.preventDefault(), he("blade");
          return;
        }
        if (_ === "n") {
          F.preventDefault(), ke((z) => !z);
          return;
        }
        (F.key === "Delete" || F.key === "Backspace") && u && D && (F.preventDefault(), m());
      }
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [
    v,
    m,
    u,
    D
  ]);
  const ve = o.useCallback(
    (d, F) => {
      const _ = Math.max(1, F.width), z = Math.min(1, Math.max(0, (d - F.left) / _)), ae = Math.min(rt, Math.round(z * Ne)), ne = Qe(ae, {
        excludePlayhead: !0,
        laneWidthPx: _
      });
      je(ne.guideFrame), w(Ft(ne.frame, ue));
    },
    [rt, Ne, Qe, w, ue]
  ), h = (d) => {
    if (d.button !== 0) return;
    const F = We.current;
    if (!F) return;
    d.preventDefault(), se.current?.dispose(), se.current = null;
    let _ = null;
    const z = () => {
      Re.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Re.current), Re.current = null), _ = null;
    }, ae = () => {
      Re.current = null, !(_ === null || !We.current) && (ve(_, We.current.getBoundingClientRect()), _ = null);
    }, ne = rs({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: U,
      onEndTransaction: () => {
        se.current = null, H?.();
      },
      onMove: (I) => {
        _ = I.clientX, typeof requestAnimationFrame == "function" ? Re.current === null && (Re.current = requestAnimationFrame(ae)) : ae();
      },
      onCommit: () => {
        const I = _;
        z(), I !== null && We.current && ve(I, We.current.getBoundingClientRect()), je(null);
      },
      onAbort: () => {
        z(), je(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    se.current = ne;
    try {
      const I = F.getBoundingClientRect();
      ve(d.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), ne.dispose();
    }
  }, y = (d, F, _, z) => {
    if (d.button !== 0 || oe === "blade" && F === "move" || (d.stopPropagation(), Ve(_))) return;
    se.current?.dispose(), se.current = null;
    const ne = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, ne?.width ?? 960), be = z.timelineStart.value, we = Math.max(1, Lt(z, ue)), ct = be + we, Mt = Math.max(0, z.sourceRange.startTime.value), Rt = ci(z, ue);
    let Et = 0, fe;
    if (_.kind === "video" || _.kind === "subtitle")
      for (const Ie of _.clips) {
        if (Ie.id === z.id) continue;
        const ie = Ie.timelineStart.value, Dt = ie + Lt(Ie, ue);
        Dt <= be && Dt > Et && (Et = Dt), ie >= ct && (fe === void 0 || ie < fe) && (fe = ie);
      }
    g(z.id);
    const Xe = {
      kind: F,
      clipId: z.id,
      sourceTrackId: _.id,
      sourceTrackKind: _.kind,
      startClientX: d.clientX,
      origStartFrame: be,
      origDurationFrames: we,
      origSourceInFrame: Mt,
      mediaDurationFrames: Rt,
      minNeighborStartFrame: Et,
      maxNeighborEndFrame: fe,
      laneWidthPx: I,
      currentStartFrame: be,
      currentDurationFrames: we,
      targetTrackId: _.id,
      targetTrackKind: _.kind,
      deltaFrames: 0
    };
    Se(Xe), qe.current = Xe;
    const Oe = (Ie) => {
      const ie = qe.current;
      if (!ie) return;
      const Dt = Ie.clientX - ie.startClientX, ea = Math.round(Dt / ie.laneWidthPx * Ne);
      if (ie.kind === "move") {
        const At = Math.max(0, ie.origStartFrame + ea), jt = Qe(At, {
          excludeClipId: ie.clipId,
          laneWidthPx: ie.laneWidthPx
        });
        je(jt.guideFrame);
        let gt = ie.targetTrackId, kt = ie.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ga = document.elementsFromPoint(
            Ie.clientX,
            Ie.clientY
          );
          for (const Ht of ga) {
            const ta = Ht.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ta) {
              const Wt = i.find((l) => l.id === ta);
              Wt && (gt = Wt.id, kt = Wt.kind);
              break;
            }
          }
        }
        const zt = {
          ...ie,
          currentStartFrame: jt.frame,
          targetTrackId: gt,
          targetTrackKind: kt,
          deltaFrames: jt.frame - ie.origStartFrame
        };
        qe.current = zt, Se(zt);
      } else if (ie.kind === "trim-in") {
        const At = ie.origStartFrame + ea, jt = Qe(At, {
          excludeClipId: ie.clipId,
          laneWidthPx: ie.laneWidthPx
        }), gt = Va({
          edge: "in",
          currentStartFrame: ie.origStartFrame,
          currentEndFrame: ie.origStartFrame + ie.origDurationFrames,
          currentSourceInFrame: ie.origSourceInFrame,
          currentSourceOutFrame: ie.origSourceInFrame + ie.origDurationFrames,
          mediaDurationFrames: ie.mediaDurationFrames,
          requestedFrame: jt.frame,
          fps: ue,
          minStartFrame: ie.minNeighborStartFrame
        });
        je(jt.snapped ? gt.clampedFrame : null);
        const kt = {
          ...ie,
          currentStartFrame: gt.nextStartFrame,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextStartFrame - ie.origStartFrame
        };
        qe.current = kt, Se(kt);
      } else {
        const At = ie.origStartFrame + ie.origDurationFrames, jt = At + ea, gt = Qe(jt, {
          excludeClipId: ie.clipId,
          laneWidthPx: ie.laneWidthPx
        }), kt = Va({
          edge: "out",
          currentStartFrame: ie.origStartFrame,
          currentEndFrame: At,
          currentSourceInFrame: ie.origSourceInFrame,
          currentSourceOutFrame: ie.origSourceInFrame + ie.origDurationFrames,
          mediaDurationFrames: ie.mediaDurationFrames,
          requestedFrame: gt.frame,
          fps: ue,
          maxEndFrame: ie.maxNeighborEndFrame
        });
        je(gt.snapped ? kt.clampedFrame : null);
        const zt = {
          ...ie,
          currentDurationFrames: kt.nextEndFrame - kt.nextStartFrame,
          deltaFrames: kt.nextEndFrame - At
        };
        qe.current = zt, Se(zt);
      }
    }, ft = rs({
      windowTarget: window,
      captureTarget: d.currentTarget,
      onBeginTransaction: U,
      onEndTransaction: () => {
        se.current = null, H?.();
      },
      onMove: Oe,
      onAbort: () => {
        qe.current = null, Se(null), je(null);
      },
      onCommit: () => {
        const Ie = qe.current;
        if (qe.current = null, Se(null), je(null), !!Ie)
          if (Ie.kind === "move") {
            const ie = i.find(
              (Dt) => Dt.id === Ie.targetTrackId
            );
            ie && ie.kind !== Ie.sourceTrackKind ? Be(
              s === "zh-CN" ? `「${ls(Ie.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${Ie.sourceTrackKind} clip onto ${ie.kind} track`
            ) : ie && ie.locked ? Ve(ie) : P && (Ie.currentStartFrame !== Ie.origStartFrame || Ie.targetTrackId !== Ie.sourceTrackId) && P(
              Ie.clipId,
              Ie.targetTrackId,
              Ft(Ie.currentStartFrame, ue)
            );
          } else Ie.kind === "trim-in" && K ? Ie.deltaFrames !== 0 && K(
            Ie.clipId,
            "in",
            Ft(Ie.deltaFrames, ue)
          ) : Ie.kind === "trim-out" && K && Ie.deltaFrames !== 0 && K(
            Ie.clipId,
            "out",
            Ft(Ie.deltaFrames, ue)
          );
      },
      onCommitError: (Ie) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", Ie), Be(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    se.current = ft;
  }, O = (d, F) => {
    const _ = F.timelineStart.value, z = Math.max(1, Lt(F, ue)), ae = _ + z, I = d.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let be;
    if (I && I.width > 0) {
      const Mt = Math.min(
        1,
        Math.max(0, (d.clientX - I.left) / I.width)
      );
      be = Math.round(Mt * Ne);
    } else
      be = Math.round(_ + z / 2);
    const we = Qe(be, {
      excludeClipId: F.id,
      laneWidthPx: I?.width
    }), ct = Ua(ue);
    return z >= ct * 2 ? Math.min(ae - ct, Math.max(_ + ct, we.frame)) : Math.min(ae - 1, Math.max(_ + 1, we.frame));
  }, ye = (d, F, _) => {
    if (oe === "blade") {
      if (d.stopPropagation(), Ve(F)) return;
      const z = _.timelineStart.value, ae = Math.max(1, Lt(_, ue)), ne = z + ae, I = Ua(ue), be = Fe && Fe.clipId === _.id ? Fe.frame : O(d, _);
      if (ae < I * 2 || be - z < I || ne - be < I) {
        Be(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), Z(null);
        return;
      }
      L ? L(_.id, be) : (w(Ft(be, ue)), T(_.id)), Z(null);
      return;
    }
    g(_.id);
  }, dt = (d, F, _) => {
    if (!k) return;
    const z = d.kind === "audio" ? "audio" : "video", ae = F ? i.find((I) => I.id === F) : (() => {
      const I = i.filter((we) => we.kind === z);
      return I.find((we) => !we.locked) ?? I[0];
    })();
    if (!ae) return;
    if (ae.kind !== z) {
      Be(
        s === "zh-CN" ? `「${d.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ls(ae.kind)}」轨道` : `Incompatible track kind for ${d.label}`
      );
      return;
    }
    if (Ve(ae)) return;
    k(ae.id, {
      mediaAssetId: d.mediaAssetId,
      label: d.label,
      kind: d.kind,
      atFrame: _ ?? r.value,
      durationFrames: Math.min(d.durationFrames, Math.round(ue * 4)),
      mode: "insert"
    });
    const ne = nt.get(ae.id);
    Be(
      s === "zh-CN" ? `已将素材插入到 ${ne?.shortLabel ?? ae.name}` : `Inserted media onto ${ne?.shortLabel ?? ae.name}`
    );
  }, _t = (d, F) => {
    d.preventDefault();
    const _ = d.dataTransfer?.getData("application/x-ovs-media");
    if (_)
      try {
        const z = JSON.parse(_), ae = d.currentTarget.getBoundingClientRect(), ne = ae.width > 0 ? Math.min(1, Math.max(0, (d.clientX - ae.left) / ae.width)) : 0, I = Math.round(ne * Ne);
        dt(z, F.id, I);
      } catch {
      }
  }, mt = o.useCallback(() => {
    const d = pe.current;
    if (!d || !q) {
      pe.current = null, De(null);
      return;
    }
    const F = d.text.trim();
    if (!F) {
      pe.current = null, De(null);
      return;
    }
    const _ = Math.max(0, Math.round(d.startFrame)), z = Math.max(_ + 1, Math.round(d.endFrame));
    pe.current = null, De(null), q(d.trackId, d.clipId, {
      id: d.cueId,
      range: Wa(
        Ft(_, ue),
        Ft(z - _, ue)
      ),
      text: F
    });
  }, [q, ue]), It = o.useCallback(() => {
    pe.current = null, De(null);
  }, []), Tt = (d) => {
    if (Ve(d) || !q) return;
    const F = d.clips[0];
    if (!F) return;
    const _ = Math.max(0, r.value), z = Math.max(12, Math.round(ue * 2)), ae = `cue_custom_${Date.now().toString(36).slice(-5)}`, ne = {
      id: ae,
      range: Wa(
        Ft(_, ue),
        Ft(z, ue)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    q(d.id, F.id, ne), N.current.open();
    const I = {
      trackId: d.id,
      clipId: F.id,
      cueId: ae,
      text: ne.text,
      startFrame: _,
      endFrame: _ + z
    };
    pe.current = I, De(I);
  }, Bt = f.filter(
    (d) => Ps(d, xe)
  ), Yt = j.slice(-3).reverse(), Jt = Yt.length > 0 ? Yt.map((d) => ({
    id: d.id,
    name: qt[d.role].displayNameZh,
    color: qt[d.role].colorHex,
    text: d.summaryZh
  })) : Bt.map((d) => ({
    id: d.botId,
    name: d.displayNameZh,
    color: d.colorHex,
    text: d.actionBubbleZh
  })), Qt = (d) => Bt.find((F) => F.targetAnchor === d) ?? null, Pt = (d) => {
    const F = Bn(d.id, 36), _ = F.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${_} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: F.map((z, ae) => {
          const ne = Math.max(2, z * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: ae * 4 + 0.5,
              y: (14 - ne) / 2,
              width: 2.5,
              height: ne,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            ae
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${oe === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": oe,
      "data-snapping-enabled": S ? "true" : "false",
      "data-track-density": et,
      style: {
        "--aio-track-row-height": `${As[et]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Jt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Jt.map((d) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Ke && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ke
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
                  className: `aio-tool-btn ${oe === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": oe === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    he("select"), Z(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${oe === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": oe === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => he("blade"),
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
                onClick: () => ke((d) => !d),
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
                disabled: lt || !u,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: v,
                children: s === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: lt || !u || !D,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: m,
                children: s === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: lt,
                onClick: Q,
                children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: lt,
                onClick: E,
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
                disabled: !p || !J,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => J?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !c || !G,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => G?.(),
                children: s === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ye ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Ye,
                onClick: () => ot((d) => !d),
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
                children: ha(r)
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
                max: rt,
                step: 1,
                value: r.value,
                onChange: (d) => w(Ft(Number(d.target.value), ue))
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
                    className: `aio-density-btn ${et === d.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${d.id}`,
                    "aria-pressed": et === d.id,
                    title: `${s === "zh-CN" ? d.zh : d.en} (${d.px}px)`,
                    onClick: () => st(d.id),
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
                  disabled: M <= Zt,
                  onClick: () => vt((d) => ns(d, "out")),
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
                  min: Zt,
                  max: Kt,
                  step: sa,
                  value: M,
                  onChange: (d) => vt(Number(d.target.value))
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
                  disabled: M >= Kt,
                  onClick: () => vt((d) => ns(d, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(M * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ge(1),
                  children: s === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${te ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": te,
                title: te ? s === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Y?.(),
                children: te ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ye && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: _e.map((d) => {
            const F = Gt(d.label), _ = (d.durationFrames / Math.max(1, ue)).toFixed(1);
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: F }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    _,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${d.mediaAssetId}`,
                      onClick: () => dt(d),
                      children: s === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              d.mediaAssetId
            );
          }) })
        ] }),
        lt && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: tt, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: M > 1 ? `${Math.round(M * 100)}%` : "100%" },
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
                      disabled: !$,
                      onClick: () => $?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: We,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": rt,
                    "aria-valuenow": r.value,
                    tabIndex: 0,
                    onPointerDown: h,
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
                      de !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, de / Math.max(1, Ne) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${xt}%` },
                          title: ha(r)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((d) => {
                const F = nt.get(d.id), _ = F?.anchor ?? `track:${d.id}`, z = F?.shortLabel ?? d.name, ae = Qt(_), ne = re !== null && re.kind === "move" && re.targetTrackId === d.id && re.sourceTrackId !== d.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${d.locked ? "aio-track-locked" : ""} ${ne ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${d.id}`,
                    "data-track-id": d.id,
                    "data-track-kind": d.kind,
                    "data-track-locked": d.locked ? "true" : "false",
                    "data-ovs-target": _,
                    style: ae ? {
                      boxShadow: `inset 0 0 0 1.5px ${ae.colorHex}`,
                      background: `${ae.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: z }),
                          ae && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${_}`,
                              style: { background: ae.colorHex },
                              children: ae.displayNameZh.split(" ")[0]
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
                              onClick: () => Tt(d),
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
                          onDrop: (I) => _t(I, d),
                          onMouseLeave: () => {
                            Fe?.trackId === d.id && Z(null);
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
                            Ae.filter((I) => I.isDownbeat).map((I) => {
                              const be = Math.min(
                                100,
                                I.frame / Math.max(1, Ne) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${be}%` },
                                  "aria-hidden": "true"
                                },
                                `${d.id}-${I.id}`
                              );
                            }),
                            de !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, de / Math.max(1, Ne) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Fe && Fe.trackId === d.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Fe.frame / Math.max(1, Ne) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${xt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            d.kind === "subtitle" ? d.clips.flatMap(
                              (I) => I.subtitleCues.map((be) => {
                                const we = be.range.startTime.value, ct = Math.max(1, be.range.duration.value), Mt = we / Math.max(1, Ne) * 100, Rt = Math.max(
                                  8,
                                  ct / Math.max(1, Ne) * 100
                                ), Et = ze !== null && ze.cueId === be.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Et ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${be.id}`,
                                    style: {
                                      left: `${Mt}%`,
                                      width: `${Rt}%`,
                                      opacity: d.muted ? 0.45 : 1
                                    },
                                    onClick: () => g(I.id),
                                    onDoubleClick: (fe) => {
                                      if (fe.stopPropagation(), Ve(d)) return;
                                      N.current.open();
                                      const Xe = {
                                        trackId: d.id,
                                        clipId: I.id,
                                        cueId: be.id,
                                        text: be.text,
                                        startFrame: we,
                                        endFrame: we + ct
                                      };
                                      pe.current = Xe, De(Xe);
                                    },
                                    children: Et ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (fe) => fe.stopPropagation(),
                                        onPointerDown: (fe) => fe.stopPropagation(),
                                        onBlur: (fe) => {
                                          const Xe = fe.relatedTarget, Oe = !!(Xe && fe.currentTarget.contains(Xe));
                                          N.current.handleBlur(
                                            Oe,
                                            mt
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
                                              onChange: (fe) => {
                                                const Xe = fe.target.value;
                                                De((Oe) => {
                                                  const ft = Oe ? { ...Oe, text: Xe } : null;
                                                  return pe.current = ft, ft;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), N.current.handleKeyDown(
                                                  fe.key,
                                                  mt,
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
                                              onChange: (fe) => {
                                                const Xe = Number(fe.target.value);
                                                De((Oe) => {
                                                  const ft = Oe ? { ...Oe, startFrame: Xe } : null;
                                                  return pe.current = ft, ft;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), N.current.handleKeyDown(
                                                  fe.key,
                                                  mt,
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
                                              onChange: (fe) => {
                                                const Xe = Number(fe.target.value);
                                                De((Oe) => {
                                                  const ft = Oe ? { ...Oe, endFrame: Xe } : null;
                                                  return pe.current = ft, ft;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), N.current.handleKeyDown(
                                                  fe.key,
                                                  mt,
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
                                                N.current.handleExplicitSave(
                                                  mt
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
                                        children: be.text
                                      }
                                    )
                                  },
                                  be.id
                                );
                              })
                            ) : d.clips.map((I) => {
                              const be = re?.clipId === I.id, we = be ? re.currentStartFrame : I.timelineStart.value, ct = be ? re.currentDurationFrames : Math.max(1, Lt(I, ue)), Mt = we / Math.max(1, Ne) * 100, Rt = Math.max(
                                4,
                                ct / Math.max(1, Ne) * 100
                              ), Et = I.id === u, fe = `clip:${I.id}`, Xe = Qt(fe);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Et,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": we,
                                  "data-clip-duration-frames": ct,
                                  "data-ovs-target": fe,
                                  className: `timeline-clip ${di(d.kind)} ${Et ? "clip-selected" : ""} ${be ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${Mt}%`,
                                    width: `${Rt}%`,
                                    opacity: d.muted ? 0.45 : 1,
                                    ...Xe ? {
                                      borderColor: Xe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Xe.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Oe) => y(Oe, "move", d, I),
                                  onMouseMove: (Oe) => {
                                    if (oe !== "blade" || d.locked) return;
                                    const ft = O(Oe, I);
                                    Z({
                                      trackId: d.id,
                                      clipId: I.id,
                                      frame: ft
                                    });
                                  },
                                  onClick: (Oe) => ye(Oe, d, I),
                                  onKeyDown: (Oe) => {
                                    (Oe.key === "Enter" || Oe.key === " ") && (Oe.preventDefault(), g(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Oe) => y(Oe, "trim-in", d, I)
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
                                      Xe && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Xe.colorHex },
                                          children: Xe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    d.kind === "audio" && Pt(I),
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
                                    be && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: ui(re.deltaFrames, ue)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Oe) => y(Oe, "trim-out", d, I)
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
const mi = {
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
function pi(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function zs({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: i,
  conflictAuditLog: r,
  rolledBackAuditIds: u = [],
  activeCompareCandidateId: f,
  onSelectOption: j,
  onFreeformReply: p,
  onToggleSplitComparePatch: c,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: x
}) {
  const [g, w] = o.useState(""), [T, L] = o.useState({}), P = mi[a.triggerKind], K = i ?? Qs, D = [...a.options].sort(($, k) => $.recommended && !k.recommended ? -1 : !$.recommended && k.recommended ? 1 : 0), B = s ? Math.round(
    s.steps.reduce(($, k) => {
      const q = T[k.stepId], J = q?.enabledByUser ?? k.enabledByUser, G = !!q?.downgradeToLocal;
      return !J || G || k.routeTier !== "external_paid_hero" ? $ : $ + k.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, E = ($) => {
    $.preventDefault();
    const k = g.trim();
    k && (p(a, k), w(""));
  }, R = n?.candidates[0] ?? null, A = Gt(a.pausedNodeId), ee = new Set(u), W = (r ?? []).filter(
    ($) => !ee.has($.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${P.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": P.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? P.badgeZh : P.badgeEn }),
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
                    (B ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map(($) => {
                const k = T[$.stepId], q = k?.enabledByUser ?? $.enabledByUser, J = !!k?.downgradeToLocal, G = pi($, J);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${$.stepId}`,
                    "data-route-tier": J ? "local_zero_cost" : $.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: q,
                            onChange: (U) => L((H) => ({
                              ...H,
                              [$.stepId]: {
                                ...H[$.stepId],
                                enabledByUser: U.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: $.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${G.cls}`, children: G.label }),
                        $.routeTier === "external_paid_hero" && !J && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${$.stepId}`,
                            onClick: () => L((U) => ({
                              ...U,
                              [$.stepId]: {
                                ...U[$.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  $.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: n.failingQcItemsZh.map(($) => /* @__PURE__ */ e.jsx("li", { children: $ }, $)) })
              ] }),
              R && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    R.score.weightedTotal,
                    " 分"
                  ] }),
                  c && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${f === R.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => c(
                        R.candidateId,
                        R.patchPayload
                      ),
                      children: f === R.candidateId ? "退出分屏对比" : "分屏对比"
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
                ].map(($) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: $.label }),
                    /* @__PURE__ */ e.jsx("span", { children: $.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${$.val}%` }
                    }
                  ) })
                ] }, $.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map(($, k) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${$.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      k + 1,
                      " ",
                      $.origin === "hybrid_merged" ? "融合最优" : $.authorBotIds.map((q) => Gt(q)).join(" + "),
                      " · ",
                      $.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      $.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                $.candidateId
              )) }),
              b && /* @__PURE__ */ e.jsx(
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
                        onChange: ($) => b($.target.checked)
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
              W.length > 0 && x && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: W.slice(-2).map(($, k) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  k + 1,
                  " · ",
                  $.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${$.auditId}`,
                    onClick: () => x($.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, $.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: D.map(($) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${$.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${$.optionId}`,
            "data-action-type": $.actionType,
            onClick: () => j(a, $, T),
            children: $.labelZh
          },
          $.optionId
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
              onChange: ($) => w($.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function hi(t) {
  const a = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(a) || a !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function Xt(t, a = 0) {
  if (a >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const s = new Uint8Array(t.length), n = new Int32Array(t.length), i = [];
  for (let c = 0; c < t.length; c++)
    t[c] === "\\" && /[\\`*_[\]()]/.test(t[c + 1] ?? "") ? s[++c] = 1 : t[c] === "(" ? i.push(c) : t[c] === ")" && i.length && (n[i.pop()] = c);
  const r = new Int32Array(t.length + 1), u = new Int32Array(t.length + 1), f = new Int32Array(t.length + 1);
  for (let c = t.length - 1; c >= 0; c--)
    r[c] = t[c] === "`" ? c : r[c + 1], u[c] = !s[c] && t[c] === "*" ? c : u[c + 1], f[c] = !s[c] && t[c] === "]" ? c : f[c + 1];
  const j = [];
  let p = 0;
  for (let c = 0; c < t.length; c++) {
    let b, x;
    if (s[c + 1])
      x = c + 1, b = t[x];
    else if (t[c] === "`" && r[c + 1] > c + 1)
      x = r[c + 1], b = /* @__PURE__ */ e.jsx("code", { children: t.slice(c + 1, x) }, c);
    else if (t[c] === "[") {
      const g = f[c + 1];
      if (g <= c + 1 || t[g + 1] !== "(" || (x = n[g + 1], x <= g + 2)) continue;
      const w = hi(t.slice(g + 2, x)), T = Xt(t.slice(c + 1, g), a + 1);
      b = w ? /* @__PURE__ */ e.jsx("a", { href: w, target: "_blank", rel: "noopener noreferrer", children: T }, c) : /* @__PURE__ */ e.jsx(o.Fragment, { children: T }, c);
    } else if (t[c] === "*") {
      const g = t[c + 1] === "*", w = c + (g ? 2 : 1), T = u[w] ?? 0;
      if (T <= w || g && t[T + 1] !== "*") continue;
      const L = Xt(t.slice(w, T), a + 1);
      x = T + (g ? 1 : 0), b = g ? /* @__PURE__ */ e.jsx("strong", { children: L }, c) : /* @__PURE__ */ e.jsx("em", { children: L }, c);
    } else continue;
    j.push(t.slice(p, c), b), p = x + 1, c = x;
  }
  return j.push(t.slice(p)), j;
}
const Ls = /^\s*```/, Bs = /^\s*(#{1,6})\s+(.+)$/, Da = /^\s*([-*]|(\d+)\.)\s+(.+)$/, ia = /^\s*>\s?/, ds = (t) => Ls.test(t) || Bs.test(t) || Da.test(t) || ia.test(t);
function Ra(t) {
  const a = t.trim(), s = [];
  let n = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && s.push(a.slice(n, i).trim()), n = i + 1);
  return n < a.length && s.push(a.slice(n).trim()), s;
}
function bi(t, a) {
  if (!t.includes("|") || !a?.includes("-")) return;
  const s = Ra(t), n = Ra(a);
  if (!s.length || s.length !== n.length || !n.every((r) => /^:?-+:?$/.test(r))) return;
  const i = n.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const cs = (t) => Xt(t.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function us(t) {
  return t.map((a, s) => /* @__PURE__ */ e.jsxs(o.Fragment, { children: [
    s > 0 && /* @__PURE__ */ e.jsx("br", {}),
    Xt(a)
  ] }, s));
}
function fi({ text: t }) {
  const a = t.split(/\r\n?|\n/), s = [];
  let n = 0;
  for (; n < a.length; ) {
    const i = n, r = a[n++];
    if (!r.trim()) continue;
    const u = r.match(Bs), f = r.match(Da), j = bi(r, a[n]);
    if (Ls.test(r)) {
      const p = [];
      for (; n < a.length && !/^\s*```\s*$/.test(a[n]); ) p.push(a[n++]);
      n < a.length && n++, s.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: p.join(`
`) }) }, i));
    } else if (u) {
      const p = u[1].length === 1 ? "h1" : u[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ e.jsx(p, { children: Xt(u[2]) }, i));
    } else if (f) {
      const p = f[2] !== void 0, c = [f[3]];
      for (; ; ) {
        const x = a[n]?.match(Da);
        if (!x || p !== (x[2] !== void 0)) break;
        c.push(x[3]), n++;
      }
      const b = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ e.jsx(b, { start: p ? Number(f[2]) : void 0, children: c.map((x, g) => /* @__PURE__ */ e.jsx("li", { children: Xt(x) }, g)) }, i));
    } else if (ia.test(r)) {
      const p = [r.replace(ia, "")];
      for (; n < a.length && ia.test(a[n]); ) p.push(a[n++].replace(ia, ""));
      s.push(/* @__PURE__ */ e.jsx("blockquote", { children: us(p) }, i));
    } else if (j) {
      n++;
      const p = [];
      for (; n < a.length && a[n].trim() && !ds(a[n]); )
        p.push(Ra(a[n++]));
      s.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: j.cells.map((c, b) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: j.align[b] }, children: cs(c) }, b)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: p.map((c, b) => /* @__PURE__ */ e.jsx("tr", { children: j.cells.map((x, g) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: j.align[g] }, children: cs(c[g] ?? "") }, g)) }, b)) })
      ] }) }, i));
    } else {
      const p = [r];
      for (; n < a.length && a[n].trim() && !ds(a[n]); ) p.push(a[n++]);
      s.push(/* @__PURE__ */ e.jsx("p", { children: us(p) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function xi(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function vi(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function gi({ messageId: t, steps: a, live: s }) {
  const n = o.useRef(null);
  return o.useEffect(() => {
    s && n.current && (n.current.scrollTop = n.current.scrollHeight);
  }, [s, a]), /* @__PURE__ */ e.jsx("ul", { ref: n, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${t}`, children: a.map((i) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ e.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      i.label,
      " ",
      i.toolName && i.toolName !== i.label && /* @__PURE__ */ e.jsx("code", { children: i.toolName }),
      i.detail && i.detail !== i.label && /* @__PURE__ */ e.jsx("div", { className: "ovs-tool-call-detail", children: i.detail })
    ] })
  ] }, i.stepId)) });
}
function Ni(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const r of t)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, u]) => u > 1 ? `${r} ×${u}` : r).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const yi = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], ji = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function ki(t) {
  return qt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ci(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function mo({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: i,
  activeComparePatchId: r,
  activeCompareCandidateId: u = null,
  guardrailMessage: f,
  permissionMode: j = "ask_before_generating",
  budgetGuard: p = ks,
  costLedger: c = [],
  activeExecutionPlan: b = null,
  pendingNeedsMeCards: x = [],
  conflictSessions: g = [],
  autoApprovePolicy: w,
  conflictAuditLog: T = [],
  rolledBackAuditIds: L = [],
  initialCostLedgerOpen: P = !1,
  roomTitle: K = null,
  roomMode: D = "local_builtin_studio",
  orcaConnected: B = !1,
  discoveredBots: E,
  defaultResponderBotId: R = "director-bot",
  roomMessages: A = [],
  harnessManifest: ee,
  continueInOrcaNote: W = null,
  orcaDispatchFeedback: $,
  queuedFollowUps: k = [],
  nativeFollowUp: q = !1,
  canRetryOrcaReply: J,
  onRetryOrcaReply: G,
  initialTeamMenuOpen: U = !1,
  initialMoreMenuOpen: H = !1,
  initialMembersPopoverOpen: V = !1,
  onSetDefaultResponderBotId: X,
  onOpenManageBotsDrawer: te,
  onOpenImportOrcaGroupWizard: Y,
  onOpenCreateTeamTemplateWizard: oe,
  onContinueInOrca: he,
  onRetryOrcaDispatch: S,
  onPickAttachments: ke,
  onDropAttachments: M,
  onSendRoomMessage: ge,
  onInterruptTurn: le,
  onQueueFollowUp: Pe,
  onRunFourBotDemo: et,
  onSendInstruction: st,
  onAcceptPatch: Ce,
  onRetryPatch: Ye,
  onRejectPatch: ot,
  onToggleComparePatch: Fe,
  onPromoteTakeProposal: Z,
  onChangePermissionMode: de,
  onUpdateBudgetCap: je,
  onSelectNeedsMeOption: re,
  onFreeformNeedsMeReply: Se,
  onToggleSplitCompareCandidate: ze,
  onToggleAutoApprovePolicy: De,
  onRollbackConflictAudit: Ke,
  shotRoutingPreview: Le = null,
  onOpenModelSettings: Ge
}) {
  const [Je, We] = o.useState(""), [tt, at] = o.useState(U), [Te, Ue] = o.useState(H), [Re, qe] = o.useState(
    V
  ), [pe, N] = o.useState(P), [se, ce] = o.useState([]), [xe, Be] = o.useState(null), [ue, rt] = o.useState(!1), [Ne, Nt] = o.useState(!1), [lt, nt] = o.useState(!1), [Ae, Ee] = o.useState(), [_e, $e] = o.useState(-1), [xt, ht] = o.useState([]), ut = o.useRef(), [vt, yt] = o.useState({}), bt = o.useRef(null), Qe = o.useRef(null), it = o.useRef(null), Ve = o.useRef(null), v = o.useRef(!0), m = o.useRef(0), Q = A.some((l) => l.turnTrace?.state === "working"), [ve, h] = o.useState(Date.now), y = o.useRef(null), O = o.useRef(null), ye = js(c);
  o.useEffect(() => {
    const l = Ve.current;
    l && v.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [A]), o.useEffect(() => {
    if (!Q) return;
    h(Date.now());
    const l = setInterval(() => h(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [Q]);
  const dt = E?.filter((l) => l.origin === "orca_real_bot") ?? [], _t = D === "orca_linked_group" ? dt.filter(Za) : [], mt = _t.length > 0 ? _t : en(R), It = Ae?.query ?? "", Tt = _t.filter(({ displayName: l }) => l.toLowerCase().includes(It)), Bt = /* @__PURE__ */ new Set([...xt, ...[...A].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), Jt = [
    ...tn.some((l) => l.includes(It)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Bt).flatMap((l) => Tt.filter(({ botId: C }) => C === l))
  ], Qt = Tt.filter(({ botId: l }) => !Bt.has(l)), Pt = [...Jt, ...Qt], d = !!(Ae && Pt.length);
  o.useEffect(() => {
    if (ut.current === void 0 || !y.current) return;
    const l = ut.current;
    ut.current = void 0, y.current.focus(), y.current.setSelectionRange(l, l);
  }, [Je]);
  const F = _t.filter((l) => !l.paused).length, _ = _t.length > 0 ? "orca_linked_group" : "local_builtin_studio", z = _ === "local_builtin_studio" && dt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    dt.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Y, children: "导入已有团队" })
  ] }), ae = mt.find((l) => l.botId === R) ?? mt[0] ?? null, ne = ee ?? an({
    roomMode: _,
    orcaConnected: B,
    linkedBotCount: F
  }), I = [...A].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), be = () => {
    at(!1), Ue(!1), qe(!1);
  }, we = () => {
    Ee(void 0), Nt(!1), nt(!1), N(!1);
  }, ct = tt || Te || Re || d || Ne || lt || pe;
  o.useEffect(() => {
    if (!ct) return;
    const l = (me) => {
      me.key === "Escape" && (be(), we());
    }, C = (me) => {
      const Me = me.target;
      if (Me instanceof Node) {
        if (!bt.current?.contains(Me)) {
          be(), we();
          return;
        }
        Qe.current?.contains(Me) || be(), it.current?.contains(Me) || we();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", C), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", C);
    };
  }, [ct]);
  const Mt = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Rt = (l, C) => {
    const me = l.slice(0, C), Me = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(me), Ze = Me?.[1]?.toLowerCase();
    if (Ze === void 0 || Ze.includes(" ") && !_t.some(({ displayName: ra }) => ra.toLowerCase().startsWith(Ze))) {
      Ee(void 0);
      return;
    }
    const pt = C - (Me?.[1]?.length ?? 0) - 1, aa = l[pt - 1];
    if (aa && /[._%+@-]/.test(aa)) {
      Ee(void 0);
      return;
    }
    Ae?.start === pt && Ae.end === C && Ae.query === Ze || (Ee({ start: pt, end: C, query: Ze }), $e(-1), nt(!1), N(!1));
  }, Et = (l, C) => {
    We(l), l.startsWith("/") ? (Nt(!0), Ee(void 0), nt(!1), N(!1)) : (Nt(!1), Rt(l, C));
  }, fe = async (l) => {
    Be(null);
    try {
      const C = await l();
      ce((me) => [...new Map(
        [...me, ...C].map((Me) => [Me.filePath, Me])
      ).values()].slice(0, 16));
    } catch (C) {
      Be(C instanceof Error ? C.message : String(C));
    }
  }, Xe = (l) => fe(
    async () => l.map((C) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: nn(C.name),
      filePath: C.name,
      displayName: C.name,
      ...C.type ? { mimeType: C.type } : {},
      sizeBytes: C.size
    }))
  ), Oe = (l) => {
    l.preventDefault(), rt(!1);
    const C = Array.from(l.dataTransfer.files);
    C.length && (M ? fe(() => M(C)) : Xe(C));
  }, ft = (l = !1) => {
    const C = Je.trim();
    if (!(!C && se.length === 0)) {
      if (l && !q && Pe) {
        Pe(C), We(""), y.current && (y.current.style.height = "auto");
        return;
      }
      ge ? ge({
        content: C,
        ...se.length > 0 ? { attachments: se } : {}
      }) : st(C), We(""), ce([]), we(), y.current && (y.current.style.height = "auto");
    }
  }, Ie = (l) => {
    l.preventDefault(), ft(!1);
  }, ie = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (d) {
        if (l.key === "Escape") {
          l.preventDefault(), Ee(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const C = Pt.length, me = _e < 0 ? l.key === "ArrowDown" ? 0 : C - 1 : (_e + (l.key === "ArrowDown" ? 1 : -1) + C) % C;
          $e(me), document.getElementById(`mention-option-${Pt[me]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const C = Pt[Math.max(_e, 0)];
          C && Dt(C);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), ft(!!I));
    }
  }, Dt = (l) => {
    if (!Ae) return;
    const C = `@${l.displayName} `, me = Je.slice(Ae.end).replace(/^ +/, "");
    ut.current = Ae.start + C.length, We(Je.slice(0, Ae.start) + C + me), l.botId !== "everyone" && ht((Me) => [l.botId, ...Me.filter((Ze) => Ze !== l.botId)]), Ee(void 0);
  }, ea = (l) => {
    yt((C) => ({
      ...C,
      [l]: !C[l]
    }));
  }, At = () => {
    de?.(j === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, jt = ae ? ae.displayName : "分镜导演", gt = ne.mcpServers[0], kt = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), zt = _ === "orca_linked_group" ? `${F} 位真实 Bot 已连接 · 默认负责人：${jt}` : `本地协作模式 · 默认负责人：${jt}（连接 Orca 后可切换真实团队）`, ga = new Set(L), Ht = [...T].reverse().find((l) => !ga.has(l.auditId)), Ha = n.length > 0 || i.length > 0, ta = A.length > 0 || x.length > 0 || !!(Le && Le.length > 0) || !!(Ht && Ke), Wt = `$${ye.toFixed(2)}/$${Ci(
    p.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: bt,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": _,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Qe,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${F > 0 && B ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": F > 0 && B ? "green" : "muted",
                    title: zt,
                    "aria-label": zt
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: kt, children: kt }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Re,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${jt}）`,
                    onClick: () => {
                      const l = !Re;
                      be(), qe(l);
                    },
                    children: [
                      _ === "local_builtin_studio" ? "内置预览 · " : "",
                      mt.length,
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
                    className: `ovs-header-icon-btn ${tt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": tt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !tt;
                      be(), at(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Te ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Te,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !Te;
                      be(), Ue(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              Re && /* @__PURE__ */ e.jsxs(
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
                        jt,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: _ === "orca_linked_group" ? `${F} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    mt.map((l) => {
                      const C = l.botId === ae?.botId, me = B && l.origin === "orca_real_bot" && Za(l) && !l.paused, Me = me ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${C ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(C),
                          "data-online-dot": me ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${Me}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : me ? "在线" : "待命"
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
                                  X?.(l.botId), qe(!1);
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
              tt && /* @__PURE__ */ e.jsxs(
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
                          at(!1), Y?.();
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
                          at(!1), oe?.();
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
                          at(!1), te?.();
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
                          at(!1), he?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    gt && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${gt.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: gt.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Te && /* @__PURE__ */ e.jsxs(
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
                          Ue(!1), et("brand-15s-flagship");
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
                          Ue(!1), et("tech-unboxing-15s");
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
                          Ue(!1), et("mood-color-demo");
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
                          Ue(!1), we(), N((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          Wt,
                          "）"
                        ]
                      }
                    ),
                    Ge && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Ue(!1), Ge();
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
        z,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: Ve,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? v.current = !0 : l.scrollTop < m.current && (v.current = !1), m.current = l.scrollTop;
            },
            onClick: be,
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
              f && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: f
                }
              ),
              !ta && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                z,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: yi.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ge ? ge({ content: l }) : st(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              A.map((l) => {
                const C = l.turnTrace, me = $?.[l.messageId], Me = !!vt[l.messageId], Ze = C?.state === "working", pt = C?.activitySteps?.length ? C.activitySteps : C ? xi(C) : [], aa = [...pt].reverse().find(($t) => $t.kind === "tool" && $t.state === "running"), ra = [...pt].reverse().find(($t) => $t.kind === "assistant_note"), la = Ze && C.agentStatusDetail === "waiting_approval", Na = vi(C?.startedAtMs, Ze ? Math.max(ve, C.startedAtMs ?? 0) : C?.completedAtMs), Vs = la ? "等待确认中" : aa ? `正在执行：${aa.label}` : "思考中", Zs = !Ze || l.content !== ra?.label && l.content !== ra?.detail && !(C.orcaChatId && pt.length && l.content.startsWith("已发送给「"));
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
                            children: ji[C.state]
                          }
                        )
                      ] }),
                      Ze && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${l.messageId}`, title: C.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Vs,
                        pt.length > 0 && ` · ${pt.length} 步`,
                        Na !== void 0 && ` · ${Na}s`
                      ] }),
                      pt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Ze && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": Me,
                            onClick: () => ea(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: Me ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Ni(pt, Na) })
                            ]
                          }
                        ),
                        (Ze || Me) && /* @__PURE__ */ e.jsx(gi, { messageId: l.messageId, steps: pt, live: Ze })
                      ] }),
                      Zs && (C?.state === "done" && l.senderType === "bot" ? /* @__PURE__ */ e.jsx(fi, { text: l.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content })),
                      l.senderType === "system" && l.content === sn && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Y,
                          children: "导入已有团队"
                        }
                      ),
                      C?.orcaChatId && (C.state === "blocked" || la) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        la && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        C.state === "blocked" && J?.(l.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => G?.(l.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => he?.({
                          botId: l.senderId,
                          chatId: C.orcaChatId,
                          environment: C.orcaChatEnvironment
                        }), children: la ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      me && /* @__PURE__ */ e.jsxs("div", { role: "error" in me ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in me ? `未能派单到 Orca：${me.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${me.messageId}`,
                        "error" in me && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => S?.(l), children: "重试" }),
                        "error" in me && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => he?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map(($t) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        $t.displayName
                      ] }, $t.attachmentId)) }),
                      C?.thinkingSummary && !Ze && /* @__PURE__ */ e.jsxs(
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
                          children: C.artifactLinks.map(($t) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            $t.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            $t.labelZh
                          ] }, $t.artifactId))
                        }
                      ),
                      C && !C.orcaChatId && (C.state === "working" || C.state === "thinking" || C.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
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
              Le && Le.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Le.reduce((l, C) => l + C.estimatedCostUsd, 0).toFixed(2),
                        Le.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Le.map((l, C) => {
                      const me = l.chosenChannel === "local_motion_graphic_ae";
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
                                className: me ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: me ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((Me) => Gt(Me)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
                const C = l.conflictId ? g.find(
                  (Me) => Me.conflictId === l.conflictId
                ) ?? null : null, me = (l.planId && b?.planId === l.planId, b);
                return /* @__PURE__ */ e.jsx(
                  zs,
                  {
                    locale: t,
                    card: l,
                    activePlan: me,
                    conflictSession: C,
                    autoApprovePolicy: w,
                    conflictAuditLog: T,
                    rolledBackAuditIds: L,
                    activeCompareCandidateId: u,
                    onSelectOption: (Me, Ze, pt) => re?.(Me, Ze, pt),
                    onFreeformReply: (Me, Ze) => Se?.(Me, Ze),
                    onToggleSplitComparePatch: ze,
                    onToggleAutoApprovePolicy: De,
                    onRollbackConflictAudit: Ke
                  },
                  l.decisionId
                );
              }) }),
              Ht && Ke && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Ht.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Ht.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Ke(Ht.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              ta && Ha && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((l) => {
                    const C = ki(l.authorBotId), me = r === l.patchId;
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
                                onClick: () => Ce(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${me ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => Fe(l.patchId),
                                children: me ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => Ye(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => ot(l.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      l.patchId
                    );
                  }),
                  i.slice(0, 3).map((l) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${l.takeId}`,
                      style: {
                        borderLeftColor: qt["director-bot"].colorHex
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
                              children: qt["director-bot"].displayNameZh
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
                            onClick: () => Z(l.clipId, l.takeId),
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
            ref: it,
            className: `ovs-composer-dock${ue ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Ie,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), rt(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && rt(!1);
            },
            onDrop: Oe,
            children: [
              pe && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        p.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        Wt
                      ] })
                    ] }),
                    je && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${p.runCostCapUsd === l.run ? "aio-btn-active" : ""}`,
                          onClick: () => je(l.run, l.proj),
                          children: l.label
                        },
                        l.label
                      )),
                      Ge && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Ge,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: c.slice(-6).map((l) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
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
              !ke && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: O,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Xe(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              xe && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                xe
              ] }),
              d && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Jt], ["BOTS", Qt]].map(([l, C]) => C.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: l }),
                    C.map((me, Me) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${me.botId}`,
                        "data-testid": `mention-option-${me.botId}`,
                        "aria-selected": Pt[Math.max(_e, 0)]?.botId === me.botId,
                        onMouseDown: (Ze) => Ze.preventDefault(),
                        onClick: () => Dt(me),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${Me % 3}`, children: me.botId === "everyone" ? "👥" : me.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: me.displayName }),
                          me.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      me.botId
                    ))
                  ] }, l))
                }
              ),
              Ne && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: ne.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        We(`${l.command} `), Nt(!1);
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
              lt && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: ne.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${l.skillId}`,
                      onClick: () => {
                        We(l.triggerPromptZh), nt(!1);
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
                              onClick: () => ce(
                                (C) => C.filter(
                                  (me) => me.attachmentId !== l.attachmentId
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
                    title: `默认负责人：${jt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Je,
                    "aria-autocomplete": "list",
                    "aria-controls": d ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": d && _e >= 0 ? `mention-option-${Pt[_e]?.botId}` : void 0,
                    onChange: (l) => {
                      Et(l.target.value, l.target.selectionStart), Mt(l.target);
                    },
                    onSelect: (l) => {
                      const C = l.currentTarget;
                      C.selectionStart === C.selectionEnd && !C.value.startsWith("/") ? Rt(C.value, C.selectionStart) : Ee(void 0);
                    },
                    onKeyDown: ie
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
                              we(), ke ? fe(ke) : O.current?.click();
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
                              we();
                              const { selectionStart: C, selectionEnd: me } = l, Me = Je.slice(0, C), Ze = Me + (Me && !/[\s\p{P}]$/u.test(Me) ? " @" : "@"), pt = Ze + Je.slice(me);
                              ut.current = Ze.length, We(pt), Rt(pt, Ze.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ne ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const l = !Ne;
                              we(), Nt(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${lt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !lt;
                              we(), nt(l);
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
                            onClick: At,
                            children: j === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${pe ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": pe,
                            title: `点击展开费用账本（单次上限 $${p.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const l = !pe;
                              we(), N(l);
                            },
                            children: Wt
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
                              onClick: () => le?.(I.messageId),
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
                              onClick: () => ft(!0),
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
function wi(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function ms(t, a, s, n, i, r, u, f, j) {
  const p = wi(t) ? t.mediaRef.uri : void 0, c = t?.mediaRef.kind === "image", b = p ? u?.[p] : void 0, [x, g] = o.useState(), w = b ?? (x?.uri === p && x?.projectFilePath === j ? x?.url : void 0), [T, L] = o.useState(), P = o.useRef(null), K = t ? He(t.sourceRange.startTime) + Math.min(Math.max(0, He(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, D = o.useRef({ sourceTime: K, playing: s, muted: n });
  return D.current = { sourceTime: K, playing: s, muted: n }, o.useEffect(() => {
    if (!p || b || !f) return;
    let B = !0;
    return f(p).then((E) => {
      B && g({ uri: p, url: E, projectFilePath: j });
    }).catch(() => {
    }), () => {
      B = !1;
    };
  }, [p, b, f, j]), o.useEffect(() => {
    if (!w || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(w)) return;
    const B = document.createElement("canvas");
    B.width = i, B.height = r;
    const E = B.getContext("2d", { willReadFrequently: !0 });
    if (!E) return;
    const R = (k, q, J) => {
      if (!q || !J) return;
      const G = Math.min(i / q, r / J);
      E.fillStyle = "#000", E.fillRect(0, 0, i, r), E.drawImage(k, (i - q * G) / 2, (r - J * G) / 2, q * G, J * G), L({ url: w, frame: E.getImageData(0, 0, i, r) });
    };
    if (c) {
      const k = new Image();
      return k.crossOrigin = "anonymous", k.onload = () => R(k, k.naturalWidth, k.naturalHeight), k.src = w, () => {
        k.onload = null, k.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    P.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let ee;
    const W = () => {
      !A.seeking && A.readyState >= 2 && R(A, A.videoWidth, A.videoHeight);
    }, $ = () => {
      P.current === A && (W(), ee = A.requestVideoFrameCallback($));
    };
    return A.onloadedmetadata = () => ps(A, D.current, !0), A.onloadeddata = W, A.onseeked = W, A.requestVideoFrameCallback ? ee = A.requestVideoFrameCallback($) : A.ontimeupdate = W, A.src = w, () => {
      P.current = null, ee !== void 0 && A.cancelVideoFrameCallback(ee), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [w, c, i, r]), o.useEffect(() => {
    P.current && ps(P.current, D.current);
  }, [w, t?.id, K, s, n]), T?.url === w ? T?.frame : void 0;
}
function ps(t, { sourceTime: a, playing: s, muted: n }, i = !1) {
  if (t.muted = n, s || t.pause(), !t.readyState) return;
  const r = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(r) && Math.abs(t.currentTime - r) > (s && !i ? 0.15 : 2e-3) && (t.currentTime = r), s && t.paused && t.play().catch(() => {
  });
}
const La = 0.25, Ba = 4, Ma = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], hs = [0.5, 1, 1.5, 2, 3], Ct = 480, wt = 270;
function bs(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(La, Math.min(Ba, t));
  return Math.round(a * 100) / 100;
}
function fs(t, a) {
  if (a === "in")
    return Ma.find((n) => n > t + 1e-4) ?? Ba;
  for (let s = Ma.length - 1; s >= 0; s -= 1) {
    const n = Ma[s];
    if (n < t - 1e-4)
      return n;
  }
  return La;
}
function Si(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function _a(t, a) {
  const s = ba(t.rate), n = ba(a);
  return s.num === n.num && s.den === n.den ? t.value : ys(t, a, "nearest").value;
}
function Ii(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, _a(a, n)), r = t.filter((p) => p.kind === "subtitle");
  if (r.length === 0) return [];
  const u = r.some((p) => p.solo), f = r.filter(
    (p) => !p.muted && (!u || p.solo)
  ), j = [];
  for (const p of f)
    for (const c of p.clips)
      if (c.enabled)
        for (const b of c.subtitleCues) {
          if (!b.text || b.text.trim().length === 0) continue;
          const x = Math.max(0, _a(b.range.startTime, n)), g = Math.max(1, _a(b.range.duration, n)), w = x + g;
          x <= i && i < w && j.push(b);
        }
  return j;
}
function Mi(t, a, s) {
  const n = Math.max(0, He(s));
  let i = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || g.muted)) {
      for (const w of g.clips) {
        if (!w.enabled) continue;
        const T = He(w.timelineStart), L = T + Math.max(0.04, He(w.sourceRange.duration));
        if (n >= T - 1e-4 && n <= L + 1e-4) {
          if (w.transitionIn || w.transitionOut) {
            i = w;
            break;
          }
          i || (i = w);
        }
      }
      if (i && (i.transitionIn || i.transitionOut))
        break;
    }
  if (i || (i = a), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const r = He(i.timelineStart), u = Math.max(0.04, He(i.sourceRange.duration)), f = r + u;
  if (n < r - 1e-4 || n > f + 1e-4)
    return null;
  const j = t.tracks.find(
    (g) => g.clips.some((w) => w.id === i.id)
  ), p = j ? [...j.clips].sort(
    (g, w) => He(g.timelineStart) - He(w.timelineStart)
  ) : [], c = p.findIndex((g) => g.id === i.id), b = c > 0 ? p[c - 1] ?? null : null, x = c >= 0 && c < p.length - 1 ? p[c + 1] ?? null : null;
  if (i.transitionIn) {
    const g = i.transitionIn, w = Math.max(0.04, Math.min(g.durationSec, u * 0.5)), T = n - r;
    if (T >= -1e-4 && T <= w + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, T / w)), P = Ka(g.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: g,
        progress: L,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: L,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: b?.id,
          toSeed: i.id,
          fadeFromBlack: b === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const g = i.transitionOut, w = Math.max(0.04, Math.min(g.durationSec, u * 0.5)), T = f - w;
    if (n >= T - 1e-4 && n <= f + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, (n - T) / w)), P = Ka(g.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: g,
        progress: L,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: L,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: i.id,
          toSeed: x?.id,
          fadeToBlack: x === null
        }
      };
    }
  }
  return null;
}
function xs(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = In.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Ms(n.data), r = Mn.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    nameZh: i.nameZh,
    nameEn: i.nameEn,
    params: r.success ? r.data : i.defaultParams
  };
}
function _i(t, a, s, n) {
  const i = Math.max(0, He(s));
  let r = null, u = null;
  for (const p of t.tracks)
    if (!(p.kind !== "video" || p.muted)) {
      for (const c of p.clips) {
        if (!c.enabled) continue;
        const b = He(c.timelineStart), x = Math.max(0.04, He(c.sourceRange.duration)), g = b + x;
        if (i >= b - 1e-4 && i <= g + 1e-4) {
          const w = xs(c);
          if (w) {
            r = c, u = w;
            break;
          }
        }
      }
      if (r && u)
        break;
    }
  if (r && u) {
    const p = He(r.timelineStart), c = Math.max(0, i - p), b = Math.min(u.params.durationSec, c);
    return {
      ...u,
      clipId: r.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: b
    };
  }
  if (n)
    return null;
  const f = xs(a);
  if (!a || !f)
    return null;
  const j = Math.min(
    f.params.durationSec,
    Math.max(0.35, f.params.durationSec * 0.35)
  );
  return {
    ...f,
    clipId: a.id,
    mode: "audition",
    localTimeSec: j
  };
}
function vs(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = rn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = _s(n.data), r = ln.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    titleZh: i.title,
    titleEn: i.titleEn,
    params: r.success ? r.data : i.defaultParams
  };
}
function Ti(t, a, s, n) {
  const i = Math.max(0, He(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled || !f.mathExplainer) continue;
        const j = He(f.timelineStart), p = Math.max(0.04, He(f.sourceRange.duration));
        if (i >= j - 1e-4 && i <= j + p + 1e-4) {
          const c = fa(f.mathExplainer.templateId);
          return {
            clipId: f.id,
            scene: f.mathExplainer,
            titleZh: c.title,
            titleEn: c.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              f.mathExplainer.durationSec,
              Math.max(0, i - j)
            )
          };
        }
      }
  if (n || !a?.mathExplainer) return null;
  const r = fa(a.mathExplainer.templateId);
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
function Ei(t, a, s, n) {
  const i = Math.max(0, He(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled || !f.motion3D) continue;
        const j = He(f.timelineStart), p = Math.max(0.04, He(f.sourceRange.duration));
        if (i >= j - 1e-4 && i <= j + p + 1e-4) {
          const c = xa(f.motion3D.presetId);
          return {
            clipId: f.id,
            scene: f.motion3D,
            titleZh: c.title,
            titleEn: c.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(f.motion3D.durationSec, Math.max(0, i - j))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const r = xa(a.motion3D.presetId);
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
function $i(t, a, s, n) {
  const i = Math.max(0, He(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled) continue;
        const j = He(f.timelineStart), p = Math.max(0.04, He(f.sourceRange.duration));
        if (i >= j - 1e-4 && i <= j + p + 1e-4) {
          const c = vs(f);
          if (c)
            return {
              clipId: f.id,
              ...c,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(c.params.durationSec, Math.max(0, i - j))
            };
        }
      }
  if (n) return null;
  const r = vs(a);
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
function po({
  locale: t,
  embedBotChat: a = !0,
  project: s,
  activeClip: n,
  auditioning: i = !1,
  activeGraph: r,
  playbackUrls: u,
  resolveMediaPlaybackUrl: f,
  projectFilePath: j,
  luts: p,
  playhead: c,
  isPlaying: b,
  canUndo: x,
  canRedo: g,
  cursorsHidden: w,
  splitCompareOpen: T,
  splitPositionPct: L,
  comparePatch: P,
  isExpanded: K = !1,
  onToggleExpand: D,
  onImportMedia: B,
  onOpenProject: E,
  onGenerateFirstShot: R,
  onTogglePlay: A,
  onUndo: ee,
  onRedo: W,
  onToggleCursorsHidden: $,
  onToggleSplitCompare: k,
  onChangeSplitPosition: q
}) {
  const [J, G] = o.useState("16:9"), [U, H] = o.useState(!1), [V, X] = o.useState("fit"), [te, Y] = o.useState(1), [oe, he] = o.useState({
    x: 0,
    y: 0
  }), [S, ke] = o.useState(!1), [M, ge] = o.useState({ width: 0, height: 0 }), le = o.useRef(null), Pe = o.useRef(null), et = o.useRef(null), st = o.useRef(null), Ce = o.useRef(null), Ye = o.useRef(null), ot = o.useRef(null), Fe = o.useRef(null), Z = o.useRef(null), de = o.useRef(null), [je, re] = o.useState(!1);
  o.useEffect(() => {
    const m = le.current;
    if (!m) return;
    (() => {
      const h = m.getBoundingClientRect();
      if (h.width > 0 && h.height > 0) {
        const y = Math.floor(h.width), O = Math.floor(h.height);
        ge(
          (ye) => ye.width === y && ye.height === O ? ye : { width: y, height: O }
        );
      }
    })();
    let ve = null;
    return typeof ResizeObserver < "u" && (ve = new ResizeObserver((h) => {
      const y = h[0];
      if (!y) return;
      const O = Math.floor(y.contentRect.width), ye = Math.floor(y.contentRect.height);
      O > 0 && ye > 0 && ge(
        (dt) => dt.width === O && dt.height === ye ? dt : { width: O, height: ye }
      );
    }), ve.observe(m)), () => {
      ve?.disconnect();
    };
  }, []);
  const Se = o.useMemo(() => {
    if (M.width <= 0 || M.height <= 0) return null;
    const m = Si(J), Q = Math.max(1, M.width - 4), ve = Math.max(1, M.height - 4), h = Math.max(1, Math.floor(Math.min(Q, ve * m))), y = Math.max(1, Math.floor(h / m));
    return { width: h, height: y };
  }, [M.width, M.height, J]), ze = V === "fit" ? 1 : te, De = V === "custom" && te > 1, Ke = o.useMemo(() => {
    if (!De) return { maxX: 0, maxY: 0 };
    const m = Se?.width ?? Ct, Q = Se?.height ?? wt, ve = M.width > 0 ? M.width : m, h = M.height > 0 ? M.height : Q;
    return {
      maxX: Math.max(0, Math.round((m * te - ve) / 2)),
      maxY: Math.max(0, Math.round((Q * te - h) / 2))
    };
  }, [De, Se, M.width, M.height, te]), Le = o.useCallback(
    (m, Q) => ({
      x: Math.max(-Ke.maxX, Math.min(Ke.maxX, Math.round(m))),
      y: Math.max(-Ke.maxY, Math.min(Ke.maxY, Math.round(Q)))
    }),
    [Ke.maxX, Ke.maxY]
  ), Ge = o.useMemo(
    () => De ? Le(oe.x, oe.y) : { x: 0, y: 0 },
    [De, Le, oe.x, oe.y]
  ), Je = o.useCallback(() => {
    X("fit"), Y(1), he({ x: 0, y: 0 });
  }, []), We = o.useCallback((m) => {
    const Q = bs(m);
    X("custom"), Y(Q), Q <= 1 && he({ x: 0, y: 0 });
  }, []);
  o.useEffect(() => {
    const m = le.current;
    if (!m) return;
    const Q = (ve) => {
      if (!(ve.ctrlKey || ve.metaKey)) return;
      ve.preventDefault();
      const h = ve.deltaY < 0 ? 1.2 : 1 / 1.2;
      X("custom"), Y((y) => {
        const O = bs(y * h);
        return O <= 1 && he({ x: 0, y: 0 }), O;
      });
    };
    return m.addEventListener("wheel", Q, { passive: !1 }), () => {
      m.removeEventListener("wheel", Q);
    };
  }, []), o.useEffect(() => () => {
    Fe.current?.(), Fe.current = null;
  }, []);
  const tt = o.useMemo(() => va(p), [p]), at = o.useMemo(
    () => Ii(
      s.tracks,
      c,
      s.settings.fps
    ),
    [s.tracks, c, s.settings.fps]
  ), Te = o.useMemo(
    () => Mi(s, n, c),
    [s, n, c]
  ), Ue = He(c), Re = (m) => m ? s.tracks.flatMap((Q) => Q.clips).find((Q) => Q.id === m && Q.enabled) : void 0, qe = s.tracks.filter((m) => m.kind === "video" && !m.muted).flatMap((m) => m.clips).find((m) => {
    const Q = Ue - He(m.timelineStart);
    return m.enabled && Q >= 0 && Q < He(m.sourceRange.duration);
  }), pe = i && !b ? n : qe, N = !!pe, se = Te?.blendOptions, ce = pe && (pe.id === se?.fromSeed || pe.id === se?.toSeed) ? se : void 0, xe = ce ? Re(pe?.id === ce.fromSeed ? ce.toSeed : ce.fromSeed) : void 0, Be = ms(
    pe,
    pe ? Ue - He(pe.timelineStart) : 0,
    b,
    !1,
    Ct,
    wt,
    u,
    f,
    j
  ), ue = Te?.transition.durationSec ?? 0, rt = xe ? He(xe.sourceRange.duration) : 0, Ne = (xe?.id === ce?.fromSeed ? rt - ue : 0) + ue * (ce?.progress ?? 0), Nt = ms(
    xe?.id !== pe?.id ? xe : null,
    Ne,
    !1,
    !0,
    Ct,
    wt,
    u,
    f,
    j
  ), lt = o.useMemo(() => ({
    ...pe && Be ? { [pe.id]: Be } : {},
    ...xe && Nt ? { [xe.id]: Nt } : {}
  }), [pe, Be, xe, Nt]), nt = !!Ts(pe?.id, lt, ce), Ae = o.useMemo(
    () => _i(
      s,
      n,
      c,
      b
    ),
    [s, n, c, b]
  ), Ee = o.useMemo(
    () => Ei(s, n, c, b),
    [s, n, c, b]
  ), _e = o.useMemo(
    () => Ti(
      s,
      n,
      c,
      b
    ),
    [s, n, c, b]
  ), $e = o.useMemo(
    () => $i(
      s,
      n,
      c,
      b
    ),
    [s, n, c, b]
  ), xt = o.useMemo(() => {
    if (!T || !r)
      return null;
    const m = P ?? {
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
      const Q = on(s, {
        ...m,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: Q.nodeGraphs.find((h) => h.id === r.id) ?? Q.nodeGraphs[0] ?? r,
        luts: va(Q.luts),
        label: m.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: r,
        luts: tt,
        label: m.summaryZh ?? "Bot 新方案"
      };
    }
  }, [T, r, P, s, tt]);
  o.useEffect(() => {
    let m = !1;
    const Q = ts(), ve = ts();
    return Ye.current = Q, ot.current = ve, Promise.all([
      Q.initialize(et.current),
      ve.initialize(Ce.current)
    ]).then(() => {
      m || re(!0);
    }), () => {
      m = !0, Q.dispose(), ve.dispose(), Ye.current = null, ot.current = null;
    };
  }, []), o.useEffect(() => {
    const m = s.nodeGraphs.find((ve) => ve.id === pe?.nodeGraphId) ?? r;
    !je || !m || !nt || !es(m)?.ok || (as({
      graph: m,
      luts: tt,
      activeClip: pe ?? null,
      width: Ct,
      height: wt,
      renderer: Ye.current ?? void 0,
      transitionBlend: ce,
      decodedFrames: lt
    }), T && xt && Ce.current && (ot.current?.attachFallbackCanvas(Ce.current), es(xt.graph)?.ok && as({
      graph: xt.graph,
      luts: xt.luts,
      activeClip: pe ?? null,
      width: Ct,
      height: wt,
      renderer: ot.current ?? void 0,
      transitionBlend: ce,
      decodedFrames: lt
    })));
  }, [
    je,
    nt,
    r,
    tt,
    pe,
    s.nodeGraphs,
    lt,
    c,
    T,
    xt,
    ce
  ]), o.useEffect(() => {
    const m = st.current;
    if (!m) return;
    const Q = m.getContext("2d");
    if (!Q) return;
    if (_e) {
      const h = _n({
        scene: _e.scene,
        timeSec: _e.localTimeSec,
        width: Ct,
        height: wt
      });
      ca(Q, h);
      return;
    }
    if (Ee) {
      const h = Tn({
        scene: Ee.scene,
        timeSec: Ee.localTimeSec,
        width: Ct,
        height: wt
      });
      ca(Q, h);
      return;
    }
    if ($e) {
      const h = En({
        templateId: $e.templateId,
        timeSec: $e.localTimeSec,
        params: $e.params,
        width: Ct,
        height: wt
      });
      ca(Q, h);
      return;
    }
    if (!Ae) {
      Q.clearRect(0, 0, Ct, wt);
      return;
    }
    const ve = $n({
      templateId: Ae.templateId,
      timeSec: Ae.localTimeSec,
      params: Ae.params,
      width: Ct,
      height: wt
    });
    ca(Q, ve);
  }, [_e, Ee, $e, Ae]);
  const ht = (m) => {
    const Q = Pe.current;
    if (!Q) return;
    const ve = Q.getBoundingClientRect();
    if (ve.width <= 0) return;
    const h = Math.round(
      Math.max(0, Math.min(100, (m - ve.left) / ve.width * 100))
    );
    q(h);
  }, ut = (m) => {
    if (m.stopPropagation(), m.preventDefault(), de.current = m.pointerId, H(!0), typeof m.currentTarget.setPointerCapture == "function")
      try {
        m.currentTarget.setPointerCapture(m.pointerId);
      } catch {
      }
    ht(m.clientX);
  }, vt = (m) => {
    U && (de.current !== null && typeof m.pointerId == "number" && m.pointerId !== de.current || (m.stopPropagation(), ht(m.clientX)));
  }, yt = (m) => {
    if (U && !(de.current !== null && typeof m.pointerId == "number" && m.pointerId !== de.current) && (m.stopPropagation(), de.current = null, H(!1), typeof m.currentTarget.releasePointerCapture == "function"))
      try {
        m.currentTarget.releasePointerCapture(m.pointerId);
      } catch {
      }
  }, bt = (m) => {
    if (!De || typeof m.button == "number" && m.button !== 0 || m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]'))
      return;
    m.preventDefault(), Fe.current?.(), Fe.current = null;
    const Q = m.currentTarget, ve = m.pointerId;
    if (Z.current = ve, typeof Q.setPointerCapture == "function")
      try {
        Q.setPointerCapture(ve);
      } catch {
      }
    const h = m.clientX, y = m.clientY, O = Ge.x, ye = Ge.y, dt = (It) => {
      const Tt = It;
      if (Z.current !== null && typeof Tt.pointerId == "number" && Tt.pointerId !== Z.current || !Number.isFinite(Tt.clientX) || !Number.isFinite(Tt.clientY))
        return;
      const Bt = Tt.clientX - h, Yt = Tt.clientY - y;
      he(Le(O + Bt, ye + Yt));
    }, _t = () => {
      if (Z.current = null, typeof window < "u" && (window.removeEventListener("pointermove", dt), window.removeEventListener("pointerup", mt), window.removeEventListener("pointercancel", mt), window.removeEventListener("blur", mt)), typeof Q.releasePointerCapture == "function")
        try {
          Q.releasePointerCapture(ve);
        } catch {
        }
    }, mt = (It) => {
      It.type !== "blur" && Z.current !== null && typeof It.pointerId == "number" && It.pointerId !== Z.current || (Fe.current = null, _t(), ke(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", dt), window.addEventListener("pointerup", mt), window.addEventListener("pointercancel", mt), window.addEventListener("blur", mt)), Fe.current = _t, ke(!0);
  }, Qe = Math.max(0, Math.min(100, L)), it = V === "custom" && hs.some((m) => Math.abs(m - te) < 1e-4), Ve = V === "fit" ? "fit" : String(te), v = {
    ...Se ? {
      width: `${Se.width}px`,
      height: `${Se.height}px`
    } : {},
    ...V === "custom" ? {
      transform: `translate3d(${Ge.x}px, ${Ge.y}px, 0) scale(${ze})`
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
                  disabled: V === "custom" && te <= La,
                  onClick: () => We(fs(ze, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Ve,
                  onChange: (m) => {
                    const Q = m.target.value;
                    Q === "fit" ? Je() : We(Number(Q));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    V === "custom" && !it && /* @__PURE__ */ e.jsxs("option", { value: String(te), children: [
                      Math.round(te * 100),
                      "%"
                    ] }),
                    hs.map((m) => /* @__PURE__ */ e.jsxs("option", { value: String(m), children: [
                      Math.round(m * 100),
                      "%"
                    ] }, m))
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
                  disabled: V === "custom" && te >= Ba,
                  onClick: () => We(fs(ze, "in")),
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
                  onClick: Je,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${T ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": T,
                onClick: k,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !w,
                onClick: $,
                children: w ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": K,
                title: K ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => D?.(),
                children: K ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: le,
              className: `aio-viewport-stage-box ${De ? "aio-viewport-pannable" : ""} ${S ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Pe,
                  className: `aio-viewport-frame aio-aspect-${J.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": V,
                  "data-preview-zoom-scale": ze.toFixed(2),
                  "data-preview-pan-x": String(Ge.x),
                  "data-preview-pan-y": String(Ge.y),
                  style: v,
                  onDragOver: (m) => {
                    !N && B && m.dataTransfer.types.includes("Files") && m.preventDefault();
                  },
                  onDrop: (m) => {
                    !N && B && m.dataTransfer.files.length && (m.preventDefault(), B(Array.from(m.dataTransfer.files)));
                  },
                  onPointerDown: bt,
                  onDoubleClick: (m) => {
                    m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]') || Je();
                  },
                  children: [
                    !N && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !B,
                            onClick: () => B?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: R, children: "AI 生成首镜" }),
                        E && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: E, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: a ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    N && !nt && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: pe?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: et,
                        width: Ct,
                        height: wt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-decoded-media": Be ? "true" : void 0,
                        "data-active-transition-preset": Te?.transition.presetId ?? "",
                        hidden: !nt,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: st,
                        width: Ct,
                        height: wt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ae?.templateId ?? "",
                        "data-motion-window-mode": Ae?.mode ?? "",
                        hidden: !N,
                        "aria-hidden": "true"
                      }
                    ),
                    N && Te && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Te.displayNameZh} ${Math.round(Te.progress * 100)}%` : `Transition · ${Te.displayNameEn} ${Math.round(Te.progress * 100)}%`
                      }
                    ),
                    N && !Te && _e && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${_e.titleZh}` : `Math Motion · ${_e.titleEn}`
                      }
                    ),
                    N && !Te && !_e && Ee && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Ee.titleZh}` : `3D · ${Ee.titleEn}`
                      }
                    ),
                    N && !Te && !_e && !Ee && $e && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${$e.titleZh}` : `Motion Canvas · ${$e.titleEn}`
                      }
                    ),
                    N && !Te && !_e && !Ee && !$e && Ae && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ae.nameZh}` : `Motion · ${Ae.nameEn}`
                      }
                    ),
                    N && at.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: at.map((m) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${m.id}`,
                            children: m.text
                          },
                          m.id
                        ))
                      }
                    ),
                    N && T && /* @__PURE__ */ e.jsxs(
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
                                  ref: Ce,
                                  width: Ct,
                                  height: wt,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !nt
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
                              onMouseDown: (m) => m.stopPropagation(),
                              onDoubleClick: (m) => m.stopPropagation(),
                              onPointerDown: ut,
                              onPointerMove: vt,
                              onPointerUp: yt,
                              onPointerCancel: yt,
                              onKeyDown: (m) => {
                                m.key === "ArrowLeft" ? (m.preventDefault(), q(Math.max(0, Qe - 5))) : m.key === "ArrowRight" && (m.preventDefault(), q(Math.min(100, Qe + 5)));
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
          N && T && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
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
                onChange: (m) => q(Number(m.target.value))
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
                onClick: ee,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !g,
                title: "重做 (Cmd+Shift+Z)",
                onClick: W,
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
                children: b ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ha(c) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((m) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${J === m ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${m}`,
              onClick: () => G(m),
              children: m
            },
            m
          )) })
        ] })
      ]
    }
  );
}
function ho({
  generationCard: t,
  locale: a,
  open: s,
  connectedMemberCount: n = 0,
  project: i,
  activeClip: r,
  activeGraph: u,
  luts: f,
  onToggleOpen: j,
  onUpdateColorGrade: p,
  onUpdateLut3d: c,
  onUpdateAudioMix: b,
  onSnapCutsToBeats: x,
  onApplyMotionTemplate: g,
  onSetClipTransition: w,
  onApplyCommercialMotion: T,
  onClearCommercialMotion: L,
  onApplyMotion3D: P,
  onClearMotion3D: K,
  onApplyProgrammaticMotion: D,
  onClearProgrammaticMotion: B,
  manimProbe: E = null,
  onApplyMathExplainer: R,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: ee
}) {
  const [W, $] = o.useState(
    is[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [k, q] = o.useState("in"), [J, G] = o.useState("circleopen"), [U, H] = o.useState(0.6), [V, X] = o.useState("kinetic_title"), [te, Y] = o.useState(
    Ca[0].defaultParams.title
  ), [oe, he] = o.useState(
    Ca[0].defaultParams.subtitle
  ), [S, ke] = o.useState(320), [M, ge] = o.useState("#38BDF8"), le = Ja[0], [Pe, et] = o.useState(le.id), [st, Ce] = o.useState(
    le.defaultScene.headline
  ), [Ye, ot] = o.useState(
    le.defaultScene.subtitle
  ), [Fe, Z] = o.useState(
    le.defaultScene.accentColor
  ), [de, je] = o.useState(
    le.defaultScene.cameraOrbitDeg
  ), [re, Se] = o.useState(
    le.defaultPostprocessing
  ), ze = Qa[0], [De, Ke] = o.useState(ze.id), [Le, Ge] = o.useState(
    ze.defaultParams.title
  ), [Je, We] = o.useState(
    ze.defaultParams.subtitle
  ), [tt, at] = o.useState(ze.defaultParams.bpm), [Te, Ue] = o.useState(
    ze.defaultParams.accentColor
  ), Re = Ga[0], [qe, pe] = o.useState(Re.id), [N, se] = o.useState(
    Re.defaultScene.title
  ), [ce, xe] = o.useState(
    Re.defaultScene.subtitle
  ), [Be, ue] = o.useState(
    Re.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [rt, Ne] = o.useState(
    Re.defaultScene.accentColor
  ), Nt = (v) => {
    pe(v);
    const m = fa(v);
    se(m.defaultScene.title), xe(m.defaultScene.subtitle), ue(
      m.defaultScene.equations[0] ?? m.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Ne(m.defaultScene.accentColor);
  }, lt = (v) => {
    et(v);
    const m = xa(v);
    Ce(m.defaultScene.headline), ot(m.defaultScene.subtitle), Z(m.defaultScene.accentColor), je(m.defaultScene.cameraOrbitDeg), Se(m.defaultPostprocessing);
  }, nt = (v) => {
    Ke(v);
    const m = _s(v);
    Ge(m.defaultParams.title), We(m.defaultParams.subtitle), at(m.defaultParams.bpm), Ue(m.defaultParams.accentColor);
  }, Ae = (v) => {
    X(v);
    const m = Ms(v);
    Y(m.defaultParams.title), he(m.defaultParams.subtitle), ke(m.defaultParams.kpiValue), ge(m.defaultParams.accentColor);
  }, Ee = u?.nodes.find((v) => v.kind === "color_grade"), _e = u?.nodes.find((v) => v.kind === "lut_3d"), $e = Ee && Ee.kind === "color_grade" ? Ee.params : dn, xt = va(f), ht = i.audioMixSpec, ut = ht && ht.targetLufs <= -15 ? -16 : -14, vt = ht?.ducking.enabled ?? !0, yt = ht?.ducking.attenuationDb ?? -8, bt = i.tracks.find((v) => v.kind === "subtitle"), Qe = bt?.clips[0] ?? null, it = Qe?.subtitleCues[0] ?? null, Ve = (v) => {
    !u || !Ee || Ee.kind !== "color_grade" || p(u.id, Ee.id, {
      ...$e,
      ...v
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
            onClick: j,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: a === "zh-CN" ? n > 0 ? `已绑定 ${n} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : n > 0 ? `${n} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              t,
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "曝光" : "Exposure",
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
                      onChange: (v) => Ve({ exposure: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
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
                      onChange: (v) => Ve({ contrast: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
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
                      onChange: (v) => Ve({ saturation: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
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
                      onChange: (v) => Ve({ temperature: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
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
                      onChange: (v) => {
                        const m = Number(v.target.value);
                        Ve({ lift: [m, m, m] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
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
                      onChange: (v) => {
                        const m = Number(v.target.value);
                        Ve({ gamma: [m, m, m] });
                      }
                    }
                  )
                ] }),
                _e && _e.kind === "lut_3d" && u && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: _e.params.lutId ?? "__none__",
                        onChange: (v) => c(
                          u.id,
                          _e.id,
                          v.target.value === "__none__" ? null : v.target.value,
                          _e.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          xt.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.title }, v.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(_e.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: _e.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (v) => c(
                          u.id,
                          _e.id,
                          _e.params.lutId,
                          Number(v.target.value)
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
                      className: `btn btn-secondary btn-compact ${ut === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => b(-14, vt, yt),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ut === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => b(-16, vt, yt),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: vt,
                      onChange: (v) => b(
                        ut,
                        v.target.checked,
                        yt
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    yt,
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
                            value: J,
                            onChange: (v) => G(
                              v.target.value
                            ),
                            children: cn.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.presetId, children: a === "zh-CN" ? `${v.displayNameZh} (${v.presetId})` : v.displayNameEn }, v.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          U.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: U,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (v) => H(Number(v.target.value))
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
                            disabled: !r,
                            onClick: () => {
                              r && w?.(r.id, k, {
                                id: `tr_${r.id}_${k}`,
                                presetId: J,
                                durationSec: U,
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
                            disabled: !r || !(k === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && w?.(r.id, k, null);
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
                          children: Ca.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${V === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${v.id}`,
                              onClick: () => Ae(v.id),
                              children: a === "zh-CN" ? v.nameZh : v.nameEn
                            },
                            v.id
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
                            value: te,
                            onChange: (v) => Y(v.target.value)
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
                            value: oe,
                            onChange: (v) => he(v.target.value)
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
                              onChange: (v) => ke(Math.max(0, Number(v.target.value) || 0))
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
                              value: M,
                              onChange: (v) => ge(v.target.value)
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
                            disabled: !r,
                            onClick: () => {
                              r && T?.(r.id, V, {
                                title: te.trim() || "ORCA VIDEO STUDIO",
                                subtitle: oe,
                                kpiValue: S,
                                accentColor: M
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
                            disabled: !r || !r.metadata?.commercialMotion,
                            onClick: () => {
                              r && L?.(r.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ja.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Pe === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${v.id}`,
                              onClick: () => lt(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: st,
                                onChange: (v) => Ce(v.target.value)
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
                                  value: Ye,
                                  onChange: (v) => ot(v.target.value)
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
                                  value: Fe,
                                  onChange: (v) => Z(v.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              de,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: de,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (v) => je(Number(v.target.value))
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
                                  checked: re.bloom.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    bloom: { ...m.bloom, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                re.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            re.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: re.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  bloom: { ...m.bloom, intensity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: re.glitch.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    glitch: { ...m.glitch, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(re.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            re.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: re.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  glitch: { ...m.glitch, intensity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: re.noise.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    noise: { ...m.noise, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(re.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            re.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: re.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  noise: { ...m.noise, opacity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: re.depthOfField.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    depthOfField: {
                                      ...m.depthOfField,
                                      enabled: v.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                re.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            re.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: re.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  depthOfField: {
                                    ...m.depthOfField,
                                    bokehScale: Number(v.target.value)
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
                                  checked: re.vignette.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    vignette: { ...m.vignette, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(re.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            re.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: re.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  vignette: { ...m.vignette, darkness: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: re.godRays.enabled,
                                  onChange: (v) => Se((m) => ({
                                    ...m,
                                    godRays: { ...m.godRays, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                re.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            re.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: re.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (v) => Se((m) => ({
                                  ...m,
                                  godRays: { ...m.godRays, exposure: Number(v.target.value) }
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const v = xa(Pe);
                                  P?.(r.id, {
                                    ...v.defaultScene,
                                    presetId: Pe,
                                    headline: st.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ye,
                                    accentColor: Fe,
                                    cameraOrbitDeg: de,
                                    postprocessing: re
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
                                disabled: !r || !r.motion3D,
                                onClick: () => {
                                  r && K?.(r.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Qa.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${De === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${v.id}`,
                              onClick: () => nt(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: Le,
                                onChange: (v) => Ge(v.target.value)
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
                                  value: tt,
                                  onChange: (v) => at(Math.max(40, Math.min(240, Number(v.target.value) || 120)))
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
                                  value: Te,
                                  onChange: (v) => Ue(v.target.value)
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
                                disabled: !r,
                                onClick: () => {
                                  r && D?.(r.id, De, {
                                    title: Le.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: Je,
                                    bpm: tt,
                                    accentColor: Te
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
                                disabled: !r || !r.metadata?.programmaticMotion,
                                onClick: () => {
                                  r && B?.(r.id);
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
                              className: `aio-manim-readiness-badge ${E?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": E?.healthy ? "true" : "false",
                              title: E?.healthy ? `Manim ${E.version ?? ""} (${E.binaryPath ?? "manim"})` : E?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: E?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: Ga.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${qe === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${v.id}`,
                              onClick: () => Nt(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: N,
                                onChange: (v) => se(v.target.value)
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
                                  value: Be,
                                  onChange: (v) => ue(v.target.value)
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
                                  value: rt,
                                  onChange: (v) => Ne(v.target.value)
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const v = fa(qe), m = Be.trim(), Q = m ? [m, ...v.defaultScene.equations.slice(1)] : [...v.defaultScene.equations];
                                  R?.(r.id, {
                                    ...v.defaultScene,
                                    templateId: qe,
                                    title: N.trim() || v.defaultScene.title,
                                    subtitle: ce,
                                    equations: Q,
                                    accentColor: rt,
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
                                disabled: !r || !r.mathExplainer,
                                onClick: () => {
                                  r && A?.(r.id);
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
                          value: W,
                          onChange: (v) => $(v.target.value),
                          children: is.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.name }, v.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !r,
                          onClick: () => {
                            r && g(r.id, W);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    bt && Qe && it && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: it.text,
                          onChange: (v) => ee(bt.id, Qe.id, {
                            ...it,
                            text: v.target.value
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
const Fi = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function bo({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: i,
  discoveredBots: r,
  boundProjectPath: u,
  probing: f,
  onClose: j,
  onRecheckHost: p,
  onOpenOrcaApp: c,
  onImportTeam: b,
  onBindAndWatchProject: x,
  onCopyText: g
}) {
  const [w, T] = o.useState(null), [L, P] = o.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const K = n?.status ?? "not_installed", D = n?.installPluginCommand ?? un, B = u ?? i?.boundProjectPath ?? null, E = i?.liveSyncPhase ?? (B ? "watching" : "unbound"), R = r.filter((k) => k.origin === "orca_real_bot"), A = R.filter((k) => k.signals.explicitProjectBinding || k.linkState === "linked_ready"), ee = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void c().then(T),
      children: "在 Orca 中打开"
    }
  ), W = async () => {
    const k = await g(D);
    T(
      k ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${D}`
    );
  }, $ = async () => {
    let k = B;
    if (k || (k = await x()), !k) return;
    const q = k, J = mn({
      projectFilePath: q,
      projectName: s,
      userIntentZh: L.trim() || "请四位 Bot 协同优化当前视频工程"
    }), G = await g(J);
    T(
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
      "data-orca-readiness": K,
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
        K === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: D }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void W(),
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
              disabled: f,
              onClick: p,
              children: f ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        K === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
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
                disabled: f,
                onClick: p,
                children: f ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        K === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: D }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void W(),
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
              disabled: f,
              onClick: p,
              children: f ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        K === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: A.length > 0 ? Fi[E] ?? E : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${R.length} 位本机/远端真实 Bot` }),
          A.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: A.map((k) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: k.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: k.isRemoteHost ? `远端 · ${k.hostLabel ?? k.server?.name ?? k.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: k.paused ? "暂停" : k.linkState === "linked_ready" && n?.runtimeReachable ? "在线" : "待命" })
          ] }, k.botId)) }),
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
                onChange: (k) => P(k.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            ee,
            A.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: b, children: "导入 Orca 团队" }),
            !B && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  x().then((k) => {
                    k && T(`已绑定并开启 Live Sync：${k}`);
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
                onClick: () => void $(),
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
const Di = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Hs = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ri(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", n = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), i = n.toUpperCase(), r = n.toLowerCase();
  if (i.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (i.includes("UNTRUSTED_REPO_PATH") || i.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (i.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (i.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (i.includes("AUTH_REQUIRED") || r.includes("not logged into any github hosts") || r.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (i.includes("REMOTE_CONFLICT") || r.includes("non-fast-forward") || r.includes("fetch first") || r.includes("updates were rejected") || r.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (i.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (i.includes("INVALID_BRANCH_NAME"))
    return r.includes("directly from") || r.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (i.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (i.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (i.includes("ETIMEDOUT") || i.includes("ECONNREFUSED") || r.includes("timed out") || r.includes("timeout") || r.includes("could not resolve host") || r.includes("failed to connect") || r.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (i.includes("GH_COMMAND_FAILED") || i.includes("GIT_COMMAND_FAILED"))
    return r.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const u = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !u || Hs.test(u) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : u;
}
function na(t, a) {
  const s = a.repoSlug.trim(), n = a.commitMessage.trim(), i = a.branchName.trim();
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
        branchName: i || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: n || "剪辑方案评审 PR"
      };
  }
}
function fo({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: i,
  statusMessage: r,
  onClose: u,
  onBindProject: f,
  onRunAction: j
}) {
  const [p, c] = o.useState(s?.repoFullName ?? ""), [b, x] = o.useState("variant/warm-cut"), [g, w] = o.useState("保存当前剪辑版本"), T = o.useRef(s?.repoFullName);
  if (o.useEffect(() => {
    const E = s?.repoFullName;
    E && E !== T.current && (T.current = E, c((R) => R.trim().length === 0 ? E : R));
  }, [s?.repoFullName]), !t) return null;
  const L = s?.status ?? "not_connected", P = s?.pendingChangeSummary ?? [], K = {
    repoSlug: p,
    commitMessage: g,
    branchName: b
  }, D = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, B = r ? Hs.test(r) ? Ri(r) : r.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": L,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Di[L] ?? L })
          ] }),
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
        L === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                f && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: i,
                    onClick: () => void f(),
                    children: i ? "正在打开保存框…" : "保存独立工程目录"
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
          D && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: D })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: s?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              P.length,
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
                value: p,
                onChange: (E) => c(E.target.value)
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
                onChange: (E) => w(E.target.value)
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
                value: b,
                onChange: (E) => x(E.target.value)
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
              onClick: () => j(
                "init_backup",
                na("init_backup", K)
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
              onClick: () => j(
                "connect_repo",
                na("connect_repo", K)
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
              onClick: () => j(
                "commit_version",
                na("commit_version", K)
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
              onClick: () => j(
                "create_variant_branch",
                na("create_variant_branch", K)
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
              onClick: () => j(
                "open_review_pr",
                na("open_review_pr", K)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        B && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: B
          }
        )
      ]
    }
  );
}
function xo({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: i,
  diagnostics: r,
  statusNote: u,
  onClose: f,
  onOpenProjectFile: j,
  onNewProject: p,
  onSaveProjectFile: c,
  onOpenModelSettings: b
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
              onClick: f,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: p,
              children: "新建工程"
            }
          ),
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
          b && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                f(), b();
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
              s
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: n ? "正常" : "需要修复" })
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
        u && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: u })
      ]
    }
  ) : null;
}
const Ai = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], Ta = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function vo({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: r,
  captureOverlayAssets: u,
  provider: f,
  onClose: j,
  onPlanExport: p,
  hostAdapter: c
}) {
  const [b, x] = o.useState(s), [g, w] = o.useState(!0), [T, L] = o.useState(!0), [P, K] = o.useState(
    "relative"
  ), [D, B] = o.useState("h264_videotoolbox"), [E, R] = o.useState(!1), [A, ee] = o.useState("mp4"), [W, $] = o.useState(null), [k, q] = o.useState(!1), [J, G] = o.useState(!1), [U, H] = o.useState(""), [V, X] = o.useState(), te = o.useRef(), Y = b === "local-render", oe = !!c?.runLocalFfmpegExport, he = Y ? c?.runLocalFfmpegExport : void 0, S = D === "prores_ks" ? "mov" : A, ke = o.useMemo(() => ({
    videoCodec: D,
    container: S,
    audioCodec: D === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${S}`
  }), [S, t.revision, D]), M = D === "prores_ks" && E, ge = o.useMemo(
    () => pa(t, b, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: T, mediaPathMode: P },
      localRender: ke,
      alphaMode: M ? "straight" : "none",
      outputDir: i,
      overlayAssets: r,
      provider: f
    }),
    [
      t,
      b,
      g,
      T,
      P,
      ke,
      M,
      i,
      r,
      f
    ]
  ), [le, Pe] = o.useState(
    null
  ), [et, st] = o.useState(!1);
  o.useEffect(() => {
    if (!a || he || b !== "local-render" || !u || r) {
      Pe(null), st(!1);
      return;
    }
    let Z = !1;
    const de = typeof AbortController < "u" ? new AbortController() : null;
    return Pe(null), st(!0), An(t, b, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: T, mediaPathMode: P },
      localRender: ke,
      alphaMode: M ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: u,
      ...de ? { signal: de.signal } : {},
      provider: f
    }).then((je) => {
      Z || de?.signal.aborted || Pe(je);
    }).catch(() => {
      Z || de?.signal.aborted || Pe(null);
    }).finally(() => {
      Z || de?.signal.aborted || st(!1);
    }), () => {
      Z = !0, de?.abort();
    };
  }, [
    a,
    t,
    b,
    g,
    T,
    P,
    ke,
    he,
    M,
    i,
    r,
    u,
    f
  ]);
  const Ce = le ?? ge;
  o.useEffect(() => c?.onLocalFfmpegExportProgress?.(({ jobId: Z, percent: de }) => {
    te.current?.id === Z && Number.isFinite(de) && $((je) => je === null ? null : Math.max(je, Math.min(de, 100)));
  }), [c]);
  const Ye = async () => {
    if (!(!p || J)) {
      G(!0), H("");
      try {
        Y ? (await p(b, {
          localRender: ke,
          alphaMode: M ? "straight" : "none",
          outputDir: i,
          overlayAssets: r
        }), H("已生成离线导出方案。")) : await p(b);
      } catch {
        H("无法保存导出方案，请重试。");
      } finally {
        G(!1);
      }
    }
  }, ot = () => {
    te.current && (q(!0), te.current.abort.abort(), c?.cancelLocalFfmpegExport?.(te.current.id).catch(() => {
    }));
  }, Fe = async () => {
    if (!he || te.current) return;
    const Z = crypto.randomUUID(), de = new AbortController();
    te.current = { id: Z, abort: de }, $(0), X(void 0);
    try {
      const je = {
        ...ke,
        container: S,
        videoCodec: D,
        outputFileName: ke.outputFileName,
        audioCodec: ke.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, re = r ?? await u?.(t, je, { outputDir: i, signal: de.signal });
      de.signal.throwIfAborted(), X(await he({
        jobId: Z,
        project: t,
        spec: je,
        overlayAssets: re,
        alphaMode: M ? "straight" : "none"
      }));
    } catch (je) {
      X(de.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: je instanceof Error ? je.message : "导出失败。" });
    } finally {
      te.current = void 0, $(null), q(!1);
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
                      n.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    et && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${Ce.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: Ce.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    j && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: j,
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
                children: Dn.map((Z) => {
                  const de = Z.format === b;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": de,
                      className: `btn ${de ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        x(Z.format), H("");
                      },
                      disabled: W !== null || J,
                      children: Z.format === "local-render" ? "MP4 / MOV" : Z.label
                    },
                    Z.format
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
                  b === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: g,
                        onChange: (Z) => w(Z.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  b === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          onChange: (Z) => L(Z.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Ta,
                          value: P,
                          onChange: (Z) => K(
                            Z.target.value === "absolute" ? "absolute" : "relative"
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
                  Y && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Ta,
                          value: S,
                          disabled: D === "prores_ks" || W !== null,
                          onChange: (Z) => ee(Z.target.value === "mov" ? "mov" : "mp4"),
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
                          style: Ta,
                          value: D,
                          disabled: W !== null,
                          onChange: (Z) => B(
                            Z.target.value
                          ),
                          children: Ai.map((Z) => /* @__PURE__ */ e.jsx("option", { value: Z.value, children: Z.label }, Z.value))
                        }
                      )
                    ] }),
                    D === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: E,
                          disabled: W !== null,
                          onChange: (Z) => R(Z.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !Y && Ce.metrics.map((Z) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                Z.label,
                ": ",
                Z.value
              ] }, Z.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                Ce.fileName
              ] })
            ] }),
            (Y ? !oe : Ce.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: Y ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : Ce.warnings.map((Z, de) => /* @__PURE__ */ e.jsx("div", { children: Z }, de))
              }
            ),
            Ce.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: Y ? "导出参数无效，请检查项目和所选格式。" : Ce.validationIssues.map((Z, de) => /* @__PURE__ */ e.jsx("div", { children: Z }, de))
              }
            ),
            !Y && /* @__PURE__ */ e.jsx(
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
                children: Ce.content
              }
            ),
            he && W !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: W, max: 100 }),
              " ",
              W,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: k, onClick: ot, children: k ? "正在取消…" : "取消导出" })
            ] }),
            he && V && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: V.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: V.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (V.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                V.durationSeconds.toFixed(2),
                " 秒 · ",
                V.width,
                " × ",
                V.height
              ] }),
              c?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                c?.revealExportedFile?.(V.outputPath).catch((Z) => {
                  X({ ok: !1, code: "REVEAL_FAILED", message: Z instanceof Error ? Z.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : V.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: U ? /* @__PURE__ */ e.jsx("span", { role: "status", children: U }) : Y ? oe ? "桌面端视频导出" : "离线导出方案" : `${Ce.title} (${Ce.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: he ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Ce.validationValid || W !== null,
                      onClick: () => void Fe(),
                      children: [
                        "导出 ",
                        S.toUpperCase()
                      ]
                    }
                  ) : p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !Ce.validationValid || J || et,
                      onClick: () => void Ye(),
                      children: Y ? "生成离线导出方案" : `生成 ${b.toUpperCase()} 导出方案`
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
}, gs = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Ws(t, a) {
  const s = a && Object.hasOwn(gs, a) ? gs[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const Oi = [void 0, "video", "image", "audio", "3d"], ua = { limit: 5, includePricing: !0 }, Pi = Object.entries(pn).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function Us({ endpointId: t }) {
  const a = Oa(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Pi }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        hn,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function zi(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((r) => r !== s),
      customFalEndpoints: t.customFalEndpoints.filter((r) => r.modelId !== s)
    };
  const n = Cs.some((r) => r.modelId === s) || t.customFalEndpoints.some((r) => r.modelId === s), i = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: bn(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function Li({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, i] = o.useState(""), [r, u] = o.useState(ua), [f, j] = o.useState(() => ({
    result: ja(ua),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: p } = f, [c, b] = o.useState(!1);
  return o.useEffect(() => {
    let x = !0;
    const g = t ?? ja;
    return b(!0), Promise.resolve().then(() => g(r)).catch(() => ja(r)).then((w) => {
      x && (j((T) => {
        const L = !!r.cursor && T.result.source === w.source, P = new Set(L ? T.visitedCursors : []);
        r.cursor && P.add(r.cursor);
        const K = new Map(L ? T.result.models.map((B) => [B.endpointId, B]) : []);
        for (const B of w.models.slice(0, r.limit ?? 10)) K.set(B.endpointId, B);
        const D = w.hasMore && w.nextCursor && !P.has(w.nextCursor) ? w.nextCursor : null;
        return {
          result: { ...w, models: [...K.values()], nextCursor: D, hasMore: D !== null },
          visitedCursors: P
        };
      }), b(!1));
    }), () => {
      x = !1;
    };
  }, [r, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (x) => {
      x.preventDefault(), u({ ...ua, q: n.trim(), modality: r.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Oi.map((x) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${r.modality === x ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": r.modality === x,
          onClick: () => u({ ...ua, q: n.trim(), modality: x }),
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
          value: n,
          onChange: (x) => i(x.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: c ? "正在搜索…" : p.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      p.models.map((x) => {
        const g = a.enabledModelIds.includes(x.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${x.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: x.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: x.endpointId, children: x.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Aa[x.modality] }),
            x.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: x.licenseType }),
            !Oa(x.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ws(x.unitPriceUsd, x.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(Us, { endpointId: x.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(zi(a, x)),
              children: g ? "移出" : "加入并启用"
            }
          )
        ] }) }, x.endpointId);
      }),
      !c && p.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    p.hasMore && p.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: c,
        onClick: () => u({ ...r, cursor: p.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Bi(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Hi({ probe: t, copyText: a }) {
  const [s, n] = o.useState(0), [i, r] = o.useState(), [u, f] = o.useState();
  o.useEffect(() => {
    if (!t) return;
    let p = !0;
    return r(void 0), Promise.resolve().then(() => t()).then(
      (c) => {
        p && r(c.engines);
      },
      () => {
        p && r(null);
      }
    ), () => {
      p = !1;
    };
  }, [t, s]), o.useEffect(() => {
    if (!u) return;
    const p = setTimeout(() => f(void 0), 2e3);
    return () => clearTimeout(p);
  }, [u]);
  const j = async (p) => {
    let c = !1;
    try {
      a ? c = await a(p) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(p), c = !0);
    } catch {
    }
    f({ copied: c });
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
          onClick: () => n((p) => p + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !t && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    t && i === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    fn.map((p) => {
      const c = t ? i?.find(({ engineId: b }) => b === p.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: p.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${c?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: c ? Bi(c) : i === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: p.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: p.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${p.engineId}`,
              "aria-label": `复制 ${p.displayName} 安装命令`,
              onClick: () => void j(p.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, p.engineId);
    }),
    !i?.some(({ ready: p }) => p) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: xn }),
    u && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${u.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: u.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Wi = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Ea = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, $a = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Ui(t) {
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
function go({
  open: t,
  locale: a,
  modelPoolConfig: s = Ss,
  budgetGuard: n = ks,
  costLedger: i = [],
  cycleSpentUsd: r,
  currentRunSpentUsd: u = 0,
  initialVaultRecords: f,
  initialEncryptionAvailable: j = !1,
  onClose: p,
  onUpdateModelPool: c,
  onUpdateBudgetGuard: b,
  onListVaultSecrets: x,
  onSearchFalModels: g,
  onProbeExternalCodeVideoEngines: w,
  onCopyText: T,
  onUpsertVaultSecret: L,
  onDeleteVaultSecret: P,
  onVerifyVaultSecret: K
}) {
  const [D, B] = o.useState("fal"), [E, R] = o.useState(f ?? []), [A, ee] = o.useState(
    j
  ), [W, $] = o.useState(""), [k, q] = o.useState(!1), [J, G] = o.useState(null), U = !!(x && L), H = U && A, [V, X] = o.useState(!1), [te, Y] = o.useState(""), [oe, he] = o.useState(""), [S, ke] = o.useState(
    "video"
  ), [M, ge] = o.useState("0.28"), [le, Pe] = o.useState(
    null
  ), [et, st] = o.useState(
    n.runCostCapUsd.toFixed(2)
  ), [Ce, Ye] = o.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [ot, Fe] = o.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Z, de] = o.useState(
    n.cyclePeriod
  ), [je, re] = o.useState(null);
  o.useEffect(() => {
    st(n.runCostCapUsd.toFixed(2)), Ye(n.projectCostCapUsd.toFixed(2)), Fe(n.cycleCostCapUsd.toFixed(2)), de(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), o.useEffect(() => {
    if (!t || !x) return;
    let N = !0;
    return x().then((se) => {
      N && (ee(se.encryptionAvailable), R(se.records));
    }).catch(() => {
    }), () => {
      N = !1;
    };
  }, [t, x]);
  const Se = o.useMemo(
    () => ws(
      s.customFalEndpoints,
      Cs
    ),
    [s.customFalEndpoints]
  ), ze = o.useMemo(
    () => js(i),
    [i]
  ), De = Math.max(r ?? 0, ze), Ke = o.useMemo(
    () => vn({
      budgetGuard: n,
      runSpentUsd: u,
      projectSpentUsd: ze,
      cycleSpentUsd: De
    }),
    [n, u, ze, De]
  );
  if (!t) return null;
  const Le = E.find((N) => N.providerId === D) ?? null, Ge = async () => {
    if (!x) return;
    const N = await x();
    ee(N.encryptionAvailable), R(N.records);
  }, Je = async () => {
    if (!H || !L) return;
    const N = W.trim();
    if (!N) {
      G("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    q(!0), G(null);
    try {
      const se = await L({
        providerId: D,
        rawApiKey: N
      });
      $(""), G(se.messageZh), se.ok && se.record ? R((ce) => [
        ...ce.filter((xe) => xe.providerId !== se.record.providerId),
        se.record
      ]) : await Ge();
    } finally {
      q(!1);
    }
  }, We = async () => {
    if (!K) {
      G("当前预览环境未连接连通性测试通道。");
      return;
    }
    q(!0), G(null);
    try {
      const N = await K(D);
      G(N.messageZh), N.record ? R((se) => [
        ...se.filter((ce) => ce.providerId !== N.record.providerId),
        N.record
      ]) : await Ge();
    } finally {
      q(!1);
    }
  }, tt = async () => {
    if (P) {
      q(!0), G(null);
      try {
        await P(D), R(
          (N) => N.filter((se) => se.providerId !== D)
        ), $(""), G(`已清除 ${D} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        q(!1);
      }
    }
  }, at = (N) => {
    const ce = s.enabledModelIds.includes(N) ? s.enabledModelIds.filter((xe) => xe !== N) : [...s.enabledModelIds, N];
    c({ enabledModelIds: ce });
  }, Te = () => {
    Pe(null);
    const N = te.trim().toLowerCase();
    if (!gn(N)) {
      Pe(
        `端点 ID 格式需为 ${$a}。`
      );
      return;
    }
    const se = Number(M);
    if (!Number.isFinite(se) || se < 0 || se > 100) {
      Pe("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const ce = Nn.parse({
      modelId: N,
      displayName: oe.trim() || `自定义 · ${N}`,
      modality: S,
      isCustomEndpoint: !0,
      supportsImageToVideo: S === "video",
      estimatedUnitCostUsd: se,
      typicalLatencySec: S === "video" ? 30 : 6,
      strengthTags: S === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), xe = [
      ...s.customFalEndpoints.filter(
        (ue) => ue.modelId !== ce.modelId
      ),
      ce
    ], Be = s.enabledModelIds.includes(ce.modelId) ? s.enabledModelIds : [...s.enabledModelIds, ce.modelId];
    c({
      customFalEndpoints: xe,
      enabledModelIds: Be
    }), Y(""), he(""), X(!1);
  }, Ue = (N) => {
    c(N === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : N === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Re = () => {
    const N = Number(et), se = Number(Ce), ce = Number(ot), xe = yn.safeParse({
      ...n,
      runCostCapUsd: N,
      projectCostCapUsd: se,
      cycleCostCapUsd: ce,
      cyclePeriod: Z,
      autoFallbackToAskOnCap: !0
    });
    if (!xe.success) {
      re({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    b(xe.data), re({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${xe.data.runCostCapUsd.toFixed(2)} / 工程 $${xe.data.projectCostCapUsd.toFixed(2)} / ${Ea[xe.data.cyclePeriod]} $${xe.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, qe = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", pe = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ke.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ke.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Ea[Ke.cyclePeriod]}）`,
      usage: Ke.cycle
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
              onClick: p,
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
                      className: `ovs-vault-hw-badge ${H ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: U ? A ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                U && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Wi.map((N) => {
                    const se = E.find((ce) => ce.providerId === N.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": D === N.id,
                        "data-testid": `vault-provider-tab-${N.id}`,
                        className: `ovs-provider-tab ${D === N.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          B(N.id), $(""), G(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: N.labelZh }),
                          se && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      N.id
                    );
                  }) }),
                  Le ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${Le.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: Le.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Le.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const N = Ui(
                            Le.verifyStatus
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
                    D,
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
                        placeholder: D === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${D} API Key（硬件加密，永不写入工程文件）`,
                        value: W,
                        disabled: !H || k,
                        onChange: (N) => $(N.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !H || k,
                        onClick: () => void Je(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !K || k,
                        onClick: () => void We(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !P || k || !Le,
                        onClick: () => void tt(),
                        children: "清除"
                      }
                    )
                  ] }),
                  J && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: J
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
                        onChange: (N) => c({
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
                          className: `ovs-mode-pill ${qe === N.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ue(N.id),
                          children: N.label
                        },
                        N.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Se.map((N) => {
                  const se = Oa(N.modelId), ce = s.enabledModelIds.includes(
                    N.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${ce ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${N.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ce,
                            onChange: () => at(N.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: N.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              Aa[N.modality],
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
                            !se && /* @__PURE__ */ e.jsxs("span", { children: [
                              Ws(
                                N.unitPriceUsd ?? N.estimatedUnitCostUsd ?? void 0,
                                N.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              N.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(Us, { endpointId: N.modelId })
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
                      "aria-label": `添加自定义模型：${$a}`,
                      onClick: () => {
                        X((N) => !N), Pe(null);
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
                V && /* @__PURE__ */ e.jsxs(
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
                          placeholder: $a,
                          value: te,
                          onChange: (N) => Y(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: oe,
                          onChange: (N) => he(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: S,
                          onChange: (N) => ke(N.target.value),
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
                          value: M,
                          onChange: (N) => ge(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Te,
                          children: "确认添加"
                        }
                      ),
                      le && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: le })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Li,
            {
              search: g,
              modelPool: s,
              updateModelPool: c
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
                          className: `ovs-mode-pill ${Z === N ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => de(N),
                          children: Ea[N]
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
                        value: et,
                        onChange: (N) => st(N.target.value)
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
                        value: Ce,
                        onChange: (N) => Ye(N.target.value)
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
                        value: ot,
                        onChange: (N) => Fe(N.target.value)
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
                je && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: je.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: je.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: pe.map(({ key: N, labelZh: se, usage: ce }) => {
                  const xe = Math.min(100, Math.round(ce.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${N}`,
                      "data-tone": ce.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: se }),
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
                            style: { width: `${xe}%` }
                          }
                        ) })
                      ]
                    },
                    N
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(Hi, { probe: w, copyText: T })
        ] })
      ] })
    }
  );
}
function No({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: i,
  refreshing: r = !1,
  statusMessage: u = null,
  statusTone: f = "info",
  handoffPromptText: j = null,
  autoExpandPrompt: p = !1,
  onClose: c,
  onRefresh: b,
  onAuthorizeBot: x,
  onSetDefaultLead: g,
  onProposeNewBot: w,
  onCopyPrompt: T
}) {
  const [L, P] = o.useState(!1), [K, D] = o.useState(!1), [B, E] = o.useState(p), [R, A] = o.useState(p);
  p && !R ? (A(!0), E(!0)) : !p && R && A(!1);
  const [ee, W] = o.useState("idle"), [$, k] = o.useState("VideoDirectorBot"), [q, J] = o.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (o.useEffect(() => {
    W("idle");
  }, [j]), !t) return null;
  const G = Array.isArray(s) ? s : [], U = G.filter((S) => S.origin === "orca_real_bot"), H = U.filter(
    (S) => S.linkState === "linked_ready" || S.linkState === "needs_mcp_setup"
  ), V = U.filter(
    (S) => S.linkState === "capable_unbound"
  ), X = U.filter(
    (S) => S.linkState === "unrelated_hidden"
  ), te = G.filter(
    (S) => S.origin === "builtin_local_perspective"
  ), Y = (S) => {
    S.preventDefault();
    const ke = $.trim(), M = q.trim();
    !ke || !M || (W("idle"), w(ke, M));
  }, oe = async () => {
    if (!j || !T) return;
    let S = !1;
    try {
      S = !!await T(j);
    } catch {
      S = !1;
    }
    S ? W("copied") : (W("failed"), E(!0));
  }, he = (S) => {
    const ke = S.hostLabel ?? (S.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${S.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${S.botId}`,
        children: ke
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
                disabled: r,
                onClick: b,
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
                onClick: c,
                children: "×"
              }
            )
          ] })
        ] }),
        u && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": f,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: u }),
              j && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": B,
                    onClick: () => E((S) => !S),
                    children: B ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                B && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: j
                    }
                  ),
                  T && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: ee === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": ee,
                      onClick: () => {
                        oe();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: H.length })
                ] }),
                H.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: te.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: H.map((S) => {
                  const ke = S.botId === n, M = S.linkState === "linked_ready" && !S.paused;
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
                              className: `aio-status-dot ${M ? "dot-ok" : S.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                              he(S),
                              ke && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              S.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          S.linkState === "linked_ready" && !ke && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${S.botId}`,
                              onClick: () => g(S.botId),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: V.length })
                ] }),
                V.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: V.map((S) => /* @__PURE__ */ e.jsxs(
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
                            he(S),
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
                    "aria-expanded": L,
                    onClick: () => P((S) => !S),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        X.length,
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
                    children: X.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : X.map((S) => /* @__PURE__ */ e.jsxs(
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
                                he(S),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: K ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: Y,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: $,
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
                    onChange: (S) => J(S.target.value)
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
                    onClick: () => D(!1),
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
            onClick: () => D(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const Vi = Object.freeze([]), Ns = Object.freeze({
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
function Zi(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function Ki(t) {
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
function Ot(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const n = new Set(a), i = t.filter((r) => n.has(r.botId));
  return i.find((r) => r.hasVideoStudioMcp)?.botId ?? i[0]?.botId ?? a[0] ?? "";
}
function ma(t) {
  return t.filter((a) => !a.isRemoteHost && Zi(a)).map((a) => a.botId);
}
function yo({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: i,
  discoveredBots: r = Vi,
  loadingGroups: u = !1,
  busy: f = !1,
  provisioningResult: j = null,
  statusMessage: p = null,
  statusTone: c = "info",
  errorMessage: b = null,
  autoExpandPrompt: x = !1,
  onClose: g,
  onRefreshGroups: w,
  onImportGroup: T,
  onProvisionTemplate: L,
  onRefreshTemplateStatus: P,
  onCopyGuidedSetup: K
}) {
  const D = o.useMemo(
    () => i.filter((h) => h.groupKind !== "custom_bots"),
    [i]
  ), B = o.useMemo(() => {
    const h = /* @__PURE__ */ new Map();
    for (const y of r)
      y.origin === "orca_real_bot" && !h.has(y.botId) && h.set(y.botId, Ki(y));
    for (const y of i)
      for (const O of y.members)
        h.has(O.botId) || h.set(O.botId, O);
    return Array.from(h.values());
  }, [r, i]), E = D.length > 0, R = D.find((h) => h.isVideoStudioCapable !== !1) ?? D[0] ?? null, [A, ee] = o.useState(a), [W, $] = o.useState(
    () => E ? "orca-group" : "custom-bots"
  ), [k, q] = o.useState(!1), [J, G] = o.useState("all"), [U, H] = o.useState(
    () => R?.groupId ?? ""
  ), [V, X] = o.useState(
    () => E && R ? R.members.map((h) => h.botId) : ma(B)
  ), [te, Y] = o.useState(() => {
    const h = E && R ? R.members.map((O) => O.botId) : ma(B), y = E && R ? R.members : B;
    return Ot(y, h, "");
  }), [oe, he] = o.useState(!1), [S, ke] = o.useState(""), [M, ge] = o.useState("ai-ad-4bot-crew"), le = o.useMemo(
    () => da.find(
      (h) => h.templateId === M
    ) ?? da[0],
    [M]
  ), [Pe, et] = o.useState(
    le.defaultGroupName
  ), [st, Ce] = o.useState(""), [Ye, ot] = o.useState(
    () => le.members.map((h) => h.roleKey)
  ), [Fe, Z] = o.useState(
    () => Object.fromEntries(
      le.members.map((h) => [h.roleKey, h.defaultName])
    )
  ), [de, je] = o.useState(
    () => le.members.find((h) => h.isDefaultLead)?.roleKey ?? le.members[0].roleKey
  ), [re, Se] = o.useState(!1), [ze, De] = o.useState(x), [Ke, Le] = o.useState(x);
  x && !Ke ? (Le(!0), De(!0)) : !x && Ke && Le(!1);
  const [Ge, Je] = o.useState(
    "idle"
  );
  o.useEffect(() => {
    t && (ee(a), q(!1));
  }, [t, a]);
  const We = o.useMemo(() => {
    const h = D.map((O) => `${O.groupId}:${O.members.map((ye) => ye.botId).join(",")}`).join("|"), y = B.map((O) => O.botId).join(",");
    return `${h}::${y}`;
  }, [D, B]);
  o.useEffect(() => {
    if (!k) {
      const h = D.length > 0 ? "orca-group" : "custom-bots";
      if ($(h), h === "orca-group") {
        const y = D.find((O) => O.groupId === U) ?? D.find((O) => O.isVideoStudioCapable !== !1) ?? D[0];
        if (y) {
          H(y.groupId);
          const O = y.members.map((ye) => ye.botId);
          X(O), Y(
            (ye) => Ot(y.members, O, ye)
          );
        }
      } else {
        const y = ma(B);
        X(y), Y(
          (O) => Ot(B, y, O)
        );
      }
    }
  }, [We, k]);
  const tt = (h) => {
    const y = da.find(
      (O) => O.templateId === h
    );
    y && (ge(y.templateId), et(y.defaultGroupName), ot(y.members.map((O) => O.roleKey)), Z(
      Object.fromEntries(y.members.map((O) => [O.roleKey, O.defaultName]))
    ), je(
      y.members.find((O) => O.isDefaultLead)?.roleKey ?? y.members[0].roleKey
    ), Je("idle"));
  }, at = (h) => {
    ot((y) => {
      if (y.includes(h)) {
        if (y.length <= 1) return y;
        const O = y.filter((ye) => ye !== h);
        return de === h && O[0] && je(O[0]), O;
      }
      return [...y, h];
    });
  };
  if (!t) return null;
  const Te = D.filter(
    (h) => h.isVideoStudioCapable !== !1
  ), Ue = D.filter(
    (h) => h.isVideoStudioCapable === !1
  ), Re = S.trim().toLowerCase(), qe = Re ? Ue.map((h) => ({
    ...h,
    members: h.members.filter(
      (y) => y.displayName.toLowerCase().includes(Re) || y.specialtySummary.toLowerCase().includes(Re)
    )
  })).filter(
    (h) => h.name.toLowerCase().includes(Re) || h.members.length > 0
  ) : Ue, pe = Te.length > 0 ? oe ? [...Te, ...qe] : Te : oe ? qe : [], N = pe.find((h) => h.groupId === U) ?? pe[0] ?? null, se = (h) => {
    if (q(!0), $(h), h === "custom-bots") {
      const y = ma(B);
      X(y), Y(Ot(B, y, ""));
    } else if (N) {
      const y = N.members.map((O) => O.botId);
      X(y), Y(Ot(N.members, y, ""));
    }
  }, ce = (h) => {
    H(h.groupId);
    const y = h.members.map((O) => O.botId);
    X(y), Y(Ot(h.members, y, ""));
  }, xe = W === "orca-group" ? N?.members ?? [] : B, Be = W === "custom-bots" && J === "local" ? B.filter((h) => !h.isRemoteHost) : xe, ue = new Set(V), rt = xe.filter(
    (h) => ue.has(h.botId)
  ), Ne = rt.length, Nt = xe.length, lt = xe.some((h) => !h.isRemoteHost), nt = xe.some((h) => h.isRemoteHost === !0), Ae = lt && nt, Ee = (h) => {
    X((y) => {
      const O = y.includes(h), ye = O ? y.filter((dt) => dt !== h) : [...y, h];
      return O && te === h ? Y(Ot(xe, ye, "")) : !O && !te && Y(h), ye;
    });
  }, _e = (h) => {
    X((y) => y.includes(h) ? y : [...y, h]), Y(h);
  }, $e = () => {
    const h = Be.map((y) => y.botId);
    X((y) => {
      const O = Array.from(/* @__PURE__ */ new Set([...y, ...h]));
      return Y(
        (ye) => Ot(xe, O, ye)
      ), O;
    });
  }, xt = () => {
    X([]), Y("");
  }, ht = () => {
    const h = xe.filter((y) => !y.isRemoteHost).map((y) => y.botId);
    X(h), Y(
      (y) => Ot(xe, h, y)
    );
  }, ut = () => {
    if (Ne === 0) return;
    const h = rt.map((O) => O.botId), y = te && h.includes(te) ? te : h[0] ?? null;
    if (W === "orca-group" && N) {
      T({
        groupId: N.groupId,
        groupName: N.name,
        memberBotIds: h,
        defaultResponderBotId: y
      });
      return;
    }
    T({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: h,
      defaultResponderBotId: y
    });
  }, vt = () => {
    const h = {};
    for (const O of Ye) {
      const ye = (Fe[O] ?? "").trim();
      ye && (h[O] = ye);
    }
    const y = st.trim();
    Je("idle"), L({
      templateId: le.templateId,
      groupName: Pe.trim() || le.defaultGroupName,
      selectedRoleKeys: [...Ye],
      memberNameOverrides: h,
      defaultLeadRoleKey: de,
      ...y ? { worktreeSelector: y } : {}
    });
  }, yt = () => {
    const h = le.members.filter((y) => Ye.includes(y.roleKey)).map((y) => ({
      roleKey: y.roleKey,
      requestedName: (Fe[y.roleKey] ?? y.defaultName).trim(),
      isDefaultLead: y.roleKey === de
    }));
    P({
      templateId: le.templateId,
      groupName: Pe.trim() || le.defaultGroupName,
      memberRequests: h
    });
  }, bt = j?.botPromptText ?? j?.guidedGroupSetupPayload?.starterPromptZh ?? null, Qe = async () => {
    if (!bt || !K) return;
    let h = !1;
    try {
      h = !!await K(bt);
    } catch {
      h = !1;
    }
    h ? Je("copied") : (Je("failed"), De(!0));
  }, it = j?.memberStatuses ?? [], Ve = it.filter(
    (h) => h.state === "ready_linked" || h.state === "created_missing_mcp"
  ).length, v = it.length, m = D.length === 0 && B.length === 0, Q = f ? "正在接入本工程…" : W === "orca-group" && N ? `导入「${N.name}」（${Ne} 位成员）` : `接入已选 ${Ne} 位 Bot`, ve = (h) => /* @__PURE__ */ e.jsxs(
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
                onClick: $e,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: xt,
                children: "清空"
              }
            ),
            Ae && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: ht,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Ne,
            " / ",
            Nt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Be.map((y) => {
          const O = ue.has(y.botId), ye = O && y.botId === te, dt = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${O ? "" : "ovs-bot-row-muted"}`,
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
                      checked: O,
                      onChange: () => Ee(y.botId)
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
                          children: dt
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
                    className: `ovs-crown-btn ${ye ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${y.botId}`,
                    "aria-pressed": ye,
                    onClick: () => _e(y.botId),
                    children: ye ? "★ 默认负责人" : "☆ 设为默认"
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
        p && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${c}`,
            role: c === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": c,
            children: p
          }
        ),
        b && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: b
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
                          className: `ovs-import-mode-btn ${W === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": W === "orca-group",
                          onClick: () => se("orca-group"),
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
                          onClick: () => se("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  W === "orca-group" && Ue.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    oe && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: S,
                        onChange: (h) => ke(h.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": oe,
                        onClick: () => he((h) => !h),
                        children: oe ? "收起其他项目群组" : `展开其他项目群组 (${Ue.length})`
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
                            className: `ovs-import-mode-btn ${J === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": J === "local",
                            onClick: () => G("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${J === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": J === "all",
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
                      disabled: u,
                      onClick: w,
                      children: u ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              m ? /* @__PURE__ */ e.jsxs(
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
              ) : W === "orca-group" ? pe.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      B.length,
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
                    children: pe.map((h) => {
                      const y = N?.groupId === h.groupId, O = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${y ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${h.groupId}`,
                          "aria-pressed": y,
                          onClick: () => ce(h),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: h.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${h.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${h.groupId}`,
                                    children: O
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  h.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.members.map((ye) => ye.displayName).join(" · ") })
                          ]
                        },
                        h.groupId
                      );
                    })
                  }
                ),
                N && ve(`成员勾选：${N.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || !N || Ne === 0,
                    onClick: ut,
                    children: Q
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ve("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || Ne === 0,
                    onClick: ut,
                    children: Q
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
                  children: da.map((h) => {
                    const y = h.templateId === le.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${y ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${h.templateId}`,
                        "aria-pressed": y,
                        onClick: () => tt(h.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: h.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              h.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: h.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: h.members.map((O) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: O.isDefaultLead ? `★ ${O.defaultName}` : O.defaultName }, O.roleKey)) })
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
                  "aria-expanded": re,
                  onClick: () => Se((h) => !h),
                  children: re ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              re && /* @__PURE__ */ e.jsxs(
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
                            value: Pe,
                            onChange: (h) => et(h.target.value),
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
                            onChange: (h) => Ce(h.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: le.members.map((h) => {
                      const y = Ye.includes(h.roleKey), O = h.roleKey === de;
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
                                onChange: () => at(h.roleKey)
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
                                    value: Fe[h.roleKey] ?? h.defaultName,
                                    onChange: (ye) => Z((dt) => ({
                                      ...dt,
                                      [h.roleKey]: ye.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !y,
                                    className: `ovs-crown-btn ${O ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${h.roleKey}`,
                                    onClick: () => je(h.roleKey),
                                    children: O ? "★ 默认" : "☆"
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
                    disabled: f || Ye.length === 0,
                    onClick: vt,
                    children: f ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: f,
                    onClick: yt,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              it.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Ve,
                            " / ",
                            v
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: it.map((h) => {
                      const y = Ns[h.state] ?? Ns.awaiting_bot_chat_handoff;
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
              bt && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": ze,
                    onClick: () => De((h) => !h),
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
                          children: bt
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: Ge === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Ge,
                          onClick: () => {
                            Qe();
                          },
                          children: Ge === "copied" ? "已重新复制 ✓" : Ge === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Gi(t) {
  return qt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function jo({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: i,
  conflictSessions: r,
  autoApprovePolicy: u,
  conflictAuditLog: f,
  rolledBackAuditIds: j,
  activeComparePatchId: p,
  activeCompareCandidateId: c,
  onClose: b,
  onAcceptPatch: x,
  onRejectPatch: g,
  onToggleComparePatch: w,
  onSelectNeedsMeOption: T,
  onFreeformNeedsMeReply: L,
  onToggleSplitCompareCandidate: P,
  onToggleAutoApprovePolicy: K,
  onRollbackConflictAudit: D
}) {
  if (!t) return null;
  const B = new Set(j), E = [...f].reverse().find((R) => !B.has(R.auditId));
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
              onClick: b,
              children: "×"
            }
          )
        ] }),
        n.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: n.map((R) => {
              const A = R.conflictId ? r.find((ee) => ee.conflictId === R.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                zs,
                {
                  locale: a,
                  card: R,
                  activePlan: i,
                  conflictSession: A,
                  autoApprovePolicy: u,
                  conflictAuditLog: f,
                  rolledBackAuditIds: j,
                  activeCompareCandidateId: c,
                  onSelectOption: T,
                  onFreeformReply: L,
                  onToggleSplitComparePatch: P,
                  onToggleAutoApprovePolicy: K,
                  onRollbackConflictAudit: D
                },
                R.decisionId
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
                  onClick: () => D(E.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((R) => {
          const A = Gi(R.authorBotId), ee = p === R.patchId;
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
                      onClick: () => g(R.patchId),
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
const qi = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function ko({ project: t, clip: a, queueAvailable: s, ready: n, quote: i, run: r, adopt: u, audition: f, openSettings: j, focusPrompt: p }) {
  const [c, b] = o.useState(!1), [x, g] = o.useState([]), [w, T] = o.useState(""), L = o.useRef(null);
  o.useEffect(() => {
    p && L.current?.focus();
  }, [p]);
  const [P, K] = o.useState(5), [D, B] = o.useState("480p"), [E, R] = o.useState("16:9"), [A, ee] = o.useState(!1), [W, $] = o.useState({}), [k, q] = o.useState(), [J, G] = o.useState(!1), [U, H] = o.useState(), V = t.modelPoolConfig ?? Ss, X = o.useMemo(() => ws(V.customFalEndpoints).filter((M) => M.modality === "video" && V.enabledModelIds.includes(M.modelId)), [V]), te = a?.id ?? "new-shot", Y = o.useMemo(() => {
    const M = x.filter((le) => X.some((Pe) => Pe.modelId === le)), ge = (le) => W[le]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: te,
      prompt: w.trim(),
      endpointIds: (M.length ? M : X.slice(0, 1).map((le) => le.modelId)).slice(0, c ? 3 : 1),
      dispatchMode: c ? "multi_model" : "single",
      durationSec: P,
      resolution: D,
      aspectRatio: E,
      audio: A,
      startImageUrl: W.startImageUrl?.trim() || void 0,
      endImageUrl: W.endImageUrl?.trim() || void 0,
      videoUrl: W.videoUrl?.trim() || void 0,
      referenceImageUrls: ge("referenceImageUrls"),
      referenceVideoUrls: ge("referenceVideoUrls"),
      referenceAudioUrls: ge("referenceAudioUrls")
    };
  }, [w, X, x, c, te, t.id, P, D, E, A, W]);
  o.useEffect(() => {
    if (!s || !n || !i || !Y.prompt || !Y.endpointIds.length || !Y.durationSec || Y.durationSec < 2 || Y.durationSec > 45) return;
    let M = !0;
    const ge = setTimeout(() => {
      i(Y).then((le) => {
        M && q({ request: Y, quote: le });
      }).catch(() => {
        M && q({ request: Y, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      M = !1, clearTimeout(ge);
    };
  }, [s, n, i, Y, t.costLedger, t.budgetGuard]);
  const oe = k?.request === Y ? k.quote : void 0, he = oe?.ok ? oe.reservedCostUsd : oe?.estimatedCostUsd, S = t.tracks.filter((M) => M.kind === "take-candidates").flatMap((M) => M.clips.flatMap((ge) => ge.takes.filter((le) => le.mediaRef.metadata?.gatewayProviderId === "fal").map((le) => ({ carrier: ge, take: le })))), ke = async () => {
    if (!(J || !oe?.ok)) {
      G(!0), H(void 0);
      try {
        H(await r({ ...Y, confirmedMaxCostUsd: oe.reservedCostUsd }));
      } catch {
        H({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        G(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: L, value: w, maxLength: 4e3, disabled: J, onChange: (M) => T(M.target.value) })
    ] }),
    s ? n ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: J, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: c, onChange: (M) => b(M.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: c,
            value: c ? [...Y.endpointIds] : Y.endpointIds[0] ?? "",
            onChange: (M) => g(Array.from(M.target.selectedOptions, (ge) => ge.value).slice(0, 3)),
            children: [
              !X.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              X.map((M) => /* @__PURE__ */ e.jsx("option", { value: M.modelId, children: M.displayName }, M.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: j, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: P, onChange: (M) => K(Number(M.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: D, onChange: (M) => B(qa.parse(M.target.value)), children: qa.options.map((M) => /* @__PURE__ */ e.jsx("option", { children: M }, M)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: E, onChange: (M) => R(Xa.parse(M.target.value)), children: Xa.options.map((M) => /* @__PURE__ */ e.jsx("option", { children: M }, M)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: A, onChange: (M) => ee(M.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        qi.map(([M, ge]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          ge,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: W[M] ?? "",
              placeholder: M.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (le) => $({ ...W, [M]: le.target.value })
            }
          )
        ] }, M))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        he !== void 0 && `预占 $${he.toFixed(2)} · `,
        oe?.ok ? "预算充足" : oe?.messageZh ?? "填写生成参数后显示预算与费用。",
        oe?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void ke(), disabled: !oe?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: j, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (J || U) && /* @__PURE__ */ e.jsx("p", { role: "status", children: J ? "正在生成并下载候选镜头…" : U?.messageZh }),
    U?.lanes?.filter((M) => !M.ok).map((M) => /* @__PURE__ */ e.jsxs("small", { children: [
      M.endpointId,
      "：",
      M.errorMessage ?? "生成失败"
    ] }, M.endpointId)),
    S.map(({ carrier: M, take: ge }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: ge.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => f(M.id, ge.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => u(ge.id), children: "采用到主轨 V1" })
    ] }, ge.id))
  ] });
}
export {
  lo as A,
  Fn as B,
  no as D,
  vo as E,
  ko as F,
  fo as G,
  so as I,
  co as M,
  bo as O,
  jo as P,
  xo as S,
  yo as T,
  is as W,
  to as a,
  pa as b,
  ss as c,
  Pn as d,
  ao as e,
  eo as f,
  mo as g,
  ro as h,
  Ps as i,
  po as j,
  ho as k,
  uo as l,
  go as m,
  No as n,
  Ri as o,
  Qi as p,
  Mi as q,
  as as r,
  io as s,
  xs as t,
  oo as u
};
