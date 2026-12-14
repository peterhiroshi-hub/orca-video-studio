/* Bundled offline from IcestoneTech/video-studio-core@30de15c1d2111a61b8717701b60e622a391baa54 (@ovs/workbench-ui) */
import { $ as la, E as Pe, a0 as Ca, u as en, z as tn, i as Dt, J as Ss, B as va, a1 as an, a2 as sn, a3 as nn, a4 as on, h as qa, a5 as Jt, a6 as Yt, a7 as Xa, a8 as Ya, a9 as rn, aa as Is, ab as Ja, ac as ln, BROADCAST_MENTION_ALIASES as dn, ad as cn, ae as Ms, af as un, ag as mn, I as Qa, ah as pn, getMathExplainerTemplate as ga, e as hn, d as bn, MATH_EXPLAINER_TEMPLATES as es, ai as fn, D as xn, aj as vn, ak as gn, al as Nn, am as Ha, an as yn, ao as wa, ap as _s, aq as jn, ar as kn, as as Cn, at as Ts, au as Es, av as wn, aw as Sn, ax as In, ay as Mn, az as pa, H as ts, k as as } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as _n, a as Tn, e as $s, N as En, r as Sa, C as $n, b as Ia, W as Fn, p as Dn, d as Rn, g as Fs, f as An, h as On, i as ha, j as Pn, k as zn, l as Ln, m as Na, n as Ds, o as Ma, M as ss, P as ns } from "./ovs-engines.js";
const Bn = _n();
function da(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Bn])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function is(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: $s(t) };
  } catch (a) {
    return a instanceof En ? {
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
function os() {
  return new Fn();
}
function ro(t) {
  return Dn(t);
}
function Rs(t, a, s) {
  const n = t ? a?.[t] : void 0;
  if (!n) return;
  const i = s?.fromSeed ? a?.[s.fromSeed] : n, o = s?.toSeed ? a?.[s.toSeed] : n;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !o))
    return { source: n, from: i, to: o };
}
function Oa(t, a, s) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const n = Tn(a, s);
  if (typeof document > "u") return n;
  const i = document.createElement("canvas");
  i.width = a, i.height = s;
  const o = i.getContext("2d");
  if (!o) return n;
  const u = o.createImageData(a, s);
  u.data.set(n.data), o.putImageData(u, 0, 0);
  const f = a * 0.075, y = a - 2 * f, p = s / 180;
  return o.fillStyle = "#ae8c67", o.fillRect(f, s * 0.18, a * 0.07, Math.max(1, 2 * p)), o.font = `600 ${11 * p}px monospace`, o.fillText(`STORYBOARD  /  ${la(t.timelineStart)}  /  ${Pe(t.sourceRange.duration).toFixed(2)}s`, f, s * 0.31, y), o.fillStyle = "#f1ede7", o.font = `600 ${27 * p}px system-ui`, o.fillText(t.name, f, s * 0.49, y), o.fillStyle = "#c3bbb1", o.font = `${12 * p}px system-ui`, ([t.metadata?.label === t.name ? void 0 : t.metadata?.label, t.metadata?.notes, t.metadata?.prompt].filter((b) => typeof b == "string").join(" · ").match(/.{1,52}/gu)?.slice(0, 3) ?? []).forEach((b, g) => o.fillText(b, f, s * (0.61 + g * 0.085), y)), { width: a, height: s, data: o.getImageData(0, 0, a, s).data };
}
function rs(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = t.transitionBlend, i = Rs(t.activeClip?.id, t.decodedFrames, n), o = i ? void 0 : Oa(t.activeClip, a, s);
  if (o) {
    const y = { graph: t.graph, sourceFrame: o, luts: da(t.luts) };
    return t.renderer?.renderFrame(y) ?? Sa(y, t.capability);
  }
  if (!i)
    return {
      frame: Ia(a, s, [10, 14, 24, 255]),
      plan: $s(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? $n,
      renderTimeMs: 0
    };
  const { source: u } = i, f = da(t.luts);
  if (n) {
    const y = i.from && !n.fadeFromBlack ? i.from : Ia(a, s, [10, 14, 24, 255]), p = i.to && !n.fadeToBlack ? i.to : Ia(a, s, [10, 14, 24, 255]), d = t.graph.nodes.find((b) => b.kind === "output"), x = d ? t.graph.edges.find((b) => b.toNodeId === d.id) : void 0;
    if (d && x) {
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
            position: { x: d.position.x - 120, y: d.position.y },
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
          ...t.graph.edges.filter((g) => g.id !== x.id),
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
            toNodeId: d.id,
            toPort: x.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: b,
        sourceFrame: y,
        secondarySources: { secondary: p },
        luts: f
      }) : Sa(
        {
          graph: b,
          sourceFrame: y,
          secondarySources: { secondary: p },
          luts: f
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: u,
    luts: f
  }) : Sa(
    {
      graph: t.graph,
      sourceFrame: u,
      luts: f
    },
    t.capability
  );
}
const Hn = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Wa = null;
function Ua(t, a = {}) {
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
function Wn(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (x) => x.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, u = i.reduce(
    (x, b) => x + b.clips.length,
    0
  ), f = t.tracks.reduce((x, b) => x + b.clips.length, 0);
  if (a === "otio") {
    const x = ls(t, "otio", s);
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
          manifest: x,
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
        { label: "Schema", value: `OTIO ${x.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const x = ls(t, "fcpxml", s);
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
          manifest: x,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: u,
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
        { label: "Committed Tracks", value: String(i.length) },
        { label: "Committed Clips", value: String(u) },
        {
          label: "Excluded Take Tracks",
          value: String(o)
        }
      ]
    };
  }
  const y = Ua(t, s.localRender), p = s.alphaMode ?? "none", d = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: y.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: d,
        alphaMode: p,
        localRender: y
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
      { label: "Codec", value: y.videoCodec },
      { label: "Container", value: y.container },
      { label: "Alpha", value: p }
    ]
  };
}
function xa(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Wa;
  if (!n)
    return Wn(t, a, s);
  const i = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const x = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), b = n.validateOtioDocument(x.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: x.json,
      validationValid: b.valid,
      validationIssues: b.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: x.warnings,
      metrics: [
        { label: "Tracks", value: String(b.summary.trackCount) },
        { label: "Clips", value: String(b.summary.clipCount) },
        { label: "Gaps", value: String(b.summary.gapCount) },
        { label: "Markers", value: String(b.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const x = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), b = n.validateFcpxmlDocument(
      x.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: x.xml,
      validationValid: b.valid,
      validationIssues: b.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: x.warnings,
      metrics: [
        { label: "Resources", value: String(x.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            x.summary.committedVideoClips + x.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(x.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(x.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const o = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), u = s.outputDir ?? ".work/renders";
  let f = s.overlayAssets;
  if (!f && s.captureOverlayAssets) {
    const x = s.captureOverlayAssets(t, o, { outputDir: u });
    x && typeof x == "object" && !("then" in x && typeof x.then == "function") && (f = x);
  }
  const y = f !== void 0 && Object.keys(f).length > 0, p = n.planFfmpegRender(t, o, {
    outputDir: u,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...y ? { commercialMotionOverlayMap: f } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), d = [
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
    fileName: o.outputFileName,
    mimeType: "text/plain",
    content: d.join(`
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
async function Un(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return xa(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : Wa, i = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : Ua(t, s.localRender), o = s.outputDir ?? ".work/renders", f = {
      ...await s.captureOverlayAssets(t, i, {
        outputDir: o,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return xa(t, a, {
      ...s,
      overlayAssets: f
    });
  }
  return xa(t, a, s);
}
function ls(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return Ca.parse({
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
    return Ca.parse({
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
  const o = s.provider !== void 0 ? s.provider : Wa, u = o ? o.createDefaultLocalRenderSpec(t, s.localRender) : Ua(t, s.localRender);
  return Ca.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: u,
    createdAt: i
  });
}
const qt = 0.25, Xt = 8, _a = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Vn(t, a) {
  const s = va(t), n = va(a);
  return s.num === n.num && s.den === n.den;
}
function Pa(t, a) {
  return Vn(t.rate, a) ? { value: t.value, rate: a } : Ss(t, a, "nearest");
}
function lo(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Bt(t, a) {
  return Pa(t.sourceRange.duration, a).value;
}
function Zn(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let i = n * a;
  for (const o of t.tracks)
    for (const u of o.clips) {
      const f = u.timelineStart.value + Bt(u, s);
      f > i && (i = f);
    }
  return Math.max(n, i);
}
function ds(t, a) {
  if (a === "in")
    return _a.find((n) => n > t + 1e-6) ?? Xt;
  for (let s = _a.length - 1; s >= 0; s--) {
    const n = _a[s];
    if (n < t - 1e-6)
      return n;
  }
  return qt;
}
function Kn(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const i of n.markers)
        if (i.kind === "beat" && i.beat) {
          const o = Pa(i.time, a);
          o.value >= 0 && s.push({
            id: i.beat.id,
            frame: o.value,
            time: o,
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
        const o = Pa(i.sourceRange.duration, a);
        for (const u of i.beatMarkers) {
          if (u.time.value < 0 || en(u.time, o) > 0) continue;
          const f = tn(i.timelineStart, u.time, a);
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
function Gn(t, a, s) {
  const n = Math.max(0, Math.floor(t)), i = Math.max(1, n), o = Math.max(1, Math.round(a)), u = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, f = Math.max(1, Math.round(o * u)), y = [4, 5, 3, 2].find(
    (b) => f >= b && f % b === 0
  ), p = y ?? (f >= 4 ? 4 : Math.max(1, f)), d = [];
  let x = -1;
  for (let b = 0; b <= n; b += f) {
    b !== x && (d.push({
      frame: b,
      pct: Math.min(100, b / i * 100),
      label: la(Dt(b, a)),
      isMajor: !0
    }), x = b);
    for (let g = 1; g < p; g += 1) {
      const w = y ? b + f / y * g : b + Math.round(f * g / p);
      w <= x || w >= b + f || w > n || (d.push({
        frame: w,
        pct: Math.min(100, w / i * 100),
        label: "",
        isMajor: !1
      }), x = w);
    }
  }
  return d;
}
function qn(t, a = 48) {
  let s = 2166136261;
  for (let o = 0; o < t.length; o++)
    s ^= t.charCodeAt(o), s = Math.imul(s, 16777619);
  const n = [], i = Math.max(8, a);
  for (let o = 0; o < i; o++) {
    s = Math.imul(s ^ o + 1, 1664525) + 1013904223;
    const u = (s >>> 0) % 1e3 / 1e3, f = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), y = 0.2 + (0.45 * u + 0.3 * f);
    n.push(Number(Math.min(0.95, Math.max(0.18, y)).toFixed(3)));
  }
  return n;
}
function co(t) {
  return an(t);
}
function uo(t, a) {
  return sn(t, a);
}
const cs = Object.freeze([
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
]), mo = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), po = Object.freeze([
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
function ho(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, a)), o = Math.round(n * s), u = new Float32Array(o), f = Math.round(60 / i * s), y = Math.round(0.025 * s);
  for (let p = 0; p < o; p += f) {
    const d = Math.min(o, p + y);
    for (let x = p; x < d; x += 1) {
      const b = 1 - (x - p) / y, g = (x - p) / s;
      u[x] = 0.85 * b * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return u;
}
const As = "ovs.workbench.layout.v1", Os = 356, Kt = 304, Xn = 580, Ps = 312, Gt = 240, Yn = 540, zs = 260, Ta = 168, Jn = 52, ra = 8, Ls = 42, Qn = 360, ei = 260, ti = 300, Bs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Mt(t, a, s) {
  const n = Math.max(a, s), i = Math.round(t);
  return Math.max(a, Math.min(n, i));
}
function Hs(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function ai(t, a, s) {
  const n = (a ? ra : 0) + (s ? ra : 0), u = (a ? Kt : 0) + (s ? Gt : Ls) + n, f = Math.min(
    Qn,
    Math.max(ei, t - u)
  );
  return t < 480 ? Math.min(f, Math.max(180, Math.floor(t * 0.45))) : f;
}
function Ea(t, a, s, n) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(a) && a > 0 ? a : 900, u = n?.leftHubActive ?? !0, f = n?.rightDrawerOpen ?? !0, y = (u ? ra : 0) + (f ? ra : 0), p = ai(
    i,
    u,
    f
  ), d = Math.max(
    180,
    Math.min(Xn, Math.floor(i * 0.45))
  ), x = Math.max(
    180,
    Math.min(Yn, Math.floor(i * 0.4))
  );
  let b, g, w, _, B, L;
  if (u && f) {
    const X = Math.max(
      0,
      Math.floor(i - y - p)
    ), U = Math.min(Kt, d), E = Math.min(Gt, x);
    b = Mt(s.leftHubWidth, U, d), g = Mt(
      s.rightDrawerWidth,
      E,
      x
    );
    let k = b + g - X;
    if (k > 0) {
      const q = Math.max(0, g - E), W = Math.min(k, q);
      g -= W, k -= W;
    }
    if (k > 0) {
      const q = Math.max(0, b - U), W = Math.min(k, q);
      b -= W, k -= W;
    }
    if (k > 0) {
      const q = Math.min(k, Math.max(0, g - 160));
      g -= q, k -= q;
    }
    if (k > 0) {
      const q = Math.min(k, Math.max(0, b - 180));
      b -= q, k -= q;
    }
    if (k > 0) {
      const q = Math.min(k, g);
      g -= q, k -= q, b = Math.max(0, b - k);
    }
    const G = Math.max(
      0,
      Math.floor(i - g - y - p)
    ), Q = Math.max(
      0,
      Math.floor(i - b - y - p)
    );
    _ = Math.max(b, Math.min(d, G)), w = Math.min(Kt, _), L = Math.max(g, Math.min(x, Q)), B = Math.min(Gt, L);
  } else if (u) {
    const X = Math.max(
      0,
      Math.floor(
        i - Ls - y - p
      )
    );
    _ = Math.max(
      Math.min(Kt, X),
      Math.min(d, X)
    ), w = Math.min(Kt, _), b = Mt(s.leftHubWidth, w, _), L = x, B = Math.min(Gt, L), g = Mt(s.rightDrawerWidth, B, L);
  } else if (f) {
    const X = Math.max(
      0,
      Math.floor(i - y - p)
    );
    L = Math.max(
      Math.min(Gt, X),
      Math.min(x, X)
    ), B = Math.min(Gt, L), g = Mt(s.rightDrawerWidth, B, L), _ = d, w = Math.min(Kt, _), b = Mt(s.leftHubWidth, w, _);
  } else
    _ = d, w = Math.min(Kt, _), b = Mt(s.leftHubWidth, w, _), L = x, B = Math.min(Gt, L), g = Mt(s.rightDrawerWidth, B, L);
  const K = Jn + ra, D = Math.max(
    0,
    Math.floor(o - K - Ta)
  ), z = Math.min(
    ti,
    D
  ), T = Math.max(
    Ta,
    Math.floor(o - K - z)
  ), R = Math.min(Ta, T), A = Mt(
    s.timelineHeight,
    R,
    T
  );
  return {
    leftHubWidth: b,
    rightDrawerWidth: g,
    timelineHeight: A,
    bounds: {
      leftMin: w,
      leftMax: _,
      rightMin: B,
      rightMax: L,
      timelineMin: R,
      timelineMax: T
    }
  };
}
function si() {
  const t = {
    leftHubWidth: Os,
    rightDrawerWidth: Ps,
    timelineHeight: zs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(As);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const n = s, i = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, o = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, u = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, f = Hs(n.trackDensity) ? n.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: u,
      trackDensity: f
    };
  } catch {
    return t;
  }
}
function ni(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        As,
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
function us() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function bo(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [i, o] = r.useState(
    () => si()
  ), [u, f] = r.useState(() => us()), [y, p] = r.useState("none"), [d, x] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const Y = t.current?.getBoundingClientRect(), ae = us(), ee = Y && Number.isFinite(Y.width) && Y.width > 0 ? Math.round(Y.width) : ae.width, re = Y && Number.isFinite(Y.height) && Y.height > 0 ? Math.round(Y.height) : ae.height;
      f(
        (be) => be.width === ee && be.height === re ? be : { width: ee, height: re }
      );
    };
    W(), window.addEventListener("resize", W);
    let H = null;
    return typeof ResizeObserver < "u" && t.current && (H = new ResizeObserver((V) => {
      const Y = V[0];
      if (!Y) return;
      const { width: ae, height: ee } = Y.contentRect;
      if (ae > 0 && ee > 0) {
        const re = Math.round(ae), be = Math.round(ee);
        f(
          (S) => S.width === re && S.height === be ? S : { width: re, height: be }
        );
      }
    }), H.observe(t.current)), () => {
      window.removeEventListener("resize", W), H?.disconnect();
    };
  }, [t]);
  const b = r.useMemo(
    () => Ea(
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
  ), { bounds: g, leftHubWidth: w, rightDrawerWidth: _, timelineHeight: B } = b, L = i.trackDensity, K = Bs[L], D = r.useCallback(
    (W) => {
      o((H) => {
        const V = W(H);
        return ni(V), V;
      });
    },
    []
  ), z = r.useCallback(
    (W) => {
      Number.isFinite(W) && D((H) => {
        const V = Ea(
          u.width,
          u.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), Y = Mt(
          W,
          V.bounds.leftMin,
          V.bounds.leftMax
        ), ae = s && n && H.rightDrawerWidth > V.rightDrawerWidth ? V.rightDrawerWidth : H.rightDrawerWidth;
        return H.leftHubWidth === Y && H.rightDrawerWidth === ae ? H : { ...H, leftHubWidth: Y, rightDrawerWidth: ae };
      });
    },
    [u.width, u.height, s, n, D]
  ), T = r.useCallback(() => {
    z(Os);
  }, [z]), R = r.useCallback(
    (W) => {
      Number.isFinite(W) && D((H) => {
        const V = Ea(
          u.width,
          u.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), Y = Mt(
          W,
          V.bounds.rightMin,
          V.bounds.rightMax
        ), ae = s && n && H.leftHubWidth > V.leftHubWidth ? V.leftHubWidth : H.leftHubWidth;
        return H.rightDrawerWidth === Y && H.leftHubWidth === ae ? H : { ...H, leftHubWidth: ae, rightDrawerWidth: Y };
      });
    },
    [u.width, u.height, s, n, D]
  ), A = r.useCallback(() => {
    R(Ps);
  }, [R]), X = r.useCallback(
    (W) => {
      if (!Number.isFinite(W)) return;
      const H = Mt(
        W,
        g.timelineMin,
        g.timelineMax
      );
      D(
        (V) => V.timelineHeight === H ? V : { ...V, timelineHeight: H }
      );
    },
    [g.timelineMin, g.timelineMax, D]
  ), U = r.useCallback(() => {
    const W = Mt(
      zs,
      g.timelineMin,
      g.timelineMax
    );
    D((H) => ({ ...H, timelineHeight: W }));
  }, [g.timelineMin, g.timelineMax, D]), E = r.useCallback(
    (W) => {
      Hs(W) && D(
        (H) => H.trackDensity === W ? H : { ...H, trackDensity: W }
      );
    },
    [D]
  ), k = r.useCallback(() => {
    p((W) => W === "preview" ? "none" : "preview");
  }, []), G = r.useCallback(() => {
    p((W) => W === "timeline" ? "none" : "timeline");
  }, []), Q = r.useCallback(() => {
    p("none");
  }, []), q = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${w}px`,
      "--aio-right-drawer-width": `${_}px`,
      "--aio-timeline-height": `${B}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [w, _, B, K]
  );
  return {
    leftHubWidth: w,
    rightDrawerWidth: _,
    timelineHeight: B,
    trackDensity: L,
    trackRowHeight: K,
    bounds: g,
    expandedZone: y,
    isResizing: d,
    layoutStyle: q,
    setLeftHubWidth: z,
    resetLeftHubWidth: T,
    setRightDrawerWidth: R,
    resetRightDrawerWidth: A,
    setTimelineHeight: X,
    resetTimelineHeight: U,
    setTrackDensity: E,
    toggleExpandPreview: k,
    toggleExpandTimeline: G,
    restoreExpandedZone: Q,
    setIsResizing: x
  };
}
const ii = 16;
function fo({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: i,
  max: o,
  reverseDelta: u = !1,
  stepPx: f = ii,
  title: y,
  onResizeStart: p,
  onResize: d,
  onResizeEnd: x,
  onReset: b
}) {
  const [g, w] = r.useState(!1), _ = r.useRef(null), B = r.useRef(null), L = r.useRef({
    min: i,
    max: o,
    reverseDelta: u,
    orientation: a,
    onResize: d,
    onResizeEnd: x
  });
  L.current = {
    min: i,
    max: o,
    reverseDelta: u,
    orientation: a,
    onResize: d,
    onResizeEnd: x
  };
  const K = r.useCallback(() => {
    const T = _.current;
    if (T) {
      if (_.current = null, B.current = null, T.cleanup(), T.captureElement && typeof T.captureElement.releasePointerCapture == "function")
        try {
          T.captureElement.releasePointerCapture(T.pointerId);
        } catch {
        }
      w(!1), L.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    K();
  }, [K]);
  const D = (T) => {
    if (typeof T.button == "number" && T.button !== 0) return;
    T.preventDefault(), T.stopPropagation(), K();
    const R = T.currentTarget, A = T.pointerId;
    if (B.current = A, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(A);
      } catch {
      }
    const X = a === "vertical" ? T.clientX : T.clientY, U = n, E = (G) => {
      const Q = G;
      if (B.current !== null && typeof Q.pointerId == "number" && Q.pointerId !== B.current)
        return;
      const q = L.current, W = q.orientation === "vertical" ? Q.clientX : Q.clientY;
      if (!Number.isFinite(W)) return;
      const H = W - X, V = q.reverseDelta ? -H : H, Y = Math.max(
        q.min,
        Math.min(Math.max(q.min, q.max), Math.round(U + V))
      );
      q.onResize(Y);
    }, k = (G) => {
      G.type !== "blur" && B.current !== null && typeof G.pointerId == "number" && G.pointerId !== B.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", E), window.addEventListener("pointerup", k), window.addEventListener("pointercancel", k), window.addEventListener("blur", k)), _.current = {
      startPos: X,
      startValue: U,
      pointerId: T.pointerId,
      captureElement: R,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", k), window.removeEventListener("pointercancel", k), window.removeEventListener("blur", k));
      }
    }, w(!0), p?.();
  }, z = (T) => {
    let R = 0;
    if (a === "vertical" ? T.key === "ArrowRight" ? R = 1 : T.key === "ArrowLeft" && (R = -1) : T.key === "ArrowDown" ? R = 1 : T.key === "ArrowUp" && (R = -1), R === 0) return;
    T.preventDefault();
    const A = (u ? -R : R) * f, X = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(n + A))
    );
    d(X);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, o),
      "aria-valuenow": Math.round(n),
      tabIndex: 0,
      title: y ?? s,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: D,
      onKeyDown: z,
      onDoubleClick: (T) => {
        T.preventDefault(), T.stopPropagation(), b();
      }
    }
  );
}
function oi(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function ri(t, a, s, n, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const u = s?.liveSyncPhase;
  return u === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : u === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : u === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function li(t, a) {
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
function xo({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: u = !1,
  orcaConnection: f,
  orcaHostProbe: y,
  activeBotCount: p,
  pendingProposalCount: d,
  pendingNeedsMeCount: x = 0,
  githubBinding: b,
  orcaPopoverOpen: g,
  githubPopoverOpen: w,
  systemPopoverOpen: _,
  onRenameProject: B,
  onToggleOrcaPopover: L,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: D,
  onTogglePluginProposals: z,
  onOpenExportModal: T,
  onToggleLocale: R,
  onToggleSystemPopover: A
}) {
  const [X, U] = r.useState(!1), [E, k] = r.useState(t), G = () => {
    U(!1);
    const V = E.trim();
    V && V !== t ? B(V) : k(t);
  }, Q = oi(y, f), q = ri(
    a,
    y,
    f,
    p,
    d,
    x
  ), W = li(a, b), H = d + x;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          X ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: E,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (V) => k(V.target.value),
              onBlur: G,
              onKeyDown: (V) => {
                V.key === "Enter" && G(), V.key === "Escape" && (k(t), U(!1));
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Q}`, "aria-hidden": "true" }),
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
              onClick: z,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${H})` : `Proposals / Needs Me (${H})` })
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
              onClick: T,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${_ ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": _,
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
              onClick: L,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Q}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: q })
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${W.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: W.label })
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
              onClick: T,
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
              className: `aio-icon-btn ${_ ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": _,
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
const di = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function ci(t, a, s) {
  const n = s?.x ?? 0.5, i = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + i * 24)
    };
  const o = di[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(o.x + (n - 0.5) * 90),
    y: Math.round(o.y + (i - 0.5) * 40)
  };
}
function ui(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (i) {
      const o = t.getBoundingClientRect(), u = i.getBoundingClientRect();
      if (u.width > 0 && u.height > 0) {
        const f = a.relativeOffset?.x ?? 0.5, y = a.relativeOffset?.y ?? 0.5, p = u.left - o.left + u.width * f, d = u.top - o.top + u.height * y, x = Math.max(24, o.width - 320), b = Math.max(24, o.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(x, p))),
          y: Math.round(Math.max(12, Math.min(b, d)))
        };
      }
    }
  }
  return ci(a.targetAnchor, s, a.relativeOffset);
}
function Ws(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function vo({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [i, o] = r.useState(
    () => n ?? Date.now()
  ), [u, f] = r.useState(0), y = n ?? i;
  r.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    o(Date.now());
    const d = setInterval(() => {
      o(Date.now());
    }, 1e3);
    return () => clearInterval(d);
  }, [n, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const d = () => f((b) => b + 1);
    window.addEventListener("resize", d);
    const x = typeof requestAnimationFrame == "function" ? requestAnimationFrame(d) : null;
    return () => {
      window.removeEventListener("resize", d), x !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(x);
    };
  }, [t, s]);
  const p = r.useMemo(
    () => t.filter((d) => Ws(d, y)).map((d, x) => ({
      bot: d,
      point: ui(a?.current, d, x)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, y, a, u]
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
      children: p.map(({ bot: d, point: x }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${d.status}`,
          "data-testid": `bot-cursor-${d.botId}`,
          "data-bot-role": d.role,
          "data-target-anchor": d.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${x.x}px, ${x.y}px, 0)`,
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
                    fill: d.colorHex,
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
                  background: d.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: d.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: d.actionBubbleZh })
                ]
              }
            )
          ]
        },
        d.botId
      ))
    }
  );
}
const mi = 8, na = 0.05, pi = 184;
function ms(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, i = (y) => {
    a && t.onMove(y);
  }, o = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", f), t.windowTarget.removeEventListener("pointercancel", u), t.windowTarget.removeEventListener("blur", u), t.windowTarget.removeEventListener("lostpointercapture", u), t.captureTarget?.removeEventListener("lostpointercapture", u);
  }, u = () => {
    if (a) {
      a = !1, o();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, f = () => {
    if (a) {
      a = !1, o();
      try {
        t.onCommit();
      } catch (y) {
        t.onCommitError?.(y);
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
function hi() {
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
function bi(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function fi(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const i of t) {
    s[i.kind] += 1;
    const o = s[i.kind];
    if (i.kind === "video") {
      const u = `V${o}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? o === 1 ? "V1 主画面" : `${u} 叠加画面` : `${u} Video`
      });
    } else if (i.kind === "take-candidates") {
      const u = `T${o}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? `${u} 候选镜头` : `${u} Takes`
      });
    } else if (i.kind === "audio") {
      const u = `A${o}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? o === 1 ? i.markers.some((f) => f.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${u} 辅助音频` : `${u} Audio`
      });
    } else {
      const u = `S${o}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? `${u} 字幕` : `${u} Captions`
      });
    }
  }
  return n;
}
function xi(t) {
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
function vi(t, a) {
  const s = Math.max(1, Bt(t, a)), i = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const u = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, u);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function gi(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function ps(t) {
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
function go({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: n,
  tracks: i,
  playhead: o,
  selectedClipId: u,
  botPresence: f,
  botActions: y,
  canUndo: p = !1,
  canRedo: d = !1,
  lastTimelineError: x = null,
  nowMs: b,
  onSelectClip: g,
  onScrubPlayhead: w,
  onSplitAtPlayhead: _,
  onSplitClipAtFrame: B,
  onMoveClip: L,
  onTrimClip: K,
  onRippleDeleteClip: D,
  onCloseTrackGaps: z,
  onSnapCutsToBeats: T,
  onToggleTrackSolo: R,
  onToggleTrackMute: A,
  onToggleTrackLock: X,
  onAddVideoTrack: U,
  onAddAudioTrack: E,
  onInsertMediaClip: k,
  onUpsertSubtitleCue: G,
  onUndo: Q,
  onRedo: q,
  onBeginTimelineTransaction: W,
  onEndTimelineTransaction: H,
  trackDensity: V,
  onChangeTrackDensity: Y,
  isExpanded: ae = !1,
  onToggleExpand: ee
}) {
  const [re, be] = r.useState("select"), [S, Ce] = r.useState(!0), [M, ve] = r.useState(1), [pe, Oe] = r.useState("standard"), Qe = V ?? pe, Je = r.useCallback(
    (c) => {
      Y ? Y(c) : Oe(c);
    },
    [Y]
  ), ye = r.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const F = Math.max(qt, Math.min(Xt, c)), $ = Math.round(F / na) * na, P = Math.max(qt, Math.min(Xt, $));
    return Number(P.toFixed(2));
  }, []), [Ve, et] = r.useState(!1), [Ee, Z] = r.useState(null), [ue, we] = r.useState(
    null
  ), [ce, Ie] = r.useState(null), [$e, Fe] = r.useState(null), [tt, at] = r.useState(null), [st, pt] = r.useState(
    () => b ?? Date.now()
  ), Ke = r.useRef(null), Ze = r.useRef(null), ot = r.useRef(null), _e = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), He = r.useRef(null), De = r.useRef(null), ze = r.useRef(null);
  ze.current = ce;
  const le = r.useRef(null);
  le.current = $e;
  const N = r.useRef(
    hi()
  ), ne = r.useRef(null), me = r.useRef(null), he = b ?? st;
  r.useEffect(() => {
    if (b !== void 0 || f.length === 0) return;
    pt(Date.now());
    const c = setInterval(() => {
      pt(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [b, f]), r.useEffect(() => () => {
    ne.current?.dispose(), ne.current = null, He.current && clearTimeout(He.current), De.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(De.current);
  }, []);
  const Re = r.useCallback((c) => {
    at(c), He.current && clearTimeout(He.current), He.current = setTimeout(() => {
      at(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!x) {
      me.current = null;
      return;
    }
    x !== me.current && (me.current = x, Re(x));
  }, [x, Re]);
  const ie = n.settings.fps, rt = Zn(n, 15), je = M < 1 ? Math.max(rt, Math.round(rt / M)) : rt, bt = r.useMemo(
    () => i.reduce((c, F) => c + F.clips.length, 0),
    [i]
  ) === 0, ct = r.useMemo(
    () => fi(i, s),
    [i, s]
  ), Ge = r.useMemo(() => Kn(n), [n]), Le = r.useMemo(
    () => Ge.filter((c) => c.isDownbeat).map((c) => c.frame),
    [Ge]
  ), Ae = r.useMemo(
    () => nn(n),
    [n]
  ), Me = r.useMemo(
    () => Gn(je, ie, M),
    [je, ie, M]
  ), qe = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, je) * 100)
  );
  _e.current = { zoom: M, displayTotalFrames: je, playheadPct: qe };
  const Xe = r.useCallback(
    (c, F) => {
      const $ = c.getBoundingClientRect(), P = Ke.current?.getBoundingClientRect() ?? null, J = c.scrollLeft, se = c.clientWidth > 0 ? c.clientWidth : $.width, I = P && P.width > 0 ? Math.max(0, P.left - $.left + J) : pi, Ne = P && P.width > 0 ? P.width : c.scrollWidth > I ? c.scrollWidth - I : se > I ? Math.max(
        1,
        (F > 1 ? se * F : se) - I
      ) : 0, Be = c.scrollWidth > se ? c.scrollWidth - se : F > 1 && se > 0 ? Math.max(0, Math.round(se * F) - se) : 0;
      return {
        scrollRect: $,
        rulerRect: P,
        oldScrollLeft: J,
        viewportWidth: se,
        gutterWidth: I,
        trackWidth: Ne,
        maxScrollLeft: Be
      };
    },
    []
  ), ut = r.useCallback(
    (c) => {
      const F = Ze.current;
      if (!F) return;
      const $ = _e.current, P = Xe(F, $.zoom);
      if (P.trackWidth <= 0) return;
      let J;
      if (typeof c == "number" && Number.isFinite(c))
        J = c;
      else {
        const Be = P.scrollRect.left + P.gutterWidth - P.oldScrollLeft + $.playheadPct / 100 * P.trackWidth, dt = P.scrollRect.left + P.gutterWidth, Ct = P.scrollRect.left + P.viewportWidth;
        Be >= dt && Be <= Ct ? J = Be : J = dt + Math.max(0, Ct - dt) / 2;
      }
      const se = J - P.scrollRect.left - P.gutterWidth, Ne = (P.oldScrollLeft + se) / P.trackWidth * Math.max(1, $.displayTotalFrames);
      ot.current = {
        anchorFrame: Ne,
        anchorViewportOffset: se,
        gutterWidth: P.gutterWidth
      };
    },
    [Xe]
  ), ft = r.useCallback(
    (c, F) => {
      ot.current || ut(F), ve(($) => {
        const P = typeof c == "function" ? c($) : c;
        return ye(P);
      });
    },
    [ut, ye]
  );
  r.useLayoutEffect(() => {
    const c = ot.current;
    if (!c) return;
    ot.current = null;
    const F = Ze.current;
    if (!F) return;
    const $ = Xe(F, M);
    if ($.trackWidth <= 0) return;
    const J = c.anchorFrame / Math.max(1, je) * $.trackWidth - c.anchorViewportOffset, se = Math.max(
      0,
      Math.min($.maxScrollLeft, Math.round(J))
    );
    F.scrollLeft = se;
  }, [M, je, Xe]), r.useEffect(() => {
    const c = Ze.current;
    if (!c) return;
    const F = ($) => {
      if (!($.ctrlKey || $.metaKey)) return;
      $.preventDefault();
      const P = $.deltaY < 0, J = P ? 1.2 : 1 / 1.2;
      ft((se) => {
        let I = ye(se * J);
        return P && I <= se && se < Xt ? I = ye(se + na) : !P && I >= se && se > qt && (I = ye(se - na)), I;
      }, $.clientX);
    };
    return c.addEventListener("wheel", F, { passive: !1 }), () => {
      c.removeEventListener("wheel", F);
    };
  }, [ye, ft]);
  const jt = r.useCallback(
    (c) => {
      const F = c && c > 0 ? c : Ke.current?.getBoundingClientRect().width || 960, $ = Math.max(1, je / Math.max(1, ie));
      return Math.max(10, F / $);
    },
    [je, ie]
  ), vt = r.useCallback(
    (c) => {
      const F = [];
      for (const $ of i)
        for (const P of $.clips) {
          if (c && P.id === c) continue;
          const J = P.timelineStart.value, se = J + Bt(P, ie);
          F.push(J, se);
        }
      return F;
    },
    [i, ie]
  ), We = r.useCallback(
    (c, F) => on({
      rawFrame: c,
      snappingEnabled: S,
      snapTolerancePx: mi,
      zoomPxPerSec: jt(F?.laneWidthPx),
      fps: ie,
      playheadFrame: F?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: vt(F?.excludeClipId),
      downbeatFrames: Le
    }),
    [
      S,
      jt,
      ie,
      o.value,
      vt,
      Le
    ]
  ), lt = r.useCallback(
    (c) => c ? i.find((F) => F.clips.some(($) => $.id === c)) ?? null : null,
    [i]
  ), Ue = r.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const $ = ct.get(c.id)?.shortLabel ?? c.name;
      return Re(
        s === "zh-CN" ? `「${$}」轨道已锁定，请先解锁后再编辑` : `Track "${$}" is locked. Unlock it before editing.`
      ), !0;
    },
    [ct, Re, s]
  ), v = r.useCallback(() => {
    if (!u) return;
    const c = lt(u);
    Ue(c) || _(u);
  }, [u, lt, Ue, _]), m = r.useCallback(() => {
    if (!u || !D) return;
    const c = lt(u);
    Ue(c) || (D(u), Re(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    u,
    D,
    lt,
    Ue,
    Re,
    s
  ]), te = r.useCallback(() => {
    const c = lt(u), F = c && c.kind === "video" ? c : i.find(($) => $.kind === "video") ?? i[0];
    F && (Ue(F) || z(F.id));
  }, [u, lt, i, Ue, z]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const c = (F) => {
      if (bi(F.target)) return;
      const $ = F.key.toLowerCase();
      if ((F.metaKey || F.ctrlKey) && $ === "b") {
        F.preventDefault(), v();
        return;
      }
      if (!(F.metaKey || F.ctrlKey || F.altKey)) {
        if (F.shiftKey && $ === "z") {
          F.preventDefault(), ve(1);
          return;
        }
        if ($ === "a" || $ === "v") {
          F.preventDefault(), be("select"), Z(null);
          return;
        }
        if ($ === "b") {
          F.preventDefault(), be("blade");
          return;
        }
        if ($ === "n") {
          F.preventDefault(), Ce((P) => !P);
          return;
        }
        (F.key === "Delete" || F.key === "Backspace") && u && D && (F.preventDefault(), m());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    v,
    m,
    u,
    D
  ]);
  const fe = r.useCallback(
    (c, F) => {
      const $ = Math.max(1, F.width), P = Math.min(1, Math.max(0, (c - F.left) / $)), J = Math.min(rt, Math.round(P * je)), se = We(J, {
        excludePlayhead: !0,
        laneWidthPx: $
      });
      we(se.guideFrame), w(Dt(se.frame, ie));
    },
    [rt, je, We, w, ie]
  ), h = (c) => {
    if (c.button !== 0) return;
    const F = Ke.current;
    if (!F) return;
    c.preventDefault(), ne.current?.dispose(), ne.current = null;
    let $ = null;
    const P = () => {
      De.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(De.current), De.current = null), $ = null;
    }, J = () => {
      De.current = null, !($ === null || !Ke.current) && (fe($, Ke.current.getBoundingClientRect()), $ = null);
    }, se = ms({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: W,
      onEndTransaction: () => {
        ne.current = null, H?.();
      },
      onMove: (I) => {
        $ = I.clientX, typeof requestAnimationFrame == "function" ? De.current === null && (De.current = requestAnimationFrame(J)) : J();
      },
      onCommit: () => {
        const I = $;
        P(), I !== null && Ke.current && fe(I, Ke.current.getBoundingClientRect()), we(null);
      },
      onAbort: () => {
        P(), we(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    ne.current = se;
    try {
      const I = F.getBoundingClientRect();
      fe(c.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), se.dispose();
    }
  }, j = (c, F, $, P) => {
    if (c.button !== 0 || re === "blade" && F === "move" || (c.stopPropagation(), Ue($))) return;
    ne.current?.dispose(), ne.current = null;
    const se = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, se?.width ?? 960), Ne = P.timelineStart.value, Be = Math.max(1, Bt(P, ie)), dt = Ne + Be, Ct = Math.max(0, P.sourceRange.startTime.value), It = vi(P, ie);
    let it = 0, xe;
    if ($.kind === "video" || $.kind === "subtitle")
      for (const Se of $.clips) {
        if (Se.id === P.id) continue;
        const oe = Se.timelineStart.value, Pt = oe + Bt(Se, ie);
        Pt <= Ne && Pt > it && (it = Pt), oe >= dt && (xe === void 0 || oe < xe) && (xe = oe);
      }
    g(P.id);
    const Ye = {
      kind: F,
      clipId: P.id,
      sourceTrackId: $.id,
      sourceTrackKind: $.kind,
      startClientX: c.clientX,
      origStartFrame: Ne,
      origDurationFrames: Be,
      origSourceInFrame: Ct,
      mediaDurationFrames: It,
      minNeighborStartFrame: it,
      maxNeighborEndFrame: xe,
      laneWidthPx: I,
      currentStartFrame: Ne,
      currentDurationFrames: Be,
      targetTrackId: $.id,
      targetTrackKind: $.kind,
      deltaFrames: 0
    };
    Ie(Ye), ze.current = Ye;
    const Te = (Se) => {
      const oe = ze.current;
      if (!oe) return;
      const Pt = Se.clientX - oe.startClientX, Ht = Math.round(Pt / oe.laneWidthPx * je);
      if (oe.kind === "move") {
        const zt = Math.max(0, oe.origStartFrame + Ht), At = We(zt, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        });
        we(At.guideFrame);
        let St = oe.targetTrackId, Tt = oe.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Ut = document.elementsFromPoint(
            Se.clientX,
            Se.clientY
          );
          for (const aa of Ut) {
            const Vt = aa.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Vt) {
              const sa = i.find((Zt) => Zt.id === Vt);
              sa && (St = sa.id, Tt = sa.kind);
              break;
            }
          }
        }
        const Wt = {
          ...oe,
          currentStartFrame: At.frame,
          targetTrackId: St,
          targetTrackKind: Tt,
          deltaFrames: At.frame - oe.origStartFrame
        };
        ze.current = Wt, Ie(Wt);
      } else if (oe.kind === "trim-in") {
        const zt = oe.origStartFrame + Ht, At = We(zt, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), St = Ya({
          edge: "in",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: oe.origStartFrame + oe.origDurationFrames,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: At.frame,
          fps: ie,
          minStartFrame: oe.minNeighborStartFrame
        });
        we(At.snapped ? St.clampedFrame : null);
        const Tt = {
          ...oe,
          currentStartFrame: St.nextStartFrame,
          currentDurationFrames: St.nextEndFrame - St.nextStartFrame,
          deltaFrames: St.nextStartFrame - oe.origStartFrame
        };
        ze.current = Tt, Ie(Tt);
      } else {
        const zt = oe.origStartFrame + oe.origDurationFrames, At = zt + Ht, St = We(At, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), Tt = Ya({
          edge: "out",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: zt,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: St.frame,
          fps: ie,
          maxEndFrame: oe.maxNeighborEndFrame
        });
        we(St.snapped ? Tt.clampedFrame : null);
        const Wt = {
          ...oe,
          currentDurationFrames: Tt.nextEndFrame - Tt.nextStartFrame,
          deltaFrames: Tt.nextEndFrame - zt
        };
        ze.current = Wt, Ie(Wt);
      }
    }, wt = ms({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: W,
      onEndTransaction: () => {
        ne.current = null, H?.();
      },
      onMove: Te,
      onAbort: () => {
        ze.current = null, Ie(null), we(null);
      },
      onCommit: () => {
        const Se = ze.current;
        if (ze.current = null, Ie(null), we(null), !!Se)
          if (Se.kind === "move") {
            const oe = i.find(
              (Pt) => Pt.id === Se.targetTrackId
            );
            oe && oe.kind !== Se.sourceTrackKind ? Re(
              s === "zh-CN" ? `「${ps(Se.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${Se.sourceTrackKind} clip onto ${oe.kind} track`
            ) : oe && oe.locked ? Ue(oe) : L && (Se.currentStartFrame !== Se.origStartFrame || Se.targetTrackId !== Se.sourceTrackId) && L(
              Se.clipId,
              Se.targetTrackId,
              Dt(Se.currentStartFrame, ie)
            );
          } else Se.kind === "trim-in" && K ? Se.deltaFrames !== 0 && K(
            Se.clipId,
            "in",
            Dt(Se.deltaFrames, ie)
          ) : Se.kind === "trim-out" && K && Se.deltaFrames !== 0 && K(
            Se.clipId,
            "out",
            Dt(Se.deltaFrames, ie)
          );
      },
      onCommitError: (Se) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", Se), Re(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ne.current = wt;
  }, O = (c, F) => {
    const $ = F.timelineStart.value, P = Math.max(1, Bt(F, ie)), J = $ + P, I = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let Ne;
    if (I && I.width > 0) {
      const Ct = Math.min(
        1,
        Math.max(0, (c.clientX - I.left) / I.width)
      );
      Ne = Math.round(Ct * je);
    } else
      Ne = Math.round($ + P / 2);
    const Be = We(Ne, {
      excludeClipId: F.id,
      laneWidthPx: I?.width
    }), dt = Xa(ie);
    return P >= dt * 2 ? Math.min(J - dt, Math.max($ + dt, Be.frame)) : Math.min(J - 1, Math.max($ + 1, Be.frame));
  }, ge = (c, F, $) => {
    if (re === "blade") {
      if (c.stopPropagation(), Ue(F)) return;
      const P = $.timelineStart.value, J = Math.max(1, Bt($, ie)), se = P + J, I = Xa(ie), Ne = Ee && Ee.clipId === $.id ? Ee.frame : O(c, $);
      if (J < I * 2 || Ne - P < I || se - Ne < I) {
        Re(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), Z(null);
        return;
      }
      B ? B($.id, Ne) : (w(Dt(Ne, ie)), _($.id)), Z(null);
      return;
    }
    g($.id);
  }, mt = (c, F, $) => {
    if (!k) return;
    const P = c.kind === "audio" ? "audio" : "video", J = F ? i.find((I) => I.id === F) : (() => {
      const I = i.filter((Be) => Be.kind === P);
      return I.find((Be) => !Be.locked) ?? I[0];
    })();
    if (!J) return;
    if (J.kind !== P) {
      Re(
        s === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ps(J.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (Ue(J)) return;
    k(J.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: $ ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(ie * 4)),
      mode: "insert"
    });
    const se = ct.get(J.id);
    Re(
      s === "zh-CN" ? `已将素材插入到 ${se?.shortLabel ?? J.name}` : `Inserted media onto ${se?.shortLabel ?? J.name}`
    );
  }, kt = (c, F) => {
    c.preventDefault();
    const $ = c.dataTransfer?.getData("application/x-ovs-media");
    if ($)
      try {
        const P = JSON.parse($), J = c.currentTarget.getBoundingClientRect(), se = J.width > 0 ? Math.min(1, Math.max(0, (c.clientX - J.left) / J.width)) : 0, I = Math.round(se * je);
        mt(P, F.id, I);
      } catch {
      }
  }, gt = r.useCallback(() => {
    const c = le.current;
    if (!c || !G) {
      le.current = null, Fe(null);
      return;
    }
    const F = c.text.trim();
    if (!F) {
      le.current = null, Fe(null);
      return;
    }
    const $ = Math.max(0, Math.round(c.startFrame)), P = Math.max($ + 1, Math.round(c.endFrame));
    le.current = null, Fe(null), G(c.trackId, c.clipId, {
      id: c.cueId,
      range: qa(
        Dt($, ie),
        Dt(P - $, ie)
      ),
      text: F
    });
  }, [G, ie]), Et = r.useCallback(() => {
    le.current = null, Fe(null);
  }, []), _t = (c) => {
    if (Ue(c) || !G) return;
    const F = c.clips[0];
    if (!F) return;
    const $ = Math.max(0, o.value), P = Math.max(12, Math.round(ie * 2)), J = `cue_custom_${Date.now().toString(36).slice(-5)}`, se = {
      id: J,
      range: qa(
        Dt($, ie),
        Dt(P, ie)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    G(c.id, F.id, se), N.current.open();
    const I = {
      trackId: c.id,
      clipId: F.id,
      cueId: J,
      text: se.text,
      startFrame: $,
      endFrame: $ + P
    };
    le.current = I, Fe(I);
  }, $t = f.filter(
    (c) => Ws(c, he)
  ), Ot = y.slice(-3).reverse(), ea = Ot.length > 0 ? Ot.map((c) => ({
    id: c.id,
    name: Jt[c.role].displayNameZh,
    color: Jt[c.role].colorHex,
    text: c.summaryZh
  })) : $t.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), ta = (c) => $t.find((F) => F.targetAnchor === c) ?? null, ca = (c) => {
    const F = qn(c.id, 36), $ = F.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${$} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: F.map((P, J) => {
          const se = Math.max(2, P * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: J * 4 + 0.5,
              y: (14 - se) / 2,
              width: 2.5,
              height: se,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            J
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${re === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": re,
      "data-snapping-enabled": S ? "true" : "false",
      "data-track-density": Qe,
      style: {
        "--aio-track-row-height": `${Bs[Qe]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: ea.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : ea.map((c) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: c.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: c.name }),
                /* @__PURE__ */ e.jsx("span", { children: c.text })
              ] }, c.id)) }),
              tt && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: tt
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
                  className: `aio-tool-btn ${re === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": re === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    be("select"), Z(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${re === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": re === "blade",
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
                className: `aio-tool-btn ${S ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": S,
                title: "磁吸对齐开关 (N)",
                onClick: () => Ce((c) => !c),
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
                disabled: bt || !u,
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
                disabled: bt || !u || !D,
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
                disabled: bt,
                onClick: te,
                children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: bt,
                onClick: T,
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
                disabled: !p || !Q,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => Q?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !d || !q,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => q?.(),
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
                onClick: () => et((c) => !c),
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
                children: la(o)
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
                value: o.value,
                onChange: (c) => w(Dt(Number(c.target.value), ie))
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
                ].map((c) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Qe === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": Qe === c.id,
                    title: `${s === "zh-CN" ? c.zh : c.en} (${c.px}px)`,
                    onClick: () => Je(c.id),
                    children: s === "zh-CN" ? c.zh : c.en
                  },
                  c.id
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
                  disabled: M <= qt,
                  onClick: () => ft((c) => ds(c, "out")),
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
                  min: qt,
                  max: Xt,
                  step: na,
                  value: M,
                  onChange: (c) => ft(Number(c.target.value))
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
                  disabled: M >= Xt,
                  onClick: () => ft((c) => ds(c, "in")),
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
                  onClick: () => ve(1),
                  children: s === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ae ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ae,
                title: ae ? s === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ee?.(),
                children: ae ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ve && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ae.map((c) => {
            const F = Yt(c.label), $ = (c.durationFrames / Math.max(1, ie)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (P) => {
                  P.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(c)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: F }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    $,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${c.mediaAssetId}`,
                      onClick: () => mt(c),
                      children: s === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              c.mediaAssetId
            );
          }) })
        ] }),
        bt && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: Ze, children: /* @__PURE__ */ e.jsxs(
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
                      disabled: !E,
                      onClick: () => E?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: Ke,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": rt,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: h,
                    children: [
                      Me.map((c) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${c.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${c.pct}%` },
                          children: c.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: c.label })
                        },
                        c.frame
                      )),
                      ue !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, ue / Math.max(1, je) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${qe}%` },
                          title: la(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const F = ct.get(c.id), $ = F?.anchor ?? `track:${c.id}`, P = F?.shortLabel ?? c.name, J = ta($), se = ce !== null && ce.kind === "move" && ce.targetTrackId === c.id && ce.sourceTrackId !== c.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${se ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": $,
                    style: J ? {
                      boxShadow: `inset 0 0 0 1.5px ${J.colorHex}`,
                      background: `${J.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: P }),
                          J && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${$}`,
                              style: { background: J.colorHex },
                              children: J.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          c.kind === "subtitle" && G && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => _t(c),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${c.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${c.id}`,
                              "aria-pressed": c.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => R?.(c.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${c.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${c.id}`,
                              "aria-pressed": c.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => A(c.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${c.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${c.id}`,
                              "aria-pressed": c.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => X(c.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${c.id}`,
                          onDragOver: (I) => I.preventDefault(),
                          onDrop: (I) => kt(I, c),
                          onMouseLeave: () => {
                            Ee?.trackId === c.id && Z(null);
                          },
                          children: [
                            c.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${c.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            Ge.filter((I) => I.isDownbeat).map((I) => {
                              const Ne = Math.min(
                                100,
                                I.frame / Math.max(1, je) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${Ne}%` },
                                  "aria-hidden": "true"
                                },
                                `${c.id}-${I.id}`
                              );
                            }),
                            ue !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, ue / Math.max(1, je) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ee && Ee.trackId === c.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ee.frame / Math.max(1, je) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${qe}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (I) => I.subtitleCues.map((Ne) => {
                                const Be = Ne.range.startTime.value, dt = Math.max(1, Ne.range.duration.value), Ct = Be / Math.max(1, je) * 100, It = Math.max(
                                  8,
                                  dt / Math.max(1, je) * 100
                                ), it = $e !== null && $e.cueId === Ne.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${it ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${Ne.id}`,
                                    style: {
                                      left: `${Ct}%`,
                                      width: `${It}%`,
                                      opacity: c.muted ? 0.45 : 1
                                    },
                                    onClick: () => g(I.id),
                                    onDoubleClick: (xe) => {
                                      if (xe.stopPropagation(), Ue(c)) return;
                                      N.current.open();
                                      const Ye = {
                                        trackId: c.id,
                                        clipId: I.id,
                                        cueId: Ne.id,
                                        text: Ne.text,
                                        startFrame: Be,
                                        endFrame: Be + dt
                                      };
                                      le.current = Ye, Fe(Ye);
                                    },
                                    children: it ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (xe) => xe.stopPropagation(),
                                        onPointerDown: (xe) => xe.stopPropagation(),
                                        onBlur: (xe) => {
                                          const Ye = xe.relatedTarget, Te = !!(Ye && xe.currentTarget.contains(Ye));
                                          N.current.handleBlur(
                                            Te,
                                            gt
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
                                              value: $e.text,
                                              onChange: (xe) => {
                                                const Ye = xe.target.value;
                                                Fe((Te) => {
                                                  const wt = Te ? { ...Te, text: Ye } : null;
                                                  return le.current = wt, wt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), N.current.handleKeyDown(
                                                  xe.key,
                                                  gt,
                                                  Et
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
                                              value: $e.startFrame,
                                              onChange: (xe) => {
                                                const Ye = Number(xe.target.value);
                                                Fe((Te) => {
                                                  const wt = Te ? { ...Te, startFrame: Ye } : null;
                                                  return le.current = wt, wt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), N.current.handleKeyDown(
                                                  xe.key,
                                                  gt,
                                                  Et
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
                                              value: $e.endFrame,
                                              onChange: (xe) => {
                                                const Ye = Number(xe.target.value);
                                                Fe((Te) => {
                                                  const wt = Te ? { ...Te, endFrame: Ye } : null;
                                                  return le.current = wt, wt;
                                                });
                                              },
                                              onKeyDown: (xe) => {
                                                (xe.key === "Enter" || xe.key === "Escape") && (xe.preventDefault(), N.current.handleKeyDown(
                                                  xe.key,
                                                  gt,
                                                  Et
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
                                                  gt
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
                            ) : c.clips.map((I) => {
                              const Ne = ce?.clipId === I.id, Be = Ne ? ce.currentStartFrame : I.timelineStart.value, dt = Ne ? ce.currentDurationFrames : Math.max(1, Bt(I, ie)), Ct = Be / Math.max(1, je) * 100, It = Math.max(
                                4,
                                dt / Math.max(1, je) * 100
                              ), it = I.id === u, xe = `clip:${I.id}`, Ye = ta(xe);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": it,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Be,
                                  "data-clip-duration-frames": dt,
                                  "data-ovs-target": xe,
                                  className: `timeline-clip ${xi(c.kind)} ${it ? "clip-selected" : ""} ${Ne ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${Ct}%`,
                                    width: `${It}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ...Ye ? {
                                      borderColor: Ye.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ye.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Te) => j(Te, "move", c, I),
                                  onMouseMove: (Te) => {
                                    if (re !== "blade" || c.locked) return;
                                    const wt = O(Te, I);
                                    Z({
                                      trackId: c.id,
                                      clipId: I.id,
                                      frame: wt
                                    });
                                  },
                                  onClick: (Te) => ge(Te, c, I),
                                  onKeyDown: (Te) => {
                                    (Te.key === "Enter" || Te.key === " ") && (Te.preventDefault(), g(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Te) => j(Te, "trim-in", c, I)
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
                                      Ye && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Ye.colorHex },
                                          children: Ye.displayNameZh
                                        }
                                      )
                                    ] }),
                                    c.kind === "audio" && ca(I),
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
                                        children: gi(ce.deltaFrames, ie)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Te) => j(Te, "trim-out", c, I)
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
                  c.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const Ni = {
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
function yi(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Us({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: u = [],
  activeCompareCandidateId: f,
  onSelectOption: y,
  onFreeformReply: p,
  onToggleSplitComparePatch: d,
  onToggleAutoApprovePolicy: x,
  onRollbackConflictAudit: b
}) {
  const [g, w] = r.useState(""), [_, B] = r.useState({}), L = Ni[a.triggerKind], K = i ?? rn, D = [...a.options].sort((E, k) => E.recommended && !k.recommended ? -1 : !E.recommended && k.recommended ? 1 : 0), z = s ? Math.round(
    s.steps.reduce((E, k) => {
      const G = _[k.stepId], Q = G?.enabledByUser ?? k.enabledByUser, q = !!G?.downgradeToLocal;
      return !Q || q || k.routeTier !== "external_paid_hero" ? E : E + k.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, T = (E) => {
    E.preventDefault();
    const k = g.trim();
    k && (p(a, k), w(""));
  }, R = n?.candidates[0] ?? null, A = Yt(a.pausedNodeId), X = new Set(u), U = (o ?? []).filter(
    (E) => !X.has(E.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${L.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": L.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? L.badgeZh : L.badgeEn }),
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
                    (z ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((E) => {
                const k = _[E.stepId], G = k?.enabledByUser ?? E.enabledByUser, Q = !!k?.downgradeToLocal, q = yi(E, Q);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${G ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${E.stepId}`,
                    "data-route-tier": Q ? "local_zero_cost" : E.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: G,
                            onChange: (W) => B((H) => ({
                              ...H,
                              [E.stepId]: {
                                ...H[E.stepId],
                                enabledByUser: W.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: E.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${q.cls}`, children: q.label }),
                        E.routeTier === "external_paid_hero" && !Q && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${E.stepId}`,
                            onClick: () => B((W) => ({
                              ...W,
                              [E.stepId]: {
                                ...W[E.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  E.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: n.failingQcItemsZh.map((E) => /* @__PURE__ */ e.jsx("li", { children: E }, E)) })
              ] }),
              R && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    R.score.weightedTotal,
                    " 分"
                  ] }),
                  d && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${f === R.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => d(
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
                ].map((E) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: E.label }),
                    /* @__PURE__ */ e.jsx("span", { children: E.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${E.val}%` }
                    }
                  ) })
                ] }, E.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((E, k) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${E.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      k + 1,
                      " ",
                      E.origin === "hybrid_merged" ? "融合最优" : E.authorBotIds.map((G) => Yt(G)).join(" + "),
                      " · ",
                      E.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      E.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                E.candidateId
              )) }),
              x && /* @__PURE__ */ e.jsx(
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
                        onChange: (E) => x(E.target.checked)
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
              U.length > 0 && b && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: U.slice(-2).map((E, k) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  k + 1,
                  " · ",
                  E.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${E.auditId}`,
                    onClick: () => b(E.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, E.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: D.map((E) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${E.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${E.optionId}`,
            "data-action-type": E.actionType,
            onClick: () => y(a, E, _),
            children: E.labelZh
          },
          E.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: T, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: g,
              onChange: (E) => w(E.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function ji(t) {
  const a = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(a) || a !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function Qt(t, a = 0) {
  if (a >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const s = new Uint8Array(t.length), n = new Int32Array(t.length), i = [];
  for (let d = 0; d < t.length; d++)
    t[d] === "\\" && /[\\`*_[\]()]/.test(t[d + 1] ?? "") ? s[++d] = 1 : t[d] === "(" ? i.push(d) : t[d] === ")" && i.length && (n[i.pop()] = d);
  const o = new Int32Array(t.length + 1), u = new Int32Array(t.length + 1), f = new Int32Array(t.length + 1);
  for (let d = t.length - 1; d >= 0; d--)
    o[d] = t[d] === "`" ? d : o[d + 1], u[d] = !s[d] && t[d] === "*" ? d : u[d + 1], f[d] = !s[d] && t[d] === "]" ? d : f[d + 1];
  const y = [];
  let p = 0;
  for (let d = 0; d < t.length; d++) {
    let x, b;
    if (s[d + 1])
      b = d + 1, x = t[b];
    else if (t[d] === "`" && o[d + 1] > d + 1)
      b = o[d + 1], x = /* @__PURE__ */ e.jsx("code", { children: t.slice(d + 1, b) }, d);
    else if (t[d] === "[") {
      const g = f[d + 1];
      if (g <= d + 1 || t[g + 1] !== "(" || (b = n[g + 1], b <= g + 2)) continue;
      const w = ji(t.slice(g + 2, b)), _ = Qt(t.slice(d + 1, g), a + 1);
      x = w ? /* @__PURE__ */ e.jsx("a", { href: w, target: "_blank", rel: "noopener noreferrer", children: _ }, d) : /* @__PURE__ */ e.jsx(r.Fragment, { children: _ }, d);
    } else if (t[d] === "*") {
      const g = t[d + 1] === "*", w = d + (g ? 2 : 1), _ = u[w] ?? 0;
      if (_ <= w || g && t[_ + 1] !== "*") continue;
      const B = Qt(t.slice(w, _), a + 1);
      b = _ + (g ? 1 : 0), x = g ? /* @__PURE__ */ e.jsx("strong", { children: B }, d) : /* @__PURE__ */ e.jsx("em", { children: B }, d);
    } else continue;
    y.push(t.slice(p, d), x), p = b + 1, d = b;
  }
  return y.push(t.slice(p)), y;
}
const Vs = /^\s*```/, Zs = /^\s*(#{1,6})\s+(.+)$/, za = /^\s*([-*]|(\d+)\.)\s+(.+)$/, oa = /^\s*>\s?/, hs = (t) => Vs.test(t) || Zs.test(t) || za.test(t) || oa.test(t);
function La(t) {
  const a = t.trim(), s = [];
  let n = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && s.push(a.slice(n, i).trim()), n = i + 1);
  return n < a.length && s.push(a.slice(n).trim()), s;
}
function ki(t, a) {
  if (!t.includes("|") || !a?.includes("-")) return;
  const s = La(t), n = La(a);
  if (!s.length || s.length !== n.length || !n.every((o) => /^:?-+:?$/.test(o))) return;
  const i = n.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const bs = (t) => Qt(t.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function fs(t) {
  return t.map((a, s) => /* @__PURE__ */ e.jsxs(r.Fragment, { children: [
    s > 0 && /* @__PURE__ */ e.jsx("br", {}),
    Qt(a)
  ] }, s));
}
function Ci({ text: t }) {
  const a = t.split(/\r\n?|\n/), s = [];
  let n = 0;
  for (; n < a.length; ) {
    const i = n, o = a[n++];
    if (!o.trim()) continue;
    const u = o.match(Zs), f = o.match(za), y = ki(o, a[n]);
    if (Vs.test(o)) {
      const p = [];
      for (; n < a.length && !/^\s*```\s*$/.test(a[n]); ) p.push(a[n++]);
      n < a.length && n++, s.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: p.join(`
`) }) }, i));
    } else if (u) {
      const p = u[1].length === 1 ? "h1" : u[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ e.jsx(p, { children: Qt(u[2]) }, i));
    } else if (f) {
      const p = f[2] !== void 0, d = [f[3]];
      for (; ; ) {
        const b = a[n]?.match(za);
        if (!b || p !== (b[2] !== void 0)) break;
        d.push(b[3]), n++;
      }
      const x = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ e.jsx(x, { start: p ? Number(f[2]) : void 0, children: d.map((b, g) => /* @__PURE__ */ e.jsx("li", { children: Qt(b) }, g)) }, i));
    } else if (oa.test(o)) {
      const p = [o.replace(oa, "")];
      for (; n < a.length && oa.test(a[n]); ) p.push(a[n++].replace(oa, ""));
      s.push(/* @__PURE__ */ e.jsx("blockquote", { children: fs(p) }, i));
    } else if (y) {
      n++;
      const p = [];
      for (; n < a.length && a[n].trim() && !hs(a[n]); )
        p.push(La(a[n++]));
      s.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: y.cells.map((d, x) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: y.align[x] }, children: bs(d) }, x)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: p.map((d, x) => /* @__PURE__ */ e.jsx("tr", { children: y.cells.map((b, g) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: y.align[g] }, children: bs(d[g] ?? "") }, g)) }, x)) })
      ] }) }, i));
    } else {
      const p = [o];
      for (; n < a.length && a[n].trim() && !hs(a[n]); ) p.push(a[n++]);
      s.push(/* @__PURE__ */ e.jsx("p", { children: fs(p) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function wi(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function Si(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function Ii({ messageId: t, steps: a, live: s }) {
  const n = r.useRef(null);
  return r.useEffect(() => {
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
function Mi(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && s.set(o.label, (s.get(o.label) ?? 0) + 1);
  const i = [Array.from(s, ([o, u]) => u > 1 ? `${o} ×${u}` : o).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const _i = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Ti = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Ei(t) {
  return Jt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function $i(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function No({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: u = null,
  guardrailMessage: f,
  permissionMode: y = "ask_before_generating",
  budgetGuard: p = Ms,
  costLedger: d = [],
  activeExecutionPlan: x = null,
  pendingNeedsMeCards: b = [],
  conflictSessions: g = [],
  autoApprovePolicy: w,
  conflictAuditLog: _ = [],
  rolledBackAuditIds: B = [],
  initialCostLedgerOpen: L = !1,
  roomTitle: K = null,
  roomMode: D = "local_builtin_studio",
  orcaGroupTitle: z,
  orcaConnected: T = !1,
  discoveredBots: R,
  defaultResponderBotId: A = "director-bot",
  roomMessages: X = [],
  harnessManifest: U,
  continueInOrcaNote: E = null,
  orcaDispatchFeedback: k,
  queuedFollowUps: G = [],
  nativeFollowUp: Q = !1,
  canRetryOrcaReply: q,
  onRetryOrcaReply: W,
  canUndoChatActions: H,
  onUndoChatActions: V,
  onAdoptChatActions: Y,
  initialTeamMenuOpen: ae = !1,
  initialMoreMenuOpen: ee = !1,
  initialMembersPopoverOpen: re = !1,
  onSetDefaultResponderBotId: be,
  onOpenManageBotsDrawer: S,
  onOpenImportOrcaGroupWizard: Ce,
  onOpenCreateTeamTemplateWizard: M,
  onContinueInOrca: ve,
  onRetryOrcaDispatch: pe,
  onPickAttachments: Oe,
  onDropAttachments: Qe,
  onSendRoomMessage: Je,
  onInterruptTurn: ye,
  onQueueFollowUp: Ve,
  onRunFourBotDemo: et,
  onSendInstruction: Ee,
  onAcceptPatch: Z,
  onRetryPatch: ue,
  onRejectPatch: we,
  onToggleComparePatch: ce,
  onPromoteTakeProposal: Ie,
  onChangePermissionMode: $e,
  onUpdateBudgetCap: Fe,
  onSelectNeedsMeOption: tt,
  onFreeformNeedsMeReply: at,
  onToggleSplitCompareCandidate: st,
  onToggleAutoApprovePolicy: pt,
  onRollbackConflictAudit: Ke,
  shotRoutingPreview: Ze = null,
  onOpenModelSettings: ot
}) {
  const [_e, He] = r.useState(""), [De, ze] = r.useState(ae), [le, N] = r.useState(ee), [ne, me] = r.useState(
    re
  ), [he, Re] = r.useState(L), [ie, rt] = r.useState([]), [je, Rt] = r.useState(null), [bt, ct] = r.useState(!1), [Ge, Le] = r.useState(!1), [Ae, Me] = r.useState(!1), [qe, Xe] = r.useState(), [ut, ft] = r.useState(-1), [jt, vt] = r.useState([]), We = r.useRef(), [lt, Ue] = r.useState({}), v = r.useRef(null), m = r.useRef(null), te = r.useRef(null), fe = r.useRef(null), h = r.useRef(!0), j = r.useRef(0), O = X.some((l) => l.turnTrace?.state === "working"), [ge, mt] = r.useState(Date.now), kt = r.useRef(null), gt = r.useRef(null), Et = Is(d);
  r.useEffect(() => {
    const l = fe.current;
    l && h.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [X]), r.useEffect(() => {
    if (!O) return;
    mt(Date.now());
    const l = setInterval(() => mt(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [O]);
  const _t = R?.filter((l) => l.origin === "orca_real_bot") ?? [], $t = D === "orca_linked_group" ? _t.filter(Ja) : [], Ot = $t.length > 0 ? $t : ln(A), ea = qe?.query ?? "", ta = $t.filter(({ displayName: l }) => l.toLowerCase().includes(ea)), ca = /* @__PURE__ */ new Set([...jt, ...[...X].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), F = [
    ...dn.some((l) => l.includes(ea)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(ca).flatMap((l) => ta.filter(({ botId: C }) => C === l))
  ], $ = ta.filter(({ botId: l }) => !ca.has(l)), P = [...F, ...$], J = !!(qe && P.length);
  r.useEffect(() => {
    if (We.current === void 0 || !kt.current) return;
    const l = We.current;
    We.current = void 0, kt.current.focus(), kt.current.setSelectionRange(l, l);
  }, [_e]);
  const se = $t.filter((l) => !l.paused).length, I = $t.length > 0 ? "orca_linked_group" : "local_builtin_studio", Ne = I === "local_builtin_studio" && _t.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    _t.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Ce, children: "导入已有团队" })
  ] }), Be = Ot.find((l) => l.botId === A) ?? Ot[0] ?? null, dt = U ?? cn({
    roomMode: I,
    orcaConnected: T,
    linkedBotCount: se
  }), Ct = [...X].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), It = () => {
    ze(!1), N(!1), me(!1);
  }, it = () => {
    Xe(void 0), Le(!1), Me(!1), Re(!1);
  }, xe = De || le || ne || J || Ge || Ae || he;
  r.useEffect(() => {
    if (!xe) return;
    const l = (de) => {
      de.key === "Escape" && (It(), it());
    }, C = (de) => {
      const ke = de.target;
      if (ke instanceof Node) {
        if (!v.current?.contains(ke)) {
          It(), it();
          return;
        }
        m.current?.contains(ke) || It(), te.current?.contains(ke) || it();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", C), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", C);
    };
  }, [xe]);
  const Ye = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Te = (l, C) => {
    const de = l.slice(0, C), ke = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(de), nt = ke?.[1]?.toLowerCase();
    if (nt === void 0 || nt.includes(" ") && !$t.some(({ displayName: ua }) => ua.toLowerCase().startsWith(nt))) {
      Xe(void 0);
      return;
    }
    const ht = C - (ke?.[1]?.length ?? 0) - 1, Ft = l[ht - 1];
    if (Ft && /[._%+@-]/.test(Ft)) {
      Xe(void 0);
      return;
    }
    qe?.start === ht && qe.end === C && qe.query === nt || (Xe({ start: ht, end: C, query: nt }), ft(-1), Me(!1), Re(!1));
  }, wt = (l, C) => {
    He(l), l.startsWith("/") ? (Le(!0), Xe(void 0), Me(!1), Re(!1)) : (Le(!1), Te(l, C));
  }, Se = async (l) => {
    Rt(null);
    try {
      const C = await l();
      rt((de) => [...new Map(
        [...de, ...C].map((ke) => [ke.filePath, ke])
      ).values()].slice(0, 16));
    } catch (C) {
      Rt(C instanceof Error ? C.message : String(C));
    }
  }, oe = (l) => Se(
    async () => l.map((C) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: mn(C.name),
      filePath: C.name,
      displayName: C.name,
      ...C.type ? { mimeType: C.type } : {},
      sizeBytes: C.size
    }))
  ), Pt = (l) => {
    l.preventDefault(), ct(!1);
    const C = Array.from(l.dataTransfer.files);
    C.length && (Qe ? Se(() => Qe(C)) : oe(C));
  }, Ht = (l = !1) => {
    const C = _e.trim();
    if (!(!C && ie.length === 0)) {
      if (l && !Q && Ve) {
        Ve(C), He(""), kt.current && (kt.current.style.height = "auto");
        return;
      }
      Je ? Je({
        content: C,
        ...ie.length > 0 ? { attachments: ie } : {}
      }) : Ee(C), He(""), rt([]), it(), kt.current && (kt.current.style.height = "auto");
    }
  }, zt = (l) => {
    l.preventDefault(), Ht(!1);
  }, At = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (J) {
        if (l.key === "Escape") {
          l.preventDefault(), Xe(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const C = P.length, de = ut < 0 ? l.key === "ArrowDown" ? 0 : C - 1 : (ut + (l.key === "ArrowDown" ? 1 : -1) + C) % C;
          ft(de), document.getElementById(`mention-option-${P[de]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const C = P[Math.max(ut, 0)];
          C && St(C);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), Ht(!!Ct));
    }
  }, St = (l) => {
    if (!qe) return;
    const C = `@${l.displayName} `, de = _e.slice(qe.end).replace(/^ +/, "");
    We.current = qe.start + C.length, He(_e.slice(0, qe.start) + C + de), l.botId !== "everyone" && vt((ke) => [l.botId, ...ke.filter((nt) => nt !== l.botId)]), Xe(void 0);
  }, Tt = (l) => {
    Ue((C) => ({
      ...C,
      [l]: !C[l]
    }));
  }, Wt = () => {
    $e?.(y === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, Ut = Be ? Be.displayName : "分镜导演", aa = dt.mcpServers[0], ya = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Vt = I === "orca_linked_group" ? `${se} 位真实 Bot 已连接 · 默认负责人：${Ut}` : `本地协作模式 · 默认负责人：${Ut}（连接 Orca 后可切换真实团队）`, sa = new Set(B), Zt = [..._].reverse().find((l) => !sa.has(l.auditId)), Xs = n.length > 0 || i.length > 0, Ka = X.length > 0 || b.length > 0 || !!(Ze && Ze.length > 0) || !!(Zt && Ke), ja = `$${Et.toFixed(2)}/$${$i(
    p.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: v,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": I,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: m,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${se > 0 && T ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": se > 0 && T ? "green" : "muted",
                    title: z ? `${z} · ${Vt}` : Vt,
                    "aria-label": z ? `${z} · ${Vt}` : Vt
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": z ? !0 : void 0, title: z ?? ya, children: z ? `Orca Group · ${z}` : ya }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": ne,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Ut}）`,
                    onClick: () => {
                      const l = !ne;
                      It(), me(l);
                    },
                    children: [
                      I === "local_builtin_studio" ? "内置预览 · " : "",
                      Ot.length,
                      " 人"
                    ]
                  }
                ),
                b.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      b.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${De ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": De,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !De;
                      It(), ze(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${le ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": le,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !le;
                      It(), N(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              ne && /* @__PURE__ */ e.jsxs(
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
                        Ut,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: I === "orca_linked_group" ? `${se} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ot.map((l) => {
                      const C = l.botId === Be?.botId, de = T && l.origin === "orca_real_bot" && Ja(l) && !l.paused, ke = de ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${C ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(C),
                          "data-online-dot": de ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${ke}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : de ? "在线" : "待命"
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
                                  be?.(l.botId), me(!1);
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
              De && /* @__PURE__ */ e.jsxs(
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
                          ze(!1), Ce?.();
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
                          ze(!1), M?.();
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
                          ze(!1), S?.();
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
                          ze(!1), ve?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    aa && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${aa.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: aa.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              le && /* @__PURE__ */ e.jsxs(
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
                          N(!1), et("brand-15s-flagship");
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
                          N(!1), et("tech-unboxing-15s");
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
                          N(!1), et("mood-color-demo");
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
                          N(!1), it(), Re((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          ja,
                          "）"
                        ]
                      }
                    ),
                    ot && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          N(!1), ot();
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
        Ne,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: fe,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? h.current = !0 : l.scrollTop < j.current && (h.current = !1), j.current = l.scrollTop;
            },
            onClick: It,
            children: [
              E && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: E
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
              !Ka && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Ne,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: _i.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Je ? Je({ content: l }) : Ee(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              X.map((l) => {
                const C = l.turnTrace, de = C?.actionExecution, ke = k?.[l.messageId], nt = !!lt[l.messageId], ht = C?.state === "working", Ft = C?.activitySteps?.length ? C.activitySteps : C ? wi(C) : [], ua = [...Ft].reverse().find((xt) => xt.kind === "tool" && xt.state === "running"), Ga = [...Ft].reverse().find((xt) => xt.kind === "assistant_note"), ma = ht && C.agentStatusDetail === "waiting_approval", ka = Si(C?.startedAtMs, ht ? Math.max(ge, C.startedAtMs ?? 0) : C?.completedAtMs), Ys = ma ? "等待确认中" : ua ? `正在执行：${ua.label}` : "思考中", Js = !ht || l.content !== Ga?.label && l.content !== Ga?.detail && !(C.orcaChatId && Ft.length && l.content.startsWith("已发送给「"));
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
                            children: Ti[C.state]
                          }
                        )
                      ] }),
                      ht && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${l.messageId}`, title: C.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Ys,
                        Ft.length > 0 && ` · ${Ft.length} 步`,
                        ka !== void 0 && ` · ${ka}s`
                      ] }),
                      Ft.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !ht && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": nt,
                            onClick: () => Tt(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: nt ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Mi(Ft, ka) })
                            ]
                          }
                        ),
                        (ht || nt) && /* @__PURE__ */ e.jsx(Ii, { messageId: l.messageId, steps: Ft, live: ht })
                      ] }),
                      Js && (C?.state === "done" && l.senderType === "bot" ? /* @__PURE__ */ e.jsx(Ci, { text: l.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content })),
                      de && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: de.summaryZh }),
                        de.status === "applied" && H?.(de.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => V?.(l.messageId), children: "撤销" }),
                        de.status === "proposed" && de.pendingActions?.some((xt) => xt.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Y?.(l.messageId), children: "采纳到时间轴" }),
                        de.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { title: de.warnings?.join(`
`), children: [
                          "已跳过 ",
                          de.skippedCount,
                          " 项"
                        ] }),
                        de.pendingActions?.map((xt, Qs) => xt.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          xt.prompt
                        ] }, Qs))
                      ] }),
                      l.senderType === "system" && l.content === un && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Ce,
                          children: "导入已有团队"
                        }
                      ),
                      C?.orcaChatId && (C.state === "blocked" || ma) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        ma && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        C.state === "blocked" && q?.(l.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => W?.(l.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => ve?.({
                          botId: l.senderId,
                          chatId: C.orcaChatId,
                          environment: C.orcaChatEnvironment
                        }), children: ma ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      ke && /* @__PURE__ */ e.jsxs("div", { role: "error" in ke ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ke ? `未能派单到 Orca：${ke.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${ke.messageId}`,
                        "error" in ke && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => pe?.(l), children: "重试" }),
                        "error" in ke && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => ve?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map((xt) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        xt.displayName
                      ] }, xt.attachmentId)) }),
                      C?.thinkingSummary && !ht && /* @__PURE__ */ e.jsxs(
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
                          children: C.artifactLinks.map((xt) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            xt.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            xt.labelZh
                          ] }, xt.artifactId))
                        }
                      ),
                      C && !C.orcaChatId && (C.state === "working" || C.state === "thinking" || C.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${l.messageId}`,
                          onClick: () => ye?.(l.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  l.messageId
                );
              }),
              Ze && Ze.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Ze.reduce((l, C) => l + C.estimatedCostUsd, 0).toFixed(2),
                        Ze.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Ze.map((l, C) => {
                      const de = l.chosenChannel === "local_motion_graphic_ae";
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
                                className: de ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: de ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((ke) => Yt(ke)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              b.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: b.map((l) => {
                const C = l.conflictId ? g.find(
                  (ke) => ke.conflictId === l.conflictId
                ) ?? null : null, de = (l.planId && x?.planId === l.planId, x);
                return /* @__PURE__ */ e.jsx(
                  Us,
                  {
                    locale: t,
                    card: l,
                    activePlan: de,
                    conflictSession: C,
                    autoApprovePolicy: w,
                    conflictAuditLog: _,
                    rolledBackAuditIds: B,
                    activeCompareCandidateId: u,
                    onSelectOption: (ke, nt, ht) => tt?.(ke, nt, ht),
                    onFreeformReply: (ke, nt) => at?.(ke, nt),
                    onToggleSplitComparePatch: st,
                    onToggleAutoApprovePolicy: pt,
                    onRollbackConflictAudit: Ke
                  },
                  l.decisionId
                );
              }) }),
              Zt && Ke && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Zt.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Zt.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Ke(Zt.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Ka && Xs && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((l) => {
                    const C = Ei(l.authorBotId), de = o === l.patchId;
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
                                onClick: () => Z(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${de ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => ce(l.patchId),
                                children: de ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => ue(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => we(l.patchId),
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
                        borderLeftColor: Jt["director-bot"].colorHex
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
                              children: Jt["director-bot"].displayNameZh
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
                            onClick: () => Ie(l.clipId, l.takeId),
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
            ref: te,
            className: `ovs-composer-dock${bt ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: zt,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), ct(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && ct(!1);
            },
            onDrop: Pt,
            children: [
              he && /* @__PURE__ */ e.jsxs(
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
                        ja
                      ] })
                    ] }),
                    Fe && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${p.runCostCapUsd === l.run ? "aio-btn-active" : ""}`,
                          onClick: () => Fe(l.run, l.proj),
                          children: l.label
                        },
                        l.label
                      )),
                      ot && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: ot,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: d.slice(-6).map((l) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Yt(l.stepId),
                        " ·",
                        " ",
                        Yt(l.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (l.actualCostUsd ?? l.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, l.entryId)) })
                  ]
                }
              ),
              !Oe && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: gt,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    oe(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              je && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                je
              ] }),
              J && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", F], ["BOTS", $]].map(([l, C]) => C.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: l }),
                    C.map((de, ke) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${de.botId}`,
                        "data-testid": `mention-option-${de.botId}`,
                        "aria-selected": P[Math.max(ut, 0)]?.botId === de.botId,
                        onMouseDown: (nt) => nt.preventDefault(),
                        onClick: () => St(de),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ke % 3}`, children: de.botId === "everyone" ? "👥" : de.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: de.displayName }),
                          de.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      de.botId
                    ))
                  ] }, l))
                }
              ),
              Ge && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: dt.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        He(`${l.command} `), Le(!1);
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
              Ae && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: dt.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${l.skillId}`,
                      onClick: () => {
                        He(l.triggerPromptZh), Me(!1);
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
                ie.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: ie.map((l) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => rt(
                                (C) => C.filter(
                                  (de) => de.attachmentId !== l.attachmentId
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
                G.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      G.length,
                      "）：",
                      G[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: kt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Ut}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: _e,
                    "aria-autocomplete": "list",
                    "aria-controls": J ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": J && ut >= 0 ? `mention-option-${P[ut]?.botId}` : void 0,
                    onChange: (l) => {
                      wt(l.target.value, l.target.selectionStart), Ye(l.target);
                    },
                    onSelect: (l) => {
                      const C = l.currentTarget;
                      C.selectionStart === C.selectionEnd && !C.value.startsWith("/") ? Te(C.value, C.selectionStart) : Xe(void 0);
                    },
                    onKeyDown: At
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
                              it(), Oe ? Se(Oe) : gt.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${J ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const l = kt.current;
                              if (!l || (l.focus(), J)) return;
                              it();
                              const { selectionStart: C, selectionEnd: de } = l, ke = _e.slice(0, C), nt = ke + (ke && !/[\s\p{P}]$/u.test(ke) ? " @" : "@"), ht = nt + _e.slice(de);
                              We.current = nt.length, He(ht), Te(ht, nt.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ge ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const l = !Ge;
                              it(), Le(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ae ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !Ae;
                              it(), Me(l);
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
                            className: `ovs-composer-pill-btn ${y === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": y,
                            "aria-pressed": y === "generate_without_asking",
                            title: y === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: Wt,
                            children: y === "plan_only" ? "仅计划" : y === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        $e && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-composer-pill-btn",
                            "aria-pressed": y === "plan_only",
                            onClick: () => $e(y === "plan_only" ? "ask_before_generating" : "plan_only"),
                            children: "仅计划"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${he ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": he,
                            title: `点击展开费用账本（单次上限 $${p.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const l = !he;
                              it(), Re(l);
                            },
                            children: ja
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
                              onClick: () => ye?.(Ct.messageId),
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
                              onClick: () => Ht(!0),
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
function Fi(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function xs(t, a, s, n, i, o, u, f, y) {
  const p = Fi(t) ? t.mediaRef.uri : void 0, d = t?.mediaRef.kind === "image", x = p ? u?.[p] : void 0, [b, g] = r.useState(), w = x ?? (b?.uri === p && b?.projectFilePath === y ? b?.url : void 0), [_, B] = r.useState(), L = r.useRef(null), K = t ? Pe(t.sourceRange.startTime) + Math.min(Math.max(0, Pe(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, D = r.useRef({ sourceTime: K, playing: s, muted: n });
  return D.current = { sourceTime: K, playing: s, muted: n }, r.useEffect(() => {
    if (!p || x || !f) return;
    let z = !0;
    return f(p).then((T) => {
      z && g({ uri: p, url: T, projectFilePath: y });
    }).catch(() => {
    }), () => {
      z = !1;
    };
  }, [p, x, f, y]), r.useEffect(() => {
    if (!w || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(w)) return;
    const z = document.createElement("canvas");
    z.width = i, z.height = o;
    const T = z.getContext("2d", { willReadFrequently: !0 });
    if (!T) return;
    const R = (k, G, Q) => {
      if (!G || !Q) return;
      const q = Math.min(i / G, o / Q);
      T.fillStyle = "#000", T.fillRect(0, 0, i, o), T.drawImage(k, (i - G * q) / 2, (o - Q * q) / 2, G * q, Q * q), B({ url: w, frame: T.getImageData(0, 0, i, o) });
    };
    if (d) {
      const k = new Image();
      return k.crossOrigin = "anonymous", k.onload = () => R(k, k.naturalWidth, k.naturalHeight), k.src = w, () => {
        k.onload = null, k.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    L.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let X;
    const U = () => {
      !A.seeking && A.readyState >= 2 && R(A, A.videoWidth, A.videoHeight);
    }, E = () => {
      L.current === A && (U(), X = A.requestVideoFrameCallback(E));
    };
    return A.onloadedmetadata = () => vs(A, D.current, !0), A.onloadeddata = U, A.onseeked = U, A.requestVideoFrameCallback ? X = A.requestVideoFrameCallback(E) : A.ontimeupdate = U, A.src = w, () => {
      L.current = null, X !== void 0 && A.cancelVideoFrameCallback(X), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [w, d, i, o]), r.useEffect(() => {
    L.current && vs(L.current, D.current);
  }, [w, t?.id, K, s, n]), _?.url === w ? _?.frame : void 0;
}
function vs(t, { sourceTime: a, playing: s, muted: n }, i = !1) {
  if (t.muted = n, s || t.pause(), !t.readyState) return;
  const o = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (s && !i ? 0.15 : 2e-3) && (t.currentTime = o), s && t.paused && t.play().catch(() => {
  });
}
const Va = 0.25, Za = 4, $a = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], gs = [0.5, 1, 1.5, 2, 3], Nt = 480, yt = 270;
function Ns(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(Va, Math.min(Za, t));
  return Math.round(a * 100) / 100;
}
function ys(t, a) {
  if (a === "in")
    return $a.find((n) => n > t + 1e-4) ?? Za;
  for (let s = $a.length - 1; s >= 0; s -= 1) {
    const n = $a[s];
    if (n < t - 1e-4)
      return n;
  }
  return Va;
}
function Di(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Fa(t, a) {
  const s = va(t.rate), n = va(a);
  return s.num === n.num && s.den === n.den ? t.value : Ss(t, a, "nearest").value;
}
function Ri(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Fa(a, n)), o = t.filter((p) => p.kind === "subtitle");
  if (o.length === 0) return [];
  const u = o.some((p) => p.solo), f = o.filter(
    (p) => !p.muted && (!u || p.solo)
  ), y = [];
  for (const p of f)
    for (const d of p.clips)
      if (d.enabled)
        for (const x of d.subtitleCues) {
          if (!x.text || x.text.trim().length === 0) continue;
          const b = Math.max(0, Fa(x.range.startTime, n)), g = Math.max(1, Fa(x.range.duration, n)), w = b + g;
          b <= i && i < w && y.push(x);
        }
  return y;
}
function Ai(t, a, s) {
  const n = Math.max(0, Pe(s));
  let i = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || g.muted)) {
      for (const w of g.clips) {
        if (!w.enabled) continue;
        const _ = Pe(w.timelineStart), B = _ + Math.max(0.04, Pe(w.sourceRange.duration));
        if (n >= _ - 1e-4 && n <= B + 1e-4) {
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
  const o = Pe(i.timelineStart), u = Math.max(0.04, Pe(i.sourceRange.duration)), f = o + u;
  if (n < o - 1e-4 || n > f + 1e-4)
    return null;
  const y = t.tracks.find(
    (g) => g.clips.some((w) => w.id === i.id)
  ), p = y ? [...y.clips].sort(
    (g, w) => Pe(g.timelineStart) - Pe(w.timelineStart)
  ) : [], d = p.findIndex((g) => g.id === i.id), x = d > 0 ? p[d - 1] ?? null : null, b = d >= 0 && d < p.length - 1 ? p[d + 1] ?? null : null;
  if (i.transitionIn) {
    const g = i.transitionIn, w = Math.max(0.04, Math.min(g.durationSec, u * 0.5)), _ = n - o;
    if (_ >= -1e-4 && _ <= w + 1e-4) {
      const B = Math.max(0.02, Math.min(0.98, _ / w)), L = Qa(g.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: g,
        progress: B,
        displayNameZh: L.displayNameZh,
        displayNameEn: L.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: B,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: x?.id,
          toSeed: i.id,
          fadeFromBlack: x === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const g = i.transitionOut, w = Math.max(0.04, Math.min(g.durationSec, u * 0.5)), _ = f - w;
    if (n >= _ - 1e-4 && n <= f + 1e-4) {
      const B = Math.max(0.02, Math.min(0.98, (n - _) / w)), L = Qa(g.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: g,
        progress: B,
        displayNameZh: L.displayNameZh,
        displayNameEn: L.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: B,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: i.id,
          toSeed: b?.id,
          fadeToBlack: b === null
        }
      };
    }
  }
  return null;
}
function js(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Rn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Fs(n.data), o = An.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    nameZh: i.nameZh,
    nameEn: i.nameEn,
    params: o.success ? o.data : i.defaultParams
  };
}
function Oi(t, a, s, n) {
  const i = Math.max(0, Pe(s));
  let o = null, u = null;
  for (const p of t.tracks)
    if (!(p.kind !== "video" || p.muted)) {
      for (const d of p.clips) {
        if (!d.enabled) continue;
        const x = Pe(d.timelineStart), b = Math.max(0.04, Pe(d.sourceRange.duration)), g = x + b;
        if (i >= x - 1e-4 && i <= g + 1e-4) {
          const w = js(d);
          if (w) {
            o = d, u = w;
            break;
          }
        }
      }
      if (o && u)
        break;
    }
  if (o && u) {
    const p = Pe(o.timelineStart), d = Math.max(0, i - p), x = Math.min(u.params.durationSec, d);
    return {
      ...u,
      clipId: o.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: x
    };
  }
  if (n)
    return null;
  const f = js(a);
  if (!a || !f)
    return null;
  const y = Math.min(
    f.params.durationSec,
    Math.max(0.35, f.params.durationSec * 0.35)
  );
  return {
    ...f,
    clipId: a.id,
    mode: "audition",
    localTimeSec: y
  };
}
function ks(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = hn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Ds(n.data), o = bn.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    titleZh: i.title,
    titleEn: i.titleEn,
    params: o.success ? o.data : i.defaultParams
  };
}
function Pi(t, a, s, n) {
  const i = Math.max(0, Pe(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled || !f.mathExplainer) continue;
        const y = Pe(f.timelineStart), p = Math.max(0.04, Pe(f.sourceRange.duration));
        if (i >= y - 1e-4 && i <= y + p + 1e-4) {
          const d = ga(f.mathExplainer.templateId);
          return {
            clipId: f.id,
            scene: f.mathExplainer,
            titleZh: d.title,
            titleEn: d.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              f.mathExplainer.durationSec,
              Math.max(0, i - y)
            )
          };
        }
      }
  if (n || !a?.mathExplainer) return null;
  const o = ga(a.mathExplainer.templateId);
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
function zi(t, a, s, n) {
  const i = Math.max(0, Pe(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled || !f.motion3D) continue;
        const y = Pe(f.timelineStart), p = Math.max(0.04, Pe(f.sourceRange.duration));
        if (i >= y - 1e-4 && i <= y + p + 1e-4) {
          const d = Na(f.motion3D.presetId);
          return {
            clipId: f.id,
            scene: f.motion3D,
            titleZh: d.title,
            titleEn: d.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(f.motion3D.durationSec, Math.max(0, i - y))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const o = Na(a.motion3D.presetId);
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
function Li(t, a, s, n) {
  const i = Math.max(0, Pe(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const f of u.clips) {
        if (!f.enabled) continue;
        const y = Pe(f.timelineStart), p = Math.max(0.04, Pe(f.sourceRange.duration));
        if (i >= y - 1e-4 && i <= y + p + 1e-4) {
          const d = ks(f);
          if (d)
            return {
              clipId: f.id,
              ...d,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(d.params.durationSec, Math.max(0, i - y))
            };
        }
      }
  if (n) return null;
  const o = ks(a);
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
function yo({
  locale: t,
  embedBotChat: a = !0,
  project: s,
  activeClip: n,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: u,
  resolveMediaPlaybackUrl: f,
  projectFilePath: y,
  luts: p,
  playhead: d,
  isPlaying: x,
  canUndo: b,
  canRedo: g,
  cursorsHidden: w,
  splitCompareOpen: _,
  splitPositionPct: B,
  comparePatch: L,
  isExpanded: K = !1,
  onToggleExpand: D,
  onImportMedia: z,
  onOpenProject: T,
  onGenerateFirstShot: R,
  onTogglePlay: A,
  onUndo: X,
  onRedo: U,
  onToggleCursorsHidden: E,
  onToggleSplitCompare: k,
  onChangeSplitPosition: G
}) {
  const [Q, q] = r.useState("16:9"), [W, H] = r.useState(!1), [V, Y] = r.useState("fit"), [ae, ee] = r.useState(1), [re, be] = r.useState({
    x: 0,
    y: 0
  }), [S, Ce] = r.useState(!1), [M, ve] = r.useState({ width: 0, height: 0 }), pe = r.useRef(null), Oe = r.useRef(null), Qe = r.useRef(null), Je = r.useRef(null), ye = r.useRef(null), Ve = r.useRef(null), et = r.useRef(null), Ee = r.useRef(null), Z = r.useRef(null), ue = r.useRef(null), [we, ce] = r.useState(!1);
  r.useEffect(() => {
    const m = pe.current;
    if (!m) return;
    (() => {
      const h = m.getBoundingClientRect();
      if (h.width > 0 && h.height > 0) {
        const j = Math.floor(h.width), O = Math.floor(h.height);
        ve(
          (ge) => ge.width === j && ge.height === O ? ge : { width: j, height: O }
        );
      }
    })();
    let fe = null;
    return typeof ResizeObserver < "u" && (fe = new ResizeObserver((h) => {
      const j = h[0];
      if (!j) return;
      const O = Math.floor(j.contentRect.width), ge = Math.floor(j.contentRect.height);
      O > 0 && ge > 0 && ve(
        (mt) => mt.width === O && mt.height === ge ? mt : { width: O, height: ge }
      );
    }), fe.observe(m)), () => {
      fe?.disconnect();
    };
  }, []);
  const Ie = r.useMemo(() => {
    if (M.width <= 0 || M.height <= 0) return null;
    const m = Di(Q), te = Math.max(1, M.width - 4), fe = Math.max(1, M.height - 4), h = Math.max(1, Math.floor(Math.min(te, fe * m))), j = Math.max(1, Math.floor(h / m));
    return { width: h, height: j };
  }, [M.width, M.height, Q]), $e = V === "fit" ? 1 : ae, Fe = V === "custom" && ae > 1, tt = r.useMemo(() => {
    if (!Fe) return { maxX: 0, maxY: 0 };
    const m = Ie?.width ?? Nt, te = Ie?.height ?? yt, fe = M.width > 0 ? M.width : m, h = M.height > 0 ? M.height : te;
    return {
      maxX: Math.max(0, Math.round((m * ae - fe) / 2)),
      maxY: Math.max(0, Math.round((te * ae - h) / 2))
    };
  }, [Fe, Ie, M.width, M.height, ae]), at = r.useCallback(
    (m, te) => ({
      x: Math.max(-tt.maxX, Math.min(tt.maxX, Math.round(m))),
      y: Math.max(-tt.maxY, Math.min(tt.maxY, Math.round(te)))
    }),
    [tt.maxX, tt.maxY]
  ), st = r.useMemo(
    () => Fe ? at(re.x, re.y) : { x: 0, y: 0 },
    [Fe, at, re.x, re.y]
  ), pt = r.useCallback(() => {
    Y("fit"), ee(1), be({ x: 0, y: 0 });
  }, []), Ke = r.useCallback((m) => {
    const te = Ns(m);
    Y("custom"), ee(te), te <= 1 && be({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const m = pe.current;
    if (!m) return;
    const te = (fe) => {
      if (!(fe.ctrlKey || fe.metaKey)) return;
      fe.preventDefault();
      const h = fe.deltaY < 0 ? 1.2 : 1 / 1.2;
      Y("custom"), ee((j) => {
        const O = Ns(j * h);
        return O <= 1 && be({ x: 0, y: 0 }), O;
      });
    };
    return m.addEventListener("wheel", te, { passive: !1 }), () => {
      m.removeEventListener("wheel", te);
    };
  }, []), r.useEffect(() => () => {
    Ee.current?.(), Ee.current = null;
  }, []);
  const Ze = r.useMemo(() => da(p), [p]), ot = r.useMemo(
    () => Ri(
      s.tracks,
      d,
      s.settings.fps
    ),
    [s.tracks, d, s.settings.fps]
  ), _e = r.useMemo(
    () => Ai(s, n, d),
    [s, n, d]
  ), He = Pe(d), De = (m) => m ? s.tracks.flatMap((te) => te.clips).find((te) => te.id === m && te.enabled) : void 0, ze = s.tracks.filter((m) => m.kind === "video" && !m.muted).flatMap((m) => m.clips).find((m) => {
    const te = He - Pe(m.timelineStart);
    return m.enabled && te >= 0 && te < Pe(m.sourceRange.duration);
  }), le = i && !x ? n : ze, N = !!le, ne = _e?.blendOptions, me = le && (le.id === ne?.fromSeed || le.id === ne?.toSeed) ? ne : void 0, he = me ? De(le?.id === me.fromSeed ? me.toSeed : me.fromSeed) : void 0, Re = xs(
    le,
    le ? He - Pe(le.timelineStart) : 0,
    x,
    !1,
    Nt,
    yt,
    u,
    f,
    y
  ), ie = _e?.transition.durationSec ?? 0, rt = he ? Pe(he.sourceRange.duration) : 0, je = (he?.id === me?.fromSeed ? rt - ie : 0) + ie * (me?.progress ?? 0), Rt = xs(
    he?.id !== le?.id ? he : null,
    je,
    !1,
    !0,
    Nt,
    yt,
    u,
    f,
    y
  ), bt = r.useMemo(() => ({
    ...le ? { [le.id]: Re ?? Oa(le, Nt, yt) } : {},
    ...he ? { [he.id]: Rt ?? Oa(he, Nt, yt) } : {}
  }), [le, Re, he, Rt]), ct = !!(Rs(le?.id, bt, me) || le?.metadata?.storyboard === !0), Ge = r.useMemo(
    () => Oi(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), Le = r.useMemo(
    () => zi(s, n, d, x),
    [s, n, d, x]
  ), Ae = r.useMemo(
    () => Pi(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), Me = r.useMemo(
    () => Li(
      s,
      n,
      d,
      x
    ),
    [s, n, d, x]
  ), qe = r.useMemo(() => {
    if (!_ || !o)
      return null;
    const m = L ?? {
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
      const te = pn(s, {
        ...m,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: te.nodeGraphs.find((h) => h.id === o.id) ?? te.nodeGraphs[0] ?? o,
        luts: da(te.luts),
        label: m.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Ze,
        label: m.summaryZh ?? "Bot 新方案"
      };
    }
  }, [_, o, L, s, Ze]);
  r.useEffect(() => {
    let m = !1;
    const te = os(), fe = os();
    return Ve.current = te, et.current = fe, Promise.all([
      te.initialize(Qe.current),
      fe.initialize(ye.current)
    ]).then(() => {
      m || ce(!0);
    }), () => {
      m = !0, te.dispose(), fe.dispose(), Ve.current = null, et.current = null;
    };
  }, []), r.useEffect(() => {
    const m = s.nodeGraphs.find((fe) => fe.id === le?.nodeGraphId) ?? o;
    !we || !m || !ct || !is(m)?.ok || (rs({
      graph: m,
      luts: Ze,
      activeClip: le ?? null,
      width: Nt,
      height: yt,
      renderer: Ve.current ?? void 0,
      transitionBlend: me,
      decodedFrames: bt
    }), _ && qe && ye.current && (et.current?.attachFallbackCanvas(ye.current), is(qe.graph)?.ok && rs({
      graph: qe.graph,
      luts: qe.luts,
      activeClip: le ?? null,
      width: Nt,
      height: yt,
      renderer: et.current ?? void 0,
      transitionBlend: me,
      decodedFrames: bt
    })));
  }, [
    we,
    ct,
    o,
    Ze,
    le,
    s.nodeGraphs,
    bt,
    d,
    _,
    qe,
    me
  ]), r.useEffect(() => {
    const m = Je.current;
    if (!m) return;
    const te = m.getContext("2d");
    if (!te) return;
    if (Ae) {
      const h = On({
        scene: Ae.scene,
        timeSec: Ae.localTimeSec,
        width: Nt,
        height: yt
      });
      ha(te, h);
      return;
    }
    if (Le) {
      const h = Pn({
        scene: Le.scene,
        timeSec: Le.localTimeSec,
        width: Nt,
        height: yt
      });
      ha(te, h);
      return;
    }
    if (Me) {
      const h = zn({
        templateId: Me.templateId,
        timeSec: Me.localTimeSec,
        params: Me.params,
        width: Nt,
        height: yt
      });
      ha(te, h);
      return;
    }
    if (!Ge) {
      te.clearRect(0, 0, Nt, yt);
      return;
    }
    const fe = Ln({
      templateId: Ge.templateId,
      timeSec: Ge.localTimeSec,
      params: Ge.params,
      width: Nt,
      height: yt
    });
    ha(te, fe);
  }, [Ae, Le, Me, Ge]);
  const Xe = (m) => {
    const te = Oe.current;
    if (!te) return;
    const fe = te.getBoundingClientRect();
    if (fe.width <= 0) return;
    const h = Math.round(
      Math.max(0, Math.min(100, (m - fe.left) / fe.width * 100))
    );
    G(h);
  }, ut = (m) => {
    if (m.stopPropagation(), m.preventDefault(), ue.current = m.pointerId, H(!0), typeof m.currentTarget.setPointerCapture == "function")
      try {
        m.currentTarget.setPointerCapture(m.pointerId);
      } catch {
      }
    Xe(m.clientX);
  }, ft = (m) => {
    W && (ue.current !== null && typeof m.pointerId == "number" && m.pointerId !== ue.current || (m.stopPropagation(), Xe(m.clientX)));
  }, jt = (m) => {
    if (W && !(ue.current !== null && typeof m.pointerId == "number" && m.pointerId !== ue.current) && (m.stopPropagation(), ue.current = null, H(!1), typeof m.currentTarget.releasePointerCapture == "function"))
      try {
        m.currentTarget.releasePointerCapture(m.pointerId);
      } catch {
      }
  }, vt = (m) => {
    if (!Fe || typeof m.button == "number" && m.button !== 0 || m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]'))
      return;
    m.preventDefault(), Ee.current?.(), Ee.current = null;
    const te = m.currentTarget, fe = m.pointerId;
    if (Z.current = fe, typeof te.setPointerCapture == "function")
      try {
        te.setPointerCapture(fe);
      } catch {
      }
    const h = m.clientX, j = m.clientY, O = st.x, ge = st.y, mt = (Et) => {
      const _t = Et;
      if (Z.current !== null && typeof _t.pointerId == "number" && _t.pointerId !== Z.current || !Number.isFinite(_t.clientX) || !Number.isFinite(_t.clientY))
        return;
      const $t = _t.clientX - h, Ot = _t.clientY - j;
      be(at(O + $t, ge + Ot));
    }, kt = () => {
      if (Z.current = null, typeof window < "u" && (window.removeEventListener("pointermove", mt), window.removeEventListener("pointerup", gt), window.removeEventListener("pointercancel", gt), window.removeEventListener("blur", gt)), typeof te.releasePointerCapture == "function")
        try {
          te.releasePointerCapture(fe);
        } catch {
        }
    }, gt = (Et) => {
      Et.type !== "blur" && Z.current !== null && typeof Et.pointerId == "number" && Et.pointerId !== Z.current || (Ee.current = null, kt(), Ce(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", mt), window.addEventListener("pointerup", gt), window.addEventListener("pointercancel", gt), window.addEventListener("blur", gt)), Ee.current = kt, Ce(!0);
  }, We = Math.max(0, Math.min(100, B)), lt = V === "custom" && gs.some((m) => Math.abs(m - ae) < 1e-4), Ue = V === "fit" ? "fit" : String(ae), v = {
    ...Ie ? {
      width: `${Ie.width}px`,
      height: `${Ie.height}px`
    } : {},
    ...V === "custom" ? {
      transform: `translate3d(${st.x}px, ${st.y}px, 0) scale(${$e})`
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
                  disabled: V === "custom" && ae <= Va,
                  onClick: () => Ke(ys($e, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Ue,
                  onChange: (m) => {
                    const te = m.target.value;
                    te === "fit" ? pt() : Ke(Number(te));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    V === "custom" && !lt && /* @__PURE__ */ e.jsxs("option", { value: String(ae), children: [
                      Math.round(ae * 100),
                      "%"
                    ] }),
                    gs.map((m) => /* @__PURE__ */ e.jsxs("option", { value: String(m), children: [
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
                  disabled: V === "custom" && ae >= Za,
                  onClick: () => Ke(ys($e, "in")),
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
                  onClick: pt,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${_ ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": _,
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
                onClick: E,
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
              ref: pe,
              className: `aio-viewport-stage-box ${Fe ? "aio-viewport-pannable" : ""} ${S ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Oe,
                  className: `aio-viewport-frame aio-aspect-${Q.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": V,
                  "data-preview-zoom-scale": $e.toFixed(2),
                  "data-preview-pan-x": String(st.x),
                  "data-preview-pan-y": String(st.y),
                  style: v,
                  onDragOver: (m) => {
                    !N && z && m.dataTransfer.types.includes("Files") && m.preventDefault();
                  },
                  onDrop: (m) => {
                    !N && z && m.dataTransfer.files.length && (m.preventDefault(), z(Array.from(m.dataTransfer.files)));
                  },
                  onPointerDown: vt,
                  onDoubleClick: (m) => {
                    m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]') || pt();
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
                            disabled: !z,
                            onClick: () => z?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: R, children: "AI 生成首镜" }),
                        T && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: T, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: a ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    N && !ct && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: le?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Qe,
                        width: Nt,
                        height: yt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": le?.metadata?.storyboard === !0 ? le.name : void 0,
                        "data-decoded-media": Re ? "true" : void 0,
                        "data-active-transition-preset": _e?.transition.presetId ?? "",
                        hidden: !ct,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Je,
                        width: Nt,
                        height: yt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ge?.templateId ?? "",
                        "data-motion-window-mode": Ge?.mode ?? "",
                        hidden: !N,
                        "aria-hidden": "true"
                      }
                    ),
                    N && _e && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${_e.displayNameZh} ${Math.round(_e.progress * 100)}%` : `Transition · ${_e.displayNameEn} ${Math.round(_e.progress * 100)}%`
                      }
                    ),
                    N && !_e && Ae && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ae.titleZh}` : `Math Motion · ${Ae.titleEn}`
                      }
                    ),
                    N && !_e && !Ae && Le && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Le.titleZh}` : `3D · ${Le.titleEn}`
                      }
                    ),
                    N && !_e && !Ae && !Le && Me && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Me.titleZh}` : `Motion Canvas · ${Me.titleEn}`
                      }
                    ),
                    N && !_e && !Ae && !Le && !Me && Ge && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ge.nameZh}` : `Motion · ${Ge.nameEn}`
                      }
                    ),
                    N && ot.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: ot.map((m) => /* @__PURE__ */ e.jsx(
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
                    N && _ && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${We}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: ye,
                                  width: Nt,
                                  height: yt,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !ct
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
                              "aria-valuenow": We,
                              tabIndex: 0,
                              style: { left: `${We}%` },
                              onMouseDown: (m) => m.stopPropagation(),
                              onDoubleClick: (m) => m.stopPropagation(),
                              onPointerDown: ut,
                              onPointerMove: ft,
                              onPointerUp: jt,
                              onPointerCancel: jt,
                              onKeyDown: (m) => {
                                m.key === "ArrowLeft" ? (m.preventDefault(), G(Math.max(0, We - 5))) : m.key === "ArrowRight" && (m.preventDefault(), G(Math.min(100, We + 5)));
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
          N && _ && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: We,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (m) => G(Number(m.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              We,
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
                disabled: !g,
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
                onClick: A,
                children: x ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: la(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((m) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${Q === m ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${m}`,
              onClick: () => q(m),
              children: m
            },
            m
          )) })
        ] })
      ]
    }
  );
}
function jo({
  generationCard: t,
  locale: a,
  open: s,
  connectedMemberCount: n = 0,
  project: i,
  activeClip: o,
  activeGraph: u,
  luts: f,
  onToggleOpen: y,
  onUpdateColorGrade: p,
  onUpdateLut3d: d,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: b,
  onApplyMotionTemplate: g,
  onSetClipTransition: w,
  onApplyCommercialMotion: _,
  onClearCommercialMotion: B,
  onApplyMotion3D: L,
  onClearMotion3D: K,
  onApplyProgrammaticMotion: D,
  onClearProgrammaticMotion: z,
  manimProbe: T = null,
  onApplyMathExplainer: R,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: X
}) {
  const [U, E] = r.useState(
    cs[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [k, G] = r.useState("in"), [Q, q] = r.useState("circleopen"), [W, H] = r.useState(0.6), [V, Y] = r.useState("kinetic_title"), [ae, ee] = r.useState(
    Ma[0].defaultParams.title
  ), [re, be] = r.useState(
    Ma[0].defaultParams.subtitle
  ), [S, Ce] = r.useState(320), [M, ve] = r.useState("#38BDF8"), pe = ss[0], [Oe, Qe] = r.useState(pe.id), [Je, ye] = r.useState(
    pe.defaultScene.headline
  ), [Ve, et] = r.useState(
    pe.defaultScene.subtitle
  ), [Ee, Z] = r.useState(
    pe.defaultScene.accentColor
  ), [ue, we] = r.useState(
    pe.defaultScene.cameraOrbitDeg
  ), [ce, Ie] = r.useState(
    pe.defaultPostprocessing
  ), $e = ns[0], [Fe, tt] = r.useState($e.id), [at, st] = r.useState(
    $e.defaultParams.title
  ), [pt, Ke] = r.useState(
    $e.defaultParams.subtitle
  ), [Ze, ot] = r.useState($e.defaultParams.bpm), [_e, He] = r.useState(
    $e.defaultParams.accentColor
  ), De = es[0], [ze, le] = r.useState(De.id), [N, ne] = r.useState(
    De.defaultScene.title
  ), [me, he] = r.useState(
    De.defaultScene.subtitle
  ), [Re, ie] = r.useState(
    De.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [rt, je] = r.useState(
    De.defaultScene.accentColor
  ), Rt = (v) => {
    le(v);
    const m = ga(v);
    ne(m.defaultScene.title), he(m.defaultScene.subtitle), ie(
      m.defaultScene.equations[0] ?? m.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), je(m.defaultScene.accentColor);
  }, bt = (v) => {
    Qe(v);
    const m = Na(v);
    ye(m.defaultScene.headline), et(m.defaultScene.subtitle), Z(m.defaultScene.accentColor), we(m.defaultScene.cameraOrbitDeg), Ie(m.defaultPostprocessing);
  }, ct = (v) => {
    tt(v);
    const m = Ds(v);
    st(m.defaultParams.title), Ke(m.defaultParams.subtitle), ot(m.defaultParams.bpm), He(m.defaultParams.accentColor);
  }, Ge = (v) => {
    Y(v);
    const m = Fs(v);
    ee(m.defaultParams.title), be(m.defaultParams.subtitle), Ce(m.defaultParams.kpiValue), ve(m.defaultParams.accentColor);
  }, Le = u?.nodes.find((v) => v.kind === "color_grade"), Ae = u?.nodes.find((v) => v.kind === "lut_3d"), Me = Le && Le.kind === "color_grade" ? Le.params : fn, qe = da(f), Xe = i.audioMixSpec, ut = Xe && Xe.targetLufs <= -15 ? -16 : -14, ft = Xe?.ducking.enabled ?? !0, jt = Xe?.ducking.attenuationDb ?? -8, vt = i.tracks.find((v) => v.kind === "subtitle"), We = vt?.clips[0] ?? null, lt = We?.subtitleCues[0] ?? null, Ue = (v) => {
    !u || !Le || Le.kind !== "color_grade" || p(u.id, Le.id, {
      ...Me,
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
            onClick: y,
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
                    Me.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Me.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (v) => Ue({ exposure: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Me.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Me.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (v) => Ue({ contrast: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Me.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Me.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (v) => Ue({ saturation: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Me.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Me.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (v) => Ue({ temperature: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Me.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Me.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (v) => {
                        const m = Number(v.target.value);
                        Ue({ lift: [m, m, m] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Me.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Me.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (v) => {
                        const m = Number(v.target.value);
                        Ue({ gamma: [m, m, m] });
                      }
                    }
                  )
                ] }),
                Ae && Ae.kind === "lut_3d" && u && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ae.params.lutId ?? "__none__",
                        onChange: (v) => d(
                          u.id,
                          Ae.id,
                          v.target.value === "__none__" ? null : v.target.value,
                          Ae.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          qe.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.title }, v.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Ae.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Ae.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (v) => d(
                          u.id,
                          Ae.id,
                          Ae.params.lutId,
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
                      onClick: () => x(-14, ft, jt),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ut === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, ft, jt),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: ft,
                      onChange: (v) => x(
                        ut,
                        v.target.checked,
                        jt
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    jt,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: b,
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
                            onClick: () => G("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${k === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => G("out"),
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
                            value: Q,
                            onChange: (v) => q(
                              v.target.value
                            ),
                            children: xn.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.presetId, children: a === "zh-CN" ? `${v.displayNameZh} (${v.presetId})` : v.displayNameEn }, v.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          W.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: W,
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
                            disabled: !o,
                            onClick: () => {
                              o && w?.(o.id, k, {
                                id: `tr_${o.id}_${k}`,
                                presetId: Q,
                                durationSec: W,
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
                          children: Ma.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${V === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${v.id}`,
                              onClick: () => Ge(v.id),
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
                            value: ae,
                            onChange: (v) => ee(v.target.value)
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
                            value: re,
                            onChange: (v) => be(v.target.value)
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
                              onChange: (v) => Ce(Math.max(0, Number(v.target.value) || 0))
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
                              onChange: (v) => ve(v.target.value)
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
                              o && _?.(o.id, V, {
                                title: ae.trim() || "ORCA VIDEO STUDIO",
                                subtitle: re,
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
                            disabled: !o || !o.metadata?.commercialMotion,
                            onClick: () => {
                              o && B?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ss.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Oe === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${v.id}`,
                              onClick: () => bt(v.id),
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
                                value: Je,
                                onChange: (v) => ye(v.target.value)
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
                                  onChange: (v) => et(v.target.value)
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
                                  value: Ee,
                                  onChange: (v) => Z(v.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              ue,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: ue,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (v) => we(Number(v.target.value))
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
                                  checked: ce.bloom.enabled,
                                  onChange: (v) => Ie((m) => ({
                                    ...m,
                                    bloom: { ...m.bloom, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                ce.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ce.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: ce.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (v) => Ie((m) => ({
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
                                  checked: ce.glitch.enabled,
                                  onChange: (v) => Ie((m) => ({
                                    ...m,
                                    glitch: { ...m.glitch, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(ce.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            ce.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ce.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (v) => Ie((m) => ({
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
                                  checked: ce.noise.enabled,
                                  onChange: (v) => Ie((m) => ({
                                    ...m,
                                    noise: { ...m.noise, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(ce.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            ce.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: ce.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (v) => Ie((m) => ({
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
                                  checked: ce.depthOfField.enabled,
                                  onChange: (v) => Ie((m) => ({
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
                                ce.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            ce.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: ce.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (v) => Ie((m) => ({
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
                                  checked: ce.vignette.enabled,
                                  onChange: (v) => Ie((m) => ({
                                    ...m,
                                    vignette: { ...m.vignette, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(ce.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            ce.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ce.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (v) => Ie((m) => ({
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
                                  checked: ce.godRays.enabled,
                                  onChange: (v) => Ie((m) => ({
                                    ...m,
                                    godRays: { ...m.godRays, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                ce.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ce.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: ce.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (v) => Ie((m) => ({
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
                                disabled: !o,
                                onClick: () => {
                                  if (!o) return;
                                  const v = Na(Oe);
                                  L?.(o.id, {
                                    ...v.defaultScene,
                                    presetId: Oe,
                                    headline: Je.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ve,
                                    accentColor: Ee,
                                    cameraOrbitDeg: ue,
                                    postprocessing: ce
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
                                  o && K?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ns.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Fe === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${v.id}`,
                              onClick: () => ct(v.id),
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
                                value: at,
                                onChange: (v) => st(v.target.value)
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
                                  value: Ze,
                                  onChange: (v) => ot(Math.max(40, Math.min(240, Number(v.target.value) || 120)))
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
                                  onChange: (v) => He(v.target.value)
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
                                  o && D?.(o.id, Fe, {
                                    title: at.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: pt,
                                    bpm: Ze,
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
                                disabled: !o || !o.metadata?.programmaticMotion,
                                onClick: () => {
                                  o && z?.(o.id);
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
                              className: `aio-manim-readiness-badge ${T?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": T?.healthy ? "true" : "false",
                              title: T?.healthy ? `Manim ${T.version ?? ""} (${T.binaryPath ?? "manim"})` : T?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: T?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: es.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ze === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${v.id}`,
                              onClick: () => Rt(v.id),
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
                                onChange: (v) => ne(v.target.value)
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
                                  value: Re,
                                  onChange: (v) => ie(v.target.value)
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
                                  onChange: (v) => je(v.target.value)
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
                                  const v = ga(ze), m = Re.trim(), te = m ? [m, ...v.defaultScene.equations.slice(1)] : [...v.defaultScene.equations];
                                  R?.(o.id, {
                                    ...v.defaultScene,
                                    templateId: ze,
                                    title: N.trim() || v.defaultScene.title,
                                    subtitle: me,
                                    equations: te,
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
                          onChange: (v) => E(v.target.value),
                          children: cs.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.name }, v.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && g(o.id, U);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    vt && We && lt && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: lt.text,
                          onChange: (v) => X(vt.id, We.id, {
                            ...lt,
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
const Bi = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ko({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: i,
  discoveredBots: o,
  boundProjectPath: u,
  probing: f,
  onClose: y,
  onRecheckHost: p,
  onOpenOrcaApp: d,
  onImportTeam: x,
  onBindAndWatchProject: b,
  onCopyText: g
}) {
  const [w, _] = r.useState(null), [B, L] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const K = n?.status ?? "not_installed", D = n?.installPluginCommand ?? vn, z = u ?? i?.boundProjectPath ?? null, T = i?.liveSyncPhase ?? (z ? "watching" : "unbound"), R = o.filter((k) => k.origin === "orca_real_bot"), A = R.filter((k) => k.signals.explicitProjectBinding || k.linkState === "linked_ready"), X = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void d().then(_),
      children: "在 Orca 中打开"
    }
  ), U = async () => {
    const k = await g(D);
    _(
      k ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${D}`
    );
  }, E = async () => {
    let k = z;
    if (k || (k = await b()), !k) return;
    const G = k, Q = gn({
      projectFilePath: G,
      projectName: s,
      userIntentZh: B.trim() || "请四位 Bot 协同优化当前视频工程"
    }), q = await g(Q);
    _(
      q ? `已复制多 Bot 协作指令（已嵌入工程路径：${G}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
              onClick: y,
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
            X,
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
              disabled: f,
              onClick: p,
              children: f ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        K === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: A.length > 0 ? Bi[T] ?? T : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${R.length} 位本机/远端真实 Bot` }),
          A.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: A.map((k) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: k.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: k.isRemoteHost ? `远端 · ${k.hostLabel ?? k.server?.name ?? k.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: k.paused ? "暂停" : k.linkState === "linked_ready" && n?.runtimeReachable ? "在线" : "待命" })
          ] }, k.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: z ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: B,
                onChange: (k) => L(k.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            X,
            A.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: x, children: "导入 Orca 团队" }),
            !z && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  b().then((k) => {
                    k && _(`已绑定并开启 Live Sync：${k}`);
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
                onClick: () => void E(),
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
const Hi = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Ks = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Wi(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", n = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), i = n.toUpperCase(), o = n.toLowerCase();
  if (i.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (i.includes("UNTRUSTED_REPO_PATH") || i.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (i.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (i.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (i.includes("AUTH_REQUIRED") || o.includes("not logged into any github hosts") || o.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (i.includes("REMOTE_CONFLICT") || o.includes("non-fast-forward") || o.includes("fetch first") || o.includes("updates were rejected") || o.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (i.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (i.includes("INVALID_BRANCH_NAME"))
    return o.includes("directly from") || o.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (i.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (i.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (i.includes("ETIMEDOUT") || i.includes("ECONNREFUSED") || o.includes("timed out") || o.includes("timeout") || o.includes("could not resolve host") || o.includes("failed to connect") || o.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (i.includes("GH_COMMAND_FAILED") || i.includes("GIT_COMMAND_FAILED"))
    return o.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const u = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !u || Ks.test(u) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : u;
}
function ia(t, a) {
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
function Co({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: i,
  statusMessage: o,
  onClose: u,
  onBindProject: f,
  onRunAction: y
}) {
  const [p, d] = r.useState(s?.repoFullName ?? ""), [x, b] = r.useState("variant/warm-cut"), [g, w] = r.useState("保存当前剪辑版本"), _ = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const T = s?.repoFullName;
    T && T !== _.current && (_.current = T, d((R) => R.trim().length === 0 ? T : R));
  }, [s?.repoFullName]), !t) return null;
  const B = s?.status ?? "not_connected", L = s?.pendingChangeSummary ?? [], K = {
    repoSlug: p,
    commitMessage: g,
    branchName: x
  }, D = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, z = o ? Ks.test(o) ? Wi(o) : o.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": B,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Hi[B] ?? B })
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
        B === "auth_required" && /* @__PURE__ */ e.jsxs(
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
              L.length,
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
                onChange: (T) => d(T.target.value)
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
                onChange: (T) => w(T.target.value)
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
                value: x,
                onChange: (T) => b(T.target.value)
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
              onClick: () => y(
                "init_backup",
                ia("init_backup", K)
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
              onClick: () => y(
                "connect_repo",
                ia("connect_repo", K)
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
              onClick: () => y(
                "commit_version",
                ia("commit_version", K)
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
              onClick: () => y(
                "create_variant_branch",
                ia("create_variant_branch", K)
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
              onClick: () => y(
                "open_review_pr",
                ia("open_review_pr", K)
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
function wo({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: i,
  diagnostics: o,
  statusNote: u,
  onClose: f,
  onOpenProjectFile: y,
  onNewProject: p,
  onSaveProjectFile: d,
  onSaveProjectFileAs: x,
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
          y && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: y,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          d && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: d,
              children: "保存工程"
            }
          ),
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: x,
              children: "另存为"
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
        u && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: u })
      ]
    }
  ) : null;
}
const Ui = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], Da = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function So({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: o,
  captureOverlayAssets: u,
  provider: f,
  onClose: y,
  onPlanExport: p,
  hostAdapter: d
}) {
  const [x, b] = r.useState(s), [g, w] = r.useState(!0), [_, B] = r.useState(!0), [L, K] = r.useState(
    "relative"
  ), [D, z] = r.useState("h264_videotoolbox"), [T, R] = r.useState(!1), [A, X] = r.useState("mp4"), [U, E] = r.useState(null), [k, G] = r.useState(!1), [Q, q] = r.useState(!1), [W, H] = r.useState(""), [V, Y] = r.useState(), ae = r.useRef(), ee = x === "local-render", re = !!d?.runLocalFfmpegExport, be = ee ? d?.runLocalFfmpegExport : void 0, S = D === "prores_ks" ? "mov" : A, Ce = r.useMemo(() => ({
    videoCodec: D,
    container: S,
    audioCodec: D === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${S}`
  }), [S, t.revision, D]), M = D === "prores_ks" && T, ve = r.useMemo(
    () => xa(t, x, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: _, mediaPathMode: L },
      localRender: Ce,
      alphaMode: M ? "straight" : "none",
      outputDir: i,
      overlayAssets: o,
      provider: f
    }),
    [
      t,
      x,
      g,
      _,
      L,
      Ce,
      M,
      i,
      o,
      f
    ]
  ), [pe, Oe] = r.useState(
    null
  ), [Qe, Je] = r.useState(!1);
  r.useEffect(() => {
    if (!a || be || x !== "local-render" || !u || o) {
      Oe(null), Je(!1);
      return;
    }
    let Z = !1;
    const ue = typeof AbortController < "u" ? new AbortController() : null;
    return Oe(null), Je(!0), Un(t, x, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: _, mediaPathMode: L },
      localRender: Ce,
      alphaMode: M ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: u,
      ...ue ? { signal: ue.signal } : {},
      provider: f
    }).then((we) => {
      Z || ue?.signal.aborted || Oe(we);
    }).catch(() => {
      Z || ue?.signal.aborted || Oe(null);
    }).finally(() => {
      Z || ue?.signal.aborted || Je(!1);
    }), () => {
      Z = !0, ue?.abort();
    };
  }, [
    a,
    t,
    x,
    g,
    _,
    L,
    Ce,
    be,
    M,
    i,
    o,
    u,
    f
  ]);
  const ye = pe ?? ve;
  r.useEffect(() => d?.onLocalFfmpegExportProgress?.(({ jobId: Z, percent: ue }) => {
    ae.current?.id === Z && Number.isFinite(ue) && E((we) => we === null ? null : Math.max(we, Math.min(ue, 100)));
  }), [d]);
  const Ve = async () => {
    if (!(!p || Q)) {
      q(!0), H("");
      try {
        ee ? (await p(x, {
          localRender: Ce,
          alphaMode: M ? "straight" : "none",
          outputDir: i,
          overlayAssets: o
        }), H("已生成离线导出方案。")) : await p(x);
      } catch {
        H("无法保存导出方案，请重试。");
      } finally {
        q(!1);
      }
    }
  }, et = () => {
    ae.current && (G(!0), ae.current.abort.abort(), d?.cancelLocalFfmpegExport?.(ae.current.id).catch(() => {
    }));
  }, Ee = async () => {
    if (!be || ae.current) return;
    const Z = crypto.randomUUID(), ue = new AbortController();
    ae.current = { id: Z, abort: ue }, E(0), Y(void 0);
    try {
      const we = {
        ...Ce,
        container: S,
        videoCodec: D,
        outputFileName: Ce.outputFileName,
        audioCodec: Ce.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, ce = o ?? await u?.(t, we, { outputDir: i, signal: ue.signal });
      ue.signal.throwIfAborted(), Y(await be({
        jobId: Z,
        project: t,
        spec: we,
        overlayAssets: ce,
        alphaMode: M ? "straight" : "none"
      }));
    } catch (we) {
      Y(ue.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: we instanceof Error ? we.message : "导出失败。" });
    } finally {
      ae.current = void 0, E(null), G(!1);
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
                    Qe && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${ye.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: ye.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    y && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: y,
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
                children: Hn.map((Z) => {
                  const ue = Z.format === x;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": ue,
                      className: `btn ${ue ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        b(Z.format), H("");
                      },
                      disabled: U !== null || Q,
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
                  x === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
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
                  x === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: _,
                          onChange: (Z) => B(Z.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Da,
                          value: L,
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
                  ee && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Da,
                          value: S,
                          disabled: D === "prores_ks" || U !== null,
                          onChange: (Z) => X(Z.target.value === "mov" ? "mov" : "mp4"),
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
                          style: Da,
                          value: D,
                          disabled: U !== null,
                          onChange: (Z) => z(
                            Z.target.value
                          ),
                          children: Ui.map((Z) => /* @__PURE__ */ e.jsx("option", { value: Z.value, children: Z.label }, Z.value))
                        }
                      )
                    ] }),
                    D === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          disabled: U !== null,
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
              !ee && ye.metrics.map((Z) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                Z.label,
                ": ",
                Z.value
              ] }, Z.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ye.fileName
              ] })
            ] }),
            (ee ? !re : ye.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: ee ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : ye.warnings.map((Z, ue) => /* @__PURE__ */ e.jsx("div", { children: Z }, ue))
              }
            ),
            ye.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: ee ? "导出参数无效，请检查项目和所选格式。" : ye.validationIssues.map((Z, ue) => /* @__PURE__ */ e.jsx("div", { children: Z }, ue))
              }
            ),
            !ee && /* @__PURE__ */ e.jsx(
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
                children: ye.content
              }
            ),
            be && U !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: U, max: 100 }),
              " ",
              U,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: k, onClick: et, children: k ? "正在取消…" : "取消导出" })
            ] }),
            be && V && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: V.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
              d?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                d?.revealExportedFile?.(V.outputPath).catch((Z) => {
                  Y({ ok: !1, code: "REVEAL_FAILED", message: Z instanceof Error ? Z.message : "无法显示导出文件。" });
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: W ? /* @__PURE__ */ e.jsx("span", { role: "status", children: W }) : ee ? re ? "桌面端视频导出" : "离线导出方案" : `${ye.title} (${ye.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: be ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ye.validationValid || U !== null,
                      onClick: () => void Ee(),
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
                      disabled: !ye.validationValid || Q || Qe,
                      onClick: () => void Ve(),
                      children: ee ? "生成离线导出方案" : `生成 ${x.toUpperCase()} 导出方案`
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
const Ba = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Cs = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Gs(t, a) {
  const s = a && Object.hasOwn(Cs, a) ? Cs[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const Vi = [void 0, "video", "image", "audio", "3d"], ba = { limit: 5, includePricing: !0 }, Zi = Object.entries(Nn).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function qs({ endpointId: t }) {
  const a = Ha(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Zi }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        yn,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function Ki(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((o) => o !== s),
      customFalEndpoints: t.customFalEndpoints.filter((o) => o.modelId !== s)
    };
  const n = _s.some((o) => o.modelId === s) || t.customFalEndpoints.some((o) => o.modelId === s), i = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: jn(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function Gi({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, i] = r.useState(""), [o, u] = r.useState(ba), [f, y] = r.useState(() => ({
    result: wa(ba),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: p } = f, [d, x] = r.useState(!1);
  return r.useEffect(() => {
    let b = !0;
    const g = t ?? wa;
    return x(!0), Promise.resolve().then(() => g(o)).catch(() => wa(o)).then((w) => {
      b && (y((_) => {
        const B = !!o.cursor && _.result.source === w.source, L = new Set(B ? _.visitedCursors : []);
        o.cursor && L.add(o.cursor);
        const K = new Map(B ? _.result.models.map((z) => [z.endpointId, z]) : []);
        for (const z of w.models.slice(0, o.limit ?? 10)) K.set(z.endpointId, z);
        const D = w.hasMore && w.nextCursor && !L.has(w.nextCursor) ? w.nextCursor : null;
        return {
          result: { ...w, models: [...K.values()], nextCursor: D, hasMore: D !== null },
          visitedCursors: L
        };
      }), x(!1));
    }), () => {
      b = !1;
    };
  }, [o, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (b) => {
      b.preventDefault(), u({ ...ba, q: n.trim(), modality: o.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Vi.map((b) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${o.modality === b ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": o.modality === b,
          onClick: () => u({ ...ba, q: n.trim(), modality: b }),
          children: b ? Ba[b] : "全部"
        },
        b ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: n,
          onChange: (b) => i(b.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: d ? "正在搜索…" : p.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      p.models.map((b) => {
        const g = a.enabledModelIds.includes(b.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${b.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: b.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: b.endpointId, children: b.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Ba[b.modality] }),
            b.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: b.licenseType }),
            !Ha(b.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Gs(b.unitPriceUsd, b.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(qs, { endpointId: b.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(Ki(a, b)),
              children: g ? "移出" : "加入并启用"
            }
          )
        ] }) }, b.endpointId);
      }),
      !d && p.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    p.hasMore && p.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: d,
        onClick: () => u({ ...o, cursor: p.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function qi(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Xi({ probe: t, copyText: a }) {
  const [s, n] = r.useState(0), [i, o] = r.useState(), [u, f] = r.useState();
  r.useEffect(() => {
    if (!t) return;
    let p = !0;
    return o(void 0), Promise.resolve().then(() => t()).then(
      (d) => {
        p && o(d.engines);
      },
      () => {
        p && o(null);
      }
    ), () => {
      p = !1;
    };
  }, [t, s]), r.useEffect(() => {
    if (!u) return;
    const p = setTimeout(() => f(void 0), 2e3);
    return () => clearTimeout(p);
  }, [u]);
  const y = async (p) => {
    let d = !1;
    try {
      a ? d = await a(p) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(p), d = !0);
    } catch {
    }
    f({ copied: d });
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
    kn.map((p) => {
      const d = t ? i?.find(({ engineId: x }) => x === p.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: p.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${d?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: d ? qi(d) : i === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void y(p.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, p.engineId);
    }),
    !i?.some(({ ready: p }) => p) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Cn }),
    u && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${u.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: u.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const Yi = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Ra = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, Aa = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function Ji(t) {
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
function Io({
  open: t,
  locale: a,
  modelPoolConfig: s = Es,
  budgetGuard: n = Ms,
  costLedger: i = [],
  cycleSpentUsd: o,
  currentRunSpentUsd: u = 0,
  initialVaultRecords: f,
  initialEncryptionAvailable: y = !1,
  onClose: p,
  onUpdateModelPool: d,
  onUpdateBudgetGuard: x,
  onListVaultSecrets: b,
  onSearchFalModels: g,
  onProbeExternalCodeVideoEngines: w,
  onCopyText: _,
  onUpsertVaultSecret: B,
  onDeleteVaultSecret: L,
  onVerifyVaultSecret: K
}) {
  const [D, z] = r.useState("fal"), [T, R] = r.useState(f ?? []), [A, X] = r.useState(
    y
  ), [U, E] = r.useState(""), [k, G] = r.useState(!1), [Q, q] = r.useState(null), W = !!(b && B), H = W && A, [V, Y] = r.useState(!1), [ae, ee] = r.useState(""), [re, be] = r.useState(""), [S, Ce] = r.useState(
    "video"
  ), [M, ve] = r.useState("0.28"), [pe, Oe] = r.useState(
    null
  ), [Qe, Je] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [ye, Ve] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [et, Ee] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Z, ue] = r.useState(
    n.cyclePeriod
  ), [we, ce] = r.useState(null);
  r.useEffect(() => {
    Je(n.runCostCapUsd.toFixed(2)), Ve(n.projectCostCapUsd.toFixed(2)), Ee(n.cycleCostCapUsd.toFixed(2)), ue(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !b) return;
    let N = !0;
    return b().then((ne) => {
      N && (X(ne.encryptionAvailable), R(ne.records));
    }).catch(() => {
    }), () => {
      N = !1;
    };
  }, [t, b]);
  const Ie = r.useMemo(
    () => Ts(
      s.customFalEndpoints,
      _s
    ),
    [s.customFalEndpoints]
  ), $e = r.useMemo(
    () => Is(i),
    [i]
  ), Fe = Math.max(o ?? 0, $e), tt = r.useMemo(
    () => wn({
      budgetGuard: n,
      runSpentUsd: u,
      projectSpentUsd: $e,
      cycleSpentUsd: Fe
    }),
    [n, u, $e, Fe]
  );
  if (!t) return null;
  const at = T.find((N) => N.providerId === D) ?? null, st = async () => {
    if (!b) return;
    const N = await b();
    X(N.encryptionAvailable), R(N.records);
  }, pt = async () => {
    if (!H || !B) return;
    const N = U.trim();
    if (!N) {
      q("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    G(!0), q(null);
    try {
      const ne = await B({
        providerId: D,
        rawApiKey: N
      });
      E(""), q(ne.messageZh), ne.ok && ne.record ? R((me) => [
        ...me.filter((he) => he.providerId !== ne.record.providerId),
        ne.record
      ]) : await st();
    } finally {
      G(!1);
    }
  }, Ke = async () => {
    if (!K) {
      q("当前预览环境未连接连通性测试通道。");
      return;
    }
    G(!0), q(null);
    try {
      const N = await K(D);
      q(N.messageZh), N.record ? R((ne) => [
        ...ne.filter((me) => me.providerId !== N.record.providerId),
        N.record
      ]) : await st();
    } finally {
      G(!1);
    }
  }, Ze = async () => {
    if (L) {
      G(!0), q(null);
      try {
        await L(D), R(
          (N) => N.filter((ne) => ne.providerId !== D)
        ), E(""), q(`已清除 ${D} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        G(!1);
      }
    }
  }, ot = (N) => {
    const me = s.enabledModelIds.includes(N) ? s.enabledModelIds.filter((he) => he !== N) : [...s.enabledModelIds, N];
    d({ enabledModelIds: me });
  }, _e = () => {
    Oe(null);
    const N = ae.trim().toLowerCase();
    if (!Sn(N)) {
      Oe(
        `端点 ID 格式需为 ${Aa}。`
      );
      return;
    }
    const ne = Number(M);
    if (!Number.isFinite(ne) || ne < 0 || ne > 100) {
      Oe("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const me = In.parse({
      modelId: N,
      displayName: re.trim() || `自定义 · ${N}`,
      modality: S,
      isCustomEndpoint: !0,
      supportsImageToVideo: S === "video",
      estimatedUnitCostUsd: ne,
      typicalLatencySec: S === "video" ? 30 : 6,
      strengthTags: S === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), he = [
      ...s.customFalEndpoints.filter(
        (ie) => ie.modelId !== me.modelId
      ),
      me
    ], Re = s.enabledModelIds.includes(me.modelId) ? s.enabledModelIds : [...s.enabledModelIds, me.modelId];
    d({
      customFalEndpoints: he,
      enabledModelIds: Re
    }), ee(""), be(""), Y(!1);
  }, He = (N) => {
    d(N === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : N === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, De = () => {
    const N = Number(Qe), ne = Number(ye), me = Number(et), he = Mn.safeParse({
      ...n,
      runCostCapUsd: N,
      projectCostCapUsd: ne,
      cycleCostCapUsd: me,
      cyclePeriod: Z,
      autoFallbackToAskOnCap: !0
    });
    if (!he.success) {
      ce({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    x(he.data), ce({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${he.data.runCostCapUsd.toFixed(2)} / 工程 $${he.data.projectCostCapUsd.toFixed(2)} / ${Ra[he.data.cyclePeriod]} $${he.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, ze = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", le = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: tt.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: tt.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Ra[tt.cyclePeriod]}）`,
      usage: tt.cycle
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
                      children: W ? A ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                W && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Yi.map((N) => {
                    const ne = T.find((me) => me.providerId === N.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": D === N.id,
                        "data-testid": `vault-provider-tab-${N.id}`,
                        className: `ovs-provider-tab ${D === N.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          z(N.id), E(""), q(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: N.labelZh }),
                          ne && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      N.id
                    );
                  }) }),
                  at ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${at.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: at.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: at.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const N = Ji(
                            at.verifyStatus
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
                        value: U,
                        disabled: !H || k,
                        onChange: (N) => E(N.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !H || k,
                        onClick: () => void pt(),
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
                        onClick: () => void Ke(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !L || k || !at,
                        onClick: () => void Ze(),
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
                        checked: s.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (N) => d({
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
                          className: `ovs-mode-pill ${ze === N.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => He(N.id),
                          children: N.label
                        },
                        N.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ie.map((N) => {
                  const ne = Ha(N.modelId), me = s.enabledModelIds.includes(
                    N.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${me ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${N.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: me,
                            onChange: () => ot(N.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: N.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              Ba[N.modality],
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
                            !ne && /* @__PURE__ */ e.jsxs("span", { children: [
                              Gs(
                                N.unitPriceUsd ?? N.estimatedUnitCostUsd ?? void 0,
                                N.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              N.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(qs, { endpointId: N.modelId })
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
                      "aria-label": `添加自定义模型：${Aa}`,
                      onClick: () => {
                        Y((N) => !N), Oe(null);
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
                          placeholder: Aa,
                          value: ae,
                          onChange: (N) => ee(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: re,
                          onChange: (N) => be(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: S,
                          onChange: (N) => Ce(N.target.value),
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
                          onChange: (N) => ve(N.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: _e,
                          children: "确认添加"
                        }
                      ),
                      pe && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: pe })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            Gi,
            {
              search: g,
              modelPool: s,
              updateModelPool: d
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
                          onClick: () => ue(N),
                          children: Ra[N]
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
                        value: Qe,
                        onChange: (N) => Je(N.target.value)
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
                        value: ye,
                        onChange: (N) => Ve(N.target.value)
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
                        value: et,
                        onChange: (N) => Ee(N.target.value)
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: le.map(({ key: N, labelZh: ne, usage: me }) => {
                  const he = Math.min(100, Math.round(me.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${N}`,
                      "data-tone": me.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: ne }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            me.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            me.capUsd.toFixed(2),
                            " · 剩余 $",
                            me.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${me.tone}`,
                            style: { width: `${he}%` }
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
          /* @__PURE__ */ e.jsx(Xi, { probe: w, copyText: _ })
        ] })
      ] })
    }
  );
}
function Mo({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: i,
  refreshing: o = !1,
  statusMessage: u = null,
  statusTone: f = "info",
  handoffPromptText: y = null,
  autoExpandPrompt: p = !1,
  onClose: d,
  onRefresh: x,
  onAuthorizeBot: b,
  onSetDefaultLead: g,
  onProposeNewBot: w,
  onCopyPrompt: _
}) {
  const [B, L] = r.useState(!1), [K, D] = r.useState(!1), [z, T] = r.useState(p), [R, A] = r.useState(p);
  p && !R ? (A(!0), T(!0)) : !p && R && A(!1);
  const [X, U] = r.useState("idle"), [E, k] = r.useState("VideoDirectorBot"), [G, Q] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    U("idle");
  }, [y]), !t) return null;
  const q = Array.isArray(s) ? s : [], W = q.filter((S) => S.origin === "orca_real_bot"), H = W.filter(
    (S) => S.linkState === "linked_ready" || S.linkState === "needs_mcp_setup"
  ), V = W.filter(
    (S) => S.linkState === "capable_unbound"
  ), Y = W.filter(
    (S) => S.linkState === "unrelated_hidden"
  ), ae = q.filter(
    (S) => S.origin === "builtin_local_perspective"
  ), ee = (S) => {
    S.preventDefault();
    const Ce = E.trim(), M = G.trim();
    !Ce || !M || (U("idle"), w(Ce, M));
  }, re = async () => {
    if (!y || !_) return;
    let S = !1;
    try {
      S = !!await _(y);
    } catch {
      S = !1;
    }
    S ? U("copied") : (U("failed"), T(!0));
  }, be = (S) => {
    const Ce = S.hostLabel ?? (S.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${S.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${S.botId}`,
        children: Ce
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
                disabled: o,
                onClick: x,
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
                onClick: d,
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
              y && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": z,
                    onClick: () => T((S) => !S),
                    children: z ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                z && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: y
                    }
                  ),
                  _ && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: X === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": X,
                      onClick: () => {
                        re();
                      },
                      children: X === "copied" ? "已重新复制 ✓" : X === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                H.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ae.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: H.map((S) => {
                  const Ce = S.botId === n, M = S.linkState === "linked_ready" && !S.paused;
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
                              be(S),
                              Ce && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              S.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          S.linkState === "linked_ready" && !Ce && /* @__PURE__ */ e.jsx(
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
                              onClick: () => b(S.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${S.botId}`,
                              onClick: () => b(S.botId, "unbind"),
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
                            be(S),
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
                          onClick: () => b(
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
                    "aria-expanded": B,
                    onClick: () => L((S) => !S),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: B ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                B && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((S) => /* @__PURE__ */ e.jsxs(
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
                                be(S),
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
                              onClick: () => b(S.botId, "bind", !0),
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
            onSubmit: ee,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: E,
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
                    value: G,
                    onChange: (S) => Q(S.target.value)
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
const Qi = Object.freeze([]), ws = Object.freeze({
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
function eo(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function to(t) {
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
function Lt(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const n = new Set(a), i = t.filter((o) => n.has(o.botId));
  return i.find((o) => o.hasVideoStudioMcp)?.botId ?? i[0]?.botId ?? a[0] ?? "";
}
function fa(t) {
  return t.filter((a) => !a.isRemoteHost && eo(a)).map((a) => a.botId);
}
function _o({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: i,
  discoveredBots: o = Qi,
  loadingGroups: u = !1,
  busy: f = !1,
  provisioningResult: y = null,
  statusMessage: p = null,
  statusTone: d = "info",
  errorMessage: x = null,
  autoExpandPrompt: b = !1,
  onClose: g,
  onRefreshGroups: w,
  onImportGroup: _,
  onProvisionTemplate: B,
  onRefreshTemplateStatus: L,
  onCopyGuidedSetup: K
}) {
  const D = r.useMemo(
    () => i.filter((h) => h.groupKind !== "custom_bots"),
    [i]
  ), z = r.useMemo(() => {
    const h = /* @__PURE__ */ new Map();
    for (const j of o)
      j.origin === "orca_real_bot" && !h.has(j.botId) && h.set(j.botId, to(j));
    for (const j of i)
      for (const O of j.members)
        h.has(O.botId) || h.set(O.botId, O);
    return Array.from(h.values());
  }, [o, i]), T = D.length > 0, R = D.find((h) => h.isVideoStudioCapable !== !1) ?? D[0] ?? null, [A, X] = r.useState(a), [U, E] = r.useState(
    () => T ? "orca-group" : "custom-bots"
  ), [k, G] = r.useState(!1), [Q, q] = r.useState("all"), [W, H] = r.useState(
    () => R?.groupId ?? ""
  ), [V, Y] = r.useState(
    () => T && R ? R.members.map((h) => h.botId) : fa(z)
  ), [ae, ee] = r.useState(() => {
    const h = T && R ? R.members.map((O) => O.botId) : fa(z), j = T && R ? R.members : z;
    return Lt(j, h, "");
  }), [re, be] = r.useState(!1), [S, Ce] = r.useState(""), [M, ve] = r.useState("ai-ad-4bot-crew"), pe = r.useMemo(
    () => pa.find(
      (h) => h.templateId === M
    ) ?? pa[0],
    [M]
  ), [Oe, Qe] = r.useState(
    pe.defaultGroupName
  ), [Je, ye] = r.useState(""), [Ve, et] = r.useState(
    () => pe.members.map((h) => h.roleKey)
  ), [Ee, Z] = r.useState(
    () => Object.fromEntries(
      pe.members.map((h) => [h.roleKey, h.defaultName])
    )
  ), [ue, we] = r.useState(
    () => pe.members.find((h) => h.isDefaultLead)?.roleKey ?? pe.members[0].roleKey
  ), [ce, Ie] = r.useState(!1), [$e, Fe] = r.useState(b), [tt, at] = r.useState(b);
  b && !tt ? (at(!0), Fe(!0)) : !b && tt && at(!1);
  const [st, pt] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (X(a), G(!1));
  }, [t, a]);
  const Ke = r.useMemo(() => {
    const h = D.map((O) => `${O.groupId}:${O.members.map((ge) => ge.botId).join(",")}`).join("|"), j = z.map((O) => O.botId).join(",");
    return `${h}::${j}`;
  }, [D, z]);
  r.useEffect(() => {
    if (!k) {
      const h = D.length > 0 ? "orca-group" : "custom-bots";
      if (E(h), h === "orca-group") {
        const j = D.find((O) => O.groupId === W) ?? D.find((O) => O.isVideoStudioCapable !== !1) ?? D[0];
        if (j) {
          H(j.groupId);
          const O = j.members.map((ge) => ge.botId);
          Y(O), ee(
            (ge) => Lt(j.members, O, ge)
          );
        }
      } else {
        const j = fa(z);
        Y(j), ee(
          (O) => Lt(z, j, O)
        );
      }
    }
  }, [Ke, k]);
  const Ze = (h) => {
    const j = pa.find(
      (O) => O.templateId === h
    );
    j && (ve(j.templateId), Qe(j.defaultGroupName), et(j.members.map((O) => O.roleKey)), Z(
      Object.fromEntries(j.members.map((O) => [O.roleKey, O.defaultName]))
    ), we(
      j.members.find((O) => O.isDefaultLead)?.roleKey ?? j.members[0].roleKey
    ), pt("idle"));
  }, ot = (h) => {
    et((j) => {
      if (j.includes(h)) {
        if (j.length <= 1) return j;
        const O = j.filter((ge) => ge !== h);
        return ue === h && O[0] && we(O[0]), O;
      }
      return [...j, h];
    });
  };
  if (!t) return null;
  const _e = D.filter(
    (h) => h.isVideoStudioCapable !== !1
  ), He = D.filter(
    (h) => h.isVideoStudioCapable === !1
  ), De = S.trim().toLowerCase(), ze = De ? He.map((h) => ({
    ...h,
    members: h.members.filter(
      (j) => j.displayName.toLowerCase().includes(De) || j.specialtySummary.toLowerCase().includes(De)
    )
  })).filter(
    (h) => h.name.toLowerCase().includes(De) || h.members.length > 0
  ) : He, le = _e.length > 0 ? re ? [..._e, ...ze] : _e : re ? ze : [], N = le.find((h) => h.groupId === W) ?? le[0] ?? null, ne = (h) => {
    if (G(!0), E(h), h === "custom-bots") {
      const j = fa(z);
      Y(j), ee(Lt(z, j, ""));
    } else if (N) {
      const j = N.members.map((O) => O.botId);
      Y(j), ee(Lt(N.members, j, ""));
    }
  }, me = (h) => {
    H(h.groupId);
    const j = h.members.map((O) => O.botId);
    Y(j), ee(Lt(h.members, j, ""));
  }, he = U === "orca-group" ? N?.members ?? [] : z, Re = U === "custom-bots" && Q === "local" ? z.filter((h) => !h.isRemoteHost) : he, ie = new Set(V), rt = he.filter(
    (h) => ie.has(h.botId)
  ), je = rt.length, Rt = he.length, bt = he.some((h) => !h.isRemoteHost), ct = he.some((h) => h.isRemoteHost === !0), Ge = bt && ct, Le = (h) => {
    Y((j) => {
      const O = j.includes(h), ge = O ? j.filter((mt) => mt !== h) : [...j, h];
      return O && ae === h ? ee(Lt(he, ge, "")) : !O && !ae && ee(h), ge;
    });
  }, Ae = (h) => {
    Y((j) => j.includes(h) ? j : [...j, h]), ee(h);
  }, Me = () => {
    const h = Re.map((j) => j.botId);
    Y((j) => {
      const O = Array.from(/* @__PURE__ */ new Set([...j, ...h]));
      return ee(
        (ge) => Lt(he, O, ge)
      ), O;
    });
  }, qe = () => {
    Y([]), ee("");
  }, Xe = () => {
    const h = he.filter((j) => !j.isRemoteHost).map((j) => j.botId);
    Y(h), ee(
      (j) => Lt(he, h, j)
    );
  }, ut = () => {
    if (je === 0) return;
    const h = rt.map((O) => O.botId), j = ae && h.includes(ae) ? ae : h[0] ?? null;
    if (U === "orca-group" && N) {
      _({
        groupId: N.groupId,
        groupName: N.name,
        memberBotIds: h,
        defaultResponderBotId: j
      });
      return;
    }
    _({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: h,
      defaultResponderBotId: j
    });
  }, ft = () => {
    const h = {};
    for (const O of Ve) {
      const ge = (Ee[O] ?? "").trim();
      ge && (h[O] = ge);
    }
    const j = Je.trim();
    pt("idle"), B({
      templateId: pe.templateId,
      groupName: Oe.trim() || pe.defaultGroupName,
      selectedRoleKeys: [...Ve],
      memberNameOverrides: h,
      defaultLeadRoleKey: ue,
      ...j ? { worktreeSelector: j } : {}
    });
  }, jt = () => {
    const h = pe.members.filter((j) => Ve.includes(j.roleKey)).map((j) => ({
      roleKey: j.roleKey,
      requestedName: (Ee[j.roleKey] ?? j.defaultName).trim(),
      isDefaultLead: j.roleKey === ue
    }));
    L({
      templateId: pe.templateId,
      groupName: Oe.trim() || pe.defaultGroupName,
      memberRequests: h
    });
  }, vt = y?.botPromptText ?? y?.guidedGroupSetupPayload?.starterPromptZh ?? null, We = async () => {
    if (!vt || !K) return;
    let h = !1;
    try {
      h = !!await K(vt);
    } catch {
      h = !1;
    }
    h ? pt("copied") : (pt("failed"), Fe(!0));
  }, lt = y?.memberStatuses ?? [], Ue = lt.filter(
    (h) => h.state === "ready_linked" || h.state === "created_missing_mcp"
  ).length, v = lt.length, m = D.length === 0 && z.length === 0, te = f ? "正在接入本工程…" : U === "orca-group" && N ? `导入「${N.name}」（${je} 位成员）` : `接入已选 ${je} 位 Bot`, fe = (h) => /* @__PURE__ */ e.jsxs(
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
                onClick: Me,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: qe,
                children: "清空"
              }
            ),
            Ge && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: Xe,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            je,
            " / ",
            Rt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Re.map((j) => {
          const O = ie.has(j.botId), ge = O && j.botId === ae, mt = j.hostLabel ?? (j.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${O ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${j.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${j.botId}`,
                      "aria-label": `选择 ${j.displayName}`,
                      checked: O,
                      onChange: () => Le(j.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${j.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: j.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${j.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${j.botId}`,
                          children: mt
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${j.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: j.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: j.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ge ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${j.botId}`,
                    "aria-pressed": ge,
                    onClick: () => Ae(j.botId),
                    children: ge ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            j.botId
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
              onClick: () => X("import-group"),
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
              onClick: () => X("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        p && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${d}`,
            role: d === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": d,
            children: p
          }
        ),
        x && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: x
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
                          onClick: () => ne("orca-group"),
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
                          onClick: () => ne("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  U === "orca-group" && He.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    re && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: S,
                        onChange: (h) => Ce(h.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": re,
                        onClick: () => be((h) => !h),
                        children: re ? "收起其他项目群组" : `展开其他项目群组 (${He.length})`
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
                            className: `ovs-import-mode-btn ${Q === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": Q === "local",
                            onClick: () => q("local"),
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
                            onClick: () => q("all"),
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
                        onClick: () => X("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : U === "orca-group" ? le.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => ne("custom-bots"),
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
                    children: le.map((h) => {
                      const j = N?.groupId === h.groupId, O = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${j ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${h.groupId}`,
                          "aria-pressed": j,
                          onClick: () => me(h),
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
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.members.map((ge) => ge.displayName).join(" · ") })
                          ]
                        },
                        h.groupId
                      );
                    })
                  }
                ),
                N && fe(`成员勾选：${N.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || !N || je === 0,
                    onClick: ut,
                    children: te
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                fe("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: f || je === 0,
                    onClick: ut,
                    children: te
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
                  children: pa.map((h) => {
                    const j = h.templateId === pe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${j ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${h.templateId}`,
                        "aria-pressed": j,
                        onClick: () => Ze(h.templateId),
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
                  "aria-expanded": ce,
                  onClick: () => Ie((h) => !h),
                  children: ce ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ce && /* @__PURE__ */ e.jsxs(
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
                            onChange: (h) => Qe(h.target.value),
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
                            onChange: (h) => ye(h.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: pe.members.map((h) => {
                      const j = Ve.includes(h.roleKey), O = h.roleKey === ue;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${j ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${h.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${h.roleKey}`,
                                checked: j,
                                onChange: () => ot(h.roleKey)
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
                                    disabled: !j,
                                    value: Ee[h.roleKey] ?? h.defaultName,
                                    onChange: (ge) => Z((mt) => ({
                                      ...mt,
                                      [h.roleKey]: ge.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !j,
                                    className: `ovs-crown-btn ${O ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${h.roleKey}`,
                                    onClick: () => we(h.roleKey),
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
                    disabled: f || Ve.length === 0,
                    onClick: ft,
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
                    onClick: jt,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              lt.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Ue,
                            " / ",
                            v
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: lt.map((h) => {
                      const j = ws[h.state] ?? ws.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${h.roleKey}`,
                          "data-approval-state": h.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: h.isDefaultLead ? `★ ${h.displayName}` : h.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${j.cls}`, children: j.label })
                          ]
                        },
                        h.roleKey
                      );
                    }) })
                  ]
                }
              ),
              vt && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": $e,
                    onClick: () => Fe((h) => !h),
                    children: $e ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                $e && /* @__PURE__ */ e.jsxs(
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
                          children: vt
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
                            We();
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
function ao(t) {
  return Jt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function To({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: i,
  conflictSessions: o,
  autoApprovePolicy: u,
  conflictAuditLog: f,
  rolledBackAuditIds: y,
  activeComparePatchId: p,
  activeCompareCandidateId: d,
  onClose: x,
  onAcceptPatch: b,
  onRejectPatch: g,
  onToggleComparePatch: w,
  onSelectNeedsMeOption: _,
  onFreeformNeedsMeReply: B,
  onToggleSplitCompareCandidate: L,
  onToggleAutoApprovePolicy: K,
  onRollbackConflictAudit: D
}) {
  if (!t) return null;
  const z = new Set(y), T = [...f].reverse().find((R) => !z.has(R.auditId));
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
              onClick: x,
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
              const A = R.conflictId ? o.find((X) => X.conflictId === R.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Us,
                {
                  locale: a,
                  card: R,
                  activePlan: i,
                  conflictSession: A,
                  autoApprovePolicy: u,
                  conflictAuditLog: f,
                  rolledBackAuditIds: y,
                  activeCompareCandidateId: d,
                  onSelectOption: _,
                  onFreeformReply: B,
                  onToggleSplitComparePatch: L,
                  onToggleAutoApprovePolicy: K,
                  onRollbackConflictAudit: D
                },
                R.decisionId
              );
            })
          }
        ),
        T && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                T.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => D(T.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((R) => {
          const A = ao(R.authorBotId), X = p === R.patchId;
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
                      onClick: () => b(R.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${X ? "aio-btn-active" : ""}`,
                      onClick: () => w(R.patchId),
                      children: X ? "退出对比" : "分屏对比"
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
const so = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Eo({ project: t, clip: a, queueAvailable: s, ready: n, quote: i, run: o, adopt: u, audition: f, openSettings: y, focusPrompt: p }) {
  const [d, x] = r.useState(!1), [b, g] = r.useState([]), [w, _] = r.useState(""), B = r.useRef(null);
  r.useEffect(() => {
    p && B.current?.focus();
  }, [p]);
  const [L, K] = r.useState(5), [D, z] = r.useState("480p"), [T, R] = r.useState("16:9"), [A, X] = r.useState(!1), [U, E] = r.useState({}), [k, G] = r.useState(), [Q, q] = r.useState(!1), [W, H] = r.useState(), V = t.modelPoolConfig ?? Es, Y = r.useMemo(() => Ts(V.customFalEndpoints).filter((M) => M.modality === "video" && V.enabledModelIds.includes(M.modelId)), [V]), ae = a?.id ?? "new-shot", ee = r.useMemo(() => {
    const M = b.filter((pe) => Y.some((Oe) => Oe.modelId === pe)), ve = (pe) => U[pe]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: ae,
      prompt: w.trim(),
      endpointIds: (M.length ? M : Y.slice(0, 1).map((pe) => pe.modelId)).slice(0, d ? 3 : 1),
      dispatchMode: d ? "multi_model" : "single",
      durationSec: L,
      resolution: D,
      aspectRatio: T,
      audio: A,
      startImageUrl: U.startImageUrl?.trim() || void 0,
      endImageUrl: U.endImageUrl?.trim() || void 0,
      videoUrl: U.videoUrl?.trim() || void 0,
      referenceImageUrls: ve("referenceImageUrls"),
      referenceVideoUrls: ve("referenceVideoUrls"),
      referenceAudioUrls: ve("referenceAudioUrls")
    };
  }, [w, Y, b, d, ae, t.id, L, D, T, A, U]);
  r.useEffect(() => {
    if (!s || !n || !i || !ee.prompt || !ee.endpointIds.length || !ee.durationSec || ee.durationSec < 2 || ee.durationSec > 45) return;
    let M = !0;
    const ve = setTimeout(() => {
      i(ee).then((pe) => {
        M && G({ request: ee, quote: pe });
      }).catch(() => {
        M && G({ request: ee, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      M = !1, clearTimeout(ve);
    };
  }, [s, n, i, ee, t.costLedger, t.budgetGuard]);
  const re = k?.request === ee ? k.quote : void 0, be = re?.ok ? re.reservedCostUsd : re?.estimatedCostUsd, S = t.tracks.filter((M) => M.kind === "take-candidates").flatMap((M) => M.clips.flatMap((ve) => ve.takes.filter((pe) => pe.mediaRef.metadata?.gatewayProviderId === "fal").map((pe) => ({ carrier: ve, take: pe })))), Ce = async () => {
    if (!(Q || !re?.ok)) {
      q(!0), H(void 0);
      try {
        H(await o({ ...ee, confirmedMaxCostUsd: re.reservedCostUsd }));
      } catch {
        H({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        q(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: B, value: w, maxLength: 4e3, disabled: Q, onChange: (M) => _(M.target.value) })
    ] }),
    s ? n ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: Q, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: d, onChange: (M) => x(M.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: d,
            value: d ? [...ee.endpointIds] : ee.endpointIds[0] ?? "",
            onChange: (M) => g(Array.from(M.target.selectedOptions, (ve) => ve.value).slice(0, 3)),
            children: [
              !Y.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              Y.map((M) => /* @__PURE__ */ e.jsx("option", { value: M.modelId, children: M.displayName }, M.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: y, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: L, onChange: (M) => K(Number(M.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: D, onChange: (M) => z(ts.parse(M.target.value)), children: ts.options.map((M) => /* @__PURE__ */ e.jsx("option", { children: M }, M)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: T, onChange: (M) => R(as.parse(M.target.value)), children: as.options.map((M) => /* @__PURE__ */ e.jsx("option", { children: M }, M)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: A, onChange: (M) => X(M.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        so.map(([M, ve]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          ve,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: U[M] ?? "",
              placeholder: M.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (pe) => E({ ...U, [M]: pe.target.value })
            }
          )
        ] }, M))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        be !== void 0 && `预占 $${be.toFixed(2)} · `,
        re?.ok ? "预算充足" : re?.messageZh ?? "填写生成参数后显示预算与费用。",
        re?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Ce(), disabled: !re?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: y, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (Q || W) && /* @__PURE__ */ e.jsx("p", { role: "status", children: Q ? "正在生成并下载候选镜头…" : W?.messageZh }),
    W?.lanes?.filter((M) => !M.ok).map((M) => /* @__PURE__ */ e.jsxs("small", { children: [
      M.endpointId,
      "：",
      M.errorMessage ?? "生成失败"
    ] }, M.endpointId)),
    S.map(({ carrier: M, take: ve }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: ve.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => f(M.id, ve.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => u(ve.id), children: "采用到主轨 V1" })
    ] }, ve.id))
  ] });
}
export {
  xo as A,
  Bn as B,
  po as D,
  So as E,
  Eo as F,
  Co as G,
  mo as I,
  vo as M,
  ko as O,
  To as P,
  wo as S,
  _o as T,
  cs as W,
  co as a,
  xa as b,
  ls as c,
  Zn as d,
  uo as e,
  lo as f,
  da as g,
  No as h,
  Ws as i,
  fo as j,
  yo as k,
  jo as l,
  go as m,
  Io as n,
  Mo as o,
  ro as p,
  Wi as q,
  rs as r,
  ho as s,
  Ai as t,
  bo as u,
  js as v
};
