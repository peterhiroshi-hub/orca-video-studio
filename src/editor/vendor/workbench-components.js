/* Bundled offline from IcestoneTech/video-studio-core@bcb1bf71d199db5c292b030e26349fa0662d05ca (@ovs/workbench-ui) */
import { r as c, j as n } from "./react-vendor.js";
import { Y as Ba, B as ve, y as Is, Z as is, o as Wr, u as Ur, createRationalTime as hn, D as nr, w as Ga, getProjectTimelines as Ss, getActiveTimelineId as ws, _ as aa, $ as Zr, a0 as Vr, createTimeRange as si, a1 as Xa, a2 as ii, a3 as ri, a4 as Kr, AESTHETIC_DIMENSION_KEYS as qr, AESTHETIC_DIMENSION_SPECS as Gr, a5 as Xr, a6 as oi, a7 as Jr, BROADCAST_MENTION_ALIASES as Yr, a8 as Qr, a9 as eo, aa as to, isBuiltinDirectorSkillId as ci, ab as no, z as rn, ac as ao, ad as so, ae as io, E as li, getMathExplainerTemplate as di, e as ro, d as oo, af as co, ag as lo, H as ui, i as mi } from "./core-schema.js";
import { A as uo, s as mo, C as ho, a as fo, b as po, c as bo, M as go } from "./workbench-modals.js";
import { c as vo, a as xo, e as ar, N as yo, r as rs, C as ko, b as os, W as No, p as Co, d as Io, f as Va, g as So, h as wo, i as Mo, j as hi, k as jo, l as To, m as _o, n as Ro } from "./ovs-engines.js";
const Eo = vo();
function Ja(e) {
  const t = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...Eo])
    t.has(a.id) || (t.add(a.id), s.push(a));
  return s;
}
function fi(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: ar(e) };
  } catch (t) {
    return t instanceof yo ? {
      ok: !1,
      errorCode: t.code,
      errorMessage: t.message,
      nodeIds: t.nodeIds
    } : {
      ok: !1,
      errorCode: "UNKNOWN_ERROR",
      errorMessage: t instanceof Error ? t.message : String(t),
      nodeIds: []
    };
  }
}
function pi() {
  return new No();
}
function El(e) {
  return Co(e);
}
function sr(e, t, s) {
  const a = e ? t?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? t?.[s.fromSeed] : a, r = s?.toSeed ? t?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function Ms(e, t, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = xo(t, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = t, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(t, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const l = t * 0.075, f = t - 2 * l, v = Math.min(t, s);
  r.save(), r.beginPath(), r.rect(l, 0, f, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${v * 0.036}px monospace`, r.fillText(`STORYBOARD · ${Ba(e.timelineStart)} · ${ve(e.sourceRange.duration).toFixed(2)}s`, l, s * 0.14, f), r.fillStyle = "#f1ede7", r.font = `600 ${v * 0.08}px system-ui`;
  const h = [""];
  for (const { segment: m } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const g = h.length - 1, b = h[g] + m;
    if (r.measureText(b).width <= f) h[g] = b;
    else if (g === 0 && h[g] && r.measureText(m).width <= f) h.push(m.trimStart());
    else {
      let k = h[g].trimEnd();
      for (; k.includes(" ") && r.measureText(k + "…").width > f; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const C = Array.from(new Intl.Segmenter().segment(k || b.trimEnd()), (N) => N.segment);
      for (; C.length && r.measureText(C.join("") + "…").width > f; ) C.pop();
      h[g] = C.join("") + "…";
      break;
    }
  }
  return h.forEach((m, g) => r.fillText(m, l, s * (0.25 + g * 0.092), f)), r.fillStyle = "#c3bbb1", r.font = `${v * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", l, s * (0.26 + h.length * 0.092), f), r.restore(), { width: t, height: s, data: r.getImageData(0, 0, t, s).data };
}
function bi(e) {
  const t = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = sr(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : Ms(e.activeClip, t, s);
  if (r) {
    const f = { graph: e.graph, sourceFrame: r, luts: Ja(e.luts) };
    return e.renderer?.renderFrame(f) ?? rs(f, e.capability);
  }
  if (!i)
    return {
      frame: os(t, s, [10, 14, 24, 255]),
      plan: ar(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? ko,
      renderTimeMs: 0
    };
  const { source: o } = i, l = Ja(e.luts);
  if (a) {
    const f = i.from && !a.fadeFromBlack ? i.from : os(t, s, [10, 14, 24, 255]), v = i.to && !a.fadeToBlack ? i.to : os(t, s, [10, 14, 24, 255]), h = e.graph.nodes.find((g) => g.kind === "output"), m = h ? e.graph.edges.find((g) => g.toNodeId === h.id) : void 0;
    if (h && m) {
      const g = {
        id: `${e.graph.id}_tr`,
        name: `${e.graph.name} (Transition)`,
        nodes: [
          ...e.graph.nodes,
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
            label: `Transition (${a.presetId})`,
            position: { x: h.position.x - 120, y: h.position.y },
            enabled: !0,
            params: {
              presetId: a.presetId,
              progress: Math.max(0, Math.min(1, a.progress)),
              easing: a.easing ?? "easeInOut",
              smoothness: a.smoothness ?? 0.25,
              strength: a.strength ?? 0.4,
              squaresX: a.squaresX ?? 16,
              squaresY: a.squaresY ?? 10
            }
          }
        ],
        edges: [
          ...e.graph.edges.filter((b) => b.id !== m.id),
          {
            id: "__tr_e_primary",
            fromNodeId: m.fromNodeId,
            fromPort: m.fromPort,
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
            toNodeId: h.id,
            toPort: m.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: g,
        sourceFrame: f,
        secondarySources: { secondary: v },
        luts: l
      }) : rs(
        {
          graph: g,
          sourceFrame: f,
          secondarySources: { secondary: v },
          luts: l
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: o,
    luts: l
  }) : rs(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: l
    },
    e.capability
  );
}
function ir(e) {
  return Is(e.tracks).all.filter((t) => t.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(t.mediaRef.uri));
}
function $l(e, t) {
  const [s, a] = c.useState();
  c.useEffect(() => {
    if (!t) {
      a(void 0);
      return;
    }
    let l = !0;
    const f = Is(e.tracks).all, v = /* @__PURE__ */ new Set();
    return Promise.all(f.map(async (h) => {
      if (h.mediaRef.kind === "missing") v.add(h.id);
      else try {
        await t(h.mediaRef.uri);
      } catch {
        v.add(h.id);
      }
    })).then(() => {
      l && a({ project: e, ids: v });
    }), () => {
      l = !1;
    };
  }, [e, t]);
  const { video: i, all: r } = Is(e.tracks), o = t && s?.project === e ? r.filter((l) => s.ids.has(l.id)) : ir(e);
  return {
    pending: !!t && s?.project !== e,
    empty: !i.length,
    missing: o,
    draftLabel: o.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Al = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Bs = null;
function Ps(e, t = {}) {
  const s = t.videoCodec ?? "h264_videotoolbox", a = t.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: a,
    videoCodec: s,
    audioCodec: t.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: t.width ?? e.settings.width,
    height: t.height ?? e.settings.height,
    fps: t.fps ?? e.settings.fps,
    bitrateKbps: t.bitrateKbps ?? 18e3,
    pixelFormat: t.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: t.outputFileName ?? `${e.id}-rev${e.revision}.${a}`
  };
}
function $o(e, t, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (m) => m.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (m, g) => m + g.clips.length,
    0
  ), l = e.tracks.reduce((m, g) => m + g.clips.length, 0);
  if (t === "otio") {
    const m = gi(e, "otio", s);
    return {
      format: t,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${a}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: m,
          summary: {
            projectId: e.id,
            revision: e.revision,
            tracks: e.tracks.length,
            clips: l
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
        { label: "Tracks", value: String(e.tracks.length) },
        { label: "Clips", value: String(l) },
        { label: "Schema", value: `OTIO ${m.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (t === "fcpxml") {
    const m = gi(e, "fcpxml", s);
    return {
      format: t,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${a}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: m,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: o,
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
        { label: "Committed Clips", value: String(o) },
        {
          label: "Excluded Take Tracks",
          value: String(r)
        }
      ]
    };
  }
  const f = Ps(e, s.localRender), v = s.alphaMode ?? "none", h = s.outputDir ?? ".work/renders";
  return {
    format: t,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: f.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: h,
        alphaMode: v,
        localRender: f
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
      { label: "Codec", value: f.videoCodec },
      { label: "Container", value: f.container },
      { label: "Alpha", value: v }
    ]
  };
}
function cs(e, t, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Bs;
  if (!a)
    return $o(e, t, s);
  const i = `${e.id}-rev${e.revision}`;
  if (t === "otio") {
    const m = a.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), g = a.validateOtioDocument(m.json);
    return {
      format: t,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: m.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: m.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (t === "fcpxml") {
    const m = a.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), g = a.validateFcpxmlDocument(
      m.xml,
      e
    );
    return {
      format: t,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: m.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((b) => `${b.path}: ${b.message}`),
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
  const r = a.createDefaultLocalRenderSpec(
    e,
    s.localRender
  ), o = s.outputDir ?? ".work/renders";
  let l = s.overlayAssets;
  if (!l && s.captureOverlayAssets) {
    const m = s.captureOverlayAssets(e, r, { outputDir: o });
    m && typeof m == "object" && !("then" in m && typeof m.then == "function") && (l = m);
  }
  const f = l !== void 0 && Object.keys(l).length > 0, v = a.planFfmpegRender(e, r, {
    outputDir: o,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...f ? { commercialMotionOverlayMap: l } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), h = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${v.outputPath}`,
    `# Codec: ${v.videoCodec} (${v.pixelFormat}, alpha=${v.alphaMode}) + ${v.audioCodec}`,
    `# Duration: ${v.durationSeconds.toFixed(2)}s @ ${v.fps} fps (${v.width}x${v.height})`,
    "",
    v.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(v.args, null, 2)
  ];
  return {
    format: t,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: r.outputFileName,
    mimeType: "text/plain",
    content: h.join(`
`),
    validationValid: v.args.length > 0 && v.executable === "ffmpeg",
    validationIssues: [],
    warnings: v.warnings,
    metrics: [
      { label: "Codec", value: v.videoCodec },
      { label: "Pixel Format", value: v.pixelFormat },
      { label: "Alpha", value: v.alphaMode },
      { label: "argv Tokens", value: String(v.args.length) }
    ]
  };
}
async function Dl(e, t, s = {}) {
  if (t === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return cs(e, t, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Bs, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Ps(e, s.localRender), r = s.outputDir ?? ".work/renders", l = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return cs(e, t, {
      ...s,
      overlayAssets: l
    });
  }
  return cs(e, t, s);
}
function gi(e, t, s = {}) {
  const a = s.id ?? `exp_${t}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (t === "otio")
    return is.parse({
      id: a,
      projectId: e.id,
      projectRevision: e.revision,
      format: "otio",
      otio: {
        schemaVersion: s.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
        includeMarkers: s.otio?.includeMarkers ?? !0,
        prettyPrint: s.otio?.prettyPrint ?? !0
      },
      createdAt: i
    });
  if (t === "fcpxml")
    return is.parse({
      id: a,
      projectId: e.id,
      projectRevision: e.revision,
      format: "fcpxml",
      fcpxml: {
        version: s.fcpxml?.version ?? "1.10",
        targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: i
    });
  const r = s.provider !== void 0 ? s.provider : Bs, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Ps(e, s.localRender);
  return is.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const ha = 0.25, fa = 8, ls = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ao(e, t) {
  const s = Ga(e), a = Ga(t);
  return s.num === a.num && s.den === a.den;
}
function js(e, t) {
  return Ao(e.rate, t) ? { value: e.value, rate: t } : nr(e, t, "nearest");
}
function Fl(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const s = t.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Vn(e, t) {
  return js(e.sourceRange.duration, t).value;
}
function Do(e, t = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * t;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const l = o.timelineStart.value + Vn(o, s);
      l > i && (i = l);
    }
  return Math.max(a, i);
}
function vi(e, t) {
  if (t === "in")
    return ls.find((a) => a > e + 1e-6) ?? fa;
  for (let s = ls.length - 1; s >= 0; s--) {
    const a = ls[s];
    if (a < e - 1e-6)
      return a;
  }
  return ha;
}
function Fo(e) {
  const t = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = js(i.time, t);
          r.value >= 0 && s.push({
            id: i.beat.id,
            frame: r.value,
            time: r,
            isDownbeat: i.beat.isDownbeat,
            strength: i.beat.strength,
            barIndex: i.beat.barIndex,
            beatIndex: i.beat.beatIndex,
            trackId: a.id,
            clipId: null
          });
        }
      for (const i of a.clips) {
        if (!i.enabled) continue;
        const r = js(i.sourceRange.duration, t);
        for (const o of i.beatMarkers) {
          if (o.time.value < 0 || Wr(o.time, r) > 0) continue;
          const l = Ur(i.timelineStart, o.time, t);
          l.value >= 0 && s.push({
            id: o.id,
            frame: l.value,
            time: l,
            isDownbeat: o.isDownbeat,
            strength: o.strength,
            barIndex: o.barIndex,
            beatIndex: o.beatIndex,
            trackId: a.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((a, i) => a.frame !== i.frame ? a.frame - i.frame : a.isDownbeat !== i.isDownbeat ? a.isDownbeat ? -1 : 1 : a.strength !== i.strength ? i.strength - a.strength : a.id.localeCompare(i.id)), s;
}
function Oo(e, t, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(t)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, l = Math.max(1, Math.round(r * o)), f = [4, 5, 3, 2].find(
    (g) => l >= g && l % g === 0
  ), v = f ?? (l >= 4 ? 4 : Math.max(1, l)), h = [];
  let m = -1;
  for (let g = 0; g <= a; g += l) {
    g !== m && (h.push({
      frame: g,
      pct: Math.min(100, g / i * 100),
      label: Ba(hn(g, t)),
      isMajor: !0
    }), m = g);
    for (let b = 1; b < v; b += 1) {
      const k = f ? g + l / f * b : g + Math.round(l * b / v);
      k <= m || k >= g + l || k > a || (h.push({
        frame: k,
        pct: Math.min(100, k / i * 100),
        label: "",
        isMajor: !1
      }), m = k);
    }
  }
  return h;
}
function Bo(e, t = 48) {
  let s = 2166136261;
  for (let r = 0; r < e.length; r++)
    s ^= e.charCodeAt(r), s = Math.imul(s, 16777619);
  const a = [], i = Math.max(8, t);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const o = (s >>> 0) % 1e3 / 1e3, l = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), f = 0.2 + (0.45 * o + 0.3 * l);
    a.push(Number(Math.min(0.95, Math.max(0.18, f)).toFixed(3)));
  }
  return a;
}
const Po = 550, Lo = 320, ds = 1800, xi = 8e3, Ts = 40, us = 864e5, Ka = 9e4, yi = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], pa = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], ms = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Ls(e) {
  let t = 2166136261;
  for (let s = 0; s < e.length; s++)
    t ^= e.charCodeAt(s), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function zo(e) {
  const t = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(t), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(t, s);
  if (a) return t;
  if (i) return s;
}
function rr(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function or(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function hs(e, t) {
  if (or(e)) return e;
  const s = `${e} ${t ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : yi[Ls(e) % yi.length];
}
function fs(e) {
  return or(e) ? aa[e].colorHex : pa[Ls(e) % pa.length];
}
const ki = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function cr(e) {
  let t = e.trim().toLowerCase();
  for (; ki.test(t); )
    t = t.replace(ki, "");
  return t;
}
const _s = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Ho = {
  add_shot_clip: "track:V1",
  "studio.promote_take": "track:V1",
  ovs_promote_take: "track:V1",
  ovs_import_media: "track:V1",
  ovs_timeline_inspect: "track:V1",
  upsert_subtitle: "track:S1",
  upsert_subtitle_cue: "track:S1",
  ovs_update_subtitle: "track:S1",
  update_color_grade: "zone:pro_inspector",
  "studio.update_grade": "zone:pro_inspector",
  ovs_update_grade: "zone:pro_inspector",
  ovs_update_lut: "zone:pro_inspector",
  ovs_apply_ae_motion: "zone:pro_inspector",
  ovs_apply_motion_3d: "zone:pro_inspector",
  snap_to_beats: "track:A1",
  "studio.propose_av_sync": "track:A1",
  ovs_propose_av_sync: "track:A1",
  ovs_propose_audio_mix: "track:A1",
  ovs_manage_timelines: "zone:timeline_tabs"
}, Wo = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Uo = /* @__PURE__ */ new Set([
  "read_file",
  "write_file",
  "edit_file",
  "delete_file",
  "list_dir",
  "find_by_name",
  "grep_search",
  "grep",
  "glob",
  "bash",
  "execute",
  "run_command",
  "search_web",
  "web_search",
  "fetch_web",
  "orchestration",
  "update_steps",
  "invoke_subagent",
  "send_message",
  "ask_question",
  "manage_task",
  "schedule",
  "ovs_extract_aesthetic_contact_sheet",
  "extract_aesthetic_contact_sheet",
  "extractaestheticcontactsheet",
  "ovs_manage_aesthetic_sim",
  "manage_aesthetic_sim",
  "manageaestheticsim",
  "ovs_search_provider_models",
  "search_provider_models",
  "aesthetic_self_inspect",
  "aesthetic_eval",
  "background_render",
  "ffmpeg_render",
  "export_run_ffmpeg",
  "ovs_export_video",
  "ovs_render_preview"
]), Rs = [
  "targetAnchor",
  "anchor",
  "zone",
  "timelineId",
  "trackId",
  "trackCode",
  "trackKind",
  "clipId",
  "cueId",
  "action",
  "operation",
  "op",
  "presetId",
  "templateId",
  "lutId"
], Zo = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Vo = /(https?:\/\/)[^/@\s]+@/gi, Ko = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, ps = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function qo(e) {
  ps.lastIndex = 0;
  let t;
  const s = [];
  for (; (t = ps.exec(e)) !== null; ) {
    const r = t.index;
    let o = r + t[0].length;
    if (o < e.length) {
      const l = e[o];
      if (l === '"' || l === "'")
        for (o += 1; o < e.length; ) {
          const f = e[o];
          if (f === "\r" || f === `
`) break;
          if (f === "\\") {
            o += o + 1 < e.length && e[o + 1] !== "\r" && e[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, f === l) break;
        }
      else
        for (; o < e.length; ) {
          const f = e[o];
          if (/[\s,;}\]"']/.test(f)) break;
          o += 1;
        }
    }
    s.push({ start: r, end: o }), ps.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function Es(e) {
  return qo(
    e.replace(Vo, "$1[redacted]@").replace(Zo, "[redacted]")
  ).replace(Ko, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function lr(e, t, s = 0) {
  for (const a of Rs) {
    const i = e[a];
    if (typeof i == "string") {
      const r = Es(i);
      r && (t[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (t[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && lr(
        i,
        t,
        s + 1
      );
    }
}
function $s(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (lr(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const f of Rs) {
      if (i[f] === void 0) continue;
      JSON.stringify({ ...o, [f]: i[f] }).length <= 200 && (o[f] = i[f]);
    }
    const l = JSON.stringify(o);
    return l === "{}" ? "" : l;
  }
  if (typeof e != "string") return "";
  const t = e.trim();
  if (!t) return "";
  if (t.startsWith("{"))
    try {
      const i = JSON.parse(t);
      if (i && typeof i == "object" && !Array.isArray(i))
        return $s(i);
    } catch {
    }
  const s = {}, a = _s.exec(t);
  a && (s.targetAnchor = a[1]);
  for (const i of Rs) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(t);
    if (o && o[2]) {
      const l = Es(o[2]);
      l && (s[i] = l);
    }
  }
  return Object.keys(s).length > 0 ? $s(s) : t.startsWith("{") || t.startsWith("[") ? "" : Es(t).slice(0, 200);
}
function Go(e) {
  if (!e) return null;
  const t = _s.exec(e);
  if (t)
    return t[1];
  let s = null;
  const a = e.trim();
  if (a.startsWith("{"))
    try {
      const g = JSON.parse(a);
      g && typeof g == "object" && !Array.isArray(g) && (s = g);
    } catch {
      s = null;
    }
  const i = (g) => {
    const b = s?.[g];
    return typeof b == "string" && b.trim() ? b.trim() : new RegExp(
      `(?:\\b|")${g}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(e)?.[2]?.trim();
  }, r = i("targetAnchor") ?? i("anchor");
  if (r && _s.test(r))
    return r;
  const o = i("cueId");
  if (o) return `clip:${o}`;
  const l = i("clipId");
  if (l) return `clip:${l}`;
  const f = i("trackCode");
  if (f && /^[VAST][1-9]\d*$/i.test(f))
    return `track:${f.toUpperCase()}`;
  const v = i("trackId");
  if (v) {
    const g = /^trk_?([VAST][1-9]\d*)$/i.exec(v);
    if (g) return `track:${g[1].toUpperCase()}`;
    if (/sub|caption/i.test(v)) return "track:S1";
    if (/audio|bgm|sfx/i.test(v)) return "track:A1";
    if (/take|candidate/i.test(v)) return "track:T1";
    if (/video|main/i.test(v)) return "track:V1";
  }
  const h = i("zone");
  return h === "preview" || h === "split_compare" || h === "pro_inspector" || h === "timeline_tabs" ? `zone:${h}` : i("timelineId") ? "zone:timeline_tabs" : null;
}
function Ni(e, t) {
  if (!e) return null;
  const s = cr(e);
  if (!s || Uo.has(s))
    return null;
  const a = Go(t), i = Ho[s];
  if (i)
    return a ?? i;
  if (!Wo.has(s))
    return null;
  if (a) return a;
  const r = (t ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function Mn(e, t = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= t ? s : `${s.slice(0, t - 1)}…`;
}
function Ci(e, t, s) {
  const a = s ? cr(s) : void 0, i = {
    ovs_apply_bot_patch: "提交调整提案",
    ovs_timeline_inspect: "检查时间轴",
    ovs_propose_timeline_edit: "提交时间轴提案",
    ovs_apply_timeline_edit: "应用时间轴编辑",
    ovs_manage_timelines: "管理多时间轴",
    ovs_import_media: "导入素材落轨",
    ovs_apply_ae_motion: "应用 AE 动效",
    ovs_apply_motion_3d: "应用 3D 动效",
    ovs_propose_audio_mix: "优化音频混音",
    ovs_update_subtitle: "写入字幕",
    ovs_update_grade: "调色审片",
    ovs_update_lut: "应用 LUT 调色",
    ovs_promote_take: "提升候选镜头",
    ovs_propose_av_sync: "对齐音画节拍",
    upsert_subtitle: "写入字幕",
    update_color_grade: "调色审片",
    add_shot_clip: "落轨片段",
    snap_to_beats: "对齐音频节拍"
  }, r = (e ?? "").replace(/\s+/g, " ").trim();
  if (r && /[\u4e00-\u9fff]/.test(r)) {
    const o = r.split(/[。；;\n]/)[0]?.trim() || r;
    return Mn(o, 16);
  }
  if (a && i[a]) return i[a];
  if (r && i[r]) return i[r];
  if (r && !r.startsWith("{") && r.length <= 18 && !/^[0-9a-f-]{16,}$/i.test(r))
    return r;
  switch (t) {
    case "director-bot":
      return "正在协作处理";
    case "visual-grade-bot":
      return "调色审片";
    case "audio-beat-bot":
      return "节拍对齐";
    case "edit-export-bot":
      return "写入字幕";
  }
}
function Xo(e) {
  if (e.length <= 1) return [...e];
  const t = [...e].sort((r, o) => rr(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of t)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = Ls(r.botId) % pa.length;
    let l = r.colorHex;
    for (let f = 0; f < pa.length; f++) {
      const v = pa[(o + f) % pa.length];
      if (!s.has(v)) {
        l = v;
        break;
      }
    }
    s.add(l), a.set(r.botId, l);
  }
  return e.map((r) => {
    const o = a.get(r.botId) ?? r.colorHex;
    return o === r.colorHex ? r : { ...r, colorHex: o };
  });
}
function Jo(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Yo(e) {
  if (e.length <= 1) return [...e];
  const t = /* @__PURE__ */ new Map();
  for (const s of e)
    t.set(s.displayNameZh, (t.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (t.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Jo(s.botId)}`
  });
}
function Fa(e) {
  if (e.length <= 1) return [...e];
  const t = /* @__PURE__ */ new Map();
  e.forEach((a, i) => {
    const r = t.get(a.targetAnchor) ?? [];
    r.push(i), t.set(a.targetAnchor, r);
  });
  const s = e.map((a) => a);
  for (const a of t.values()) {
    if (a.length < 2) continue;
    a.sort(
      (r, o) => rr(e[r].botId, e[o].botId)
    );
    let i = !1;
    for (let r = 0; r < a.length; r++) {
      const o = e[a[r]].relativeOffset;
      if (!o) {
        i = !0;
        break;
      }
      for (let l = r + 1; l < a.length; l++) {
        const f = e[a[l]].relativeOffset;
        if (!f || Math.abs(o.x - f.x) < 0.16 && Math.abs(o.y - f.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, o) => {
      const l = ms[o % ms.length], f = Math.floor(o / ms.length), v = Math.min(0.92, Math.max(0.08, l.x + f * 0.04)), h = Math.min(0.88, Math.max(0.12, l.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(v.toFixed(2)), y: Number(h.toFixed(2)) }
      };
    });
  }
  return Yo(Xo(s));
}
const Qo = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "zone:timeline_tabs": { x: 340, y: 470 },
  "track:V1": { x: 460, y: 560 },
  "track:V2": { x: 460, y: 515 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:A2": { x: 590, y: 705 },
  "track:S1": { x: 650, y: 725 }
};
function Ya(e, t, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, t)))
  };
}
function ec(e, t, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Ya(360 + t * 110 + r * 80, 555 + o * 24, s, a);
  const l = Qo[e] ?? { x: 480 + t * 90, y: 260 };
  return Ya(l.x + (r - 0.5) * 90, l.y + (o - 0.5) * 40, s, a);
}
function tc(e, t, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = t.targetAnchor.replace(/"/g, '\\"'), o = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (o) {
      const l = e.getBoundingClientRect(), f = o.getBoundingClientRect();
      if (f.width > 0 && f.height > 0) {
        const v = t.relativeOffset?.x ?? 0.5, h = t.relativeOffset?.y ?? 0.5;
        let m = f.left - l.left + f.width * v, g = f.top - l.top + f.height * h;
        const b = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (b) {
          const k = b.getBoundingClientRect();
          if (k.width > 0 && k.height > 0) {
            const C = k.left - l.left + 12, N = Math.max(
              C,
              k.right - l.left - 36
            );
            m = Math.max(C, Math.min(N, m));
            const I = k.top - l.top + 8, D = Math.max(
              I,
              k.bottom - l.top - 24
            );
            g = Math.max(I, Math.min(D, g));
          }
        }
        return Ya(m, g, a, i);
      }
    }
  }
  return ec(
    t.targetAnchor,
    s,
    a,
    i,
    t.relativeOffset
  );
}
function dr(e, t) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return t - s <= a;
}
function nc(e, t, s) {
  const a = Fa(
    e.filter((h) => dr(h, s))
  );
  if (a.length === 0) return [];
  const i = t?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, l = Math.max(24, r - 320), f = Math.max(24, o - 88), v = [];
  for (let h = 0; h < a.length; h++) {
    const m = a[h];
    let { x: g, y: b } = tc(t, m, h, r, o);
    for (let k = 0; k < 6 && v.some(
      (I) => Math.abs(I.point.x - g) < 156 && Math.abs(I.point.y - b) < 42
    ); k++) {
      const N = g + 164;
      N <= l ? g = N : (g = Math.max(12, g - 164), b = Math.min(f, Math.max(12, b + (k % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: m, point: Ya(g, b, r, o) });
  }
  return v;
}
function Ol(e, t) {
  const s = e ?? [], a = t ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return Fa(s);
  if (s.length === 0) return Fa(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return Fa(Array.from(i.values()));
}
function Ii(e) {
  const t = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    t[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${t[a.kind]}`);
  }
  return s;
}
const ac = [
  "gain",
  "volumeDb",
  "audioGain",
  "fadeIn",
  "fadeOut",
  "fadeInSec",
  "fadeOutSec",
  "audioFadeIn",
  "audioFadeOut",
  "audioDucking"
], sc = [
  "transform",
  "effects",
  "effect",
  "filter",
  "blur",
  "blend",
  "opacity",
  "scale",
  "rotation",
  "colorGrade"
];
function Si(e, t, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(t?.[a]))
      return !0;
  return !1;
}
function Bl(e, t) {
  const s = [], a = {};
  let i = 0;
  const r = Ss(e), o = Ss(t), l = new Map(r.map((x) => [x.id, x])), f = new Map(o.map((x) => [x.id, x])), v = ws(e), h = ws(t), m = v !== h;
  let g = !1;
  for (const x of o) {
    const A = l.get(x.id);
    A ? A.name !== x.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Mn(x.name, 8)}`
    }) : (x.id === h && (g = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${Mn(x.name, 8)}`
    }));
  }
  for (const x of r)
    f.has(x.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Mn(x.name, 8)}`
    });
  if (m && !g) {
    const x = f.get(h);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Mn(x?.name ?? h, 8)}`
    });
  }
  const b = m ? l.get(h) : void 0, k = m ? b?.tracks ?? [] : e.tracks, C = e.nodeGraphs, N = new Map(
    k.map((x) => [x.id, x])
  ), I = /* @__PURE__ */ new Map();
  for (const x of k)
    for (const A of x.clips)
      I.set(A.id, A);
  const D = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Set();
  for (const x of t.tracks)
    for (const A of x.clips) {
      D.set(A.id, A);
      for (const w of A.subtitleCues)
        V.add(w.id);
    }
  const q = Ii(t.tracks), $ = Ii(k), y = new Map(
    C.map((x) => [x.id, x])
  ), O = new Map(
    t.nodeGraphs.map((x) => [x.id, x])
  );
  for (const x of t.tracks) {
    const A = N.get(x.id), w = q.get(x.id) ?? "V1", K = `track:${w}`;
    !A && x.clips.length === 0 && (a[x.id] = i++, s.push({
      targetId: x.id,
      maskTargetId: x.id,
      targetAnchor: K,
      role: x.kind === "audio" ? "audio-beat-bot" : x.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${w}`
    }));
    for (const R of x.clips) {
      const z = I.get(R.id);
      if (x.kind === "subtitle") {
        const Te = new Map(
          (z?.subtitleCues ?? []).map((xe) => [xe.id, xe])
        );
        for (const xe of R.subtitleCues) {
          const St = Te.get(xe.id);
          !z || !St ? (a[xe.id] = i++, s.push({
            targetId: xe.id,
            maskTargetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (xe.text !== St.text || JSON.stringify(xe.range) !== JSON.stringify(St.range)) && s.push({
            targetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "modify",
            actionBubbleZh: "更新字幕"
          });
        }
        if (z)
          for (const xe of z.subtitleCues)
            V.has(xe.id) || s.push({
              targetId: `deleted:${xe.id}`,
              targetAnchor: K,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Mn(xe.text, 8)}`
            });
        continue;
      }
      if (!z) {
        a[R.id] = i++;
        const Te = Mn(R.name, 10);
        x.kind === "audio" ? s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Te}`
        }) : x.kind === "take-candidates" ? s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Te}`
        }) : s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Te}`
        });
        continue;
      }
      const M = Mn(R.name, 10), P = JSON.stringify(R.mediaRef) !== JSON.stringify(z.mediaRef) || R.activeTakeId !== z.activeTakeId || JSON.stringify(R.takes) !== JSON.stringify(z.takes), re = JSON.stringify(R.transitionIn) !== JSON.stringify(z.transitionIn) || JSON.stringify(R.transitionOut) !== JSON.stringify(z.transitionOut), ne = JSON.stringify(R.motion3D) !== JSON.stringify(z.motion3D) || JSON.stringify(R.metadata?.commercialMotion) !== JSON.stringify(z.metadata?.commercialMotion) || JSON.stringify(R.metadata?.programmaticMotion) !== JSON.stringify(z.metadata?.programmaticMotion), Y = Si(
        z.metadata,
        R.metadata,
        ac
      ) || JSON.stringify(R.beatMarkers) !== JSON.stringify(z.beatMarkers), le = (Te) => Te ? Te.nodes.filter(
        (xe) => xe.kind !== "color_grade" && xe.kind !== "lut_3d"
      ) : null, me = R.nodeGraphId !== z.nodeGraphId || JSON.stringify(
        z.nodeGraphId ? le(y.get(z.nodeGraphId)) : null
      ) !== JSON.stringify(
        R.nodeGraphId ? le(O.get(R.nodeGraphId)) : null
      ), Z = JSON.stringify(R.postprocessing) !== JSON.stringify(z.postprocessing) || JSON.stringify(R.mathExplainer) !== JSON.stringify(z.mathExplainer) || Si(
        z.metadata,
        R.metadata,
        sc
      ) || me, de = R.name !== z.name, Ie = JSON.stringify(R.timelineStart) !== JSON.stringify(z.timelineStart) || JSON.stringify(R.sourceRange) !== JSON.stringify(z.sourceRange) || R.enabled !== z.enabled || JSON.stringify(R.markers) !== JSON.stringify(z.markers);
      if (P || re || ne || Y || Z || de || Ie) {
        let Te = x.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `调整 ${M}`;
        P ? (Te = x.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `替换镜头 ${M}`) : re ? (Te = "edit-export-bot", xe = "添加转场动效") : ne ? (Te = "edit-export-bot", xe = "应用动效参数") : Y ? (Te = "audio-beat-bot", xe = `调整音频 ${M}`) : Z ? (Te = "visual-grade-bot", xe = `调整效果 ${M}`) : de && (Te = "director-bot", xe = `重命名 ${M}`), s.push({
          targetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: Te,
          kind: "modify",
          actionBubbleZh: xe
        });
      }
    }
  }
  for (const x of k) {
    if (x.kind === "subtitle") continue;
    const A = q.get(x.id) ?? $.get(x.id) ?? "V1";
    for (const w of x.clips)
      D.has(w.id) || s.push({
        targetId: `deleted:${w.id}`,
        targetAnchor: `track:${A}`,
        role: x.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Mn(w.name, 10)}`
      });
  }
  const L = /* @__PURE__ */ new Map();
  for (const x of C)
    for (const A of x.nodes)
      (A.kind === "color_grade" || A.kind === "lut_3d") && L.set(`${x.id}:${A.id}`, A.params);
  let te = !1, H = JSON.stringify(e.luts) !== JSON.stringify(t.luts), S = H ? "应用 LUT 调色" : "更新调色";
  for (const x of t.nodeGraphs)
    for (const A of x.nodes) {
      if (A.kind !== "color_grade" && A.kind !== "lut_3d") continue;
      const w = L.get(`${x.id}:${A.id}`);
      if (JSON.stringify(w) !== JSON.stringify(A.params)) {
        if (te = !0, A.kind === "lut_3d")
          H = !0, S = "应用 LUT 调色";
        else if (A.kind === "color_grade") {
          const K = Number(A.params.temperature ?? 0), R = Number(w?.temperature ?? 0);
          K > R ? S = "应用暖色调" : K < R ? S = "应用冷色调" : H || (S = "调整调色参数");
        }
      }
    }
  return (te || H) && s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    kind: "zone",
    actionBubbleZh: S
  }), t.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(t.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    kind: "zone",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: a };
}
function $a(e, t, s, a) {
  const i = a?.find((f) => f.botId === e)?.displayName, r = s?.trim(), l = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return l && l !== e ? l : aa[t].displayNameZh;
}
function wi(e) {
  const t = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return t ? `✓ 已落轨 ${Mn(t, 12)}` : "✓ 已落轨";
}
function Mi(e, t = Ts) {
  if (e.length <= t) return e;
  const s = t - 1, a = e.slice(0, s), i = e.slice(s), r = i[i.length - 1], o = [];
  for (const l of i)
    l.maskTargetIds ? o.push(...l.maskTargetIds) : l.maskTargetId && o.push(l.maskTargetId);
  return a.push({
    ...r,
    ...o.length > 0 ? { maskTargetIds: o } : {}
  }), a;
}
class Pl {
  constructor(t, s) {
    this.onChange = t, this.reducedMotionOverride = s;
  }
  teamLiveStatus = [];
  roomMessages = [];
  discoveredBots = [];
  liveToolEvents = /* @__PURE__ */ new Map();
  activeChoreo = null;
  choreoTimer = null;
  paused = !1;
  disposed = !1;
  cachedPresence = [];
  cachedEnteringTargets = {};
  cachedPendingTargetIds = [];
  cachedActiveTargetId = null;
  cachedRevealedTargetIds = [];
  isReducedMotion() {
    return this.reducedMotionOverride !== void 0 ? this.reducedMotionOverride : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
  }
  getPresence() {
    return this.cachedPresence;
  }
  getEnteringTargets() {
    return this.cachedEnteringTargets;
  }
  getPendingTargetIds() {
    return this.cachedPendingTargetIds;
  }
  getActiveTargetId() {
    return this.cachedActiveTargetId;
  }
  getRevealedTargetIds() {
    return this.cachedRevealedTargetIds;
  }
  syncLiveState(t, s = !0) {
    this.disposed || (this.teamLiveStatus = t.teamLiveStatus, this.roomMessages = t.roomMessages, t.discoveredBots && (this.discoveredBots = t.discoveredBots), this.recompute(Date.now(), s));
  }
  /**
   * Direct live-event hook for real-time Bot tool stream updates (Wave 2B `#1260`).
   * Strictly honors standing redline: non-UI tools and non-running states emit 0 cursors.
   */
  ingestLiveBotToolEvent(t, s = !0) {
    if (this.disposed) return;
    const a = t.botId.trim();
    if (!a) return;
    if (t.status !== "running") {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const i = $s(
      t.argsPreview ?? t.detail
    ), r = i || t.label, o = Ni(t.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const l = this.discoveredBots.find((m) => m.botId === a), f = l ? `${l.role ?? ""} ${l.displayName}` : void 0, v = hs(a, f), h = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: t.displayName,
      role: v,
      targetAnchor: o,
      actionBubbleZh: Ci(
        t.label ?? i,
        v,
        t.toolName
      ),
      timestampMs: t.timestampMs ?? h
    }), this.recompute(h, s);
  }
  startChoreography(t, s, a = !0) {
    if (this.disposed || t.steps.length === 0) return;
    if (this.isReducedMotion() || this.paused) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const i = Date.now(), r = this.annotateStepsWithActor(t.steps, s);
    if (this.activeChoreo) {
      const h = this.activeChoreo;
      s?.bots?.length && (h.actor = {
        ...h.actor ?? {},
        bots: s.bots
      });
      const m = h.phase === "dwelling", g = h.steps.length, b = [...h.steps];
      let k = Object.keys(h.enteringTargets).length;
      for (const C of r) {
        const I = (C.maskTargetIds ?? (C.maskTargetId ? [C.maskTargetId] : [])).filter(
          (V) => !h.revealedSet.has(V) && h.activeTargetId !== V
        );
        if (!(b.slice(h.stepIndex).some(
          (V) => V.targetId === C.targetId && V.kind === C.kind && V.actionBubbleZh === C.actionBubbleZh
        ) && I.length === 0)) {
          for (const V of I)
            h.pendingSet.add(V), h.enteringTargets[V] === void 0 && (h.enteringTargets[V] = k++);
          b.push({
            ...C,
            maskTargetId: I[0],
            maskTargetIds: I.length > 0 ? I : void 0
          });
        }
      }
      if (b.length === g)
        return;
      if (b.length > Ts) {
        const C = b.slice(0, h.stepIndex + 1), N = Mi(
          b.slice(h.stepIndex + 1),
          Math.max(1, Ts - C.length)
        );
        h.steps = [...C, ...N];
      } else
        h.steps = b;
      m && g < h.steps.length && (h.phase = "stepping", h.dwellStartedAtMs = void 0, h.stepIndex = g, this.activateCurrentStep(h), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Mi([...r]), l = { ...t.enteringTargets }, f = /* @__PURE__ */ new Set();
    for (const h of o) {
      const m = h.maskTargetIds ?? (h.maskTargetId ? [h.maskTargetId] : []);
      for (const g of m)
        f.add(g);
    }
    const v = {
      steps: o,
      enteringTargets: l,
      pendingSet: f,
      revealedSet: /* @__PURE__ */ new Set(),
      activeTargetId: null,
      actor: s,
      stepIndex: 0,
      phase: "stepping",
      startedAtMs: i
    };
    this.activateCurrentStep(v), this.activeChoreo = v, this.scheduleNextChoreoTick(), this.recompute(i, a);
  }
  annotateStepsWithActor(t, s) {
    if (!s) return [...t];
    const a = t[0]?.role, i = s.botId && s.botId !== "bot" ? s.botId : void 0, r = s.bots ?? this.discoveredBots;
    return t.map((o) => {
      if (o.actorBotId) return o;
      if (i && (t.length === 1 || o.role === a))
        return {
          ...o,
          actorBotId: i,
          actorDisplayName: $a(
            i,
            o.role,
            s.displayName,
            r
          )
        };
      const l = s.roleActors?.[o.role];
      if (l && l.botId !== "bot")
        return {
          ...o,
          actorBotId: l.botId,
          actorDisplayName: l.displayName ?? $a(l.botId, o.role, void 0, r)
        };
      const f = r.find(
        (v) => v.origin === "orca_real_bot" && hs(v.botId, `${v.role ?? ""} ${v.displayName}`) === o.role
      );
      return f ? {
        ...o,
        actorBotId: f.botId,
        actorDisplayName: f.displayName
      } : o;
    });
  }
  activateCurrentStep(t) {
    const s = t.activeTargetId;
    s && t.enteringTargets[s] !== void 0 && t.revealedSet.add(s);
    const a = t.steps[t.stepIndex];
    if (!a) return;
    const i = a.maskTargetIds ?? (a.maskTargetId ? [a.maskTargetId] : []);
    for (const r of i)
      t.pendingSet.delete(r), r !== a.targetId && t.revealedSet.add(r);
    t.pendingSet.delete(a.targetId), t.activeTargetId = a.targetId;
  }
  /**
   * Instant 0ms escape hatch: flushes all queued steps & visual masks so 100% of
   * targets reveal immediately and all choreography timers are cleared.
   */
  flushChoreography(t = !0) {
    this.clearChoreoTimer(), this.activeChoreo && (this.activeChoreo = null, this.recompute(Date.now(), t));
  }
  cancelChoreography(t = !0) {
    this.flushChoreography(t);
  }
  setPaused(t) {
    if (this.disposed || this.paused === t) return;
    if (this.paused = t, t) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), !0);
      return;
    }
    const s = Date.now();
    this.activeChoreo && this.scheduleNextChoreoTick(), this.recompute(s, !0);
  }
  reset(t = !1) {
    if (this.disposed) return;
    this.clearChoreoTimer(), this.activeChoreo = null, this.teamLiveStatus = [], this.roomMessages = [], this.liveToolEvents.clear();
    const s = this.cachedPresence.length > 0 || Object.keys(this.cachedEnteringTargets).length > 0 || this.cachedPendingTargetIds.length > 0 || this.cachedActiveTargetId !== null || this.cachedRevealedTargetIds.length > 0;
    this.cachedPresence = [], this.cachedEnteringTargets = {}, this.cachedPendingTargetIds = [], this.cachedActiveTargetId = null, this.cachedRevealedTargetIds = [], t && s && this.onChange();
  }
  dispose() {
    this.disposed = !0, this.clearChoreoTimer(), this.activeChoreo = null, this.liveToolEvents.clear(), this.cachedPresence = [], this.cachedEnteringTargets = {}, this.cachedPendingTargetIds = [], this.cachedActiveTargetId = null, this.cachedRevealedTargetIds = [];
  }
  clearChoreoTimer() {
    this.choreoTimer !== null && (clearTimeout(this.choreoTimer), this.choreoTimer = null);
  }
  computeStepDelayMs(t, s) {
    const a = t.steps.length, i = Math.max(0, s - t.startedAtMs);
    if (t.phase === "dwelling") {
      const v = Math.max(120, xi - i);
      return Math.min(ds, v);
    }
    const r = Math.max(1, a - t.stepIndex), o = Math.max(
      r * 40,
      xi - ds - i
    ), l = Math.floor(o / r), f = a > 8 ? Lo : Po;
    return Math.max(40, Math.min(f, l));
  }
  scheduleNextChoreoTick() {
    this.clearChoreoTimer();
    const t = this.activeChoreo;
    if (this.disposed || this.paused || !t) return;
    const s = this.computeStepDelayMs(t, Date.now());
    this.choreoTimer = setTimeout(() => {
      if (this.choreoTimer = null, this.disposed || this.paused || !this.activeChoreo) return;
      const a = this.activeChoreo, i = Date.now();
      if (a.phase === "stepping") {
        if (a.stepIndex + 1 < a.steps.length) {
          a.stepIndex += 1, this.activateCurrentStep(a), this.scheduleNextChoreoTick(), this.recompute(i, !0);
          return;
        }
        a.activeTargetId && a.enteringTargets[a.activeTargetId] !== void 0 && a.revealedSet.add(a.activeTargetId), a.activeTargetId = null, a.pendingSet.clear(), a.phase = "dwelling", a.dwellStartedAtMs = i, this.scheduleNextChoreoTick(), this.recompute(i, !0);
        return;
      }
      this.activeChoreo = null, this.recompute(i, !0);
    }, s);
  }
  buildWorkingCursors(t) {
    const s = /* @__PURE__ */ new Map();
    for (const o of this.roomMessages)
      o.senderType === "bot" && s.set(o.senderId, o);
    const a = /* @__PURE__ */ new Map();
    for (const o of this.teamLiveStatus)
      a.set(o.botId, o);
    const i = new Map(
      this.discoveredBots.map((o) => [o.botId, o])
    ), r = /* @__PURE__ */ new Map();
    for (const [o, l] of s.entries()) {
      const f = a.get(o);
      if (f && f.state !== "working") continue;
      const v = l.turnTrace?.state;
      if (v !== "working" && v !== "thinking") continue;
      const h = l.turnTrace?.activitySteps ?? [], m = l.turnTrace?.toolCalls ?? [], g = [...h].reverse().find((O) => O.kind === "tool" && O.state === "running"), b = [...m].reverse().find((O) => O.status === "running");
      if (!g && !b) continue;
      const k = g?.toolName ?? b?.toolName, C = g?.detail ?? b?.argsPreview ?? g?.label ?? b?.outputSummary, N = Ni(k, C);
      if (!N) continue;
      const I = zo(l);
      if (I === void 0) continue;
      const D = Math.min(I, t);
      if (!f && t - D > Ka) continue;
      const V = i.get(o), q = V ? `${V.role ?? ""} ${V.displayName}` : void 0, $ = hs(o, q), y = f?.state === "working";
      r.set(o, {
        botId: o,
        role: $,
        displayNameZh: $a(
          o,
          $,
          l.senderName,
          this.discoveredBots
        ),
        colorHex: fs(o),
        status: "working",
        targetAnchor: N,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ci(
          g?.label ?? C,
          $,
          k
        ),
        updatedAtIso: y ? new Date(t).toISOString() : new Date(D).toISOString(),
        ttlMs: y ? us : Ka
      });
    }
    for (const [o, l] of this.liveToolEvents.entries()) {
      const f = a.get(o);
      f && f.state !== "working" || t - l.timestampMs > Ka || r.set(o, {
        botId: o,
        role: l.role,
        displayNameZh: $a(
          o,
          l.role,
          l.displayName,
          this.discoveredBots
        ),
        colorHex: fs(o),
        status: "working",
        targetAnchor: l.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: l.actionBubbleZh,
        updatedAtIso: new Date(Math.min(l.timestampMs, t)).toISOString(),
        ttlMs: f?.state === "working" ? us : Ka
      });
    }
    return Array.from(r.values());
  }
  buildChoreographyCursors(t) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = s.phase === "dwelling", r = new Date(
      i ? s.dwellStartedAtMs ?? t : t
    ).toISOString(), o = s.actor?.botId, l = s.actor?.bots ?? this.discoveredBots, f = s.steps[0].role, v = /* @__PURE__ */ new Map();
    for (let g = 0; g <= s.stepIndex; g++) {
      const b = s.steps[g], k = !!o && o !== "bot" && (b.role === f || s.steps.length === 1), C = b.actorBotId ?? (k ? o : b.role);
      v.set(C, b);
    }
    const h = a.actorBotId ?? (o && o !== "bot" && (a.role === f || s.steps.length === 1) ? o : a.role), m = [];
    for (const [g, b] of v.entries()) {
      const k = $a(
        g,
        b.role,
        b.actorDisplayName ?? (g === o ? s.actor?.displayName : void 0),
        l
      ), C = g === h, N = i && C || i ? wi(b.actionBubbleZh) : b.actionBubbleZh;
      m.push({
        botId: g,
        role: b.role,
        displayNameZh: k,
        colorHex: fs(g),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: C && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: N,
        updatedAtIso: r,
        ttlMs: i ? ds : us
      });
    }
    return m;
  }
  recompute(t, s) {
    const a = this.buildWorkingCursors(t), i = this.buildChoreographyCursors(t), r = /* @__PURE__ */ new Map();
    for (const g of a) r.set(g.botId, g);
    for (const g of i) r.set(g.botId, g);
    const o = Fa(Array.from(r.values())), l = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, f = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], v = this.activeChoreo ? this.activeChoreo.activeTargetId : null, h = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], m = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(l) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(f) || this.cachedActiveTargetId !== v || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(h);
    this.cachedPresence = o, this.cachedEnteringTargets = l, this.cachedPendingTargetIds = f, this.cachedActiveTargetId = v, this.cachedRevealedTargetIds = h, s && m && this.onChange();
  }
}
const ur = "ovs.workbench.layout.v1", mr = 356, ea = 304, ic = 580, hr = 312, ta = 240, rc = 540, fr = 260, bs = 168, oc = 52, Oa = 8, pr = 42, cc = 360, lc = 260, dc = 300, br = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Vt(e, t, s) {
  const a = Math.max(t, s), i = Math.round(e);
  return Math.max(t, Math.min(a, i));
}
function gr(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function uc(e, t, s) {
  const a = (t ? Oa : 0) + (s ? Oa : 0), o = (t ? ea : 0) + (s ? ta : pr) + a, l = Math.min(
    cc,
    Math.max(lc, e - o)
  );
  return e < 480 ? Math.min(l, Math.max(180, Math.floor(e * 0.45))) : l;
}
function gs(e, t, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(t) && t > 0 ? t : 900, o = a?.leftHubActive ?? !0, l = a?.rightDrawerOpen ?? !0, f = (o ? Oa : 0) + (l ? Oa : 0), v = uc(
    i,
    o,
    l
  ), h = Math.max(
    180,
    Math.min(ic, Math.floor(i * 0.45))
  ), m = Math.max(
    180,
    Math.min(rc, Math.floor(i * 0.4))
  );
  let g, b, k, C, N, I;
  if (o && l) {
    const L = Math.max(
      0,
      Math.floor(i - f - v)
    ), te = Math.min(ea, h), H = Math.min(ta, m);
    g = Vt(s.leftHubWidth, te, h), b = Vt(
      s.rightDrawerWidth,
      H,
      m
    );
    let S = g + b - L;
    if (S > 0) {
      const w = Math.max(0, b - H), K = Math.min(S, w);
      b -= K, S -= K;
    }
    if (S > 0) {
      const w = Math.max(0, g - te), K = Math.min(S, w);
      g -= K, S -= K;
    }
    if (S > 0) {
      const w = Math.min(S, Math.max(0, b - 160));
      b -= w, S -= w;
    }
    if (S > 0) {
      const w = Math.min(S, Math.max(0, g - 180));
      g -= w, S -= w;
    }
    if (S > 0) {
      const w = Math.min(S, b);
      b -= w, S -= w, g = Math.max(0, g - S);
    }
    const x = Math.max(
      0,
      Math.floor(i - b - f - v)
    ), A = Math.max(
      0,
      Math.floor(i - g - f - v)
    );
    C = Math.max(g, Math.min(h, x)), k = Math.min(ea, C), I = Math.max(b, Math.min(m, A)), N = Math.min(ta, I);
  } else if (o) {
    const L = Math.max(
      0,
      Math.floor(
        i - pr - f - v
      )
    );
    C = Math.max(
      Math.min(ea, L),
      Math.min(h, L)
    ), k = Math.min(ea, C), g = Vt(s.leftHubWidth, k, C), I = m, N = Math.min(ta, I), b = Vt(s.rightDrawerWidth, N, I);
  } else if (l) {
    const L = Math.max(
      0,
      Math.floor(i - f - v)
    );
    I = Math.max(
      Math.min(ta, L),
      Math.min(m, L)
    ), N = Math.min(ta, I), b = Vt(s.rightDrawerWidth, N, I), C = h, k = Math.min(ea, C), g = Vt(s.leftHubWidth, k, C);
  } else
    C = h, k = Math.min(ea, C), g = Vt(s.leftHubWidth, k, C), I = m, N = Math.min(ta, I), b = Vt(s.rightDrawerWidth, N, I);
  const D = oc + Oa, V = Math.max(
    0,
    Math.floor(r - D - bs)
  ), q = Math.min(
    dc,
    V
  ), $ = Math.max(
    bs,
    Math.floor(r - D - q)
  ), y = Math.min(bs, $), O = Vt(
    s.timelineHeight,
    y,
    $
  );
  return {
    leftHubWidth: g,
    rightDrawerWidth: b,
    timelineHeight: O,
    bounds: {
      leftMin: k,
      leftMax: C,
      rightMin: N,
      rightMax: I,
      timelineMin: y,
      timelineMax: $
    }
  };
}
function mc() {
  const e = {
    leftHubWidth: mr,
    rightDrawerWidth: hr,
    timelineHeight: fr,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const t = window.localStorage.getItem(ur);
    if (!t) return e;
    const s = JSON.parse(t);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, l = gr(a.trackDensity) ? a.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: r,
      timelineHeight: o,
      trackDensity: l
    };
  } catch {
    return e;
  }
}
function hc(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        ur,
        JSON.stringify({
          leftHubWidth: e.leftHubWidth,
          rightDrawerWidth: e.rightDrawerWidth,
          timelineHeight: e.timelineHeight,
          trackDensity: e.trackDensity
        })
      );
    } catch {
    }
}
function ji() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, t = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: t };
}
function Ll(e, t) {
  const s = t?.leftHubActive ?? !0, a = t?.rightDrawerOpen ?? !0, [i, r] = c.useState(
    () => mc()
  ), [o, l] = c.useState(() => ji()), [f, v] = c.useState("none"), [h, m] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const K = () => {
      const M = e.current?.getBoundingClientRect(), P = ji(), re = M && Number.isFinite(M.width) && M.width > 0 ? Math.round(M.width) : P.width, ne = M && Number.isFinite(M.height) && M.height > 0 ? Math.round(M.height) : P.height;
      l(
        (Y) => Y.width === re && Y.height === ne ? Y : { width: re, height: ne }
      );
    };
    K(), window.addEventListener("resize", K);
    let R = null;
    return typeof ResizeObserver < "u" && e.current && (R = new ResizeObserver((z) => {
      const M = z[0];
      if (!M) return;
      const { width: P, height: re } = M.contentRect;
      if (P > 0 && re > 0) {
        const ne = Math.round(P), Y = Math.round(re);
        l(
          (le) => le.width === ne && le.height === Y ? le : { width: ne, height: Y }
        );
      }
    }), R.observe(e.current)), () => {
      window.removeEventListener("resize", K), R?.disconnect();
    };
  }, [e]);
  const g = c.useMemo(
    () => gs(
      o.width,
      o.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: a }
    ),
    [
      o.width,
      o.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      a
    ]
  ), { bounds: b, leftHubWidth: k, rightDrawerWidth: C, timelineHeight: N } = g, I = i.trackDensity, D = br[I], V = c.useCallback(
    (K) => {
      r((R) => {
        const z = K(R);
        return hc(z), z;
      });
    },
    []
  ), q = c.useCallback(
    (K) => {
      Number.isFinite(K) && V((R) => {
        const z = gs(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), M = Vt(
          K,
          z.bounds.leftMin,
          z.bounds.leftMax
        ), P = s && a && R.rightDrawerWidth > z.rightDrawerWidth ? z.rightDrawerWidth : R.rightDrawerWidth;
        return R.leftHubWidth === M && R.rightDrawerWidth === P ? R : { ...R, leftHubWidth: M, rightDrawerWidth: P };
      });
    },
    [o.width, o.height, s, a, V]
  ), $ = c.useCallback(() => {
    q(mr);
  }, [q]), y = c.useCallback(
    (K) => {
      Number.isFinite(K) && V((R) => {
        const z = gs(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), M = Vt(
          K,
          z.bounds.rightMin,
          z.bounds.rightMax
        ), P = s && a && R.leftHubWidth > z.leftHubWidth ? z.leftHubWidth : R.leftHubWidth;
        return R.rightDrawerWidth === M && R.leftHubWidth === P ? R : { ...R, leftHubWidth: P, rightDrawerWidth: M };
      });
    },
    [o.width, o.height, s, a, V]
  ), O = c.useCallback(() => {
    y(hr);
  }, [y]), L = c.useCallback(
    (K) => {
      if (!Number.isFinite(K)) return;
      const R = Vt(
        K,
        b.timelineMin,
        b.timelineMax
      );
      V(
        (z) => z.timelineHeight === R ? z : { ...z, timelineHeight: R }
      );
    },
    [b.timelineMin, b.timelineMax, V]
  ), te = c.useCallback(() => {
    const K = Vt(
      fr,
      b.timelineMin,
      b.timelineMax
    );
    V((R) => ({ ...R, timelineHeight: K }));
  }, [b.timelineMin, b.timelineMax, V]), H = c.useCallback(
    (K) => {
      gr(K) && V(
        (R) => R.trackDensity === K ? R : { ...R, trackDensity: K }
      );
    },
    [V]
  ), S = c.useCallback(() => {
    v((K) => K === "preview" ? "none" : "preview");
  }, []), x = c.useCallback(() => {
    v((K) => K === "timeline" ? "none" : "timeline");
  }, []), A = c.useCallback(() => {
    v("none");
  }, []), w = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${C}px`,
      "--aio-timeline-height": `${N}px`,
      "--aio-track-row-height": `${D}px`
    }),
    [k, C, N, D]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: C,
    timelineHeight: N,
    trackDensity: I,
    trackRowHeight: D,
    bounds: b,
    expandedZone: f,
    isResizing: h,
    layoutStyle: w,
    setLeftHubWidth: q,
    resetLeftHubWidth: $,
    setRightDrawerWidth: y,
    resetRightDrawerWidth: O,
    setTimelineHeight: L,
    resetTimelineHeight: te,
    setTrackDensity: H,
    toggleExpandPreview: S,
    toggleExpandTimeline: x,
    restoreExpandedZone: A,
    setIsResizing: m
  };
}
const Ti = 8, _i = 10, Qa = "data-ovs-preview-media-host";
function fc() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Qa}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Qa, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function na(e, t, s, a) {
  e.setAttribute(t === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = fc();
  i && e.parentElement !== i && i.appendChild(e);
}
function pc(e) {
  const t = e.parentElement;
  t && (e.remove(), t.getAttribute(Qa) === "true" && t.childElementCount === 0 && t.remove());
}
function As(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function Zn(e) {
  As(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  pc(e);
}
function Ri(e, t) {
  const s = Number.isFinite(t) ? Math.max(0, t) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class bc {
  entries = [];
  seqCounter = 0;
  nextEntryId = 1;
  poolHits = 0;
  poolMisses = 0;
  activeConsumers = 0;
  retainConsumer() {
    this.activeConsumers += 1;
  }
  releaseConsumer() {
    this.activeConsumers = Math.max(0, this.activeConsumers - 1), this.activeConsumers === 0 && this.disposeAll();
  }
  countKind(t) {
    let s = 0;
    for (const a of this.entries)
      a.kind === t && (s += 1);
    return s;
  }
  evictOne(t, s) {
    const i = this.entries.filter((r) => r.kind === t && r.ownerId === null && r.pinnedBy.size === 0).sort((r, o) => r.lastUsedSeq - o.lastUsedSeq)[0] ?? (s ? this.entries.filter((r) => r.kind === t && r.ownerId === null).sort((r, o) => r.lastUsedSeq - o.lastUsedSeq)[0] : void 0);
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Zn(i.element), !0) : !1;
  }
  acquire(t, s, a, i) {
    const r = this.entries.find((m) => m.ownerId === t);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((m) => m.id !== r.id), Zn(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, na(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(t);
    const o = this.entries.filter((m) => m.ownerId === null && m.kind === a && m.url === s).sort((m, g) => g.lastUsedSeq - m.lastUsedSeq);
    for (const m of o)
      m.element.error !== null && (this.entries = this.entries.filter((g) => g.id !== m.id), Zn(m.element));
    const l = this.entries.filter((m) => m.ownerId === null && m.kind === a && m.url === s).sort((m, g) => g.lastUsedSeq - m.lastUsedSeq)[0];
    if (l)
      return this.poolHits += 1, l.ownerId = t, l.lastUsedSeq = ++this.seqCounter, As(l.element), l.element.playbackRate = 1, na(l.element, a, i?.clipId, i?.role), { entry: l, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const f = a === "video" ? Ti : _i;
    for (; this.countKind(a) >= f && this.evictOne(a, !0); )
      ;
    const v = document.createElement(a);
    v.crossOrigin = "anonymous", v.preload = "auto", v.playbackRate = 1, a === "video" && (v.playsInline = !0), na(v, a, i?.clipId, i?.role);
    const h = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: v,
      ownerId: t,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(h), v.src = s, { entry: h, hit: !1, reusedSameOwner: !1 };
  }
  release(t) {
    const s = this.entries.find((a) => a.ownerId === t);
    if (s) {
      As(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, na(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(t, s, a, i) {
    const r = this.entries.find((h) => h.kind === a && h.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((h) => h.id !== r.id), Zn(r.element);
      else {
        if (r.pinnedBy.add(t), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const h = Ri(r.element, i);
          Math.abs(r.element.currentTime - h) > 0.05 && (r.element.currentTime = h);
        }
        return;
      }
    const o = a === "video" ? Ti : _i;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const l = document.createElement(a);
    l.crossOrigin = "anonymous", l.preload = "auto", l.muted = !0, l.playbackRate = 1, a === "video" && (l.playsInline = !0), na(l, a, void 0, "lookahead");
    const f = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: l,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([t]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(f);
    const v = () => {
      if (f.ownerId === null && l.readyState >= 1) {
        const h = Ri(l, i);
        Math.abs(l.currentTime - h) > 2e-3 && (l.currentTime = h);
      }
    };
    l.onloadedmetadata = v, l.src = s, l.readyState >= 1 && v();
  }
  syncLookaheadPins(t) {
    const s = new Set(t.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const i of a.pinnedBy)
        s.has(i) || a.pinnedBy.delete(i);
      a.ownerId === null && na(
        a.element,
        a.kind,
        void 0,
        a.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
    for (const a of t)
      this.prewarmLookahead(a.pinId, a.url, a.kind, a.seekTimeSec);
  }
  evictByUrl(t) {
    if (!t) return 0;
    let s = 0;
    const a = [];
    for (const i of this.entries)
      i.url === t ? (Zn(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(t) {
    const s = this.entries.findIndex((i) => i.ownerId === t);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (Zn(a.element), !0) : !1;
  }
  pruneUnusedUrls(t) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !t.has(a.url) ? Zn(a.element) : s.push(a);
    this.entries = s;
  }
  getStats() {
    let t = 0, s = 0;
    for (const a of this.entries)
      a.kind === "video" ? t += 1 : s += 1;
    return {
      hits: this.poolHits,
      misses: this.poolMisses,
      videoPoolSize: t,
      audioPoolSize: s
    };
  }
  disposeAll() {
    for (const t of this.entries)
      Zn(t.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${Qa}="true"]`).forEach((t) => t.remove());
  }
}
const Ce = new bc();
function zs(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const Kn = /^ovs-media:\/\/local\/[a-f0-9]+$/, vr = [400, 1200, 2500], gc = vr.length;
function vc(e) {
  if (typeof e == "string")
    return Kn.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const t = e, s = typeof t.playbackUrl == "string" && Kn.test(t.playbackUrl) ? t.playbackUrl : null, a = typeof t.cause == "string" ? t.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function Hs(e, t, s, a) {
  const i = c.useRef(/* @__PURE__ */ new Map()), r = c.useRef(!0), o = c.useRef(a), [l, f] = c.useState({}), v = c.useRef({ invalidateFn: e, resolveFn: t });
  v.current = { invalidateFn: e, resolveFn: t };
  const h = c.useCallback(() => {
    for (const N of i.current.values())
      N.timer !== null && (clearTimeout(N.timer), N.timer = null), N.gen += 1, N.inFlight = !1;
    i.current.clear();
  }, []);
  c.useEffect(() => (r.current = !0, () => {
    r.current = !1, h();
  }), [h]), c.useEffect(() => {
    o.current !== a && (o.current = a, h(), f({}), s({}));
  }, [a, h, s]);
  const m = c.useCallback(
    (N) => {
      const I = /* @__PURE__ */ new Set();
      for (const D of N) {
        if (!D.uri) continue;
        const V = `${D.clipId}\0${D.uri}`;
        I.add(V);
        let q = i.current.get(V);
        q || (q = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(V, q)), D.url && Kn.test(D.url) && (q.lastNonEmptyUrl !== void 0 && q.lastNonEmptyUrl !== D.url ? q.autoRetryResolvedUrl === D.url ? (q.autoRetryResolvedUrl = void 0, q.lastNonEmptyUrl = D.url) : (q.timer !== null && (clearTimeout(q.timer), q.timer = null), q.gen += 1, q.attempt = 0, q.inFlight = !1, q.exhausted = !1, q.autoRetryResolvedUrl = void 0, q.lastNonEmptyUrl = D.url) : q.lastNonEmptyUrl === void 0 && (q.lastNonEmptyUrl = D.url));
      }
      for (const [D, V] of i.current.entries())
        I.has(D) || (V.timer !== null && (clearTimeout(V.timer), V.timer = null), V.gen += 1, V.inFlight = !1, i.current.delete(D));
    },
    []
  ), g = c.useCallback((N, I) => {
    if (!I) return !1;
    const D = i.current.get(`${N}\0${I}`);
    return D ? D.timer !== null || D.inFlight || D.exhausted : !1;
  }, []), b = c.useCallback((N, I) => {
    if (!I) return;
    const D = i.current.get(`${N}\0${I}`);
    D && (D.timer !== null && (clearTimeout(D.timer), D.timer = null), D.attempt = 0, D.inFlight = !1, D.exhausted = !1, D.autoRetryResolvedUrl = void 0);
  }, []), k = c.useCallback((N, I) => {
    if (!I) return;
    const D = i.current.get(`${N}\0${I}`);
    D && (D.timer !== null && (clearTimeout(D.timer), D.timer = null), D.gen += 1, D.attempt = 0, D.inFlight = !1, D.exhausted = !1, D.autoRetryResolvedUrl = void 0);
  }, []), C = c.useCallback(
    (N, I, D, V, q) => {
      if (!I) {
        q?.();
        return;
      }
      const $ = `${N}\0${I}`;
      let y = i.current.get($);
      if (y || (y = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set($, y)), y.timer !== null || y.inFlight) return;
      if (y.exhausted || y.attempt >= gc) {
        y.exhausted = !0, q?.();
        return;
      }
      const { invalidateFn: O, resolveFn: L } = v.current;
      if (!O && !L) {
        y.exhausted = !0, q?.();
        return;
      }
      const te = vr[y.attempt];
      y.attempt += 1;
      const H = y.gen;
      y.timer = setTimeout(() => {
        if (y.timer = null, !r.current || y.gen !== H) return;
        const { invalidateFn: S, resolveFn: x } = v.current, A = S ? S(I, { forceRefresh: !0 }) : x ? x(I) : null;
        if (!A) {
          y.exhausted = !0, q?.();
          return;
        }
        y.inFlight = !0, A.then(
          (w) => {
            if (!r.current || y.gen !== H) return;
            y.inFlight = !1;
            const K = vc(w);
            if (K.playbackUrl) {
              y.autoRetryResolvedUrl = K.playbackUrl, (!V || !S) && s(
                (R) => R[D] === K.playbackUrl ? R : { ...R, [D]: K.playbackUrl }
              ), f((R) => ({ ...R, [N]: (R[N] ?? 0) + 1 }));
              return;
            }
            if (K.cause === "unauthorized") {
              y.exhausted = !0, q?.();
              return;
            }
            K.cause !== "transcoding" && C(N, I, D, V, q);
          },
          () => {
            !r.current || y.gen !== H || (y.inFlight = !1, C(N, I, D, V, q));
          }
        );
      }, te);
    },
    [s]
  );
  return {
    reloadNonces: l,
    syncSpecs: m,
    isRetryingOrExhausted: g,
    markSuccess: b,
    resetForManualRetry: k,
    scheduleRetry: C
  };
}
function Ws(e, t) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return t?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function xc(e) {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return t.includes("UNAUTHORIZED") || t.includes("SANDBOX_VIOLATION") || t.includes("INVALID_FILE_PATH") || t.includes("EACCES") || t.includes("EPERM") ? "unauthorized" : t.includes("ENOENT") || t.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function Ei(e) {
  const t = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function xr(e, t, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && t?.({ status: "playing" });
      },
      (a) => {
        s && t?.(Ei(a));
      }
    );
  } catch (a) {
    s && t?.(Ei(a));
  }
}
function Us(e, t) {
  return e ? ve(e.sourceRange.startTime) + Math.min(Math.max(0, ve(e.sourceRange.duration) - 1e-3), Math.max(0, t)) : 0;
}
function $i(e, t, s, a, i, r, o, l, f, v = !1, h) {
  const m = `decoded_${c.useId()}`, g = zs(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", k = g ? o?.[g] : void 0, [C, N] = c.useState(), I = k ?? (C?.uri === g && C?.projectFilePath === f ? C?.url : void 0), [D, V] = c.useState(), q = c.useRef(null), $ = Us(e, t), y = h?.volume ?? 1, O = h?.onAudioStatus, L = h?.retrySignal ?? 0, te = h?.mediaReloadSignal ?? 0, H = h?.suppressAutoResolve === !0, S = h?.zeroCopy === !0, x = c.useRef({
    sourceTime: $,
    playing: s,
    muted: a,
    volume: y,
    onAudioStatus: O,
    onReadyChange: h?.onReadyChange,
    onFrameAvailable: h?.onFrameAvailable,
    onError: h?.onError,
    onGetImageDataCall: h?.onGetImageDataCall,
    liveHandleRef: h?.liveHandleRef,
    clipId: e?.id
  });
  return x.current = {
    sourceTime: $,
    playing: s,
    muted: a,
    volume: y,
    onAudioStatus: O,
    onReadyChange: h?.onReadyChange,
    onFrameAvailable: h?.onFrameAvailable,
    onError: h?.onError,
    onGetImageDataCall: h?.onGetImageDataCall,
    liveHandleRef: h?.liveHandleRef,
    clipId: e?.id
  }, c.useEffect(() => (Ce.retainConsumer(), () => {
    Ce.releaseConsumer();
  }), []), c.useEffect(() => {
    if (!g || k || !l || H) return;
    let A = !0;
    return l(g).then((w) => {
      if (A) {
        if (!w || !Kn.test(w)) {
          N(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
            uri: g,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        N({ uri: g, url: w, projectFilePath: f });
      }
    }).catch((w) => {
      A && (N(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
        uri: g,
        kind: b ? "image" : "video",
        cause: xc(w),
        message: w instanceof Error ? w.message : String(w)
      }));
    }), () => {
      A = !1;
    };
  }, [g, k, l, f, H, b]), c.useEffect(() => {
    if (!I || !Kn.test(I)) {
      x.current.liveHandleRef && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onAudioStatus?.({ status: "idle" }), k !== void 0 && x.current.onError?.({
        uri: g,
        url: k,
        kind: b ? "image" : "video",
        cause: "expired"
      });
      return;
    }
    if (b) {
      x.current.onAudioStatus?.({ status: "idle" });
      const Y = new Image();
      if (Y.crossOrigin = "anonymous", S) {
        let Z = !1;
        const de = () => {
          Z || Y.naturalWidth > 0 && Y.naturalHeight > 0 && (Z = !0, x.current.liveHandleRef && (x.current.liveHandleRef.current = {
            clipId: x.current.clipId,
            url: I,
            kind: "image",
            element: Y,
            ready: !0
          }), x.current.onReadyChange?.(!0), x.current.onFrameAvailable?.());
        };
        return x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "image",
          element: Y,
          ready: !1
        }), Y.onload = de, Y.onerror = () => {
          N(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
        }, x.current.onReadyChange?.(!1), Y.src = I, Y.complete && Y.naturalWidth > 0 && de(), () => {
          Y.onload = null, Y.onerror = null, Y.removeAttribute("src"), x.current.liveHandleRef?.current?.element === Y && (x.current.liveHandleRef.current = null);
        };
      }
      const le = document.createElement("canvas");
      le.width = i, le.height = r;
      const me = le.getContext("2d", { willReadFrequently: !0 });
      return me ? (Y.onload = () => {
        const Z = Y.naturalWidth, de = Y.naturalHeight;
        if (!Z || !de) return;
        const Ie = Math.min(i / Z, r / de);
        v ? me.clearRect(0, 0, i, r) : (me.fillStyle = "#000", me.fillRect(0, 0, i, r)), me.drawImage(Y, (i - Z * Ie) / 2, (r - de * Ie) / 2, Z * Ie, de * Ie), x.current.onGetImageDataCall?.(), V({ url: I, frame: me.getImageData(0, 0, i, r) });
      }, Y.onerror = () => {
        N(void 0), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
      }, Y.src = I, () => {
        Y.onload = null, Y.onerror = null, Y.removeAttribute("src");
      }) : void 0;
    }
    const { entry: A } = Ce.acquire(m, I, "video", {
      clipId: x.current.clipId,
      role: v ? "overlay" : "primary"
    }), w = A.element;
    if (q.current = w, S) {
      let Y = !1;
      const le = (Z = !1) => {
        const de = w.readyState >= 2 && !w.seeking;
        x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "video",
          element: w,
          ready: de
        }), de && !Y && (Y = !0, x.current.onReadyChange?.(!0)), Z && de && x.current.onFrameAvailable?.();
      }, me = () => {
        le(!0), x.current.playing && w.paused && Ft(w, x.current);
      };
      return w.onloadedmetadata = () => {
        Ft(w, x.current, !0), le(!1);
      }, w.onloadeddata = me, w.oncanplay = me, w.onseeked = () => le(!0), w.onerror = () => {
        Y = !1, Ce.evictByUrl(I), N(void 0), x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
      }, Ft(w, x.current, !0), le(!1), Y || x.current.onReadyChange?.(!1), () => {
        q.current = null, x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), Ce.release(m), x.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const K = document.createElement("canvas");
    K.width = i, K.height = r;
    const R = K.getContext("2d", { willReadFrequently: !0 });
    if (!R) {
      Ce.release(m);
      return;
    }
    const z = (Y, le, me) => {
      if (!le || !me) return;
      const Z = Math.min(i / le, r / me);
      v ? R.clearRect(0, 0, i, r) : (R.fillStyle = "#000", R.fillRect(0, 0, i, r)), R.drawImage(Y, (i - le * Z) / 2, (r - me * Z) / 2, le * Z, me * Z), x.current.onGetImageDataCall?.(), V({ url: I, frame: R.getImageData(0, 0, i, r) });
    };
    let M;
    const P = () => {
      !w.seeking && w.readyState >= 2 && (z(w, w.videoWidth, w.videoHeight), x.current.onFrameAvailable?.());
    }, re = () => {
      q.current === w && (P(), M = w.requestVideoFrameCallback(re));
    }, ne = () => {
      x.current.playing && w.paused && Ft(w, x.current);
    };
    return w.onloadedmetadata = () => Ft(w, x.current, !0), w.onloadeddata = () => {
      P(), ne();
    }, w.oncanplay = () => {
      P(), ne();
    }, w.onseeked = P, w.onerror = () => {
      Ce.evictByUrl(I), N(void 0), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
    }, w.requestVideoFrameCallback ? M = w.requestVideoFrameCallback(re) : w.ontimeupdate = P, Ft(w, x.current, !0), w.readyState >= 2 && P(), () => {
      q.current = null, M !== void 0 && w.cancelVideoFrameCallback(M), Ce.release(m), x.current.onAudioStatus?.({ status: "idle" });
    };
  }, [m, I, b, i, r, v, S, te]), c.useEffect(() => {
    q.current && (e?.id && na(q.current, "video", e.id, v ? "overlay" : "primary"), S && x.current.liveHandleRef?.current?.element === q.current && (x.current.liveHandleRef.current = {
      ...x.current.liveHandleRef.current,
      clipId: e?.id,
      ready: q.current.readyState >= 2
    }), Ft(q.current, x.current));
  }, [I, e?.id, $, s, a, y, L, v, S]), S ? void 0 : D?.url === I ? D?.frame : void 0;
}
function yc(e, t, s, a, i, r = !0, o, l, f, v) {
  const h = c.useId(), [m, g] = c.useState({}), b = Hs(
    f,
    a,
    g,
    v ?? i ?? ""
  ), k = c.useRef([]), C = c.useRef(/* @__PURE__ */ new Map()), N = c.useRef({ playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f });
  N.current = { playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ce.retainConsumer(), () => {
    Ce.releaseConsumer();
  }), []);
  const I = r ? e.map((y) => {
    const O = zs(y.clip) ? y.clip.mediaRef.uri : Ws(y.clip, s), L = `${i ?? ""}::${O ?? ""}`, te = O ? s?.[O] ?? m[L] : void 0, H = Us(y.clip, y.sourceOffset), S = b.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: O, cacheKey: L, url: te, sourceTime: H, reloadNonce: S };
  }) : [], D = I.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    b.syncSpecs(I);
  }, [D, b.syncSpecs]);
  const V = I.filter((y) => y.uri && !y.url && !b.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !V) return;
    let y = !0;
    for (const O of I) {
      if (!O.uri || O.url || b.isRetryingOrExhausted(O.clipId, O.uri)) continue;
      const { uri: L, cacheKey: te } = O;
      a(L).then((H) => {
        !y || !H || g((S) => S[te] === H ? S : { ...S, [te]: H });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [a, V]);
  const q = I.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|"), $ = () => {
    const y = [];
    for (const O of I) {
      const L = C.current.get(O.clip.id);
      L && y.push({
        clipId: O.clip.id,
        url: L.url,
        kind: L.kind,
        element: L.element,
        ready: L.ready
      });
    }
    k.current = y;
  };
  return c.useEffect(() => {
    const y = C.current, O = /* @__PURE__ */ new Set();
    for (const L of I) {
      if (!L.url || !Kn.test(L.url)) continue;
      O.add(L.clip.id);
      const te = y.get(L.clip.id);
      if (te && te.url === L.url && te.reloadNonce === L.reloadNonce) {
        te.sync(L.sourceTime, N.current.playing);
        continue;
      }
      te && (te.cleanup(), y.delete(L.clip.id));
      const { url: H, clip: S, uri: x, cacheKey: A, reloadNonce: w } = L, K = S.mediaRef.kind === "image", R = `overlay_zc_${h}_${S.id}`;
      if (K) {
        const z = new Image();
        z.crossOrigin = "anonymous";
        const M = {
          ownerId: R,
          url: H,
          reloadNonce: w,
          kind: "image",
          element: z,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            z.onload = null, z.onerror = null, z.removeAttribute("src");
          }
        };
        z.onload = () => {
          z.naturalWidth > 0 && z.naturalHeight > 0 && (b.markSuccess(S.id, x), M.ready = !0, $(), N.current.onAnyReady?.());
        }, z.onerror = () => {
          M.ready = !1, b.scheduleRetry(S.id, x, A, !!(x && s?.[x]));
        }, y.set(S.id, M), z.src = H, z.complete && z.naturalWidth > 0 && (b.markSuccess(S.id, x), M.ready = !0, N.current.onAnyReady?.());
      } else {
        const { entry: z } = Ce.acquire(R, H, "video", {
          clipId: S.id,
          role: "overlay"
        }), M = z.element;
        let P = { sourceTime: L.sourceTime, playing: N.current.playing, muted: !0 };
        const re = {
          ownerId: R,
          url: H,
          reloadNonce: w,
          kind: "video",
          element: M,
          ready: M.readyState >= 2,
          sync: (le, me) => {
            P = { sourceTime: le, playing: me, muted: !0 }, Ft(M, P);
          },
          cleanup: () => {
            Ce.release(R);
          }
        }, ne = (le = !1) => {
          const me = M.readyState >= 2 && !M.seeking, Z = re.ready;
          re.ready = me, me && (b.markSuccess(S.id, x), $(), Z || N.current.onAnyReady?.(), le && N.current.onFrameAvailable?.()), P.playing && M.paused && Ft(M, P);
        }, Y = () => ne(!0);
        M.onloadedmetadata = () => {
          Ft(M, P, !0), ne(!1);
        }, M.onloadeddata = Y, M.oncanplay = Y, M.onseeked = Y, M.onerror = () => {
          re.ready = !1, Ce.evictByUrl(H), b.scheduleRetry(S.id, x, A, !!(x && s?.[x]));
        }, y.set(S.id, re), Ft(M, P, !0);
      }
    }
    for (const [L, te] of y.entries())
      O.has(L) || (te.cleanup(), y.delete(L));
    $();
  }, [q, r]), c.useEffect(() => {
    for (const y of I)
      C.current.get(y.clip.id)?.sync(y.sourceTime, t);
    $();
  }, [t, e, q]), c.useEffect(() => () => {
    for (const y of C.current.values())
      y.cleanup();
    C.current.clear(), k.current = [];
  }, []), k;
}
function kc(e, t, s, a, i, r, o, l, f, v) {
  const h = c.useId(), [m, g] = c.useState({}), b = Hs(
    f,
    r,
    g,
    v ?? o ?? ""
  ), [k, C] = c.useState({}), N = c.useRef(/* @__PURE__ */ new Map()), I = c.useRef({ playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f });
  I.current = { playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ce.retainConsumer(), () => {
    Ce.releaseConsumer();
  }), []);
  const D = e.map((y) => {
    const O = zs(y.clip) ? y.clip.mediaRef.uri : Ws(y.clip, i), L = `${o ?? ""}::${O ?? ""}`, te = O ? i?.[O] ?? m[L] : void 0, H = Us(y.clip, y.sourceOffset), S = b.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: O, cacheKey: L, url: te, sourceTime: H, reloadNonce: S };
  }), V = D.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    b.syncSpecs(D);
  }, [V, b.syncSpecs]);
  const q = D.filter((y) => y.uri && !y.url && !b.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !q) return;
    let y = !0;
    for (const O of D) {
      if (!O.uri || O.url || b.isRetryingOrExhausted(O.clipId, O.uri)) continue;
      const { uri: L, cacheKey: te } = O;
      r(L).then((H) => {
        !y || !H || g((S) => S[te] === H ? S : { ...S, [te]: H });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [r, q]);
  const $ = D.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|");
  return c.useEffect(() => {
    const y = N.current, O = /* @__PURE__ */ new Set();
    for (const L of D) {
      if (!L.url || !Kn.test(L.url)) continue;
      O.add(L.clip.id);
      const te = y.get(L.clip.id);
      if (te && te.url === L.url && te.reloadNonce === L.reloadNonce) {
        te.sync(L.sourceTime, I.current.playing);
        continue;
      }
      te && (te.cleanup(), y.delete(L.clip.id));
      const { url: H, clip: S, uri: x, cacheKey: A, reloadNonce: w } = L, K = S.mediaRef.kind === "image", R = document.createElement("canvas");
      R.width = s, R.height = a;
      const z = R.getContext("2d", { willReadFrequently: !0 });
      if (!z) continue;
      const M = (P, re, ne) => {
        if (!re || !ne) return;
        const Y = Math.min(s / re, a / ne);
        z.clearRect(0, 0, s, a), z.drawImage(P, (s - re * Y) / 2, (a - ne * Y) / 2, re * Y, ne * Y), I.current.onGetImageDataCall?.();
        const le = z.getImageData(0, 0, s, a);
        C((me) => ({ ...me, [S.id]: le }));
      };
      if (K) {
        const P = new Image();
        P.crossOrigin = "anonymous", P.onload = () => {
          b.markSuccess(S.id, x), M(P, P.naturalWidth, P.naturalHeight);
        }, P.onerror = () => {
          b.scheduleRetry(S.id, x, A, !!(x && i?.[x]));
        }, P.src = H, y.set(S.id, {
          url: H,
          reloadNonce: w,
          sync: () => {
          },
          cleanup: () => {
            P.onload = null, P.onerror = null, P.removeAttribute("src");
          }
        });
      } else {
        const P = `overlay_rgba_${h}_${S.id}`, { entry: re } = Ce.acquire(P, H, "video", {
          clipId: S.id,
          role: "overlay"
        }), ne = re.element;
        let Y = { sourceTime: L.sourceTime, playing: I.current.playing, muted: !0 }, le;
        const me = () => {
          !ne.seeking && ne.readyState >= 2 && (b.markSuccess(S.id, x), M(ne, ne.videoWidth, ne.videoHeight));
        }, Z = () => {
          y.has(S.id) && (me(), le = ne.requestVideoFrameCallback(Z));
        };
        ne.onloadedmetadata = () => Ft(ne, Y, !0), ne.onloadeddata = me, ne.oncanplay = me, ne.onseeked = me, ne.onerror = () => {
          Ce.evictByUrl(H), b.scheduleRetry(S.id, x, A, !!(x && i?.[x]));
        }, ne.requestVideoFrameCallback ? le = ne.requestVideoFrameCallback(Z) : ne.ontimeupdate = me, Ft(ne, Y, !0), ne.readyState >= 2 && me(), y.set(S.id, {
          url: H,
          reloadNonce: w,
          sync: (de, Ie) => {
            Y = { sourceTime: de, playing: Ie, muted: !0 }, Ft(ne, Y);
          },
          cleanup: () => {
            le !== void 0 && ne.cancelVideoFrameCallback(le), Ce.release(P);
          }
        });
      }
    }
    for (const [L, te] of y.entries())
      O.has(L) || (te.cleanup(), y.delete(L), C((H) => {
        if (!(L in H)) return H;
        const S = { ...H };
        return delete S[L], S;
      }));
  }, [$, s, a]), c.useEffect(() => {
    for (const y of D)
      N.current.get(y.clip.id)?.sync(y.sourceTime, t);
  }, [t, e, $]), c.useEffect(() => () => {
    for (const y of N.current.values())
      y.cleanup();
    N.current.clear();
  }, []), k;
}
function Nc(e, t, s, a, i, r, o) {
  const l = c.useId(), [f, v] = c.useState({}), h = Hs(
    r,
    a,
    v,
    o ?? i ?? ""
  ), [m, g] = c.useState({}), b = c.useRef(/* @__PURE__ */ new Map()), k = c.useRef({ clips: [], playing: t }), C = c.useRef(r);
  C.current = r, c.useEffect(() => (Ce.retainConsumer(), () => {
    Ce.releaseConsumer();
  }), []);
  const N = e.map((S) => {
    const x = Ws(S.clip, s), A = `${i ?? ""}::${x ?? ""}`, w = x ? s?.[x] ?? f[A] : void 0, K = h.reloadNonces[S.clip.id] ?? 0;
    return {
      clipId: S.clip.id,
      uri: x,
      cacheKey: A,
      url: w,
      reloadNonce: K,
      sourceTimeSec: S.sourceTimeSec,
      elementVolume: S.elementVolume
    };
  });
  k.current = { clips: N, playing: t };
  const I = N.map((S) => `${S.clipId}:${S.uri ?? ""}:${S.url ?? ""}`).join("|");
  c.useEffect(() => {
    h.syncSpecs(N);
  }, [I, h.syncSpecs]);
  const D = c.useCallback((S, x) => {
    g((A) => {
      const w = A[S];
      return w?.status === x.status && w?.message === x.message ? A : { ...A, [S]: x };
    });
  }, []), V = N.filter((S) => S.uri && !S.url && !h.isRetryingOrExhausted(S.clipId, S.uri)).map((S) => S.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !V) return;
    let S = !0;
    for (const x of N) {
      if (!x.uri || x.url || h.isRetryingOrExhausted(x.clipId, x.uri)) continue;
      const { uri: A, cacheKey: w } = x;
      a(A).then((K) => {
        !S || !K || v((R) => R[w] === K ? R : { ...R, [w]: K });
      }).catch(() => {
      });
    }
    return () => {
      S = !1;
    };
  }, [a, V]);
  const q = N.map((S) => `${S.clipId}:${S.url ?? ""}:${S.reloadNonce}`).join("|"), $ = N.map((S) => `${S.clipId}:${S.sourceTimeSec.toFixed(3)}:${S.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const S = b.current, x = /* @__PURE__ */ new Set();
    for (const A of k.current.clips) {
      if (!A.url || !Kn.test(A.url)) continue;
      x.add(A.clipId);
      let w = S.get(A.clipId);
      if (w && (w.url !== A.url || w.reloadNonce !== A.reloadNonce) && (Ce.release(w.ownerId), S.delete(A.clipId), w = void 0), !w) {
        const K = `audio_${l}_${A.clipId}`, { entry: R } = Ce.acquire(K, A.url, "audio", {
          clipId: A.clipId
        }), z = R.element, M = A.clipId, P = (me) => {
          const Z = k.current.clips.find((de) => de.clipId === M);
          Z && vs(
            z,
            Z.sourceTimeSec,
            Z.elementVolume,
            k.current.playing,
            me,
            (de) => D(M, de)
          );
        }, re = A.url, ne = A.uri, Y = A.cacheKey, le = () => {
          h.markSuccess(M, ne), k.current.playing && z.paused ? P(!1) : k.current.playing || D(M, { status: "idle" });
        };
        z.onloadedmetadata = () => P(!0), z.onloadeddata = le, z.oncanplay = le, z.onerror = () => {
          Ce.evictByUrl(re), D(M, { status: "error", message: "音频加载失败，请检查素材文件" }), h.scheduleRetry(M, ne, Y, !!(ne && s?.[ne]), () => {
            D(M, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, P(!0), w = { url: A.url, reloadNonce: A.reloadNonce, ownerId: K, element: z }, S.set(A.clipId, w);
      }
    }
    for (const [A, w] of S.entries())
      x.has(A) || (Ce.release(w.ownerId), S.delete(A));
    g((A) => {
      let w = !1;
      const K = {};
      for (const R of x)
        A[R] && (K[R] = A[R]);
      for (const R of Object.keys(A))
        x.has(R) || (w = !0);
      return w ? K : A;
    });
  }, [q, l, D]), c.useEffect(() => {
    for (const S of k.current.clips) {
      const x = b.current.get(S.clipId);
      x && vs(
        x.element,
        S.sourceTimeSec,
        S.elementVolume,
        t,
        !1,
        (A) => D(S.clipId, A)
      );
    }
  }, [q, t, $, D]), c.useEffect(() => () => {
    for (const S of b.current.values())
      Ce.release(S.ownerId);
    b.current.clear();
  }, []);
  const y = c.useCallback(() => {
    for (const [S, x] of b.current.entries()) {
      const A = k.current.clips.find((w) => w.clipId === S);
      A && (h.resetForManualRetry(S, A.uri), A.uri && x.element.error && (Ce.evictByUrl(x.url), C.current?.(A.uri, { forceRefresh: !0 })), vs(
        x.element,
        A.sourceTimeSec,
        A.elementVolume,
        k.current.playing,
        !1,
        (w) => D(S, w)
      ));
    }
  }, [D, h.resetForManualRetry]), O = Object.values(m), L = O.find((S) => S.status === "error");
  if (L) return { ...L, retryAudioPlayback: y };
  const te = O.find((S) => S.status === "blocked");
  return te ? { ...te, retryAudioPlayback: y } : {
    status: t && O.some((S) => S.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: y
  };
}
function vs(e, t, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, f = Math.min(Math.max(0, t), l);
    Number.isFinite(f) && (!a || i || !e.seeking) && Math.abs(e.currentTime - f) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = f);
  }
  a && e.paused ? xr(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function Ft(e, { sourceTime: t, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, f = Math.min(Math.max(0, t), l);
  Number.isFinite(f) && (!s || o || !e.seeking) && Math.abs(e.currentTime - f) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = f), s && e.paused ? xr(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const Cc = 16;
function zl({
  testId: e,
  orientation: t,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: o = !1,
  stepPx: l = Cc,
  title: f,
  onResizeStart: v,
  onResize: h,
  onResizeEnd: m,
  onReset: g
}) {
  const [b, k] = c.useState(!1), C = c.useRef(null), N = c.useRef(null), I = c.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: h,
    onResizeEnd: m
  });
  I.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: h,
    onResizeEnd: m
  };
  const D = c.useCallback(() => {
    const $ = C.current;
    if ($) {
      if (C.current = null, N.current = null, $.cleanup(), $.captureElement && typeof $.captureElement.releasePointerCapture == "function")
        try {
          $.captureElement.releasePointerCapture($.pointerId);
        } catch {
        }
      k(!1), I.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    D();
  }, [D]);
  const V = ($) => {
    if (typeof $.button == "number" && $.button !== 0) return;
    $.preventDefault(), $.stopPropagation(), D();
    const y = $.currentTarget, O = $.pointerId;
    if (N.current = O, typeof y.setPointerCapture == "function")
      try {
        y.setPointerCapture(O);
      } catch {
      }
    const L = t === "vertical" ? $.clientX : $.clientY, te = a, H = (x) => {
      const A = x;
      if (N.current !== null && typeof A.pointerId == "number" && A.pointerId !== N.current)
        return;
      const w = I.current, K = w.orientation === "vertical" ? A.clientX : A.clientY;
      if (!Number.isFinite(K)) return;
      const R = K - L, z = w.reverseDelta ? -R : R, M = Math.max(
        w.min,
        Math.min(Math.max(w.min, w.max), Math.round(te + z))
      );
      w.onResize(M);
    }, S = (x) => {
      x.type !== "blur" && N.current !== null && typeof x.pointerId == "number" && x.pointerId !== N.current || D();
    };
    typeof window < "u" && (window.addEventListener("pointermove", H), window.addEventListener("pointerup", S), window.addEventListener("pointercancel", S), window.addEventListener("blur", S)), C.current = {
      startPos: L,
      startValue: te,
      pointerId: $.pointerId,
      captureElement: y,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", H), window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), window.removeEventListener("blur", S));
      }
    }, k(!0), v?.();
  }, q = ($) => {
    let y = 0;
    if (t === "vertical" ? $.key === "ArrowRight" ? y = 1 : $.key === "ArrowLeft" && (y = -1) : $.key === "ArrowDown" ? y = 1 : $.key === "ArrowUp" && (y = -1), y === 0) return;
    $.preventDefault();
    const O = (o ? -y : y) * l, L = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + O))
    );
    h(L);
  };
  return /* @__PURE__ */ n.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": t,
      "aria-label": s,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, r),
      "aria-valuenow": Math.round(a),
      tabIndex: 0,
      title: f ?? s,
      "data-testid": e,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${t === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: V,
      onKeyDown: q,
      onDoubleClick: ($) => {
        $.preventDefault(), $.stopPropagation(), g();
      }
    }
  );
}
function Ic(e, t) {
  const s = t?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Sc(e, t, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const o = s?.liveSyncPhase;
  return o === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : o === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : t?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : t?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : t?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function wc(e, t) {
  const s = t?.status ?? "not_connected", a = t?.repoFullName, i = a ? a.split("/")[1] || a : void 0, r = t?.branch || "main", o = t?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return i ? {
        label: `${i} · ${r}`,
        dotClass: "dot-ok",
        title: a
      } : {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "dirty_changes":
      return i ? {
        label: o > 0 ? `${i} · ${o} 待同步` : `${i} · 待同步`,
        dotClass: "dot-warn",
        title: a
      } : {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "auth_required":
      return {
        label: e === "zh-CN" ? "GitHub · 未登录" : "GitHub · Sign In",
        dotClass: "dot-warn"
      };
    case "syncing":
      return {
        label: e === "zh-CN" ? "同步中…" : "Syncing…",
        dotClass: "dot-active",
        title: a
      };
    case "error":
      return {
        label: e === "zh-CN" ? "GitHub · 同步异常" : "GitHub · Error",
        dotClass: "dot-error",
        title: a
      };
    case "not_connected":
    default:
      return {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
  }
}
function Mc() {
  return /* @__PURE__ */ n.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ n.jsx("defs", { children: /* @__PURE__ */ n.jsxs("linearGradient", { id: "ovs-tb-ring", x1: "4", y1: "4", x2: "20", y2: "20", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ n.jsx("stop", { offset: "0%", stopColor: "#38BDF8" }),
      /* @__PURE__ */ n.jsx("stop", { offset: "100%", stopColor: "#6366F1" })
    ] }) }),
    /* @__PURE__ */ n.jsx("rect", { x: "1", y: "1", width: "22", height: "22", rx: "6", fill: "#0B101B", stroke: "#283548", strokeWidth: "1.2" }),
    /* @__PURE__ */ n.jsx("path", { d: "M17.2 7.8 A6.8 6.8 0 1 1 15.2 6.0", stroke: "url(#ovs-tb-ring)", strokeWidth: "2.1", strokeLinecap: "round" }),
    /* @__PURE__ */ n.jsx("circle", { cx: "17.8", cy: "6.2", r: "1.35", fill: "#F59E0B" }),
    /* @__PURE__ */ n.jsx("path", { d: "M9.6 8.3 L15.7 12 L9.6 15.7 Z", fill: "#38BDF8" })
  ] });
}
function jc() {
  return /* @__PURE__ */ n.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx(
    "path",
    {
      d: "M2 4.25C2 3.56 2.56 3 3.25 3h3.1l1.2 1.5h5.2c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H3.25C2.56 13 2 12.44 2 11.75v-7.5z",
      stroke: "currentColor",
      strokeWidth: "1.35",
      strokeLinejoin: "round"
    }
  ) });
}
function Tc() {
  return /* @__PURE__ */ n.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const Hl = c.memo(function({
  projectName: t,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: r = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: l = !1,
  orcaConnection: f,
  orcaHostProbe: v,
  activeBotCount: h,
  pendingProposalCount: m,
  pendingNeedsMeCount: g = 0,
  githubBinding: b,
  orcaPopoverOpen: k,
  githubPopoverOpen: C,
  systemPopoverOpen: N,
  projectMenuOpen: I = !1,
  onRenameProject: D,
  onToggleProjectMenu: V,
  onToggleOrcaPopover: q,
  onToggleGitHubPopover: $,
  onToggleSplitCompare: y,
  onTogglePluginProposals: O,
  onOpenExportModal: L,
  onToggleLocale: te,
  onToggleSystemPopover: H
}) {
  const [S, x] = c.useState(!1), [A, w] = c.useState(t), K = () => {
    x(!1);
    const re = A.trim();
    re && re !== t ? D(re) : w(t);
  }, R = Ic(v, f), z = Sc(
    s,
    v,
    f,
    h,
    m,
    g
  ), M = wc(s, b), P = m + g;
  return /* @__PURE__ */ n.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ n.jsx("span", { className: "brand-dot", "data-testid": "topbar-brand-logo", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx(Mc, {}) }),
          S ? /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: A,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (re) => w(re.target.value),
              onBlur: K,
              onKeyDown: (re) => {
                re.key === "Enter" && K(), re.key === "Escape" && (w(t), x(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: s === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                w(t), x(!0);
              },
              children: /* @__PURE__ */ n.jsx("span", { className: "aio-title-text", children: t })
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn aio-open-project-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-testid": "topbar-open-project-menu-btn",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开已有项目或新建工程 (Cmd+O)" : "Open or switch project (Cmd+O)",
              onClick: V,
              children: [
                /* @__PURE__ */ n.jsx(jc, {}),
                /* @__PURE__ */ n.jsx("span", { children: s === "zh-CN" ? "打开项目 ▾" : "Open ▾" })
              ]
            }
          )
        ] }),
        a === "orca-plugin" ? /* @__PURE__ */ n.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${R}`, "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsxs("span", { children: [
                  i ?? "Orca 原生协作群",
                  r ? ` · ★ ${r}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${l ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": l,
              "aria-haspopup": "dialog",
              onClick: O,
              children: /* @__PURE__ */ n.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${P})` : `Proposals / Needs Me (${P})` })
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${o ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": o,
              onClick: y,
              children: s === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: L,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": N,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: H,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: "⚙" })
              ]
            }
          )
        ] }) : /* @__PURE__ */ n.jsxs("div", { className: "aio-topbar-controls", children: [
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${k ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": k,
              "aria-haspopup": "dialog",
              onClick: q,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${R}`, "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsx("span", { children: z })
              ]
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${C ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": C,
              "aria-haspopup": "dialog",
              title: M.title,
              onClick: $,
              children: [
                /* @__PURE__ */ n.jsx(Tc, {}),
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${M.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsx("span", { children: M.label })
              ]
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: L,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": s === "zh-CN" ? "切换语言" : "Switch language",
              onClick: te,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": N,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: H,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: "⚙" })
              ]
            }
          )
        ] })
      ]
    }
  );
});
function _c(e, t) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(t));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function Rc(e, t) {
  const s = _c(e, t);
  return `${Math.round(e / s)}:${Math.round(t / s)}`;
}
function Ec(e) {
  let t = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = ve(a.timelineStart) + ve(a.sourceRange.duration);
      i > t && (t = i);
    }
  return t;
}
const $c = c.memo(function({
  locale: t,
  project: s,
  importingProject: a = !1,
  onSwitchTimeline: i,
  onCreateTimeline: r,
  onDuplicateTimeline: o,
  onRenameTimeline: l,
  onDeleteTimeline: f,
  onImportProjectAsTimeline: v
}) {
  const h = Ss(s), m = ws(s), [g, b] = c.useState(null), [k, C] = c.useState(""), N = c.useRef(!1), I = ($) => {
    l && (N.current = !1, b($.id), C($.name));
  }, D = ($) => {
    if (N.current) return;
    N.current = !0;
    const y = k.trim();
    b(null), y && y !== $.name && l && l($.id, y);
  }, V = () => {
    N.current || (N.current = !0, b(null));
  }, q = h.length > 1 && !!f;
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: "aio-timeline-tabbar",
      "data-testid": "timeline-tab-bar",
      "data-ovs-target": "zone:timeline_tabs",
      role: "tablist",
      "aria-label": t === "zh-CN" ? "多时间轴列表" : "Timelines",
      children: [
        /* @__PURE__ */ n.jsx("div", { className: "aio-timeline-tabs-scroll", children: h.map(($) => {
          const y = $.id === m, O = g === $.id, L = Ec($), te = Rc($.settings.width, $.settings.height);
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": y,
              tabIndex: 0,
              className: `aio-tl-tab ${y ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${$.id}`,
              onClick: () => {
                O || i?.($.id);
              },
              onKeyDown: (H) => {
                !O && (H.key === "Enter" || H.key === " ") && (H.preventDefault(), i?.($.id));
              },
              onDoubleClick: (H) => {
                H.stopPropagation(), I($);
              },
              children: [
                O ? /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${$.id}`,
                    value: k,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (H) => H.stopPropagation(),
                    onChange: (H) => C(H.target.value),
                    onBlur: () => D($),
                    onKeyDown: (H) => {
                      H.key === "Enter" ? (H.preventDefault(), D($)) : H.key === "Escape" && (H.preventDefault(), H.stopPropagation(), V());
                    }
                  }
                ) : /* @__PURE__ */ n.jsx("span", { className: "aio-tl-tab-name", title: `${$.name} (${te}, ${$.settings.fps}fps)`, children: $.name }),
                /* @__PURE__ */ n.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  te,
                  " · ",
                  L.toFixed(1),
                  "s"
                ] }),
                l && !O && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${$.id}`,
                    title: t === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": t === "zh-CN" ? `重命名 ${$.name}` : `Rename ${$.name}`,
                    onClick: (H) => {
                      H.stopPropagation(), I($);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${$.id}`,
                    title: t === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": t === "zh-CN" ? `复制 ${$.name}` : `Duplicate ${$.name}`,
                    onClick: (H) => {
                      H.stopPropagation(), o($.id);
                    },
                    children: "⧉"
                  }
                ),
                q && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${$.id}`,
                    title: t === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": t === "zh-CN" ? `删除 ${$.name}` : `Delete ${$.name}`,
                    onClick: (H) => {
                      H.stopPropagation(), f?.($.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            $.id
          );
        }) }),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-timeline-tabbar-actions", children: [
          r && /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-add-btn",
              onClick: r,
              children: t === "zh-CN" ? "+ 新建时间轴" : "+ New Timeline"
            }
          ),
          o && /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-duplicate-btn",
              onClick: () => o(m),
              children: t === "zh-CN" ? "复制当前" : "Duplicate"
            }
          ),
          v && /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-import-btn",
              disabled: a,
              onClick: v,
              children: a ? t === "zh-CN" ? "导入中…" : "Importing…" : t === "zh-CN" ? "导入工程为时间轴" : "Import Project"
            }
          )
        ] })
      ]
    }
  );
});
function Wl({
  presence: e,
  containerRef: t,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: i,
  activeTargetId: r
}) {
  const [o, l] = c.useState(
    () => a ?? Date.now()
  ), [f, v] = c.useState(0), h = a ?? o, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  c.useEffect(() => {
    if (a !== void 0 || s || e.length === 0) return;
    l(Date.now());
    const b = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(b);
  }, [a, s, e]), c.useEffect(() => {
    if (typeof window > "u" || s) return;
    const b = () => v((C) => C + 1);
    window.addEventListener("resize", b);
    const k = typeof requestAnimationFrame == "function" ? requestAnimationFrame(b) : null;
    return () => {
      window.removeEventListener("resize", b), k !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(k);
    };
  }, [e, s]);
  const g = c.useMemo(
    () => s ? [] : nc(e, t?.current, h),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, h, t, f, s]
  );
  return s || g.length === 0 ? null : /* @__PURE__ */ n.jsx(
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
      children: g.map(({ bot: b, point: k }) => {
        const C = b.actionBubbleZh.startsWith("✓"), N = !m && !C, I = `${b.botId}:${b.targetAnchor}:${r ?? ""}:${b.actionBubbleZh}`;
        return /* @__PURE__ */ n.jsxs(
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
              transform: `translate3d(${k.x}px, ${k.y}px, 0)`,
              transition: m ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
              willChange: m ? "auto" : "transform"
            },
            children: [
              N && /* @__PURE__ */ n.jsx(
                "svg",
                {
                  className: "bot-cursor-click-ring",
                  "data-testid": "bot-cursor-click-ring",
                  width: "28",
                  height: "28",
                  viewBox: "0 0 28 28",
                  fill: "none",
                  "aria-hidden": "true",
                  style: {
                    position: "absolute",
                    left: -13,
                    top: -13,
                    pointerEvents: "none"
                  },
                  children: /* @__PURE__ */ n.jsx(
                    "circle",
                    {
                      cx: "14",
                      cy: "14",
                      r: "10",
                      stroke: b.colorHex,
                      strokeWidth: "2",
                      fill: "none"
                    }
                  )
                },
                I
              ),
              /* @__PURE__ */ n.jsx(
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
                  children: /* @__PURE__ */ n.jsx(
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
              /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "bot-cursor-pill",
                  style: {
                    pointerEvents: "none",
                    background: b.colorHex,
                    color: "#ffffff"
                  },
                  children: [
                    /* @__PURE__ */ n.jsx("span", { className: "bot-cursor-name", children: b.displayNameZh }),
                    /* @__PURE__ */ n.jsx("span", { className: "bot-cursor-bubble", children: b.actionBubbleZh })
                  ]
                }
              )
            ]
          },
          b.botId
        );
      })
    }
  );
}
const Ac = 8, Aa = 0.05, xs = 184;
function Ai(e) {
  let t = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (f) => {
    t && e.onMove(f);
  }, r = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", l), e.windowTarget.removeEventListener("pointercancel", o), e.windowTarget.removeEventListener("blur", o), e.windowTarget.removeEventListener("lostpointercapture", o), e.captureTarget?.removeEventListener("lostpointercapture", o);
  }, o = () => {
    if (t) {
      t = !1, r();
      try {
        e.onAbort();
      } finally {
        a();
      }
    }
  }, l = () => {
    if (t) {
      t = !1, r();
      try {
        e.onCommit();
      } catch (f) {
        e.onCommitError?.(f);
      } finally {
        a();
      }
    }
  };
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", l), e.windowTarget.addEventListener("pointercancel", o), e.windowTarget.addEventListener("blur", o), e.windowTarget.addEventListener("lostpointercapture", o), e.captureTarget?.addEventListener("lostpointercapture", o), {
    isActive: () => t,
    dispose: () => {
      o();
    }
  };
}
function Dc() {
  let e = !1;
  return {
    open: () => {
      e = !1;
    },
    handleKeyDown: (t, s, a) => t === "Enter" ? e ? !1 : (e = !0, s(), !0) : t === "Escape" ? e ? !1 : (e = !0, a(), !0) : !1,
    handleExplicitSave: (t) => e ? !1 : (e = !0, t(), !0),
    handleBlur: (t, s) => e || t ? !1 : (e = !0, s(), !0)
  };
}
function Fc(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const t = e.tagName;
  return t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Oc(e, t) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, a = /* @__PURE__ */ new Map();
  for (const i of e) {
    s[i.kind] += 1;
    const r = s[i.kind];
    if (i.kind === "video") {
      const o = `V${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: t === "zh-CN" ? r === 1 ? "V1 主画面" : `${o} 叠加画面` : `${o} Video`
      });
    } else if (i.kind === "take-candidates") {
      const o = `T${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: t === "zh-CN" ? `${o} 候选镜头` : `${o} Takes`
      });
    } else if (i.kind === "audio") {
      const o = `A${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: t === "zh-CN" ? r === 1 ? i.markers.some((l) => l.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${o} 辅助音频` : `${o} Audio`
      });
    } else {
      const o = `S${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: t === "zh-CN" ? `${o} 字幕` : `${o} Captions`
      });
    }
  }
  return a;
}
function Bc(e) {
  switch (e) {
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
function Pc(e, t) {
  const s = Math.max(1, Vn(e, t)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const o = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function Lc(e, t) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, t)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function Di(e) {
  switch (e) {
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
const zc = (e) => () => {
};
function Zs(e, t, s) {
  const a = c.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return c.useSyncExternalStore(
    t ?? zc,
    a,
    () => e
  );
}
const Hc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: o
}) {
  const l = Zs(t, s, a);
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: Ba(l)
      }
    ),
    /* @__PURE__ */ n.jsx(
      "input",
      {
        type: "range",
        className: "aio-sr-scrub-input",
        "data-testid": "timeline-scrub-range",
        "aria-label": "播放头帧位置",
        min: 0,
        max: i,
        step: 1,
        value: l.value,
        onChange: (f) => o(hn(Number(f.target.value), r))
      }
    )
  ] });
}), Wc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const o = Zs(t, s, a), l = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return c.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ n.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${l}%` },
      title: Ba(o)
    }
  );
}), Uc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Zs(t, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ n.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${o}%` },
      "aria-hidden": "true"
    }
  );
}), Ul = c.memo(function({
  onImportMedia: t,
  importingMedia: s,
  locale: a,
  project: i,
  tracks: r,
  playhead: o,
  subscribePlayhead: l,
  getPlayhead: f,
  selectedClipId: v,
  botPresence: h,
  botActions: m,
  choreoEnteringTargets: g,
  choreoPendingTargetIds: b,
  choreoActiveTargetId: k = null,
  choreoRevealedTargetIds: C,
  isPlaying: N = !1,
  isHumanTimelineDragging: I = !1,
  cursorsHidden: D = !1,
  onFlushBotChoreography: V,
  canUndo: q = !1,
  canRedo: $ = !1,
  lastTimelineError: y = null,
  nowMs: O,
  onSelectClip: L,
  onScrubPlayhead: te,
  onSplitAtPlayhead: H,
  onSplitClipAtFrame: S,
  onMoveClip: x,
  onTrimClip: A,
  onRippleDeleteClip: w,
  onCloseTrackGaps: K,
  onSnapCutsToBeats: R,
  onToggleTrackSolo: z,
  onToggleTrackMute: M,
  onToggleTrackLock: P,
  onAddVideoTrack: re,
  onAddAudioTrack: ne,
  onInsertMediaClip: Y,
  onUpsertSubtitleCue: le,
  onUndo: me,
  onRedo: Z,
  onBeginTimelineTransaction: de,
  onEndTimelineTransaction: Ie,
  trackDensity: Te,
  onChangeTrackDensity: xe,
  isExpanded: St = !1,
  onToggleExpand: sa,
  onSwitchTimeline: dt,
  onCreateTimeline: ia,
  onDuplicateTimeline: qn,
  onRenameTimeline: ra,
  onDeleteTimeline: fn,
  onImportProjectAsTimeline: jn,
  importingTimelineProject: On = !1,
  onCutDeadAir: on,
  cuttingDeadAir: xt = !1
}) {
  const [Qe, yt] = c.useState("select"), [wt, Kt] = c.useState(!0), [st, Tn] = c.useState(1), [Ot, va] = c.useState("standard"), qt = Te ?? Ot, oa = c.useCallback(
    (u) => {
      xe ? xe(u) : va(u);
    },
    [xe]
  ), Gt = c.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const _ = Math.max(ha, Math.min(fa, u)), j = Math.round(_ / Aa) * Aa, B = Math.max(ha, Math.min(fa, j));
    return Number(B.toFixed(2));
  }, []), [Gn, xa] = c.useState(!1), [Xt, Jt] = c.useState(null), [Bt, Mt] = c.useState(
    null
  ), [et, Ue] = c.useState(null), [Pt, tt] = c.useState(null), [Ge, Ze] = c.useState(null), [Yt, Bn] = c.useState(
    () => O ?? Date.now()
  ), kt = c.useRef(null), we = c.useRef(null), _n = c.useRef(null), jt = c.useCallback(
    () => f ? f() : o,
    [f, o]
  ), Xn = c.useRef({ zoom: 1, displayTotalFrames: 1 }), pn = c.useRef(null), Lt = c.useRef(null), Ve = c.useRef(null);
  Ve.current = et;
  const Xe = c.useRef(null);
  Xe.current = Pt;
  const ut = c.useRef(
    Dc()
  ), mt = c.useRef(null), zt = c.useRef(null), Rn = O ?? Yt;
  c.useEffect(() => {
    if (O !== void 0 || h.length === 0) return;
    Bn(Date.now());
    const u = setInterval(() => {
      Bn(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [O, h]), c.useEffect(() => () => {
    mt.current?.dispose(), mt.current = null, pn.current && clearTimeout(pn.current), Lt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Lt.current);
  }, []);
  const Ke = c.useCallback((u) => {
    Ze(u), pn.current && clearTimeout(pn.current), pn.current = setTimeout(() => {
      Ze(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!y) {
      zt.current = null;
      return;
    }
    y !== zt.current && (zt.current = y, Ke(y));
  }, [y, Ke]);
  const ge = i.settings.fps, Oe = Do(i, 15), Me = st < 1 ? Math.max(Oe, Math.round(Oe / st)) : Oe, cn = c.useMemo(
    () => r.reduce((u, _) => u + _.clips.length, 0),
    [r]
  ) === 0, En = c.useMemo(
    () => Oc(r, a),
    [r, a]
  ), it = c.useMemo(() => Fo(i), [i]), ln = c.useMemo(
    () => it.filter((u) => u.isDownbeat).map((u) => u.frame),
    [it]
  ), bn = c.useMemo(
    () => Zr(i),
    [i]
  ), gn = c.useMemo(
    () => Oo(Me, ge, st),
    [Me, ge, st]
  );
  Xn.current = { zoom: st, displayTotalFrames: Me };
  const Ht = c.useCallback(
    (u, _) => {
      const j = u.getBoundingClientRect(), B = kt.current?.getBoundingClientRect() ?? null, ae = u.scrollLeft, ce = u.clientWidth > 0 ? u.clientWidth : j.width, J = B && B.width > 0 ? Math.max(0, B.left - j.left + ae) : xs, fe = B && B.width > 0 ? B.width : u.scrollWidth > J ? u.scrollWidth - J : ce > J ? Math.max(
        1,
        (_ > 1 ? ce * _ : ce) - J
      ) : 0, G = u.scrollWidth > ce ? u.scrollWidth - ce : _ > 1 && ce > 0 ? Math.max(0, Math.round(ce * _) - ce) : 0;
      return {
        scrollRect: j,
        rulerRect: B,
        oldScrollLeft: ae,
        viewportWidth: ce,
        gutterWidth: J,
        trackWidth: fe,
        maxScrollLeft: G
      };
    },
    []
  ), Pn = c.useCallback(
    (u) => {
      const _ = we.current;
      if (!_) return;
      const j = Xn.current, B = Ht(_, j.zoom);
      if (B.trackWidth <= 0) return;
      let ae;
      if (typeof u == "number" && Number.isFinite(u))
        ae = u;
      else {
        const G = Math.min(
          100,
          Math.max(0, jt().value / Math.max(1, j.displayTotalFrames) * 100)
        ), he = B.scrollRect.left + B.gutterWidth - B.oldScrollLeft + G / 100 * B.trackWidth, Ae = B.scrollRect.left + B.gutterWidth, qe = B.scrollRect.left + B.viewportWidth;
        he >= Ae && he <= qe ? ae = he : ae = Ae + Math.max(0, qe - Ae) / 2;
      }
      const ce = ae - B.scrollRect.left - B.gutterWidth, fe = (B.oldScrollLeft + ce) / B.trackWidth * Math.max(1, j.displayTotalFrames);
      _n.current = {
        anchorFrame: fe,
        anchorViewportOffset: ce,
        gutterWidth: B.gutterWidth
      };
    },
    [Ht, jt]
  ), Nt = c.useCallback(
    (u, _) => {
      _n.current || Pn(_), Tn((j) => {
        const B = typeof u == "function" ? u(j) : u;
        return Gt(B);
      });
    },
    [Pn, Gt]
  );
  c.useLayoutEffect(() => {
    const u = _n.current;
    if (!u) return;
    _n.current = null;
    const _ = we.current;
    if (!_) return;
    const j = Ht(_, st);
    if (j.trackWidth <= 0) return;
    const ae = u.anchorFrame / Math.max(1, Me) * j.trackWidth - u.anchorViewportOffset, ce = Math.max(
      0,
      Math.min(j.maxScrollLeft, Math.round(ae))
    );
    _.scrollLeft = ce;
  }, [st, Me, Ht]), c.useEffect(() => {
    const u = we.current;
    if (!u) return;
    const _ = (j) => {
      if (!(j.ctrlKey || j.metaKey)) return;
      j.preventDefault();
      const B = j.deltaY < 0, ae = B ? 1.2 : 1 / 1.2;
      Nt((ce) => {
        let J = Gt(ce * ae);
        return B && J <= ce && ce < fa ? J = Gt(ce + Aa) : !B && J >= ce && ce > ha && (J = Gt(ce - Aa)), J;
      }, j.clientX);
    };
    return u.addEventListener("wheel", _, { passive: !1 }), () => {
      u.removeEventListener("wheel", _);
    };
  }, [Gt, Nt]);
  const $n = c.useCallback(
    (u) => {
      const _ = u && u > 0 ? u : kt.current?.getBoundingClientRect().width || 960, j = Math.max(1, Me / Math.max(1, ge));
      return Math.max(10, _ / j);
    },
    [Me, ge]
  ), Ln = c.useCallback(
    (u) => {
      const _ = [];
      for (const j of r)
        for (const B of j.clips) {
          if (u && B.id === u) continue;
          const ae = B.timelineStart.value, ce = ae + Vn(B, ge);
          _.push(ae, ce);
        }
      return _;
    },
    [r, ge]
  ), Tt = c.useCallback(
    (u, _) => Vr({
      rawFrame: u,
      snappingEnabled: wt,
      snapTolerancePx: Ac,
      zoomPxPerSec: $n(_?.laneWidthPx),
      fps: ge,
      playheadFrame: _?.excludePlayhead ? -1 : jt().value,
      clipEdgeFrames: Ln(_?.excludeClipId),
      downbeatFrames: ln
    }),
    [
      wt,
      $n,
      ge,
      jt,
      Ln,
      ln
    ]
  ), Qt = c.useCallback(
    (u) => u ? r.find((_) => _.clips.some((j) => j.id === u)) ?? null : null,
    [r]
  ), je = c.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const j = En.get(u.id)?.shortLabel ?? u.name;
      return Ke(
        a === "zh-CN" ? `「${j}」轨道已锁定，请先解锁后再编辑` : `Track "${j}" is locked. Unlock it before editing.`
      ), !0;
    },
    [En, Ke, a]
  ), vn = c.useCallback(() => {
    if (!v) return;
    const u = Qt(v);
    je(u) || H(v);
  }, [v, Qt, je, H]), xn = c.useCallback(() => {
    if (!v || !w) return;
    const u = Qt(v);
    je(u) || (w(v), Ke(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    v,
    w,
    Qt,
    je,
    Ke,
    a
  ]), ka = c.useCallback(() => {
    const u = Qt(v), _ = u && u.kind === "video" ? u : r.find((j) => j.kind === "video") ?? r[0];
    _ && (je(_) || K(_.id));
  }, [v, Qt, r, je, K]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const u = (_) => {
      if (Fc(_.target)) return;
      const j = _.key.toLowerCase();
      if ((_.metaKey || _.ctrlKey) && j === "b") {
        _.preventDefault(), vn();
        return;
      }
      if (!(_.metaKey || _.ctrlKey || _.altKey)) {
        if (_.shiftKey && j === "z") {
          _.preventDefault(), Tn(1);
          return;
        }
        if (j === "a" || j === "v") {
          _.preventDefault(), yt("select"), Jt(null);
          return;
        }
        if (j === "b") {
          _.preventDefault(), yt("blade");
          return;
        }
        if (j === "n") {
          _.preventDefault(), Kt((B) => !B);
          return;
        }
        (_.key === "Delete" || _.key === "Backspace") && v && w && (_.preventDefault(), xn());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    vn,
    xn,
    v,
    w
  ]);
  const dn = c.useCallback(
    (u, _) => {
      const j = Math.max(1, _.width), B = Math.min(1, Math.max(0, (u - _.left) / j)), ae = Math.min(Oe, Math.round(B * Me)), ce = Tt(ae, {
        excludePlayhead: !0,
        laneWidthPx: j
      });
      Mt(ce.guideFrame), te(hn(ce.frame, ge));
    },
    [Oe, Me, Tt, te, ge]
  ), ca = (u) => {
    if (u.button !== 0) return;
    const _ = kt.current;
    if (!_) return;
    u.preventDefault(), mt.current?.dispose(), mt.current = null;
    let j = null;
    const B = () => {
      Lt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Lt.current), Lt.current = null), j = null;
    }, ae = () => {
      Lt.current = null, !(j === null || !kt.current) && (dn(j, kt.current.getBoundingClientRect()), j = null);
    }, ce = Ai({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: de,
      onEndTransaction: () => {
        mt.current = null, Ie?.();
      },
      onMove: (J) => {
        j = J.clientX, typeof requestAnimationFrame == "function" ? Lt.current === null && (Lt.current = requestAnimationFrame(ae)) : ae();
      },
      onCommit: () => {
        const J = j;
        B(), J !== null && kt.current && dn(J, kt.current.getBoundingClientRect()), Mt(null);
      },
      onAbort: () => {
        B(), Mt(null);
      },
      onCommitError: (J) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", J);
      }
    });
    mt.current = ce;
    try {
      const J = _.getBoundingClientRect();
      dn(u.clientX, J);
    } catch (J) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", J), ce.dispose();
    }
  }, Be = (u, _, j, B) => {
    if (u.button !== 0 || Qe === "blade" && _ === "move" || (u.stopPropagation(), je(j))) return;
    mt.current?.dispose(), mt.current = null;
    const ce = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), J = Math.max(1, ce?.width ?? 960), fe = B.timelineStart.value, G = Math.max(1, Vn(B, ge)), he = fe + G, Ae = Math.max(0, B.sourceRange.startTime.value), qe = Pc(B, ge);
    let ht = 0, ot;
    if (j.kind === "video" || j.kind === "subtitle")
      for (const be of j.clips) {
        if (be.id === B.id) continue;
        const ie = be.timelineStart.value, ue = ie + Vn(be, ge);
        ue <= fe && ue > ht && (ht = ue), ie >= he && (ot === void 0 || ie < ot) && (ot = ie);
      }
    L(B.id);
    const Je = {
      kind: _,
      clipId: B.id,
      sourceTrackId: j.id,
      sourceTrackKind: j.kind,
      startClientX: u.clientX,
      origStartFrame: fe,
      origDurationFrames: G,
      origSourceInFrame: Ae,
      mediaDurationFrames: qe,
      minNeighborStartFrame: ht,
      maxNeighborEndFrame: ot,
      laneWidthPx: J,
      currentStartFrame: fe,
      currentDurationFrames: G,
      targetTrackId: j.id,
      targetTrackKind: j.kind,
      deltaFrames: 0
    };
    Ue(Je), Ve.current = Je;
    const Ye = (be) => {
      const ie = Ve.current;
      if (!ie) return;
      const ue = be.clientX - ie.startClientX, Re = Math.round(ue / ie.laneWidthPx * Me);
      if (ie.kind === "move") {
        const Le = Math.max(0, ie.origStartFrame + Re), ze = Tt(Le, {
          excludeClipId: ie.clipId,
          laneWidthPx: ie.laneWidthPx
        });
        Mt(ze.guideFrame);
        let bt = ie.targetTrackId, Rt = ie.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const nn = document.elementsFromPoint(
            be.clientX,
            be.clientY
          );
          for (const Dn of nn) {
            const la = Dn.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (la) {
              const Nn = r.find((Yn) => Yn.id === la);
              Nn && (bt = Nn.id, Rt = Nn.kind);
              break;
            }
          }
        }
        const Fe = {
          ...ie,
          currentStartFrame: ze.frame,
          targetTrackId: bt,
          targetTrackKind: Rt,
          deltaFrames: ze.frame - ie.origStartFrame
        };
        Ve.current = Fe, Ue(Fe);
      } else if (ie.kind === "trim-in") {
        const Le = ie.origStartFrame + Re, ze = Tt(Le, {
          excludeClipId: ie.clipId,
          laneWidthPx: ie.laneWidthPx
        }), bt = ri({
          edge: "in",
          currentStartFrame: ie.origStartFrame,
          currentEndFrame: ie.origStartFrame + ie.origDurationFrames,
          currentSourceInFrame: ie.origSourceInFrame,
          currentSourceOutFrame: ie.origSourceInFrame + ie.origDurationFrames,
          mediaDurationFrames: ie.mediaDurationFrames,
          requestedFrame: ze.frame,
          fps: ge,
          minStartFrame: ie.minNeighborStartFrame
        });
        Mt(ze.snapped ? bt.clampedFrame : null);
        const Rt = {
          ...ie,
          currentStartFrame: bt.nextStartFrame,
          currentDurationFrames: bt.nextEndFrame - bt.nextStartFrame,
          deltaFrames: bt.nextStartFrame - ie.origStartFrame
        };
        Ve.current = Rt, Ue(Rt);
      } else {
        const Le = ie.origStartFrame + ie.origDurationFrames, ze = Le + Re, bt = Tt(ze, {
          excludeClipId: ie.clipId,
          laneWidthPx: ie.laneWidthPx
        }), Rt = ri({
          edge: "out",
          currentStartFrame: ie.origStartFrame,
          currentEndFrame: Le,
          currentSourceInFrame: ie.origSourceInFrame,
          currentSourceOutFrame: ie.origSourceInFrame + ie.origDurationFrames,
          mediaDurationFrames: ie.mediaDurationFrames,
          requestedFrame: bt.frame,
          fps: ge,
          maxEndFrame: ie.maxNeighborEndFrame
        });
        Mt(bt.snapped ? Rt.clampedFrame : null);
        const Fe = {
          ...ie,
          currentDurationFrames: Rt.nextEndFrame - Rt.nextStartFrame,
          deltaFrames: Rt.nextEndFrame - Le
        };
        Ve.current = Fe, Ue(Fe);
      }
    }, Pe = Ai({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: de,
      onEndTransaction: () => {
        mt.current = null, Ie?.();
      },
      onMove: Ye,
      onAbort: () => {
        Ve.current = null, Ue(null), Mt(null);
      },
      onCommit: () => {
        const be = Ve.current;
        if (Ve.current = null, Ue(null), Mt(null), !!be)
          if (be.kind === "move") {
            const ie = r.find(
              (ue) => ue.id === be.targetTrackId
            );
            ie && ie.kind !== be.sourceTrackKind ? Ke(
              a === "zh-CN" ? `「${Di(be.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${be.sourceTrackKind} clip onto ${ie.kind} track`
            ) : ie && ie.locked ? je(ie) : x && (be.currentStartFrame !== be.origStartFrame || be.targetTrackId !== be.sourceTrackId) && x(
              be.clipId,
              be.targetTrackId,
              hn(be.currentStartFrame, ge)
            );
          } else be.kind === "trim-in" && A ? be.deltaFrames !== 0 && A(
            be.clipId,
            "in",
            hn(be.deltaFrames, ge)
          ) : be.kind === "trim-out" && A && be.deltaFrames !== 0 && A(
            be.clipId,
            "out",
            hn(be.deltaFrames, ge)
          );
      },
      onCommitError: (be) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", be), Ke(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    mt.current = Pe;
  }, ft = (u, _) => {
    const j = _.timelineStart.value, B = Math.max(1, Vn(_, ge)), ae = j + B, J = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let fe;
    if (J && J.width > 0) {
      const Ae = Math.min(
        1,
        Math.max(0, (u.clientX - J.left) / J.width)
      );
      fe = Math.round(Ae * Me);
    } else
      fe = Math.round(j + B / 2);
    const G = Tt(fe, {
      excludeClipId: _.id,
      laneWidthPx: J?.width
    }), he = ii(ge);
    return B >= he * 2 ? Math.min(ae - he, Math.max(j + he, G.frame)) : Math.min(ae - 1, Math.max(j + 1, G.frame));
  }, An = (u, _, j) => {
    if (Qe === "blade") {
      if (u.stopPropagation(), je(_)) return;
      const B = j.timelineStart.value, ae = Math.max(1, Vn(j, ge)), ce = B + ae, J = ii(ge), fe = Xt && Xt.clipId === j.id ? Xt.frame : ft(u, j);
      if (ae < J * 2 || fe - B < J || ce - fe < J) {
        Ke(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${J} 帧` : `Cannot split: both resulting segments must be at least ${J} frames`
        ), Jt(null);
        return;
      }
      S ? S(j.id, fe) : (te(hn(fe, ge)), H(j.id)), Jt(null);
      return;
    }
    L(j.id);
  }, pt = (u, _, j) => {
    if (!Y) return;
    const B = u.kind === "audio" ? "audio" : "video", ae = _ ? r.find((J) => J.id === _) : (() => {
      const J = r.filter((G) => G.kind === B);
      return J.find((G) => !G.locked) ?? J[0];
    })();
    if (!ae) return;
    if (ae.kind !== B) {
      Ke(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Di(ae.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (je(ae)) return;
    Y(ae.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: j ?? jt().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ge * 4)),
      mode: "insert"
    });
    const ce = En.get(ae.id);
    Ke(
      a === "zh-CN" ? `已将素材插入到 ${ce?.shortLabel ?? ae.name}` : `Inserted media onto ${ce?.shortLabel ?? ae.name}`
    );
  }, W = (u, _) => {
    u.preventDefault();
    const j = u.dataTransfer?.getData("application/x-ovs-media");
    if (j)
      try {
        const B = JSON.parse(j), ae = u.currentTarget.getBoundingClientRect(), ce = ae.width > 0 ? Math.min(1, Math.max(0, (u.clientX - ae.left) / ae.width)) : 0, J = Math.round(ce * Me);
        pt(B, _.id, J);
      } catch {
      }
  }, De = c.useCallback(() => {
    const u = Xe.current;
    if (!u || !le) {
      Xe.current = null, tt(null);
      return;
    }
    const _ = u.text.trim();
    if (!_) {
      Xe.current = null, tt(null);
      return;
    }
    const j = Math.max(0, Math.round(u.startFrame)), B = Math.max(j + 1, Math.round(u.endFrame));
    Xe.current = null, tt(null), le(u.trackId, u.clipId, {
      id: u.cueId,
      range: si(
        hn(j, ge),
        hn(B - j, ge)
      ),
      text: _
    });
  }, [le, ge]), yn = c.useCallback(() => {
    Xe.current = null, tt(null);
  }, []), Jn = (u) => {
    if (je(u) || !le) return;
    const _ = u.clips[0];
    if (!_) return;
    const j = Math.max(0, jt().value), B = Math.max(12, Math.round(ge * 2)), ae = `cue_custom_${Date.now().toString(36).slice(-5)}`, ce = {
      id: ae,
      range: si(
        hn(j, ge),
        hn(B, ge)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    le(u.id, _.id, ce), ut.current.open();
    const J = {
      trackId: u.id,
      clipId: _.id,
      cueId: ae,
      text: ce.text,
      startFrame: j,
      endFrame: j + B
    };
    Xe.current = J, tt(J);
  }, en = h.filter(
    (u) => dr(u, Rn)
  ), un = c.useMemo(
    () => new Set(b ?? []),
    [b]
  ), _e = c.useMemo(
    () => new Set(C ?? []),
    [C]
  ), kn = (u, _) => {
    if (D)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const j = un.has(u), B = k === u, ae = _e.has(u);
    return j && !B && !ae ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : B ? {
      choreoState: "active",
      choreoClass: _ ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : ae ? {
      choreoState: "revealed",
      choreoClass: "ovs-choreo-revealed",
      isMaskedPending: !1
    } : _ ? {
      choreoState: void 0,
      choreoClass: "ovs-choreo-enter",
      isMaskedPending: !1
    } : {
      choreoState: void 0,
      choreoClass: "",
      isMaskedPending: !1
    };
  }, _t = k ? k.startsWith("clip:") || k.startsWith("track:") || k.startsWith("zone:") ? k : `clip:${k}` : en.find((u) => u.targetAnchor.startsWith("clip:"))?.targetAnchor;
  c.useEffect(() => {
    if (D || N || I || et !== null)
      return;
    const u = we.current;
    if (!u || !_t || !_t.startsWith("clip:")) return;
    const _ = _t.replace(/"/g, '\\"'), j = u.querySelector(
      `[data-ovs-target="${_}"]`
    );
    if (!j) return;
    const B = u.getBoundingClientRect(), ae = j.getBoundingClientRect();
    if (B.width <= 0 || ae.width <= 0) return;
    const ce = B.left + xs + 12, J = B.right - 12;
    if (ae.left >= ce && ae.right <= J)
      return;
    const fe = Math.max(
      80,
      B.width - xs
    ), G = ae.left < ce ? ae.left - ce - fe * 0.2 : ae.right - J + fe * 0.2, he = Math.max(0, u.scrollLeft + G);
    if (typeof u.scrollTo == "function") {
      const Ae = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      u.scrollTo({
        left: he,
        behavior: Ae ? "auto" : "smooth"
      });
    } else
      u.scrollLeft = he;
  }, [
    _t,
    D,
    N,
    I,
    et
  ]);
  const nt = m.slice(-3).reverse(), rt = nt.length > 0 ? nt.map((u) => ({
    id: u.id,
    name: aa[u.role].displayNameZh,
    color: aa[u.role].colorHex,
    text: u.summaryZh
  })) : en.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), Ct = (u) => en.find((_) => _.targetAnchor === u) ?? null, tn = (u) => {
    const _ = Bo(u.id, 36), j = _.length * 4;
    return /* @__PURE__ */ n.jsx(
      "svg",
      {
        viewBox: `0 0 ${j} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: _.map((B, ae) => {
          const ce = Math.max(2, B * 12);
          return /* @__PURE__ */ n.jsx(
            "rect",
            {
              x: ae * 4 + 0.5,
              y: (14 - ce) / 2,
              width: 2.5,
              height: ce,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            ae
          );
        })
      }
    );
  }, ke = c.useCallback(() => {
    (un.size > 0 || k !== null || _e.size > 0 || Object.keys(g ?? {}).length > 0) && V?.();
  }, [
    un,
    k,
    _e,
    g,
    V
  ]);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${Qe === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": Qe,
      "data-snapping-enabled": wt ? "true" : "false",
      "data-track-density": qt,
      onPointerDownCapture: ke,
      onMouseDownCapture: ke,
      style: {
        "--aio-track-row-height": `${br[qt]}px`
      },
      children: [
        /* @__PURE__ */ n.jsx(
          $c,
          {
            locale: a,
            project: i,
            importingProject: On,
            onSwitchTimeline: dt,
            onCreateTimeline: ia,
            onDuplicateTimeline: qn,
            onRenameTimeline: ra,
            onDeleteTimeline: fn,
            onImportProjectAsTimeline: jn
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ n.jsx("span", { className: "aio-ticker-label", children: a === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ n.jsx("div", { className: "aio-ticker-items", children: rt.length === 0 ? /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : rt.map((u) => /* @__PURE__ */ n.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: u.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ n.jsx("strong", { children: u.name }),
                /* @__PURE__ */ n.jsx("span", { children: u.text })
              ] }, u.id)) }),
              Ge && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ge
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            t && /* @__PURE__ */ n.jsx(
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
            /* @__PURE__ */ n.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${Qe === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": Qe === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    yt("select"), Jt(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${Qe === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": Qe === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => yt("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${wt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": wt,
                title: "磁吸对齐开关 (N)",
                onClick: () => Kt((u) => !u),
                children: a === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ n.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: cn || !v,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: vn,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: cn || !v || !w,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: xn,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: cn,
                onClick: ka,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: cn,
                onClick: R,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-cut-dead-air-btn",
                disabled: !!xt || !on || !r.some(
                  (u) => (u.kind === "audio" || u.kind === "video") && u.clips.some(
                    (_) => _.enabled && _.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(_.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => on?.(),
                children: xt ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ n.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !q || !me,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => me?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !$ || !Z,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Z?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Gn ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Gn,
                onClick: () => xa((u) => !u),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ n.jsx(
              Hc,
              {
                fallbackPlayhead: o,
                subscribePlayhead: l,
                getPlayhead: f,
                totalFrames: Oe,
                fps: ge,
                onScrubPlayhead: te
              }
            ),
            /* @__PURE__ */ n.jsx(
              "div",
              {
                className: "aio-density-group",
                "data-testid": "timeline-track-height-control",
                role: "group",
                "aria-label": a === "zh-CN" ? "轨道高度密度" : "Track height density",
                children: [
                  { id: "compact", zh: "紧凑", en: "Compact", px: 38 },
                  { id: "standard", zh: "标准", en: "Standard", px: 52 },
                  { id: "wide", zh: "宽轨", en: "Wide", px: 74 }
                ].map((u) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${qt === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": qt === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => oa(u.id),
                    children: a === "zh-CN" ? u.zh : u.en
                  },
                  u.id
                ))
              }
            ),
            /* @__PURE__ */ n.jsxs("div", { className: "aio-zoom-group", children: [
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-out-btn",
                  "aria-label": a === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: a === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: st <= ha,
                  onClick: () => Nt((u) => vi(u, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  type: "range",
                  className: "aio-zoom-slider",
                  "data-testid": "timeline-zoom-slider",
                  "aria-label": "时间轴缩放",
                  min: ha,
                  max: fa,
                  step: Aa,
                  value: st,
                  onChange: (u) => Nt(Number(u.target.value))
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": a === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: a === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: st >= fa,
                  onClick: () => Nt((u) => vi(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(st * 100),
                "%"
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Tn(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${St ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": St,
                title: St ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => sa?.(),
                children: St ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Gn && /* @__PURE__ */ n.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-media-bin-list", children: bn.map((u) => {
            const _ = Xa(u.label), j = (u.durationFrames / Math.max(1, ge)).toFixed(1);
            return /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (B) => {
                  B.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(u)
                  );
                },
                children: [
                  /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-name", children: _ }),
                  /* @__PURE__ */ n.jsxs("span", { className: "aio-media-bin-dur", children: [
                    j,
                    "s"
                  ] }),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${u.mediaAssetId}`,
                      onClick: () => pt(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        cn && /* @__PURE__ */ n.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ n.jsx("div", { className: "aio-tracks-scroll", ref: we, children: /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: st > 1 ? `${Math.round(st * 100)}%` : "100%" },
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "aio-ruler-row", children: [
                /* @__PURE__ */ n.jsxs("div", { className: "aio-ruler-corner", children: [
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-add-track-btn",
                      "data-testid": "timeline-add-video-track-btn",
                      title: "新增视频叠加轨 (V2)",
                      disabled: !re,
                      onClick: () => re?.(),
                      children: "+V"
                    }
                  ),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-add-track-btn",
                      "data-testid": "timeline-add-audio-track-btn",
                      title: "新增辅助音频轨 (A2)",
                      disabled: !ne,
                      onClick: () => ne?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    ref: kt,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Oe,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: ca,
                    children: [
                      gn.map((u) => /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ n.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      Bt !== null && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Bt / Math.max(1, Me) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx(
                        Wc,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: l,
                          getPlayhead: f,
                          displayTotalFrames: Me,
                          rulerRef: kt
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const _ = En.get(u.id), j = _?.anchor ?? `track:${u.id}`, B = _?.shortLabel ?? u.name, ae = Ct(j), ce = et !== null && et.kind === "move" && et.targetTrackId === u.id && et.sourceTrackId !== u.id, J = g?.[u.id], fe = kn(
                  u.id,
                  J !== void 0
                );
                return /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${ce ? "aio-track-drop-target" : ""} ${fe.choreoClass}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": j,
                    "data-choreo-state": fe.choreoState,
                    "data-ovs-choreo-entering": J !== void 0 ? "true" : void 0,
                    style: ae || J !== void 0 || fe.isMaskedPending ? {
                      ...fe.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...ae ? {
                        boxShadow: `inset 0 0 0 1.5px ${ae.colorHex}`,
                        background: `${ae.colorHex}12`
                      } : {},
                      ...J !== void 0 ? { "--stagger-index": J } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ n.jsx("span", { className: "aio-track-name", children: B }),
                          ae && /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${j}`,
                              style: { background: ae.colorHex },
                              children: ae.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && le && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Jn(u),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${u.id}`,
                              "aria-pressed": u.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => z?.(u.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${u.id}`,
                              "aria-pressed": u.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => M(u.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${u.id}`,
                              "aria-pressed": u.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => P(u.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${u.id}`,
                          onDragOver: (G) => G.preventDefault(),
                          onDrop: (G) => W(G, u),
                          onMouseLeave: () => {
                            Xt?.trackId === u.id && Jt(null);
                          },
                          children: [
                            u.locked && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${u.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            it.filter((G) => G.isDownbeat).map((G) => {
                              const he = Math.min(
                                100,
                                G.frame / Math.max(1, Me) * 100
                              );
                              return /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${he}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${G.id}`
                              );
                            }),
                            Bt !== null && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Bt / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Xt && Xt.trackId === u.id && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Xt.frame / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              Uc,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: l,
                                getPlayhead: f,
                                displayTotalFrames: Me
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (G) => G.subtitleCues.map((he) => {
                                const Ae = he.range.startTime.value, qe = Math.max(1, he.range.duration.value), ht = Ae / Math.max(1, Me) * 100, ot = Math.max(
                                  8,
                                  qe / Math.max(1, Me) * 100
                                ), Je = Pt !== null && Pt.cueId === he.id, Ye = g?.[he.id], Pe = `clip:${he.id}`, be = Ct(Pe), ie = kn(
                                  he.id,
                                  Ye !== void 0
                                );
                                return /* @__PURE__ */ n.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Je ? "aio-subtitle-editing" : ""} ${ie.choreoClass}`,
                                    "data-testid": `subtitle-cue-${he.id}`,
                                    "data-ovs-target": Pe,
                                    "data-choreo-state": ie.choreoState,
                                    "data-ovs-choreo-entering": Ye !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${ht}%`,
                                      width: `${ot}%`,
                                      opacity: ie.isMaskedPending ? 0 : u.muted ? 0.45 : 1,
                                      ...ie.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...be ? {
                                        borderColor: be.colorHex,
                                        boxShadow: `0 0 0 1.5px ${be.colorHex}`
                                      } : {},
                                      ...Ye !== void 0 ? { "--stagger-index": Ye } : {}
                                    },
                                    onClick: () => L(G.id),
                                    onDoubleClick: (ue) => {
                                      if (ue.stopPropagation(), je(u)) return;
                                      ut.current.open();
                                      const Re = {
                                        trackId: u.id,
                                        clipId: G.id,
                                        cueId: he.id,
                                        text: he.text,
                                        startFrame: Ae,
                                        endFrame: Ae + qe
                                      };
                                      Xe.current = Re, tt(Re);
                                    },
                                    children: Je ? /* @__PURE__ */ n.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (ue) => ue.stopPropagation(),
                                        onPointerDown: (ue) => ue.stopPropagation(),
                                        onBlur: (ue) => {
                                          const Re = ue.relatedTarget, Le = !!(Re && ue.currentTarget.contains(Re));
                                          ut.current.handleBlur(
                                            Le,
                                            De
                                          );
                                        },
                                        children: [
                                          /* @__PURE__ */ n.jsx(
                                            "input",
                                            {
                                              type: "text",
                                              className: "aio-subtitle-inline-input",
                                              "data-testid": "subtitle-inline-text-input",
                                              autoFocus: !0,
                                              value: Pt.text,
                                              onChange: (ue) => {
                                                const Re = ue.target.value;
                                                tt((Le) => {
                                                  const ze = Le ? { ...Le, text: Re } : null;
                                                  return Xe.current = ze, ze;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), ut.current.handleKeyDown(
                                                  ue.key,
                                                  De,
                                                  yn
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ n.jsx(
                                            "input",
                                            {
                                              type: "number",
                                              className: "aio-subtitle-frame-input",
                                              "data-testid": "subtitle-inline-start-input",
                                              "aria-label": "入点帧",
                                              min: 0,
                                              value: Pt.startFrame,
                                              onChange: (ue) => {
                                                const Re = Number(ue.target.value);
                                                tt((Le) => {
                                                  const ze = Le ? { ...Le, startFrame: Re } : null;
                                                  return Xe.current = ze, ze;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), ut.current.handleKeyDown(
                                                  ue.key,
                                                  De,
                                                  yn
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ n.jsx(
                                            "input",
                                            {
                                              type: "number",
                                              className: "aio-subtitle-frame-input",
                                              "data-testid": "subtitle-inline-end-input",
                                              "aria-label": "出点帧",
                                              min: 1,
                                              value: Pt.endFrame,
                                              onChange: (ue) => {
                                                const Re = Number(ue.target.value);
                                                tt((Le) => {
                                                  const ze = Le ? { ...Le, endFrame: Re } : null;
                                                  return Xe.current = ze, ze;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), ut.current.handleKeyDown(
                                                  ue.key,
                                                  De,
                                                  yn
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ n.jsx(
                                            "button",
                                            {
                                              type: "button",
                                              className: "aio-sub-save-btn",
                                              "data-testid": "subtitle-inline-save-btn",
                                              onClick: () => {
                                                ut.current.handleExplicitSave(
                                                  De
                                                );
                                              },
                                              children: "完成"
                                            }
                                          )
                                        ]
                                      }
                                    ) : /* @__PURE__ */ n.jsx(
                                      "span",
                                      {
                                        className: "aio-sub-cue-text",
                                        title: "双击行内编辑字幕内容与起止帧",
                                        children: he.text
                                      }
                                    )
                                  },
                                  he.id
                                );
                              })
                            ) : u.clips.map((G) => {
                              const he = et?.clipId === G.id, Ae = he ? et.currentStartFrame : G.timelineStart.value, qe = he ? et.currentDurationFrames : Math.max(1, Vn(G, ge)), ht = Ae / Math.max(1, Me) * 100, ot = Math.max(
                                4,
                                qe / Math.max(1, Me) * 100
                              ), Je = G.id === v, Ye = `clip:${G.id}`, Pe = Ct(Ye), be = g?.[G.id], ie = kn(
                                G.id,
                                be !== void 0
                              );
                              return /* @__PURE__ */ n.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Je,
                                  "data-testid": `timeline-clip-${G.id}`,
                                  "data-clip-start-frame": Ae,
                                  "data-clip-duration-frames": qe,
                                  "data-ovs-target": Ye,
                                  "data-choreo-state": ie.choreoState,
                                  "data-ovs-choreo-entering": be !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Bc(u.kind)} ${Je ? "clip-selected" : ""} ${he ? "clip-dragging" : ""} ${ie.choreoClass}`,
                                  style: {
                                    left: `${ht}%`,
                                    width: `${ot}%`,
                                    opacity: ie.isMaskedPending ? 0 : u.muted ? 0.45 : 1,
                                    ...ie.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...Pe ? {
                                      borderColor: Pe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Pe.colorHex}`
                                    } : {},
                                    ...be !== void 0 ? { "--stagger-index": be } : {}
                                  },
                                  onPointerDown: (ue) => Be(ue, "move", u, G),
                                  onMouseMove: (ue) => {
                                    if (Qe !== "blade" || u.locked) return;
                                    const Re = ft(ue, G);
                                    Jt({
                                      trackId: u.id,
                                      clipId: G.id,
                                      frame: Re
                                    });
                                  },
                                  onClick: (ue) => An(ue, u, G),
                                  onKeyDown: (ue) => {
                                    (ue.key === "Enter" || ue.key === " ") && (ue.preventDefault(), L(G.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${G.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ue) => Be(ue, "trim-in", u, G)
                                      }
                                    ),
                                    G.transitionIn && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${G.id}`,
                                        title: `入场转场 · ${G.transitionIn.presetId} (${G.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          G.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ n.jsx("span", { className: "clip-name", children: G.name }),
                                      G.mathExplainer && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${G.id}`,
                                          title: `公式与架构动效 · ${G.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      G.motion3D && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${G.id}`,
                                          title: `3D 动效 · ${G.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!G.metadata?.programmaticMotion && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${G.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Pe && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${G.id}`,
                                          style: { background: Pe.colorHex },
                                          children: Pe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && tn(G),
                                    G.transitionOut && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${G.id}`,
                                        title: `出场转场 · ${G.transitionOut.presetId} (${G.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          G.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    he && /* @__PURE__ */ n.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Lc(et.deltaFrames, ge)
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${G.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ue) => Be(ue, "trim-out", u, G)
                                      }
                                    )
                                  ]
                                },
                                G.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  u.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}), Zc = [0.5, 1, 1.5];
function Vc({
  locale: e,
  request: t,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = e === "zh-CN", r = t.recommendedCeilingUsd || 0.5, o = Number.isFinite(s) && s > 0 ? s : r, [l, f] = c.useState(() => o.toFixed(2)), [v, h] = c.useState(!1);
  return c.useEffect(() => {
    v || f(o.toFixed(2));
  }, [o, v]), /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: "needs-me-plan-table provider-budget-card",
      "data-testid": "provider-budget-approval-card",
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "needs-me-plan-totals", children: [
          /* @__PURE__ */ n.jsxs("span", { "data-testid": "provider-budget-model-id", children: [
            i ? "目标模型：" : "Model: ",
            /* @__PURE__ */ n.jsx("strong", { children: t.modelId })
          ] }),
          /* @__PURE__ */ n.jsx("span", { className: "needs-route-pill needs-route-paid", "data-testid": "provider-budget-modality", children: t.modality })
        ] }),
        /* @__PURE__ */ n.jsx("div", { className: "provider-budget-price-row", children: t.pricingUnknown ? /* @__PURE__ */ n.jsx(
          "span",
          {
            className: "needs-route-pill needs-route-warn",
            "data-testid": "provider-pricing-unknown-warning",
            children: i ? "暂无官方实时单价" : "Official live pricing unavailable"
          }
        ) : /* @__PURE__ */ n.jsxs("span", { className: "provider-budget-estimate", "data-testid": "provider-budget-estimate", children: [
          i ? "预估单次花费：" : "Estimated cost: ",
          /* @__PURE__ */ n.jsxs("strong", { children: [
            "$",
            (t.estimatedCostUsd ?? 0).toFixed(2)
          ] })
        ] }) }),
        /* @__PURE__ */ n.jsxs("div", { className: "provider-budget-ceiling-row", children: [
          /* @__PURE__ */ n.jsxs("label", { className: "provider-budget-ceiling-label", children: [
            /* @__PURE__ */ n.jsx("span", { children: i ? "单次预算上限 (USD)：" : "Per-call ceiling (USD):" }),
            /* @__PURE__ */ n.jsx(
              "input",
              {
                type: "number",
                min: "0.01",
                max: "1000",
                step: "0.05",
                className: "ovs-settings-input provider-budget-ceiling-input",
                "data-testid": "provider-budget-ceiling-input",
                value: l,
                onFocus: () => h(!0),
                onChange: (m) => {
                  const g = m.target.value;
                  f(g);
                  const b = Number.parseFloat(g);
                  Number.isFinite(b) && b > 0 && a(b);
                },
                onBlur: () => {
                  h(!1);
                  const m = Number.parseFloat(l);
                  if (Number.isFinite(m) && m > 0) {
                    const g = Math.min(1e3, Math.max(0.01, m));
                    a(g), f(g.toFixed(2));
                  } else
                    f(o.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "provider-budget-presets", children: Zc.map((m) => {
            const g = Math.abs(o - m) < 1e-3, b = Math.abs(m - r) < 1e-3;
            return /* @__PURE__ */ n.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${g ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${m.toFixed(2)}`,
                onClick: () => {
                  h(!1), f(m.toFixed(2)), a(m);
                },
                children: [
                  "$",
                  m.toFixed(2),
                  b ? i ? "（推荐）" : " (Rec)" : ""
                ]
              },
              m
            );
          }) })
        ] })
      ]
    }
  );
}
const Kc = {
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
function qc(e, t) {
  return t ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Gc({
  locale: e,
  card: t,
  activePlan: s,
  conflictSession: a,
  autoApprovePolicy: i,
  conflictAuditLog: r,
  rolledBackAuditIds: o = [],
  activeCompareCandidateId: l,
  errorMessage: f,
  actionPending: v = !1,
  onSelectOption: h,
  onFreeformReply: m,
  onToggleSplitComparePatch: g,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: k
}) {
  const [C, N] = c.useState(""), [I, D] = c.useState({}), [V, q] = c.useState(
    t.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), $ = c.useRef(!0), y = c.useRef(!1), [O, L] = c.useState(!1);
  c.useEffect(() => ($.current = !0, () => {
    $.current = !1;
  }), []);
  const te = Kc[t.triggerKind], H = i ?? Kr, S = [...t.options].sort((M, P) => M.recommended && !P.recommended ? -1 : !M.recommended && P.recommended ? 1 : 0), x = s ? Math.round(
    s.steps.reduce((M, P) => {
      const re = I[P.stepId], ne = re?.enabledByUser ?? P.enabledByUser, Y = !!re?.downgradeToLocal;
      return !ne || Y || P.routeTier !== "external_paid_hero" ? M : M + P.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, A = (M) => {
    M.preventDefault();
    const P = C.trim();
    P && (m(t, P), N(""));
  }, w = a?.candidates[0] ?? null, K = Xa(t.pausedNodeId), R = new Set(o), z = (r ?? []).filter(
    (M) => !R.has(M.auditId)
  );
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `needs-me-card ${te.toneClass}`,
      "data-testid": `needs-me-card-${t.triggerKind}`,
      "data-decision-id": t.decisionId,
      "data-paused-node": t.pausedNodeId,
      "data-orca-needs-you-sync": t.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": te.badgeZh,
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? te.badgeZh : te.badgeEn }),
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${K}` : `Paused: ${K}` })
        ] }),
        /* @__PURE__ */ n.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: t.contextSummaryZh }),
        !t.providerBudgetRequest && t.triggerKind === "pre_generation_cost_approval" && s && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "needs-me-plan-table",
            "data-testid": "needs-me-cost-breakdown",
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "needs-me-plan-totals", children: [
                /* @__PURE__ */ n.jsxs("span", { children: [
                  "预计本次花费：",
                  /* @__PURE__ */ n.jsxs("strong", { children: [
                    "$",
                    (x ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ n.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ n.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((M) => {
                const P = I[M.stepId], re = P?.enabledByUser ?? M.enabledByUser, ne = !!P?.downgradeToLocal, Y = qc(M, ne);
                return /* @__PURE__ */ n.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${re ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${M.stepId}`,
                    "data-route-tier": ne ? "local_zero_cost" : M.routeTier,
                    children: [
                      /* @__PURE__ */ n.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ n.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: re,
                            onChange: (le) => D((me) => ({
                              ...me,
                              [M.stepId]: {
                                ...me[M.stepId],
                                enabledByUser: le.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ n.jsx("span", { className: "needs-me-step-label", children: M.labelZh })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ n.jsx("span", { className: `needs-route-pill ${Y.cls}`, children: Y.label }),
                        M.routeTier === "external_paid_hero" && !ne && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${M.stepId}`,
                            onClick: () => D((le) => ({
                              ...le,
                              [M.stepId]: {
                                ...le[M.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  M.stepId
                );
              }) })
            ]
          }
        ),
        t.providerBudgetRequest && /* @__PURE__ */ n.jsx(
          Vc,
          {
            locale: e,
            request: t.providerBudgetRequest,
            ceilingUsd: V,
            onChangeCeilingUsd: q
          }
        ),
        t.triggerKind === "budget_cap_exceeded" && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "needs-me-cap-banner",
            role: "alert",
            "data-testid": "needs-me-budget-cap-banner",
            children: [
              /* @__PURE__ */ n.jsx("strong", { children: "已触发预算保护熔断 · 自动切回“生成前先询问”" }),
              /* @__PURE__ */ n.jsx("span", { children: "已完成步骤已自动缓存保留，重试或继续绝不重复扣费。" })
            ]
          }
        ),
        t.triggerKind === "multi_bot_conflict_decision" && a && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              a.cascadingConflict && /* @__PURE__ */ n.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                a.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              a.status === "all_fail_qc" && a.failingQcItemsZh && /* @__PURE__ */ n.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ n.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ n.jsx("ul", { children: a.failingQcItemsZh.map((M) => /* @__PURE__ */ n.jsx("li", { children: M }, M)) })
              ] }),
              w && a.status !== "all_fail_qc" && /* @__PURE__ */ n.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ n.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ n.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ n.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    w.score.weightedTotal,
                    " 分"
                  ] }),
                  g && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${l === w.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => g(
                        w.candidateId,
                        w.patchPayload
                      ),
                      children: l === w.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: w.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: w.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: w.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: w.score.narrativeIntegrityScore
                  }
                ].map((M) => /* @__PURE__ */ n.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ n.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ n.jsx("span", { children: M.label }),
                    /* @__PURE__ */ n.jsx("span", { children: M.val })
                  ] }),
                  /* @__PURE__ */ n.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ n.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${M.val}%` }
                    }
                  ) })
                ] }, M.key)) })
              ] }),
              /* @__PURE__ */ n.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((M, P) => /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${M.origin}`,
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      P + 1,
                      " ",
                      M.origin === "hybrid_merged" ? "融合最优" : M.authorBotIds.map((re) => Xa(re)).join(" + "),
                      " · ",
                      M.summaryZh
                    ] }),
                    /* @__PURE__ */ n.jsxs("span", { className: "needs-me-cand-score", children: [
                      M.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                M.candidateId
              )) }),
              b && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "needs-me-policy-row",
                  "data-testid": "conflict-auto-approve-policy-row",
                  children: /* @__PURE__ */ n.jsxs("label", { className: "aio-checkbox-row", children: [
                    /* @__PURE__ */ n.jsx(
                      "input",
                      {
                        type: "checkbox",
                        "data-testid": "conflict-auto-approve-toggle",
                        checked: H.mode === "authorized_bot_auto",
                        onChange: (M) => b(M.target.checked)
                      }
                    ),
                    /* @__PURE__ */ n.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      H.mode === "authorized_bot_auto" ? `开启 · >=${H.minOutcomeScore}分且领先+${H.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              z.length > 0 && k && /* @__PURE__ */ n.jsx("div", { className: "needs-me-audit-mini", children: z.slice(-2).map((M, P) => /* @__PURE__ */ n.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ n.jsxs("span", { children: [
                  "仲裁记录 #",
                  P + 1,
                  " · ",
                  M.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${M.auditId}`,
                    onClick: () => k(M.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, M.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ n.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: t.questionZh }),
        f && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${t.decisionId}`,
            children: f
          }
        ),
        /* @__PURE__ */ n.jsx("div", { className: "needs-me-options", children: S.map((M) => {
          const P = t.providerBudgetRequest, ne = !!P && M.actionType === "approve_plan" ? P?.pricingUnknown ? `允许并预留 $${V.toFixed(2)} 上限${M.recommended ? "（推荐）" : ""}` : Math.abs(V - (P?.recommendedCeilingUsd ?? 0)) < 1e-3 ? M.labelZh : `确认生成（上限 $${V.toFixed(2)}）${M.recommended ? "（推荐）" : ""}` : M.labelZh;
          return /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${M.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${M.optionId}`,
              "data-action-type": M.actionType,
              disabled: !!(v || O),
              "aria-busy": !!(v || O),
              onClick: () => {
                if (v || y.current) return;
                const Y = t.providerBudgetRequest && M.actionType === "approve_plan" ? {
                  ...M,
                  payload: {
                    ...M.payload,
                    maxBudgetCeilingUsd: V
                  }
                } : M;
                y.current = !0;
                const le = h(
                  t,
                  Y,
                  I
                );
                le && typeof le.then == "function" ? (L(!0), le.finally(() => {
                  y.current = !1, $.current && L(!1);
                }).catch(() => {
                })) : y.current = !1;
              },
              children: ne
            },
            M.optionId
          );
        }) }),
        t.allowFreeformReply && /* @__PURE__ */ n.jsxs("form", { className: "needs-me-reply-form", onSubmit: A, children: [
          /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${t.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: C,
              onChange: (M) => N(M.target.value)
            }
          ),
          /* @__PURE__ */ n.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Xc(e) {
  if (!e) return "";
  const t = Date.parse(e);
  if (!Number.isFinite(t)) return e;
  try {
    return new Date(t).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  } catch {
    return e;
  }
}
const ys = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function Fi({
  locale: e,
  snapshot: t,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = c.useState([]), [l, f] = c.useState(""), [v, h] = c.useState(!1), m = t.snapshotId ?? t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? "native", g = s || v;
  if (t.status === "resolved") {
    const C = Xc(t.resolvedAtIso), N = t.selectedSummary || "已确认";
    return /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${m}`,
        "data-needme-source": t.source,
        children: [
          /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: ys[t.source] }),
            t.itemId && /* @__PURE__ */ n.jsxs("span", { className: "needs-me-paused-pill", children: [
              "#",
              t.itemId
            ] })
          ] }),
          t.context && /* @__PURE__ */ n.jsx("p", { className: "needs-me-summary", children: t.context }),
          /* @__PURE__ */ n.jsx("p", { className: "needs-me-question", children: t.question }),
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "needs-me-resolved-pill",
              "data-testid": `native-needs-me-lock-${m}`,
              children: [
                "✓ 已确认：",
                N,
                C ? ` · ${C}` : ""
              ]
            }
          )
        ]
      }
    );
  }
  const b = async (C, N) => {
    const I = C.trim();
    if (!(!I || g || !i)) {
      h(!0);
      try {
        await i(t, I, N);
      } finally {
        h(!1);
      }
    }
  }, k = [...t.options ?? []].sort((C, N) => C.recommended && !N.recommended ? -1 : !C.recommended && N.recommended ? 1 : 0);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${m}`,
      "data-needme-source": t.source,
      "aria-label": ys[t.source],
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: ys[t.source] }),
          (t.botName || t.botId || t.itemId) && /* @__PURE__ */ n.jsxs("span", { className: "needs-me-paused-pill", children: [
            [t.botName ?? t.botId, t.itemId ? `#${t.itemId}` : ""].filter(Boolean).join(" · "),
            t.version !== void 0 ? ` v${t.version}` : ""
          ] })
        ] }),
        t.title && /* @__PURE__ */ n.jsx("div", { className: "needs-me-native-title", children: t.title }),
        t.context && /* @__PURE__ */ n.jsx("p", { className: "needs-me-summary", "data-testid": `native-needs-me-context-${m}`, children: t.context }),
        /* @__PURE__ */ n.jsx("p", { className: "needs-me-question", "data-testid": `native-needs-me-question-${m}`, children: t.question }),
        a && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `native-needs-me-error-${m}`,
            children: a
          }
        ),
        k.length > 0 && t.multiSelect ? /* @__PURE__ */ n.jsxs("div", { className: "needs-me-multi-options", "data-testid": `native-needs-me-multi-${m}`, children: [
          k.map((C) => {
            const N = r.includes(C.optionId);
            return /* @__PURE__ */ n.jsxs("label", { className: "needs-me-multi-option-row", children: [
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: N,
                  disabled: g,
                  "data-testid": `native-needs-me-checkbox-${C.optionId}`,
                  onChange: (I) => {
                    const D = I.target.checked;
                    o(
                      (V) => D ? [...V, C.optionId] : V.filter((q) => q !== C.optionId)
                    );
                  }
                }
              ),
              /* @__PURE__ */ n.jsxs("span", { children: [
                /* @__PURE__ */ n.jsx("strong", { children: C.label }),
                C.recommended ? "（推荐）" : "",
                C.detail ? /* @__PURE__ */ n.jsxs("small", { children: [
                  " — ",
                  C.detail
                ] }) : null
              ] })
            ] }, C.optionId);
          }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": `native-needs-me-multi-submit-${m}`,
              disabled: g || r.length === 0,
              onClick: () => {
                const C = k.filter((N) => r.includes(N.optionId)).map((N) => N.label);
                C.length > 0 && b(C.join(" + "), C);
              },
              children: e === "zh-CN" ? `确认已选（${r.length} 项）` : `Confirm (${r.length})`
            }
          )
        ] }) : k.length > 0 ? /* @__PURE__ */ n.jsx("div", { className: "needs-me-options", children: k.map((C) => /* @__PURE__ */ n.jsxs(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${C.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `native-needs-me-option-${C.optionId}`,
            disabled: g,
            title: C.detail,
            onClick: () => void b(C.label, [C.label]),
            children: [
              C.label,
              C.recommended ? "（推荐）" : ""
            ]
          },
          C.optionId
        )) }) : null,
        /* @__PURE__ */ n.jsxs(
          "form",
          {
            className: "needs-me-reply-form",
            onSubmit: (C) => {
              C.preventDefault();
              const N = l.trim();
              N && (f(""), b(N));
            },
            children: [
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-chat-input",
                  "data-testid": `native-needs-me-freeform-${m}`,
                  placeholder: e === "zh-CN" ? "输入自定义确认意见…" : "Enter custom decision…",
                  value: l,
                  disabled: g,
                  onChange: (C) => f(C.target.value)
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "submit",
                  className: "btn btn-secondary btn-compact",
                  disabled: g || !l.trim(),
                  children: e === "zh-CN" ? "确认发送" : "Submit"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function Jc(e) {
  const t = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(t) || t !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function yr(e) {
  const t = e.trim();
  if (!(!t || /[\s\u0000-\u001f\u007f\\]/u.test(t))) {
    if (/^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t)) return t;
    if (/^https:\/\//i.test(t))
      try {
        const s = new URL(t);
        return s.protocol !== "https:" || s.username || s.password ? void 0 : s.href;
      } catch {
        return;
      }
  }
}
function ga(e, t = 0, s) {
  if (t >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), i = new Int32Array(e.length), r = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? a[++m] = 1 : e[m] === "(" ? r.push(m) : e[m] === ")" && r.length && (i[r.pop()] = m);
  const o = new Int32Array(e.length + 1), l = new Int32Array(e.length + 1), f = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    o[m] = e[m] === "`" ? m : o[m + 1], l[m] = !a[m] && e[m] === "*" ? m : l[m + 1], f[m] = !a[m] && e[m] === "]" ? m : f[m + 1];
  const v = [];
  let h = 0;
  for (let m = 0; m < e.length; m++) {
    let g, b;
    if (a[m + 1])
      b = m + 1, g = e[b];
    else if (e[m] === "`" && o[m + 1] > m + 1)
      b = o[m + 1], g = /* @__PURE__ */ n.jsx("code", { children: e.slice(m + 1, b) }, m);
    else if (e[m] === "!" && e[m + 1] === "[") {
      const k = f[m + 2];
      if (k <= m + 1 || e[k + 1] !== "(" || (b = i[k + 1], b <= k + 2)) continue;
      const C = e.slice(m + 2, k).trim();
      let N = e.slice(k + 2, b).trim();
      if (N.startsWith("<") && N.includes(">"))
        N = N.slice(1, N.indexOf(">")).trim();
      else {
        const D = /\s+["']/.exec(N);
        D && (N = N.slice(0, D.index).trim());
      }
      const I = yr(N);
      g = I ? /* @__PURE__ */ n.jsx(
        "img",
        {
          className: "ovs-chat-md-image",
          src: I,
          alt: C,
          loading: "lazy",
          onClick: s?.onImageClick ? () => s.onImageClick(I, C) : void 0
        },
        m
      ) : /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-md-blocked-img", children: C || "未授权媒体" }, m);
    } else if (e[m] === "[") {
      const k = f[m + 1];
      if (k <= m + 1 || e[k + 1] !== "(" || (b = i[k + 1], b <= k + 2)) continue;
      const C = Jc(e.slice(k + 2, b)), N = ga(e.slice(m + 1, k), t + 1, s);
      g = C ? /* @__PURE__ */ n.jsx("a", { href: C, target: "_blank", rel: "noopener noreferrer", children: N }, m) : /* @__PURE__ */ n.jsx(c.Fragment, { children: N }, m);
    } else if (e[m] === "*") {
      const k = e[m + 1] === "*", C = m + (k ? 2 : 1), N = l[C] ?? 0;
      if (N <= C || k && e[N + 1] !== "*") continue;
      const I = ga(e.slice(C, N), t + 1, s);
      b = N + (k ? 1 : 0), g = k ? /* @__PURE__ */ n.jsx("strong", { children: I }, m) : /* @__PURE__ */ n.jsx("em", { children: I }, m);
    } else continue;
    v.push(e.slice(h, m), g), h = b + 1, m = b;
  }
  return v.push(e.slice(h)), v;
}
const kr = /^\s*```/, Nr = /^\s*(#{1,6})\s+(.+)$/, Ds = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Da = /^\s*>\s?/, Oi = (e) => kr.test(e) || Nr.test(e) || Ds.test(e) || Da.test(e);
function Fs(e) {
  const t = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < t.length; i++)
    t[i] === "\\" ? i++ : t[i] === "|" && (i > 0 && s.push(t.slice(a, i).trim()), a = i + 1);
  return a < t.length && s.push(t.slice(a).trim()), s;
}
function Yc(e, t) {
  if (!e.includes("|") || !t?.includes("-")) return;
  const s = Fs(e), a = Fs(t);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Bi = (e, t) => ga(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, t);
function Pi(e, t) {
  return e.map((s, a) => /* @__PURE__ */ n.jsxs(c.Fragment, { children: [
    a > 0 && /* @__PURE__ */ n.jsx("br", {}),
    ga(s, 0, t)
  ] }, a));
}
function Os({
  text: e,
  onImageClick: t,
  className: s
}) {
  const a = t ? { onImageClick: t } : void 0, i = e.split(/\r\n?|\n/), r = [];
  let o = 0;
  for (; o < i.length; ) {
    const l = o, f = i[o++];
    if (!f.trim()) continue;
    const v = f.match(Nr), h = f.match(Ds), m = Yc(f, i[o]);
    if (kr.test(f)) {
      const g = [];
      for (; o < i.length && !/^\s*```\s*$/.test(i[o]); ) g.push(i[o++]);
      o < i.length && o++, r.push(/* @__PURE__ */ n.jsx("pre", { children: /* @__PURE__ */ n.jsx("code", { children: g.join(`
`) }) }, l));
    } else if (v) {
      const g = v[1].length === 1 ? "h1" : v[1].length === 2 ? "h2" : "h3";
      r.push(/* @__PURE__ */ n.jsx(g, { children: ga(v[2], 0, a) }, l));
    } else if (h) {
      const g = h[2] !== void 0, b = [h[3]];
      for (; ; ) {
        const C = i[o]?.match(Ds);
        if (!C || g !== (C[2] !== void 0)) break;
        b.push(C[3]), o++;
      }
      const k = g ? "ol" : "ul";
      r.push(/* @__PURE__ */ n.jsx(k, { start: g ? Number(h[2]) : void 0, children: b.map((C, N) => /* @__PURE__ */ n.jsx("li", { children: ga(C, 0, a) }, N)) }, l));
    } else if (Da.test(f)) {
      const g = [f.replace(Da, "")];
      for (; o < i.length && Da.test(i[o]); ) g.push(i[o++].replace(Da, ""));
      r.push(/* @__PURE__ */ n.jsx("blockquote", { children: Pi(g, a) }, l));
    } else if (m) {
      o++;
      const g = [];
      for (; o < i.length && i[o].trim() && !Oi(i[o]); )
        g.push(Fs(i[o++]));
      r.push(/* @__PURE__ */ n.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ n.jsxs("table", { children: [
        /* @__PURE__ */ n.jsx("thead", { children: /* @__PURE__ */ n.jsx("tr", { children: m.cells.map((b, k) => /* @__PURE__ */ n.jsx("th", { scope: "col", style: { textAlign: m.align[k] }, children: Bi(b, a) }, k)) }) }),
        /* @__PURE__ */ n.jsx("tbody", { children: g.map((b, k) => /* @__PURE__ */ n.jsx("tr", { children: m.cells.map((C, N) => /* @__PURE__ */ n.jsx("td", { style: { textAlign: m.align[N] }, children: Bi(b[N] ?? "", a) }, N)) }, k)) })
      ] }) }, l));
    } else {
      const g = [f];
      for (; o < i.length && i[o].trim() && !Oi(i[o]); ) g.push(i[o++]);
      r.push(/* @__PURE__ */ n.jsx("p", { children: Pi(g, a) }, l));
    }
  }
  return /* @__PURE__ */ n.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${s ? ` ${s}` : ""}`, children: r });
}
function Qc({
  data: e,
  defaultScopeTag: t,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i,
  onLocalizedClipRedo: r
}) {
  const { report: o } = e, [l, f] = c.useState(!1), [v, h] = c.useState(!1), [m, g] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [b, k] = c.useState(!1), [C, N] = c.useState(null), I = m ?? e.contactSheetPreviewDataUrl, D = async () => {
    const y = !l;
    if (f(y), N(null), y && !I && s && (e.videoPath || e.contactSheetPngPath)) {
      k(!0);
      try {
        const O = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        O && O.startsWith("data:image/png;base64,") && g(O);
      } catch (O) {
        N(
          O instanceof Error ? O.message : "接触表预览加载失败。"
        );
      } finally {
        k(!1);
      }
    }
  }, V = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", q = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", $ = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ovs-aesthetic-badge-card",
      "data-testid": "aesthetic-score-badge",
      "aria-label": `成片审美评分 ${o.totalScore} 分 ${o.gradeTier} 级`,
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "ovs-aesthetic-badge-head", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-score-cluster", children: [
            /* @__PURE__ */ n.jsx(
              "span",
              {
                className: `ovs-aesthetic-tier-pill ${V}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-gate-label", children: q })
          ] }),
          /* @__PURE__ */ n.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ n.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ n.jsx("div", { className: "ovs-aesthetic-dim-grid", children: qr.map((y) => {
          const O = Gr[y], L = o.dimensions[y];
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${L.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-dim-name", children: O.labelZh }),
                /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  L.earnedPoints,
                  "/",
                  L.maxPoints
                ] })
              ]
            },
            y
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ n.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((y, O) => /* @__PURE__ */ n.jsx("li", { children: y }, O)) }),
        (o.telemetry.plasticAiLookDetected || o.telemetry.collageStyleMismatchDetected || o.continuityWarningsZh && o.continuityWarningsZh.length > 0) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-veto-badges", children: [
          o.telemetry.plasticAiLookDetected && /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "PLASTIC_AI_LOOK_VETO" }),
          o.telemetry.collageStyleMismatchDetected && /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "COLLAGE_STYLE_MISMATCH_VETO" }),
          o.continuityWarningsZh?.map((y, O) => /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-continuity-warn", children: y }, O))
        ] }),
        o.surgicalCritiques.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-aesthetic-critique-list", children: o.surgicalCritiques.map((y, O) => /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-critique-row", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-critique-meta", children: [
            /* @__PURE__ */ n.jsx("code", { children: y.clipId }),
            /* @__PURE__ */ n.jsx("span", { children: y.timecode ?? y.timecodeRange })
          ] }),
          /* @__PURE__ */ n.jsx("p", { className: "ovs-aesthetic-critique-issue", children: y.issueZh }),
          r && /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "aesthetic-localized-redo-btn",
              onClick: () => r(y),
              children: "局部重做该镜头"
            }
          )
        ] }, `${y.clipId}_${O}`)) }),
        /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": l,
              onClick: () => void D(),
              children: l ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": v,
              onClick: () => h((y) => !y),
              children: "✨ 品味纠偏并沉淀到团队经验"
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "aesthetic-direct-export-btn",
              onClick: () => i?.(o),
              children: "直接导出成片"
            }
          )
        ] }),
        l && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-contact-sheet-drawer",
            "data-testid": "contact-sheet-preview-drawer",
            children: [
              b && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              C && /* @__PURE__ */ n.jsx("div", { className: "ovs-taste-error", role: "alert", children: C }),
              I ? /* @__PURE__ */ n.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: I,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !b && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: $ ? `已生成本地 1920x1080 接触表（${$}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ n.jsx(
          uo,
          {
            open: v,
            report: o,
            defaultScopeTag: e.scopeTag ?? t,
            onClose: () => h(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function el({
  data: e,
  onStartShoot: t,
  onSwitchLook: s
}) {
  const a = e.lutLabel ?? e.lutId, i = [
    e.bpm !== void 0 ? `${e.bpm} BPM` : null,
    e.pacing ?? null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ovs-treatment-card",
      "data-testid": "visual-treatment-card",
      "aria-label": e.title,
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "ovs-treatment-header", children: [
          /* @__PURE__ */ n.jsx("span", { className: "ovs-treatment-kicker", children: "视觉方案" }),
          /* @__PURE__ */ n.jsx("strong", { className: "ovs-treatment-title", children: e.title })
        ] }),
        (a || i || e.budgetLabel) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-treatment-meta", children: [
          a && /* @__PURE__ */ n.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-lut", children: [
            "影调：",
            a
          ] }),
          i && /* @__PURE__ */ n.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-pacing", children: [
            "节奏：",
            i
          ] }),
          e.budgetLabel && /* @__PURE__ */ n.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-budget", children: [
            "预算：",
            e.budgetLabel
          ] })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { className: "ovs-treatment-hook", children: [
          /* @__PURE__ */ n.jsx("span", { className: "ovs-treatment-section-label", children: "0-3s 黄金开场" }),
          /* @__PURE__ */ n.jsx("p", { className: "ovs-treatment-section-text", children: e.hook0to3s })
        ] }),
        e.midBeats && e.midBeats.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-treatment-beats", children: [
          /* @__PURE__ */ n.jsx("span", { className: "ovs-treatment-section-label", children: "中段节拍与转场" }),
          /* @__PURE__ */ n.jsx("ul", { className: "ovs-treatment-beat-list", children: e.midBeats.map((r, o) => {
            const l = typeof r == "string" ? r : r.timecode ? `${r.timecode} · ${r.label}` : r.label;
            return /* @__PURE__ */ n.jsx("li", { children: l }, o);
          }) })
        ] }),
        e.ctaEndcard && /* @__PURE__ */ n.jsxs("div", { className: "ovs-treatment-cta", children: [
          /* @__PURE__ */ n.jsx("span", { className: "ovs-treatment-section-label", children: "收尾落版" }),
          /* @__PURE__ */ n.jsx("span", { className: "ovs-treatment-section-text", children: e.ctaEndcard })
        ] }),
        e.activeSimPreferences && e.activeSimPreferences.length > 0 && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-treatment-sim-prefs",
            "data-testid": "treatment-sim-preferences",
            children: [
              /* @__PURE__ */ n.jsx("span", { className: "ovs-treatment-section-label", children: "已生效团队品味偏好" }),
              /* @__PURE__ */ n.jsx("ul", { className: "ovs-treatment-pref-list", children: e.activeSimPreferences.map((r, o) => /* @__PURE__ */ n.jsx("li", { children: r }, o)) })
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "ovs-treatment-actions", children: [
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "treatment-start-shoot-btn",
              onClick: () => t?.(e),
              children: "立即按此开拍"
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "treatment-switch-look-btn",
              onClick: () => s?.(e),
              children: "换一套影调"
            }
          )
        ] })
      ]
    }
  );
}
const tl = /(https?:\/\/)[^/@\s]+@/gi, nl = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, ks = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, al = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function ba(e) {
  if (!e) return;
  let t = e.replace(tl, "$1[redacted]@").replace(nl, "[redacted]");
  ks.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = ks.exec(t)) !== null; ) {
    const r = s.index;
    let o = r + s[0].length;
    if (o < t.length) {
      const l = t[o];
      if (l === '"' || l === "'")
        for (o += 1; o < t.length; ) {
          const f = t[o];
          if (f === "\r" || f === `
`) break;
          if (f === "\\") {
            o += o + 1 < t.length && t[o + 1] !== "\r" && t[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, f === l) break;
        }
      else
        for (; o < t.length && !/[\s,;}\]"']/.test(t[o]); ) o += 1;
    }
    a.push({ start: r, end: o }), ks.lastIndex = o;
  }
  if (a.length > 0) {
    const r = [];
    let o = 0;
    for (const l of a)
      l.start > o && r.push(t.slice(o, l.start)), r.push("[redacted]"), o = l.end;
    o < t.length && r.push(t.slice(o)), t = r.join("");
  }
  return t.replace(al, "[path]").replace(/\0/g, "").trim() || void 0;
}
function ma(e) {
  return e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`;
}
function Li(e) {
  return e.toolCalls.map((t) => ({
    stepId: t.callId,
    kind: "tool",
    label: t.toolName,
    toolName: t.toolName,
    state: t.status === "succeeded" ? "completed" : t.status === "running" ? "running" : t.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(t.outputSummary.trim()) ? void 0 : t.outputSummary.trim()
  }));
}
function Cr(e, t) {
  if (!(e === void 0 || t === void 0 || !Number.isFinite(e) || !Number.isFinite(t) || e < 0 || t < e))
    return Math.floor((t - e) / 1e3);
}
const sl = c.memo(function({
  startedAtMs: t
}) {
  const [s, a] = c.useState(Date.now);
  c.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [t]);
  const i = Cr(t, Math.max(s, t));
  return i !== void 0 ? /* @__PURE__ */ n.jsx(n.Fragment, { children: ` · ${i}s` }) : null;
});
function il(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? null : e < 1e3 ? `${Math.round(e)}ms` : `${(e / 1e3).toFixed(1)}s`;
}
function rl({ messageId: e, steps: t, live: s }) {
  const a = c.useRef(null);
  return c.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, t]), /* @__PURE__ */ n.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: t.map((i) => {
    const r = il(i.durationMs), o = ba(i.argsPreview), l = ba(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), f = (o && o !== "[path]" ? o : l) || o, v = ba(i.outputPreview);
    return /* @__PURE__ */ n.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ n.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ n.jsx(Os, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ n.jsxs("span", { children: [
          ba(i.label) ?? i.label,
          " ",
          i.toolName && i.toolName !== i.label && /* @__PURE__ */ n.jsx("code", { children: i.toolName }),
          r && /* @__PURE__ */ n.jsxs("small", { className: "ovs-tool-call-duration", children: [
            " · ",
            r
          ] })
        ] }),
        f && /* @__PURE__ */ n.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-args", "data-testid": `tool-step-args-${i.stepId}`, children: f }),
        v && /* @__PURE__ */ n.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-output", "data-testid": `tool-step-output-${i.stepId}`, children: v })
      ] })
    ] }, i.stepId);
  }) });
}
function ol(e, t) {
  const s = /* @__PURE__ */ new Map(), a = (i) => {
    const r = s.get(i.sourceUriOrPath);
    if (!r) {
      s.set(i.sourceUriOrPath, i);
      return;
    }
    s.set(i.sourceUriOrPath, {
      ...r,
      authorized: r.authorized || i.authorized,
      playbackUrl: r.playbackUrl ?? i.playbackUrl,
      caption: r.caption ?? i.caption,
      mimeType: r.mimeType ?? i.mimeType,
      sizeBytes: r.sizeBytes ?? i.sizeBytes
    });
  };
  for (const i of e?.intermediateMedia ?? []) a(i);
  for (const i of t)
    for (const r of i.mediaItems ?? []) a(r);
  return [...s.values()];
}
function cl({
  messageId: e,
  items: t,
  onOpenLightbox: s,
  onAuthorizeMedia: a,
  onAddToTimeline: i
}) {
  return t.length === 0 ? null : /* @__PURE__ */ n.jsx(
    "div",
    {
      className: "ovs-intermediate-media-gallery",
      "data-testid": `intermediate-media-gallery-${e}`,
      children: t.map((r) => {
        const o = r.authorized && r.playbackUrl ? yr(r.playbackUrl) : void 0;
        return !r.authorized || !o ? /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-unauth",
            "data-testid": `intermediate-media-unauth-${r.mediaId}`,
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-intermediate-media-meta", children: [
                /* @__PURE__ */ n.jsx("strong", { children: r.displayName }),
                r.caption && /* @__PURE__ */ n.jsx("small", { children: r.caption }),
                /* @__PURE__ */ n.jsxs("small", { title: r.sourceUriOrPath, children: [
                  "待用户确认访问本机素材：",
                  r.sourceUriOrPath
                ] })
              ] }),
              a && /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": `authorize-intermediate-media-${r.mediaId}`,
                  onClick: () => void a(e, r),
                  children: "授权并预览"
                }
              )
            ]
          },
          r.mediaId
        ) : /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-card",
            "data-testid": `intermediate-media-card-${r.mediaId}`,
            children: [
              r.kind === "image" ? /* @__PURE__ */ n.jsx(
                "img",
                {
                  src: o,
                  alt: r.caption || r.displayName,
                  className: "ovs-intermediate-media-thumb",
                  loading: "lazy",
                  onClick: () => s(o, r.caption || r.displayName, r)
                }
              ) : r.kind === "video" ? /* @__PURE__ */ n.jsx(
                "video",
                {
                  src: o,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-video"
                }
              ) : r.kind === "audio" ? /* @__PURE__ */ n.jsx(
                "audio",
                {
                  src: o,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-audio"
                }
              ) : /* @__PURE__ */ n.jsxs("div", { className: "ovs-intermediate-media-file", children: [
                "📄 ",
                r.displayName
              ] }),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-intermediate-media-footer", children: [
                /* @__PURE__ */ n.jsx("span", { className: "ovs-intermediate-media-name", title: r.caption || r.displayName, children: r.caption || r.displayName }),
                /* @__PURE__ */ n.jsxs("div", { className: "ovs-intermediate-media-actions", children: [
                  (r.kind === "image" || r.kind === "video") && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `preview-intermediate-media-${r.mediaId}`,
                      onClick: () => s(o, r.caption || r.displayName, r),
                      children: "放大预览"
                    }
                  ),
                  i && (r.kind === "image" || r.kind === "video" || r.kind === "audio") && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `add-intermediate-media-timeline-${r.mediaId}`,
                      onClick: () => void i(r),
                      children: "添加到时间轴"
                    }
                  )
                ] })
              ] })
            ]
          },
          r.mediaId
        );
      })
    }
  );
}
function ll(e, t) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, o]) => o > 1 ? `${r} ×${o}` : r).join("、"), t === void 0 ? "" : `耗时 ${t}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const dl = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Ns = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, ul = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function ml(e) {
  return aa[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function hl(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const Zl = c.memo(function({
  locale: t,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: f,
  permissionMode: v = "ask_before_generating",
  budgetGuard: h = eo,
  costLedger: m = [],
  vaultRecords: g = [],
  onRefreshProviderBalance: b,
  activeExecutionPlan: k = null,
  pendingNeedsMeCards: C = [],
  conflictSessions: N = [],
  autoApprovePolicy: I,
  conflictAuditLog: D = [],
  rolledBackAuditIds: V = [],
  initialCostLedgerOpen: q = !1,
  roomTitle: $ = null,
  roomMode: y = "local_builtin_studio",
  orcaGroupTitle: O,
  orcaConnected: L = !1,
  discoveredBots: te,
  defaultResponderBotId: H = "director-bot",
  roomMessages: S = [],
  harnessManifest: x,
  continueInOrcaNote: A = null,
  orcaDispatchFeedback: w,
  projectName: K = "未命名工程",
  environments: R = [],
  activeEnvironmentId: z = "local",
  onSelectEnvironment: M,
  installedEngines: P = [],
  loadingEngines: re = !1,
  engineModels: ne = [],
  loadingModels: Y = !1,
  selectedAgentId: le = null,
  selectedModelId: me = null,
  selectedEffort: Z = null,
  onSelectEngine: de,
  onSelectModel: Ie,
  onSelectEffort: Te,
  memberSessions: xe = [],
  activeSessionId: St = null,
  loadingSessions: sa = !1,
  onOpenSessionsPopover: dt,
  onSelectSession: ia,
  onCreateNewSession: qn,
  onRenameSession: ra,
  mentionOnlyMode: fn = !1,
  onToggleMentionOnlyMode: jn,
  onSteerNowMessage: On,
  onResolveRuntimeApproval: on,
  onRecoverFailedMessage: xt,
  onOpenRoleSoulEditor: Qe,
  queuedFollowUps: yt = [],
  nativeFollowUp: wt = !1,
  canRetryOrcaReply: Kt,
  onRetryOrcaReply: st,
  canUndoChatActions: Tn,
  onUndoChatActions: Ot,
  onAdoptChatActions: va,
  onConfirmChatMedia: qt,
  onConfirmAllChatMedia: oa,
  teamLiveStatus: Gt = [],
  initialTeamMenuOpen: Gn = !1,
  initialMoreMenuOpen: xa = !1,
  initialMembersPopoverOpen: Xt = !1,
  onSetDefaultResponderBotId: Jt,
  onOpenManageBotsDrawer: Bt,
  onOpenImportOrcaGroupWizard: Mt,
  onOpenCreateTeamTemplateWizard: et,
  onRetryOrcaDispatch: Ue,
  onPickAttachments: Pt,
  onDropAttachments: tt,
  onSendRoomMessage: Ge,
  onInterruptTurn: Ze,
  onQueueFollowUp: Yt,
  onRunFourBotDemo: Bn,
  onSendInstruction: kt,
  onAcceptPatch: we,
  onRetryPatch: _n,
  onRejectPatch: jt,
  onToggleComparePatch: Xn,
  onPromoteTakeProposal: pn,
  onChangePermissionMode: Lt,
  onUpdateBudgetCap: Ve,
  onSelectNeedsMeOption: Xe,
  onFreeformNeedsMeReply: ut,
  onToggleSplitCompareCandidate: mt,
  onToggleAutoApprovePolicy: zt,
  onRollbackConflictAudit: Rn,
  shotRoutingPreview: Ke = null,
  onOpenModelSettings: ge,
  virtualGroupRelayStatus: Oe = null,
  onStopTeamCollaboration: Me,
  defaultAestheticScopeTag: ya,
  onLoadContactSheetPreview: cn,
  onSubmitTasteCorrection: En,
  onDirectExportFromAesthetic: it,
  onLocalizedClipRedo: ln,
  hostAdapter: bn,
  onProviderNeedsMeCard: gn,
  onApproveUniversalProviderBudget: Ht,
  onRejectUniversalProviderBudget: Pn,
  onUpsertNeedsMeCard: Nt,
  onDismissNeedsMeCard: $n,
  disableProviderNeedsMeSubscription: Ln = !1,
  pendingNeedsMeDecisionIds: Tt,
  onResumeApprovedProviderTurn: Qt,
  nativeNeedMeSnapshots: je = [],
  nativeNeedMeErrors: vn,
  onResolveNativeNeedMe: xn,
  onAuthorizeIntermediateMedia: ka,
  onAddIntermediateMediaToTimeline: dn
}) {
  const ca = c.useRef(0);
  c.useEffect(() => {
    ca.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = ca.current);
  });
  const [Be, ft] = c.useState(""), [An, pt] = c.useState(Gn), [W, De] = c.useState(xa), [yn, Jn] = c.useState(
    Xt
  ), [en, un] = c.useState(q), [_e, kn] = c.useState(!1), [_t, nt] = c.useState(!1), [rt, Ct] = c.useState(!1), [tn, ke] = c.useState(!1), [u, _] = c.useState({}), [j, B] = c.useState([]), [ae, ce] = c.useState(null), [J, fe] = c.useState(!1), [G, he] = c.useState(!1), [Ae, qe] = c.useState(!1), [ht, ot] = c.useState(null), [Je, Ye] = c.useState(), [Pe, be] = c.useState(-1), [ie, ue] = c.useState([]), Re = c.useRef(), [Le, ze] = c.useState({}), [bt, Rt] = c.useState({}), [Fe, nn] = c.useState(null);
  c.useEffect(() => {
    if (!Fe) return;
    const d = (E) => {
      E.key === "Escape" && nn(null);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [Fe]);
  const [Dn, Et] = c.useState([]), [la, Nn] = c.useState(null), [Yn, Na] = c.useState({}), ct = c.useRef(/* @__PURE__ */ new Set()), [an, gt] = c.useState(() => /* @__PURE__ */ new Set()), $t = c.useRef(Nt);
  $t.current = Nt;
  const Wt = Ln ? void 0 : bn?.onProviderNeedsMeCard ?? gn;
  c.useEffect(() => {
    if (!Wt) return;
    const d = Wt((E) => {
      if ($t.current) {
        $t.current(E);
        return;
      }
      Et((X) => {
        const pe = X.findIndex((F) => F.decisionId === E.decisionId);
        return pe >= 0 ? X.map((F, oe) => oe === pe ? E : F) : [...X, E];
      });
    });
    return () => {
      d?.();
    };
  }, [Wt]);
  const sn = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const E of C)
      d.set(E.decisionId, E);
    for (const E of Dn)
      d.has(E.decisionId) || d.set(E.decisionId, E);
    return Array.from(d.values());
  }, [C, Dn]), zn = async (d, E, X) => {
    if (ct.current.has(d.decisionId))
      return;
    if (Nn(null), Xe) {
      ct.current.add(d.decisionId), gt(new Set(ct.current));
      try {
        await Xe(d, E, X);
      } finally {
        ct.current.delete(d.decisionId), gt(new Set(ct.current));
      }
      return;
    }
    if (!d.providerBudgetRequest) return;
    const pe = d.providerBudgetRequest;
    if (E.actionType === "cancel") {
      const F = bn?.rejectUniversalProviderBudget ?? Pn;
      ct.current.add(d.decisionId), gt(new Set(ct.current));
      try {
        F && await Promise.resolve(F({ decisionId: d.decisionId })).catch(
          () => {
          }
        );
      } finally {
        ct.current.delete(d.decisionId), gt(new Set(ct.current)), Et(
          (oe) => oe.filter((He) => He.decisionId !== d.decisionId)
        ), $n?.(d.decisionId);
      }
      return;
    }
    if (E.actionType === "approve_plan" || E.actionType === "raise_cap") {
      const F = bn?.approveUniversalProviderBudget ?? Ht;
      if (!F) {
        Nn(
          t === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const oe = E.payload?.maxBudgetCeilingUsd, He = typeof oe == "number" && Number.isFinite(oe) && oe > 0 ? oe : pe.recommendedCeilingUsd;
      ct.current.add(d.decisionId), gt(new Set(ct.current));
      try {
        const $e = await F({
          projectId: pe.projectId,
          providerId: pe.providerId,
          modelId: pe.modelId,
          inputSha256: pe.inputSha256,
          maxBudgetCeilingUsd: He,
          decisionId: d.decisionId
        });
        if (!$e.ok) {
          Nn($e.messageZh);
          return;
        }
        Et((lt) => lt.filter((vt) => vt.decisionId !== d.decisionId)), $n?.(d.decisionId), Qt?.({
          card: d,
          approvalToken: $e.approvalToken,
          maxBudgetCeilingUsd: $e.maxBudgetCeilingUsd
        }), Ge?.({
          content: `已批准 ${pe.modelId} 单次预算上限 $${$e.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${$e.approvalToken} 继续执行。`
        });
      } catch ($e) {
        Nn(
          $e instanceof Error ? $e.message : t === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        ct.current.delete(d.decisionId), gt(new Set(ct.current));
      }
    }
  }, Hn = c.useRef(null), da = c.useRef(null), Ca = c.useRef(null), Ia = c.useRef(null), ua = c.useRef(!0), Sa = c.useRef(0), Ut = c.useRef(null), Cn = c.useRef(null), wa = Xr(m);
  c.useEffect(() => {
    const d = Ia.current;
    d && ua.current && d.scrollTo({ top: d.scrollHeight, behavior: "smooth" });
  }, [S]), c.useEffect(() => {
    const d = Ia.current;
    if (!d || typeof ResizeObserver > "u") return;
    const E = new ResizeObserver(() => {
      ua.current && (d.scrollTop = d.scrollHeight);
    });
    return E.observe(d), () => E.disconnect();
  }, []);
  const Ma = te?.filter((d) => d.origin === "orca_real_bot") ?? [], Wn = y === "orca_linked_group" ? Ma.filter(oi) : [], In = Wn.length > 0 ? Wn : Jr(H), Pa = Je?.query ?? "", La = Wn.filter(({ displayName: d }) => d.toLowerCase().includes(Pa)), p = /* @__PURE__ */ new Set([...ie, ...[...S].reverse().flatMap((d) => d.senderType === "bot" ? [d.senderId] : d.mentions)]), U = [
    ...Yr.some((d) => d.includes(Pa)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(p).flatMap((d) => La.filter(({ botId: E }) => E === d))
  ], Q = La.filter(({ botId: d }) => !p.has(d)), ee = [...U, ...Q], Se = !!(Je && ee.length);
  c.useEffect(() => {
    if (Re.current === void 0 || !Ut.current) return;
    const d = Re.current;
    Re.current = void 0, Ut.current.focus(), Ut.current.setSelectionRange(d, d);
  }, [Be]);
  const ye = Wn.filter((d) => !d.paused).length, Ne = Wn.length > 0 ? "orca_linked_group" : "local_builtin_studio", Ee = Ne === "local_builtin_studio" && Ma.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Ma.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Mt, children: "导入已有团队" })
  ] }), It = In.find((d) => d.botId === H) ?? In[0] ?? null, At = x ?? Qr({
    roomMode: Ne,
    orcaConnected: L,
    linkedBotCount: ye
  }), Zt = [...S].reverse().find(
    (d) => d.turnTrace && (d.turnTrace.state === "working" || d.turnTrace.state === "thinking" || d.turnTrace.state === "queued")
  ), Fn = () => {
    pt(!1), De(!1), Jn(!1);
  }, at = () => {
    Ye(void 0), he(!1), qe(!1), un(!1), kn(!1), nt(!1), Ct(!1), ke(!1);
  }, qs = An || W || yn || Se || G || Ae || en || _e || _t || rt || tn;
  c.useEffect(() => {
    if (!qs) return;
    const d = (X) => {
      X.key === "Escape" && (Fn(), at());
    }, E = (X) => {
      const pe = X.target;
      if (pe instanceof Node) {
        if (!Hn.current?.contains(pe)) {
          Fn(), at();
          return;
        }
        da.current?.contains(pe) || Fn(), Ca.current?.contains(pe) || at();
      }
    };
    return document.addEventListener("keydown", d), document.addEventListener("mousedown", E), () => {
      document.removeEventListener("keydown", d), document.removeEventListener("mousedown", E);
    };
  }, [qs]);
  const Tr = (d) => {
    d && (d.style.height = "auto", d.style.height = `${Math.min(120, Math.max(40, d.scrollHeight))}px`);
  }, es = (d, E) => {
    const X = d.slice(0, E), pe = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(X), F = pe?.[1]?.toLowerCase();
    if (F === void 0 || F.includes(" ") && !Wn.some(({ displayName: $e }) => $e.toLowerCase().startsWith(F))) {
      Ye(void 0);
      return;
    }
    const oe = E - (pe?.[1]?.length ?? 0) - 1, He = d[oe - 1];
    if (He && /[._%+@-]/.test(He)) {
      Ye(void 0);
      return;
    }
    Je?.start === oe && Je.end === E && Je.query === F || (Ye({ start: oe, end: E, query: F }), be(-1), qe(!1), un(!1));
  }, _r = (d, E) => {
    ft(d), d.startsWith("/") ? (he(!0), Ye(void 0), qe(!1), un(!1)) : (he(!1), es(d, E));
  }, ts = async (d) => {
    ce(null);
    try {
      const E = await d();
      B((X) => [...new Map(
        [...X, ...E].map((pe) => [pe.filePath, pe])
      ).values()].slice(0, 16));
    } catch (E) {
      ce(E instanceof Error ? E.message : String(E));
    }
  }, Gs = (d) => ts(
    async () => d.map((E) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: no(E.name),
      filePath: E.name,
      displayName: E.name,
      ...E.type ? { mimeType: E.type } : {},
      sizeBytes: E.size
    }))
  ), Rr = (d) => {
    d.preventDefault(), fe(!1);
    const E = Array.from(d.dataTransfer.files);
    E.length && (tt ? ts(() => tt(E)) : Gs(E));
  }, za = (d = "idle") => {
    const E = Be.trim();
    if (!(!E && j.length === 0)) {
      if (d === "steer_now" && On) {
        On({
          content: E,
          ...j.length > 0 ? { attachments: j } : {},
          ...ht ? { selectedSkillId: ht } : {}
        }), ft(""), B([]), ot(null), at(), Ut.current && (Ut.current.style.height = "auto");
        return;
      }
      if (d === "queue" && !wt && Yt) {
        Yt(E), ft(""), ot(null), Ut.current && (Ut.current.style.height = "auto");
        return;
      }
      Ge ? Ge({
        content: E,
        ...j.length > 0 ? { attachments: j } : {},
        ...ht ? { selectedSkillId: ht } : {}
      }) : kt(E), ft(""), B([]), ot(null), at(), Ut.current && (Ut.current.style.height = "auto");
    }
  }, Er = (d) => {
    d.preventDefault(), za(Zt ? "queue" : "idle");
  }, $r = (d) => {
    if (!d.nativeEvent.isComposing) {
      if (Se) {
        if (d.key === "Escape") {
          d.preventDefault(), Ye(void 0);
          return;
        }
        if (d.key === "ArrowDown" || d.key === "ArrowUp") {
          d.preventDefault();
          const E = ee.length, X = Pe < 0 ? d.key === "ArrowDown" ? 0 : E - 1 : (Pe + (d.key === "ArrowDown" ? 1 : -1) + E) % E;
          be(X), document.getElementById(`mention-option-${ee[X]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (d.key === "Enter" && !d.shiftKey || d.key === "Tab") {
          d.preventDefault();
          const E = ee[Math.max(Pe, 0)];
          E && Xs(E);
          return;
        }
      }
      d.key === "Enter" && !d.shiftKey && !d.nativeEvent.isComposing && (d.preventDefault(), za(Zt ? "queue" : "idle"));
    }
  }, Xs = (d) => {
    if (!Je) return;
    const E = `@${d.displayName} `, X = Be.slice(Je.end).replace(/^ +/, "");
    Re.current = Je.start + E.length, ft(Be.slice(0, Je.start) + E + X), d.botId !== "everyone" && ue((pe) => [d.botId, ...pe.filter((F) => F !== d.botId)]), Ye(void 0);
  }, Ar = (d) => {
    ze((E) => ({
      ...E,
      [d]: !E[d]
    }));
  }, Un = It ? It.displayName : "分镜导演", ns = P.find((d) => d.agentId === le) ?? P.find((d) => d.isDefault) ?? P[0] ?? null, Qn = ne.find((d) => d.modelId === me) ?? ne.find((d) => d.isDefault) ?? ne[0] ?? null, Dr = R.find((d) => d.id === z) ?? R[0] ?? { label: "本机" }, Ha = xe.find((d) => d.sessionId === St) ?? null, Wa = L && P.length > 0, Js = Wa ? [
    ns?.displayName ?? ns?.agentId,
    Qn?.label ?? Qn?.modelId,
    Qn && Qn.effortsKnown !== !1 && Qn.efforts.length > 0 ? Z ?? Qn.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Ys = new Map(Gt.map((d) => [d.botId, d])), Fr = Gt.filter(({ state: d }) => d === "working").length, ja = At.mcpServers[0], as = $?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ta = Ne === "orca_linked_group" ? `${ye} 位真实 Bot 已连接 · ${Fr} 位工作中 · 默认负责人：${Un}` : `本地协作模式 · 默认负责人：${Un}（连接 Orca 后可切换真实团队）`, Or = new Set(V), _a = [...D].reverse().find((d) => !Or.has(d.auditId)), Br = i.length > 0 || r.length > 0, Qs = S.length > 0 || sn.length > 0 || !!(Ke && Ke.length > 0) || !!(_a && Rn), Ua = h.projectCostCapUsd <= 0 || h.runCostCapUsd <= 0, Ra = Ua ? t === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${wa.toFixed(2)}/$${hl(
    h.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ n.jsxs(
    "aside",
    {
      ref: Hn,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Ne,
      children: [
        /* @__PURE__ */ n.jsxs(
          "header",
          {
            ref: da,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ye > 0 && L ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ye > 0 && L ? "green" : "muted",
                    title: O ? `${O} · ${Ta}` : Ta,
                    "aria-label": O ? `${O} · ${Ta}` : Ta
                  }
                ),
                /* @__PURE__ */ n.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": O ? !0 : void 0, title: O ?? as, children: O ? `Orca Group · ${O}` : as }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": yn,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Un}）`,
                    onClick: () => {
                      const d = !yn;
                      Fn(), Jn(d);
                    },
                    children: [
                      Ne === "local_builtin_studio" ? "内置预览 · " : "",
                      In.length,
                      " 人"
                    ]
                  }
                ),
                sn.length > 0 && /* @__PURE__ */ n.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      sn.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${An ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": An,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !An;
                      Fn(), pt(d);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${W ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": W,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !W;
                      Fn(), De(d);
                    },
                    children: "···"
                  }
                )
              ] }),
              yn && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-members-popover",
                  "data-testid": "room-member-bar",
                  role: "list",
                  "aria-label": "协作成员列表",
                  children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-header-popover-head", children: [
                      /* @__PURE__ */ n.jsxs("span", { children: [
                        "协作成员（默认：★ ",
                        Un,
                        "）"
                      ] }),
                      /* @__PURE__ */ n.jsx("span", { className: "ovs-header-popover-sub", children: Ne === "orca_linked_group" ? `${ye} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    In.map((d) => {
                      const E = d.botId === It?.botId, X = L && d.origin === "orca_real_bot" && oi(d) && !d.paused, pe = Ys.get(d.botId), F = pe?.state === "waiting" ? "dot-warn" : pe?.state === "offline" ? "dot-muted" : X ? "dot-ok" : d.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${E ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${d.botId}`,
                          "data-origin": d.origin,
                          "data-link-state": d.linkState,
                          "data-default-lead": String(E),
                          "data-online-dot": X ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${F}`,
                                  "data-testid": `member-dot-${d.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-member-name", title: d.displayName, children: d.displayName }),
                              d.origin === "orca_real_bot" && /* @__PURE__ */ n.jsxs("small", { className: "ovs-member-popover-status-chip", children: [
                                d.isRemoteHost ? `远端${d.hostLabel ? ` · ${d.hostLabel}` : ""}` : "本机",
                                " · ",
                                d.paused ? "暂停" : pe ? Ns[pe.state] : X ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${E ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${d.botId}`,
                                title: E ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${d.displayName}）`,
                                "aria-label": `设 ${d.displayName} 为默认负责人`,
                                "aria-pressed": E,
                                onClick: () => {
                                  Jt?.(d.botId), Jn(!1);
                                },
                                children: E ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        d.botId
                      );
                    })
                  ]
                }
              ),
              An && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-header-menu",
                  "data-testid": "room-team-menu-popover",
                  role: "menu",
                  children: [
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-import-orca-group-btn",
                        onClick: () => {
                          pt(!1), Mt?.();
                        },
                        children: "导入已有团队"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-create-team-template-btn",
                        onClick: () => {
                          pt(!1), et?.();
                        },
                        children: "从模板创建团队"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-manage-studio-bots-btn",
                        onClick: () => {
                          pt(!1), Bt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Qe && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          pt(!1), Qe(It?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    ja && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ja.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { children: ja.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              W && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-header-menu",
                  "data-testid": "room-more-menu-popover",
                  role: "menu",
                  children: [
                    /* @__PURE__ */ n.jsx("div", { className: "ovs-header-menu-section-label", children: "示例场景体验" }),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-4bot-demo",
                        disabled: s,
                        onClick: () => {
                          De(!1), Bn("brand-15s-flagship");
                        },
                        children: "示例：品牌宣传片"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-tech-unboxing",
                        disabled: s,
                        onClick: () => {
                          De(!1), Bn("tech-unboxing-15s");
                        },
                        children: "科技新品开箱快剪 15s"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-mood-color",
                        disabled: s,
                        onClick: () => {
                          De(!1), Bn("mood-color-demo");
                        },
                        children: "情绪氛围短片调色演示"
                      }
                    ),
                    /* @__PURE__ */ n.jsx("div", { className: "ovs-header-menu-divider" }),
                    /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-cost-ledger-btn",
                        onClick: () => {
                          De(!1), at(), un((d) => !d);
                        },
                        children: [
                          "费用账本（",
                          Ra,
                          "）"
                        ]
                      }
                    ),
                    ge && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          De(!1), ge();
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
        Gt.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: In.map(({ botId: d, displayName: E }) => {
          const X = Ys.get(d), pe = X ? `${E} · ${Ns[X.state]}` : "";
          return X && /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ovs-team-live-item",
              "data-state": X.state,
              "data-active-chat-id": X.activeChatId,
              title: `${pe}${X.activeSummary ? ` — ${X.activeSummary}` : ""}`,
              children: [
                /* @__PURE__ */ n.jsxs("div", { className: "ovs-team-live-head", title: pe, children: [
                  /* @__PURE__ */ n.jsx("strong", { className: "ovs-team-live-label", children: E }),
                  " ",
                  /* @__PURE__ */ n.jsx("span", { className: "ovs-team-live-status", children: `· ${Ns[X.state]}` })
                ] }),
                X.activeSummary && /* @__PURE__ */ n.jsx("small", { className: "ovs-team-live-summary", children: X.activeSummary })
              ]
            },
            d
          );
        }) }),
        Ee,
        Oe && !Oe.cancelled && (Oe.activeRelays.length > 0 || Oe.queuedTargets.length > 0) && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ n.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                t === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, Oe.hopCount)}/${Oe.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, Oe.hopCount)}/${Oe.maxHops})`,
                Oe.queuedTargets.length > 0 && (t === "zh-CN" ? ` · 排队 ${Oe.queuedTargets.length} 项` : ` · ${Oe.queuedTargets.length} queued`)
              ] }),
              Me && /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Me,
                  children: t === "zh-CN" ? "一键停止团队协作" : "Stop team collaboration"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: Ia,
            onScroll: ({ currentTarget: d }) => {
              d.scrollHeight - d.scrollTop - d.clientHeight <= 64 ? ua.current = !0 : d.scrollTop < Sa.current && (ua.current = !1), Sa.current = d.scrollTop;
            },
            onClick: Fn,
            children: [
              O && /* @__PURE__ */ n.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${O}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${O}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              A && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: A
                }
              ),
              a && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: a
                }
              ),
              f && !sn.some(
                (d) => !!d.providerBudgetRequest
              ) && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: f
                }
              ),
              !Qs && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ n.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ n.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Ee,
                /* @__PURE__ */ n.jsx("div", { className: "ovs-chat-empty-chips", children: dl.map((d) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ge ? Ge({ content: d }) : kt(d);
                    },
                    children: d
                  },
                  d
                )) })
              ] }),
              (() => {
                const d = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Map();
                for (const F of S)
                  F.senderType === "bot" && E.set(F.senderId, F.messageId);
                const X = /* @__PURE__ */ new Map();
                for (const F of S) {
                  const oe = F.turnTrace, He = oe?.activitySteps?.length ? oe.activitySteps : oe ? Li(oe) : [], $e = /* @__PURE__ */ new Map();
                  for (const lt of He)
                    if (lt.kind === "need_me" && lt.needMeSnapshot) {
                      const vt = ma(lt.needMeSnapshot);
                      $e.set(vt, lt.needMeSnapshot), d.add(vt);
                    }
                  for (const lt of oe?.needMeSnapshots ?? []) {
                    const vt = ma(lt);
                    $e.set(vt, lt), d.add(vt);
                  }
                  if (F.senderType === "bot" && E.get(F.senderId) === F.messageId) {
                    for (const lt of je)
                      if (lt.botId && lt.botId === F.senderId) {
                        const vt = ma(lt);
                        !d.has(vt) && !$e.has(vt) && ($e.set(vt, lt), d.add(vt));
                      }
                  }
                  $e.size > 0 && X.set(F.messageId, [...$e.values()]);
                }
                const pe = [];
                for (const F of je) {
                  const oe = ma(F);
                  d.has(oe) || (d.add(oe), pe.push(F));
                }
                return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  S.map((F) => {
                    const oe = F.turnTrace, He = oe?.actionExecution, $e = w?.[F.messageId], lt = !!Le[F.messageId], vt = !!bt[F.messageId], Sn = oe?.state === "working", mn = oe?.activitySteps?.length ? oe.activitySteps : oe ? Li(oe) : [], ei = [...mn].reverse().find((se) => se.kind === "tool" && se.state === "running"), ti = [...mn].reverse().find((se) => se.kind === "assistant_note"), ss = Sn && oe.agentStatusDetail === "waiting_approval", Pr = Sn ? void 0 : Cr(oe?.startedAtMs, oe?.completedAtMs), Lr = ss ? "等待确认中" : ei ? `正在执行：${ei.label}` : "思考中", ni = !Sn || F.content !== ti?.label && F.content !== ti?.detail && !(oe.orcaChatId && mn.length && F.content.startsWith("已发送给「")), Za = mn.filter(
                      (se) => se.kind === "assistant_note" && (Sn || !ni || se.label.trim() !== F.content.trim())
                    ), zr = !Sn && Za.length > 0 && (Za.length > 1 || Za.some(
                      (se) => se.state === "info" || !!se.timestampIso || !!se.mediaItems?.length || /[#*\n`![|]/.test(se.label)
                    )), Ea = mn.filter((se) => se.kind === "thinking"), Hr = ol(oe, mn), ai = X.get(F.messageId) ?? [];
                    return /* @__PURE__ */ n.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${F.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${F.messageId}`,
                        children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ n.jsx("strong", { children: F.senderName }),
                            oe && /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${oe.state}`,
                                "data-testid": `turn-state-pill-${F.messageId}`,
                                children: ul[oe.state]
                              }
                            )
                          ] }),
                          Sn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${F.messageId}`, title: oe.thinkingSummary, children: [
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Lr,
                              mn.length > 0 && ` · ${mn.length} 步`,
                              oe?.startedAtMs !== void 0 && /* @__PURE__ */ n.jsx(sl, { startedAtMs: oe.startedAtMs })
                            ] }),
                            Ze && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${F.messageId}`,
                                onClick: () => Ze(F.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          mn.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !Sn && /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${F.messageId}`,
                                "aria-expanded": lt,
                                onClick: () => Ar(F.messageId),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: lt ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsx("span", { children: ll(mn, Pr) })
                                ]
                              }
                            ),
                            (Sn || lt) && /* @__PURE__ */ n.jsx(rl, { messageId: F.messageId, steps: mn, live: Sn })
                          ] }),
                          zr && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${F.messageId}`,
                              children: Za.map((se, We) => /* @__PURE__ */ n.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${F.messageId}-${We}`,
                                  children: /* @__PURE__ */ n.jsx(
                                    Os,
                                    {
                                      text: se.label,
                                      onImageClick: (Dt, wn) => nn({ src: Dt, alt: wn })
                                    }
                                  )
                                },
                                se.stepId
                              ))
                            }
                          ),
                          ai.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${F.messageId}`,
                              children: ai.map((se) => {
                                const We = ma(se);
                                return /* @__PURE__ */ n.jsx(
                                  Fi,
                                  {
                                    locale: t,
                                    snapshot: se,
                                    errorMessage: vn?.[We] ?? null,
                                    onResolve: xn
                                  },
                                  We
                                );
                              })
                            }
                          ),
                          ni && (F.senderType === "bot" && (oe?.state === "done" || !oe) ? mo(F.content).map((se, We) => {
                            if (se.kind === "treatment") {
                              const Dt = (wn) => {
                                Ge ? Ge({ content: wn }) : kt(wn);
                              };
                              return /* @__PURE__ */ n.jsx(
                                el,
                                {
                                  data: se.data,
                                  onStartShoot: (wn) => Dt(`按视觉方案「${wn.title}」立即按此开拍执行`),
                                  onSwitchLook: (wn) => Dt(`保留「${wn.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${F.messageId}_t_${We}`
                              );
                            }
                            return se.kind === "aesthetic-report" ? /* @__PURE__ */ n.jsx(
                              Qc,
                              {
                                data: se.data,
                                defaultScopeTag: ya,
                                onLoadContactSheetPreview: cn,
                                onSubmitTasteCorrection: En,
                                onDirectExport: it,
                                onLocalizedClipRedo: ln
                              },
                              `${F.messageId}_r_${We}`
                            ) : /* @__PURE__ */ n.jsx(
                              Os,
                              {
                                text: se.text,
                                onImageClick: (Dt, wn) => nn({ src: Dt, alt: wn })
                              },
                              `${F.messageId}_m_${We}`
                            );
                          }) : /* @__PURE__ */ n.jsx("p", { className: "ovs-room-bubble-content", children: F.content })),
                          /* @__PURE__ */ n.jsx(
                            cl,
                            {
                              messageId: F.messageId,
                              items: Hr,
                              onOpenLightbox: (se, We, Dt) => nn({ src: se, alt: We, media: Dt }),
                              onAuthorizeMedia: ka,
                              onAddToTimeline: dn
                            }
                          ),
                          He && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ n.jsx("span", { children: He.summaryZh }),
                            He.status === "applied" && Tn?.(He.batchKey) && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Ot?.(F.messageId), children: "撤销" }),
                            He.pendingActions?.some((se) => se.type !== "propose_ai_generation") && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => va?.(F.messageId), children: "采纳到时间轴" }),
                            He.skippedCount > 0 && /* @__PURE__ */ n.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              He.skippedCount,
                              " 项：",
                              He.warnings?.at(-1)
                            ] }),
                            He.pendingMediaAuthorizations && He.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ n.jsxs("label", { children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!Yn[F.messageId],
                                    onChange: (se) => {
                                      const We = se.currentTarget.checked;
                                      Na((Dt) => ({ ...Dt, [F.messageId]: We }));
                                    }
                                  }
                                ),
                                " ",
                                "同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ n.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "confirm-all-pending-media-btn",
                                  disabled: !oa,
                                  onClick: () => oa?.(F.messageId, !!Yn[F.messageId]),
                                  children: `全部上轨（共 ${He.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            He.pendingMediaAuthorizations?.map((se) => /* @__PURE__ */ n.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (We) => {
                                  We.preventDefault(), qt?.(F.messageId, se.requestId, new FormData(We.currentTarget).has("directory"));
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: se.title ?? se.fileName }),
                                  /* @__PURE__ */ n.jsx("small", { title: se.filePath, children: se.filePath }),
                                  /* @__PURE__ */ n.jsxs("small", { children: [
                                    { video: "视频", audio: "音频", image: "图片" }[se.mediaKind],
                                    " · ",
                                    se.sizeBytes.toLocaleString(),
                                    " B · ",
                                    se.targetTrack ?? (se.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                    " · ",
                                    se.startFrame !== void 0 ? `${se.startFrame} 帧` : se.startSec !== void 0 ? `${se.startSec} 秒` : "轨道末尾"
                                  ] }),
                                  /* @__PURE__ */ n.jsxs("label", { children: [
                                    /* @__PURE__ */ n.jsx("input", { type: "checkbox", name: "directory" }),
                                    " 同时授权所在输出目录"
                                  ] }),
                                  /* @__PURE__ */ n.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !qt, children: "确认授权并导入时间轴" })
                                ]
                              },
                              se.requestId
                            )),
                            He.pendingActions?.map((se, We) => se.type === "propose_ai_generation" && /* @__PURE__ */ n.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              se.prompt
                            ] }, We))
                          ] }),
                          F.senderType === "system" && F.content === to && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: Mt,
                              children: "导入已有团队"
                            }
                          ),
                          (F.orcaChatId ?? oe?.orcaChatId) && (ss || oe?.state === "blocked" && Kt?.(F.messageId)) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            ss && /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ n.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${F.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: u[F.messageId] ?? "",
                                    onChange: (se) => {
                                      const We = se.target.value;
                                      _((Dt) => ({ ...Dt, [F.messageId]: We }));
                                    }
                                  }
                                ),
                                /* @__PURE__ */ n.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    className: "btn btn-primary btn-compact",
                                    "data-testid": "inline-approval-reply-submit",
                                    onClick: () => {
                                      const se = F.orcaChatId ?? oe?.orcaChatId ?? "", We = (u[F.messageId] ?? "").trim() || "同意继续";
                                      on && se ? on({
                                        kind: "chat_waiting_reply",
                                        environmentId: oe?.orcaChatEnvironment ?? z,
                                        sessionId: se,
                                        replyText: We
                                      }) : Ge && Ge({ content: We }), _((Dt) => ({ ...Dt, [F.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            oe?.state === "blocked" && Kt?.(F.messageId) && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => st?.(F.messageId),
                                children: "重试获取回复"
                              }
                            )
                          ] }),
                          $e && /* @__PURE__ */ n.jsxs("div", { role: "error" in $e ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                            "error" in $e ? `未能投递至执行引擎：${$e.error}` : `已投递 · 回执：${$e.messageId}`,
                            "error" in $e && /* @__PURE__ */ n.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                              /* @__PURE__ */ n.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "recovery-retry-btn",
                                  onClick: () => {
                                    xt ? xt(F, { kind: "retry", labelZh: "一键重试投递" }) : Ue?.(F);
                                  },
                                  children: "一键重试投递"
                                }
                              ),
                              /* @__PURE__ */ n.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-secondary btn-compact",
                                  "data-testid": "recovery-cold-launch-btn",
                                  onClick: () => {
                                    xt ? xt(F, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Ue?.(F);
                                  },
                                  children: "自动重启新会话并重发"
                                }
                              ),
                              /* @__PURE__ */ n.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-secondary btn-compact",
                                  "data-testid": "recovery-fallback-model-btn",
                                  onClick: () => {
                                    xt ? xt(F, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (at(), Ct(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          F.attachments && F.attachments.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-bubble-attachments", children: F.attachments.map((se) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            se.displayName
                          ] }, se.attachmentId)) }),
                          (oe?.thinkingSummary || Ea.length > 0) && !Sn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${F.messageId}`,
                                "aria-expanded": vt,
                                onClick: () => Rt((se) => ({
                                  ...se,
                                  [F.messageId]: !se[F.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: vt ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${F.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        Ea.length > 0 ? `（${Ea.length} 段）` : ""
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            vt && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "ovs-thinking-detail-list",
                                "data-testid": `turn-thinking-drawer-${F.messageId}`,
                                children: Ea.length > 0 ? Ea.map((se) => /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: ba(se.label) ?? se.label }, se.stepId)) : /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: ba(oe?.thinkingSummary) ?? oe?.thinkingSummary })
                              }
                            )
                          ] }),
                          oe?.artifactLinks && oe.artifactLinks.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${F.messageId}`,
                              children: oe.artifactLinks.map((se) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-artifact-pill", children: [
                                se.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                se.labelZh
                              ] }, se.artifactId))
                            }
                          ),
                          oe && !oe.orcaChatId && (oe.state === "working" || oe.state === "thinking" || oe.state === "queued") && /* @__PURE__ */ n.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${F.messageId}`,
                              onClick: () => Ze?.(F.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      F.messageId
                    );
                  }),
                  pe.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: pe.map((F) => {
                    const oe = ma(F);
                    return /* @__PURE__ */ n.jsx(
                      Fi,
                      {
                        locale: t,
                        snapshot: F,
                        errorMessage: vn?.[oe] ?? null,
                        onResolve: xn
                      },
                      oe
                    );
                  }) })
                ] });
              })(),
              Ke && Ke.length > 0 && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Ke.reduce((d, E) => d + E.estimatedCostUsd, 0).toFixed(2),
                        Ke.some((d) => d.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsx("ul", { className: "ovs-shot-routing-list", children: Ke.map((d, E) => {
                      const X = d.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ n.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${E + 1}`,
                          "data-channel": d.chosenChannel,
                          children: [
                            /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              E + 1,
                              " 镜 ·",
                              " ",
                              d.shotSemanticClass === "title_typography" ? "标题字卡" : d.shotSemanticClass === "infographic_motion" ? "数据动效" : d.shotSemanticClass === "brand_endcard" ? "品牌落版" : d.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: X ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: X ? "本地动效 / AE · $0.00" : `${d.selectedModelIds.map((pe) => Xa(pe)).join(" + ")} · $${d.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        d.shotId
                      );
                    }) })
                  ]
                }
              ),
              sn.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: sn.map((d) => {
                const E = d.conflictId ? N.find(
                  (pe) => pe.conflictId === d.conflictId
                ) ?? null : null, X = (d.planId && k?.planId === d.planId, k);
                return /* @__PURE__ */ n.jsx(
                  Gc,
                  {
                    locale: t,
                    card: d,
                    activePlan: X,
                    conflictSession: E,
                    autoApprovePolicy: I,
                    conflictAuditLog: D,
                    rolledBackAuditIds: V,
                    activeCompareCandidateId: l,
                    errorMessage: d.providerBudgetRequest ? la ?? f : null,
                    actionPending: !!(Tt?.has(d.decisionId) || an.has(d.decisionId)),
                    onSelectOption: (pe, F, oe) => zn(pe, F, oe),
                    onFreeformReply: (pe, F) => ut?.(pe, F),
                    onToggleSplitComparePatch: mt,
                    onToggleAutoApprovePolicy: zt,
                    onRollbackConflictAudit: Rn
                  },
                  d.decisionId
                );
              }) }),
              _a && Rn && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      _a.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      _a.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Rn(_a.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Qs && Br && /* @__PURE__ */ n.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ n.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ n.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ n.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((d) => {
                    const E = ml(d.authorBotId), X = o === d.patchId;
                    return /* @__PURE__ */ n.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${d.patchId}`,
                        style: { borderLeftColor: E.colorHex },
                        children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${E.colorHex}26`,
                                  color: E.colorHex,
                                  borderColor: `${E.colorHex}66`
                                },
                                children: E.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ n.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ n.jsx("p", { className: "aio-proposal-summary", children: d.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${d.patchId}`,
                                onClick: () => we(d.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${X ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${d.patchId}`,
                                onClick: () => Xn(d.patchId),
                                children: X ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${d.patchId}`,
                                onClick: () => _n(d.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${d.patchId}`,
                                onClick: () => jt(d.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      d.patchId
                    );
                  }),
                  r.slice(0, 3).map((d) => /* @__PURE__ */ n.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${d.takeId}`,
                      style: {
                        borderLeftColor: aa["director-bot"].colorHex
                      },
                      children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-card-head", children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: "aio-bot-tag",
                              style: {
                                background: "rgba(79, 70, 229, 0.16)",
                                color: "#a5b4fc",
                                borderColor: "rgba(79, 70, 229, 0.45)"
                              },
                              children: aa["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ n.jsx("p", { className: "aio-proposal-summary", children: d.label }),
                        /* @__PURE__ */ n.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${d.takeId}`,
                            onClick: () => pn(d.clipId, d.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    d.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs(
          "form",
          {
            ref: Ca,
            className: `ovs-composer-dock${J ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Er,
            onDragOver: (d) => {
              d.dataTransfer.types.includes("Files") && (d.preventDefault(), fe(!0));
            },
            onDragLeave: (d) => {
              (!(d.relatedTarget instanceof Node) || !d.currentTarget.contains(d.relatedTarget)) && fe(!1);
            },
            onDrop: Rr,
            children: [
              /* @__PURE__ */ n.jsx(
                ho,
                {
                  open: en,
                  locale: t,
                  permissionMode: v,
                  budgetGuard: h,
                  projectSpentUsd: wa,
                  costLedger: m,
                  vaultRecords: g,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: Lt,
                  onUpdateBudgetCap: Ve,
                  onOpenModelSettings: ge
                }
              ),
              /* @__PURE__ */ n.jsx(
                fo,
                {
                  open: _e,
                  locale: t,
                  onPickAttachment: () => {
                    at(), Pt ? ts(Pt) : Cn.current?.click();
                  },
                  onTriggerMention: () => {
                    const d = Ut.current;
                    if (at(), !d) return;
                    d.focus();
                    const { selectionStart: E, selectionEnd: X } = d, pe = Be.slice(0, E), F = pe + (pe && !/[\s\p{P}]$/u.test(pe) ? " @" : "@"), oe = F + Be.slice(X);
                    Re.current = F.length, ft(oe), es(oe, F.length);
                  },
                  onTriggerSlash: () => {
                    at(), he(!0);
                  },
                  onTriggerSkills: () => {
                    at(), qe(!0);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                po,
                {
                  open: _t,
                  locale: t,
                  members: In,
                  defaultResponderBotId: It?.botId ?? null,
                  mentionOnly: fn,
                  onSelectResponder: (d) => {
                    jn?.(!1), Jt?.(d), nt(!1);
                  },
                  onSelectMentionOnly: () => {
                    jn?.(!0), nt(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                bo,
                {
                  open: rt,
                  locale: t,
                  orcaConnected: L,
                  loadingEngines: re,
                  loadingModels: Y,
                  engines: P,
                  models: ne,
                  selectedAgentId: ns?.agentId ?? null,
                  selectedModelId: Qn?.modelId ?? null,
                  selectedEffort: Z,
                  hasActiveSession: !!(St || S.some((d) => d.orcaChatId || d.turnTrace?.orcaChatId)),
                  onSelectEngine: (d) => de?.(d),
                  onSelectModel: (d, E) => {
                    Ie?.(d, E), Ct(!1);
                  },
                  onSelectEffort: (d) => {
                    Te?.(d), Ct(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                go,
                {
                  open: tn,
                  locale: t,
                  memberName: Un,
                  environments: R,
                  activeEnvironmentId: z,
                  sessions: xe,
                  activeSessionId: St,
                  loading: sa,
                  onClose: () => ke(!1),
                  onSelectEnvironment: M,
                  onSelectSession: (d) => {
                    ia?.(d), ke(!1);
                  },
                  onCreateNewSession: () => {
                    qn?.(), ke(!1);
                  },
                  onRenameSession: (d, E) => ra?.(d, E)
                }
              ),
              !Pt && /* @__PURE__ */ n.jsx(
                "input",
                {
                  ref: Cn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (d) => {
                    Gs(Array.from(d.currentTarget.files ?? [])), d.currentTarget.value = "";
                  }
                }
              ),
              ae && /* @__PURE__ */ n.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                ae
              ] }),
              Se && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", U], ["BOTS", Q]].map(([d, E]) => E.length > 0 && /* @__PURE__ */ n.jsxs("div", { role: "group", "aria-label": d, children: [
                    /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: d }),
                    E.map((X, pe) => /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${X.botId}`,
                        "data-testid": `mention-option-${X.botId}`,
                        "aria-selected": ee[Math.max(Pe, 0)]?.botId === X.botId,
                        onMouseDown: (F) => F.preventDefault(),
                        onClick: () => Xs(X),
                        children: [
                          /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${pe % 3}`, children: X.botId === "everyone" ? "👥" : X.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ n.jsx("span", { children: X.displayName }),
                          X.paused && /* @__PURE__ */ n.jsx("small", { children: "已暂停" })
                        ]
                      },
                      X.botId
                    ))
                  ] }, d))
                }
              ),
              G && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: At.slashCommands.map((d) => /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${d.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${d.command.slice(1)}`,
                      disabled: !d.available,
                      onClick: () => {
                        ft(`${d.command} `), he(!1);
                      },
                      children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ n.jsx("strong", { children: d.command }),
                          /* @__PURE__ */ n.jsx("span", { children: d.labelZh })
                        ] }),
                        /* @__PURE__ */ n.jsx("span", { className: "ovs-menu-item-desc", children: d.available ? d.descriptionZh : d.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    d.command
                  ))
                }
              ),
              Ae && (() => {
                const d = At.installedSkills.filter(
                  (X) => X.category !== "director" && !ci(X.skillId)
                ), E = At.installedSkills.filter(
                  (X) => X.category === "director" || ci(X.skillId)
                );
                return /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                    "data-testid": "skills-picker-popover",
                    role: "listbox",
                    "aria-label": "快捷技能列表",
                    children: [
                      d.length > 0 && /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "快捷指令",
                          "data-testid": "skills-group-quick",
                          children: [
                            /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: "快捷指令" }),
                            d.map((X) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${X.skillId}`,
                                onClick: () => {
                                  ft(X.triggerPromptZh), ot(null), qe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: X.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: X.descriptionZh })
                                ]
                              },
                              X.skillId
                            ))
                          ]
                        }
                      ),
                      E.length > 0 && /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            E.map((X) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${X.skillId}`,
                                onClick: () => {
                                  ft(X.triggerPromptZh), ot(X.skillId), qe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: X.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: X.descriptionZh })
                                ]
                              },
                              X.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-card", children: [
                ht && (() => {
                  const d = At.installedSkills.find(
                    (E) => E.skillId === ht
                  );
                  return /* @__PURE__ */ n.jsx(
                    "div",
                    {
                      className: "ovs-attachment-chip-row",
                      "data-testid": "composer-active-skill-row",
                      children: /* @__PURE__ */ n.jsxs(
                        "span",
                        {
                          className: "ovs-attachment-chip ovs-active-skill-pill",
                          "data-testid": "composer-active-skill-pill",
                          children: [
                            /* @__PURE__ */ n.jsxs("span", { children: [
                              "✦ ",
                              d?.labelZh ?? ht
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => ot(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                j.length > 0 && /* @__PURE__ */ n.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: j.map((d) => /* @__PURE__ */ n.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${d.attachmentId}`,
                        children: [
                          /* @__PURE__ */ n.jsxs("span", { children: [
                            d.kind === "image" ? "🖼️" : d.kind === "video" ? "🎞️" : d.kind === "audio" ? "🎵" : "📄",
                            " ",
                            d.displayName
                          ] }),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${d.displayName}`,
                              onClick: () => B(
                                (E) => E.filter(
                                  (X) => X.attachmentId !== d.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      d.attachmentId
                    ))
                  }
                ),
                yt.length > 0 && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      yt.length,
                      "）：",
                      yt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "textarea",
                  {
                    ref: Ut,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Un}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Be,
                    "aria-autocomplete": "list",
                    "aria-controls": Se ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Se && Pe >= 0 ? `mention-option-${ee[Pe]?.botId}` : void 0,
                    onChange: (d) => {
                      _r(d.target.value, d.target.selectionStart), Tr(d.target);
                    },
                    onSelect: (d) => {
                      const E = d.currentTarget;
                      E.selectionStart === E.selectionEnd && !E.value.startsWith("/") ? es(E.value, E.selectionStart) : Ye(void 0);
                    },
                    onKeyDown: $r
                  }
                ),
                /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ovs-composer-toolbar",
                    "data-testid": "harness-composer-toolbar",
                    children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-toolbar-left", children: [
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${_e ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": _e,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const d = !_e;
                              at(), kn(d);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${_t ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": _t,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const d = !_t;
                              at(), nt(d);
                            },
                            children: t === "zh-CN" ? `回复：${fn ? "仅 @" : Un} ▾` : `Replies: ${fn ? "Mentions" : Un} ▾`
                          }
                        ),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Ua ? "ovs-composer-budget-local" : ""} ${en ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "data-local-only": Ua ? "true" : "false",
                            "aria-label": t === "zh-CN" ? `执行护栏与预算：${Ra}` : `Guardrail & budget: ${Ra}`,
                            "aria-expanded": en,
                            title: Ua ? t === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${h.runCostCapUsd.toFixed(2)} · 工程 ${Ra}）`,
                            onClick: () => {
                              const d = !en;
                              at(), un(d);
                            },
                            children: [
                              "🛡 ",
                              Ra
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${rt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Wa,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": rt,
                            title: Js,
                            onClick: () => {
                              if (!Wa) return;
                              const d = !rt;
                              at(), Ct(d);
                            },
                            children: [
                              Js,
                              Wa ? " ▾" : ""
                            ]
                          }
                        ),
                        Zt ? /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Zt.turnTrace?.workerLinks?.length || !Zt.turnTrace?.orcaChatId) && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Ze?.(Zt.messageId),
                              children: "■"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-send-btn ovs-composer-circle-btn",
                              "data-testid": "harness-queue-followup-btn",
                              "aria-label": "队列追问",
                              title: "加入追问队列",
                              onClick: () => za("queue"),
                              children: "↵"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-steer-btn ovs-composer-circle-btn",
                              "data-testid": "composer-steer-now-btn",
                              "aria-label": "立即插话 (--now)",
                              title: "立即插话转向 (--now)",
                              onClick: () => za("steer_now"),
                              children: "⚡"
                            }
                          )
                        ] }) : /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "submit",
                            className: "ovs-composer-send-btn ovs-composer-circle-btn",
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
              ] }),
              /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-composer-context-footer",
                  "data-testid": "composer-context-footer",
                  children: [
                    /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "ovs-footer-chip",
                        "data-testid": "footer-host-picker-btn",
                        "aria-expanded": tn,
                        onClick: () => {
                          const d = !tn;
                          at(), d && dt?.(), ke(d);
                        },
                        children: [
                          "🖥 ",
                          Dr.label,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "ovs-footer-chip ovs-footer-chip-center",
                        "data-testid": "footer-team-session-btn",
                        "aria-expanded": tn,
                        onClick: () => {
                          const d = !tn;
                          at(), d && dt?.(), ke(d);
                        },
                        children: [
                          "👥 ",
                          O || K || as,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ n.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Ha ? Ha.title : Ta,
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ja?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { className: "ovs-footer-status-text", children: Ha ? Ha.title : ja?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        Fe && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": Fe.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => nn(null),
            children: /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (d) => d.stopPropagation(),
                children: [
                  /* @__PURE__ */ n.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ n.jsx("strong", { children: Fe.alt }),
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      Fe.media && dn && (Fe.media.kind === "image" || Fe.media.kind === "video" || Fe.media.kind === "audio") && /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            dn(Fe.media), nn(null);
                          },
                          children: "添加到时间轴"
                        }
                      ),
                      /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "lightbox-close-btn",
                          "aria-label": "关闭预览",
                          onClick: () => nn(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ n.jsx("div", { className: "ovs-media-lightbox-body", children: Fe.media?.kind === "video" ? /* @__PURE__ */ n.jsx(
                    "video",
                    {
                      src: Fe.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": Fe.alt
                    }
                  ) : /* @__PURE__ */ n.jsx("img", { src: Fe.src, alt: Fe.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), Ir = [400, 1200, 2500], qa = Ir.length;
function fl(e) {
  switch (e) {
    case "missing_file":
      return "文件不存在";
    case "unauthorized":
      return "无权访问或符号链接被拦截";
    case "transcoding":
      return "代理转码中";
    case "decode_failed":
      return "媒体解码失败";
    case "expired":
      return "链接已过期";
    default:
      return "媒体加载失败";
  }
}
function pl(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const Vs = 0.25, Ks = 4, Cs = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], zi = [0.5, 1, 1.5, 2, 3], bl = 960, gl = 540, Sr = 480, wr = 270, Hi = Sr, Wi = wr, Mr = 4;
function vl(e) {
  if (!e) return !0;
  if (e.domainMin[0] !== 0 || e.domainMin[1] !== 0 || e.domainMin[2] !== 0 || e.domainMax[0] !== 1 || e.domainMax[1] !== 1 || e.domainMax[2] !== 1)
    return !1;
  const t = e.size, s = Math.max(1, t - 1);
  let a = 0;
  for (let i = 0; i < t; i++)
    for (let r = 0; r < t; r++)
      for (let o = 0; o < t; o++)
        if (Math.abs((e.data[a++] ?? 0) - o / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - r / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - i / s) > 1e-4)
          return !1;
  return !0;
}
function xl(e, t) {
  if (!e) return !0;
  for (const s of e.nodes)
    if (s.enabled)
      switch (s.kind) {
        case "input":
        case "output":
          break;
        case "color_grade": {
          const a = s.params;
          if (a.exposure !== 0 || a.contrast !== 1 || a.saturation !== 1 || a.temperature !== 0 || a.tint !== 0 || a.highlights !== 0 || a.shadows !== 0 || a.lift[0] !== 0 || a.lift[1] !== 0 || a.lift[2] !== 0 || a.gamma[0] !== 1 || a.gamma[1] !== 1 || a.gamma[2] !== 1 || a.gain[0] !== 1 || a.gain[1] !== 1 || a.gain[2] !== 1)
            return !1;
          break;
        }
        case "lut_3d": {
          if (s.params.lutId !== null && s.params.intensity > 0) {
            const a = t.find((i) => i.id === s.params.lutId);
            if (!vl(a)) return !1;
          }
          break;
        }
        case "transform": {
          const a = s.params;
          if (a.translateX !== 0 || a.translateY !== 0 || a.scaleX !== 1 || a.scaleY !== 1 || a.rotationDeg !== 0 || a.opacity !== 1)
            return !1;
          break;
        }
        case "blur": {
          if (s.params.radius !== 0) return !1;
          break;
        }
        default:
          return !1;
      }
  return !0;
}
function yl(e, t, s = Mr) {
  const a = [], i = t + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !rn(r)))
      for (const o of r.clips) {
        if (!o.enabled || o.mediaRef.kind === "missing" || o.mediaRef.kind === "image" || o.metadata?.storyboard === !0)
          continue;
        const l = ve(o.timelineStart);
        l > t && l <= i && a.push({
          pinId: `${r.id}:${o.id}`,
          uri: o.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, ve(o.sourceRange.startTime)),
          timelineStartSec: l
        });
      }
  return a.sort((r, o) => r.timelineStartSec - o.timelineStartSec), a;
}
function kl(e, t, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? t.videoWidth : t.naturalWidth, o = typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? t.videoHeight : t.naturalHeight;
  if (!r || !o) return !1;
  const l = Math.min(s / r, a / o), f = r * l, v = o * l, h = (s - f) / 2, m = (a - v) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(t, h, m, f, v), !0;
}
function Nl({
  subscribePlayhead: e,
  getPlayhead: t,
  fallbackPlayhead: s
}) {
  const a = c.useCallback((r) => () => {
  }, []), i = c.useSyncExternalStore(
    e ?? a,
    t ?? (() => s),
    () => s
  );
  return /* @__PURE__ */ n.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Ba(e && t ? i : s) });
}
function Ui(e) {
  if (!Number.isFinite(e)) return 1;
  const t = Math.max(Vs, Math.min(Ks, e));
  return Math.round(t * 100) / 100;
}
function Zi(e, t) {
  if (t === "in")
    return Cs.find((a) => a > e + 1e-4) ?? Ks;
  for (let s = Cs.length - 1; s >= 0; s -= 1) {
    const a = Cs[s];
    if (a < e - 1e-4)
      return a;
  }
  return Vs;
}
function Cl(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Il(e, t) {
  const s = Ga(e.rate), a = Ga(t);
  return s.num === a.num && s.den === a.den ? e.value : nr(e, t, "nearest").value;
}
function Vi(e, t, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Il(t, a));
  return io(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function Sl(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Ki(e, t) {
  const s = Math.max(0, ve(t)), a = e.tracks.filter(
    (l) => l.kind === "video" && rn(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !i || l.solo), o = [];
  for (const l of r) {
    const f = l.clips.find((v) => {
      if (!v.enabled || Sl(v)) return !1;
      const h = s - ve(v.timelineStart);
      return h >= 0 && h < ve(v.sourceRange.duration);
    });
    f && o.push({
      track: l,
      clip: f,
      sourceOffset: s - ve(f.timelineStart)
    });
  }
  return o;
}
function wl(e, t, s) {
  const a = s.filter((r) => !!(r && r.width === e && r.height === t));
  if (a.length === 0) return;
  const i = new Uint8ClampedArray(e * t * 4);
  for (const r of a) {
    const o = r.data;
    for (let l = 0; l < i.length; l += 4) {
      const f = o[l + 3] ?? 0;
      if (f === 0) continue;
      if (f === 255) {
        i[l] = o[l], i[l + 1] = o[l + 1], i[l + 2] = o[l + 2], i[l + 3] = 255;
        continue;
      }
      const v = f / 255, h = (i[l + 3] ?? 0) / 255, m = v + h * (1 - v);
      m <= 0 || (i[l] = Math.round((o[l] * v + i[l] * h * (1 - v)) / m), i[l + 1] = Math.round((o[l + 1] * v + i[l + 1] * h * (1 - v)) / m), i[l + 2] = Math.round((o[l + 2] * v + i[l + 2] * h * (1 - v)) / m), i[l + 3] = Math.round(m * 255));
    }
  }
  return { width: e, height: t, data: i };
}
function jr(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function qi(e, t) {
  const s = Math.max(0, ve(t)), a = e.filter(
    (l) => l.kind === "audio" && rn(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !l.muted && (!i || l.solo)), o = [];
  for (const l of r) {
    const f = typeof l.volumeDb == "number" ? l.volumeDb : typeof l.metadata?.volumeDb == "number" ? l.metadata.volumeDb : void 0, v = jr(f), h = Math.max(0, Math.min(1, v));
    for (const m of l.clips) {
      if (!m.enabled || m.mediaRef.kind === "missing") continue;
      const g = ve(m.timelineStart), b = ve(m.sourceRange.duration), k = s - g;
      if (k < 0 || k >= b) continue;
      const C = ve(m.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, k));
      o.push({
        track: l,
        clip: m,
        sourceTimeSec: C,
        gain: v,
        elementVolume: h
      });
    }
  }
  return o;
}
function Gi(e, t, s) {
  const a = Math.max(0, ve(s));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !rn(b))) {
      for (const k of b.clips) {
        if (!k.enabled) continue;
        const C = ve(k.timelineStart), N = C + Math.max(0.04, ve(k.sourceRange.duration));
        if (a >= C - 1e-4 && a <= N + 1e-4) {
          if (k.transitionIn || k.transitionOut) {
            i = k;
            break;
          }
          i || (i = k);
        }
      }
      if (i && (i.transitionIn || i.transitionOut))
        break;
    }
  if (i || (i = t), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const r = ve(i.timelineStart), o = Math.max(0.04, ve(i.sourceRange.duration)), l = r + o;
  if (a < r - 1e-4 || a > l + 1e-4)
    return null;
  const f = e.tracks.find(
    (b) => b.clips.some((k) => k.id === i.id)
  ), v = f ? [...f.clips].sort(
    (b, k) => ve(b.timelineStart) - ve(k.timelineStart)
  ) : [], h = v.findIndex((b) => b.id === i.id), m = h > 0 ? v[h - 1] ?? null : null, g = h >= 0 && h < v.length - 1 ? v[h + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, k = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), C = a - r;
    if (C >= -1e-4 && C <= k + 1e-4) {
      const N = Math.max(0.02, Math.min(0.98, C / k)), I = li(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: N,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: N,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: m?.id,
          toSeed: i.id,
          fadeFromBlack: m === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const b = i.transitionOut, k = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), C = l - k;
    if (a >= C - 1e-4 && a <= l + 1e-4) {
      const N = Math.max(0.02, Math.min(0.98, (a - C) / k)), I = li(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: N,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: N,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: i.id,
          toSeed: g?.id,
          fadeToBlack: g === null
        }
      };
    }
  }
  return null;
}
function Xi(e) {
  const t = e?.metadata?.commercialMotion;
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const s = t, a = jo.safeParse(s.templateId);
  if (!a.success) return null;
  const i = To(a.data), r = _o.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: a.data,
    nameZh: i.nameZh,
    nameEn: i.nameEn,
    params: r.success ? r.data : i.defaultParams
  };
}
function Ji(e, t, s, a) {
  const i = Math.max(0, ve(s));
  let r = null, o = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !rn(v))) {
      for (const h of v.clips) {
        if (!h.enabled) continue;
        const m = ve(h.timelineStart), g = Math.max(0.04, ve(h.sourceRange.duration)), b = m + g;
        if (i >= m - 1e-4 && i <= b + 1e-4) {
          const k = Xi(h);
          if (k) {
            r = h, o = k;
            break;
          }
        }
      }
      if (r && o)
        break;
    }
  if (r && o) {
    const v = ve(r.timelineStart), h = Math.max(0, i - v), m = Math.min(o.params.durationSec, h);
    return {
      ...o,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: m
    };
  }
  if (a)
    return null;
  const l = Xi(t);
  if (!t || !l)
    return null;
  const f = Math.min(
    l.params.durationSec,
    Math.max(0.35, l.params.durationSec * 0.35)
  );
  return {
    ...l,
    clipId: t.id,
    mode: "audition",
    localTimeSec: f
  };
}
function Yi(e) {
  const t = e?.metadata?.programmaticMotion;
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const s = t, a = ro.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Ro(a.data), r = oo.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: a.data,
    titleZh: i.title,
    titleEn: i.titleEn,
    params: r.success ? r.data : i.defaultParams
  };
}
function Qi(e, t, s, a) {
  const i = Math.max(0, ve(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !rn(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.mathExplainer) continue;
        const f = ve(l.timelineStart), v = Math.max(0.04, ve(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const h = di(l.mathExplainer.templateId);
          return {
            clipId: l.id,
            scene: l.mathExplainer,
            titleZh: h.title,
            titleEn: h.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              l.mathExplainer.durationSec,
              Math.max(0, i - f)
            )
          };
        }
      }
  if (a || !t?.mathExplainer) return null;
  const r = di(t.mathExplainer.templateId);
  return {
    clipId: t.id,
    scene: t.mathExplainer,
    titleZh: r.title,
    titleEn: r.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      t.mathExplainer.durationSec,
      Math.max(0.45, t.mathExplainer.durationSec * 0.45)
    )
  };
}
function er(e, t, s, a) {
  const i = Math.max(0, ve(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !rn(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.motion3D) continue;
        const f = ve(l.timelineStart), v = Math.max(0.04, ve(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const h = hi(l.motion3D.presetId);
          return {
            clipId: l.id,
            scene: l.motion3D,
            titleZh: h.title,
            titleEn: h.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(l.motion3D.durationSec, Math.max(0, i - f))
          };
        }
      }
  if (a || !t?.motion3D) return null;
  const r = hi(t.motion3D.presetId);
  return {
    clipId: t.id,
    scene: t.motion3D,
    titleZh: r.title,
    titleEn: r.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      t.motion3D.durationSec,
      Math.max(0.4, t.motion3D.durationSec * 0.4)
    )
  };
}
function tr(e, t, s, a) {
  const i = Math.max(0, ve(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !rn(o)))
      for (const l of o.clips) {
        if (!l.enabled) continue;
        const f = ve(l.timelineStart), v = Math.max(0.04, ve(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const h = Yi(l);
          if (h)
            return {
              clipId: l.id,
              ...h,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(h.params.durationSec, Math.max(0, i - f))
            };
        }
      }
  if (a) return null;
  const r = Yi(t);
  return !t || !r ? null : {
    clipId: t.id,
    ...r,
    mode: "audition",
    localTimeSec: Math.min(
      r.params.durationSec,
      Math.max(0.45, r.params.durationSec * 0.45)
    )
  };
}
const Vl = c.memo(function({
  locale: t,
  embedBotChat: s = !0,
  project: a,
  activeClip: i,
  auditioning: r = !1,
  activeGraph: o,
  playbackUrls: l,
  resolveMediaPlaybackUrl: f,
  resolveMediaPlaybackUrlDetail: v,
  onInvalidatePlaybackUrl: h,
  previewProxyStatusByUri: m,
  projectFilePath: g,
  luts: b,
  playhead: k,
  subscribePlayhead: C,
  getPlayhead: N,
  isPlaying: I,
  canUndo: D,
  canRedo: V,
  cursorsHidden: q,
  splitCompareOpen: $,
  splitPositionPct: y,
  comparePatch: O,
  isExpanded: L = !1,
  onToggleExpand: te,
  onImportMedia: H,
  onOpenProject: S,
  onGenerateFirstShot: x,
  onTogglePlay: A,
  onUndo: w,
  onRedo: K,
  onToggleCursorsHidden: R,
  onToggleSplitCompare: z,
  onChangeSplitPosition: M
}) {
  const P = i?.enabled && !a.tracks.some((p) => !rn(p) && p.clips.some((T) => T.id === i.id)) ? i : null, [re, ne] = c.useState("16:9"), [Y, le] = c.useState(!1), [me, Z] = c.useState("fit"), [de, Ie] = c.useState(1), [Te, xe] = c.useState({
    x: 0,
    y: 0
  }), [St, sa] = c.useState(!1), [dt, ia] = c.useState({ width: 0, height: 0 }), qn = c.useRef(null), ra = c.useRef(null), fn = c.useRef(null), jn = c.useRef(null), On = c.useRef(null), on = c.useRef(null), xt = c.useRef(null), Qe = c.useRef(null), yt = c.useRef(null), wt = c.useRef(null), Kt = c.useRef(null), [st, Tn] = c.useState(!1), [Ot, va] = c.useState(!1), [qt, oa] = c.useState({ status: "idle" }), [Gt, Gn] = c.useState(0), [xa, Xt] = c.useState(0), [Jt, Bt] = c.useState({}), [Mt, et] = c.useState({}), [Ue, Pt] = c.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), tt = c.useRef(null), Ge = c.useRef(0), Ze = c.useMemo(() => {
    const p = Object.entries(Jt);
    if (p.length === 0) return l;
    const T = { ...l ?? {} };
    for (const [U, Q] of p) {
      const ee = l?.[U];
      ee && ee !== Q.baseUrl || (Q.url ? T[U] = Q.url : delete T[U]);
    }
    return T;
  }, [l, Jt]), Yt = c.useRef({
    key: "",
    time: k
  }), Bn = c.useCallback((p) => () => {
  }, []), kt = c.useCallback(() => {
    const p = N ? N() : k;
    if (!I) {
      const Ee = `paused:${p.value}:${p.rate}`;
      return Yt.current.key !== Ee && (Yt.current = { key: Ee, time: p }), Yt.current.time;
    }
    const T = Math.max(0, ve(p)), U = Ki(a, p).map((Ee) => `${Ee.track.id}:${Ee.clip.id}`).join(","), Q = qi(a.tracks, p).map((Ee) => `${Ee.track.id}:${Ee.clip.id}`).join(","), ee = Vi(a.tracks, p, a.settings.fps).map((Ee) => Ee.id).join(","), Se = Gi(a, P, p), ye = !!(Ji(a, P, p, !0) || er(a, P, p, !0) || Qi(a, P, p, !0) || tr(a, P, p, !0)), Ne = Se || ye ? `dyn:${p.value}:${p.rate}` : `play:${U}|${Q}|${ee}|${Math.floor(T)}`;
    return Yt.current.key !== Ne && (Yt.current = { key: Ne, time: p }), Yt.current.time;
  }, [N, k, I, a, P]), we = c.useSyncExternalStore(
    C ?? Bn,
    kt,
    () => k
  ), _n = c.useRef(we);
  _n.current = N ? N() : k;
  const jt = c.useRef(null), [Xn, pn] = c.useState(!1), [Lt, Ve] = c.useState(null), Xe = c.useRef(!1), ut = c.useRef(null), mt = c.useRef(void 0), zt = `${a.id}\0${g ?? ""}\0${a.activeTimelineId ?? ""}`, Rn = c.useRef(zt), [Ke, ge] = c.useState(0), Oe = c.useRef(I);
  Oe.current = I;
  const Me = c.useRef(() => {
  }), ya = c.useRef(() => {
  }), cn = c.useRef(!0), En = c.useRef(!0);
  Rn.current !== zt && (Rn.current = zt, Xe.current = !1, jt.current = null, ut.current = null, mt.current = void 0, Yt.current = { key: "", time: k });
  const it = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const p = qn.current;
    if (!p) return;
    (() => {
      const Q = p.getBoundingClientRect();
      if (Q.width > 0 && Q.height > 0) {
        const ee = Math.floor(Q.width), Se = Math.floor(Q.height);
        ia(
          (ye) => ye.width === ee && ye.height === Se ? ye : { width: ee, height: Se }
        );
      }
    })();
    let U = null;
    return typeof ResizeObserver < "u" && (U = new ResizeObserver((Q) => {
      const ee = Q[0];
      if (!ee) return;
      const Se = Math.floor(ee.contentRect.width), ye = Math.floor(ee.contentRect.height);
      Se > 0 && ye > 0 && ia(
        (Ne) => Ne.width === Se && Ne.height === ye ? Ne : { width: Se, height: ye }
      );
    }), U.observe(p)), () => {
      U?.disconnect();
    };
  }, []);
  const ln = c.useMemo(() => {
    if (dt.width <= 0 || dt.height <= 0) return null;
    const p = Cl(re), T = Math.max(1, dt.width - 4), U = Math.max(1, dt.height - 4), Q = Math.max(1, Math.floor(Math.min(T, U * p))), ee = Math.max(1, Math.floor(Q / p));
    return { width: Q, height: ee };
  }, [dt.width, dt.height, re]), bn = me === "fit" ? 1 : de, gn = me === "custom" && de > 1, Ht = c.useMemo(() => {
    if (!gn) return { maxX: 0, maxY: 0 };
    const p = ln?.width ?? Hi, T = ln?.height ?? Wi, U = dt.width > 0 ? dt.width : p, Q = dt.height > 0 ? dt.height : T;
    return {
      maxX: Math.max(0, Math.round((p * de - U) / 2)),
      maxY: Math.max(0, Math.round((T * de - Q) / 2))
    };
  }, [gn, ln, dt.width, dt.height, de]), Pn = c.useCallback(
    (p, T) => ({
      x: Math.max(-Ht.maxX, Math.min(Ht.maxX, Math.round(p))),
      y: Math.max(-Ht.maxY, Math.min(Ht.maxY, Math.round(T)))
    }),
    [Ht.maxX, Ht.maxY]
  ), Nt = c.useMemo(
    () => gn ? Pn(Te.x, Te.y) : { x: 0, y: 0 },
    [gn, Pn, Te.x, Te.y]
  ), $n = c.useCallback(() => {
    Z("fit"), Ie(1), xe({ x: 0, y: 0 });
  }, []), Ln = c.useCallback((p) => {
    const T = Ui(p);
    Z("custom"), Ie(T), T <= 1 && xe({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const p = qn.current;
    if (!p) return;
    const T = (U) => {
      if (!(U.ctrlKey || U.metaKey)) return;
      U.preventDefault();
      const Q = U.deltaY < 0 ? 1.2 : 1 / 1.2;
      Z("custom"), Ie((ee) => {
        const Se = Ui(ee * Q);
        return Se <= 1 && xe({ x: 0, y: 0 }), Se;
      });
    };
    return p.addEventListener("wheel", T, { passive: !1 }), () => {
      p.removeEventListener("wheel", T);
    };
  }, []), c.useEffect(() => () => {
    yt.current?.(), yt.current = null;
  }, []);
  const Tt = c.useMemo(() => Ja(b), [b]), Qt = c.useMemo(
    () => Vi(
      a.tracks,
      we,
      a.settings.fps
    ),
    [a.tracks, we, a.settings.fps]
  ), je = c.useMemo(
    () => Gi(a, P, we),
    [a, P, we]
  ), vn = Math.max(2, Qt.reduce((p, T) => p + T.text.split(/\r?\n/).length, 0)), xn = ve(we), ka = (p) => p ? a.tracks.filter(rn).flatMap((T) => T.clips).find((T) => T.id === p && T.enabled) : void 0, dn = c.useMemo(
    () => Ki(a, we),
    [a, we]
  ), ca = dn[0]?.clip, Be = c.useMemo(
    () => r && !I ? [] : dn.slice(1),
    [r, I, dn]
  ), ft = c.useMemo(
    () => r && !I ? [] : qi(a.tracks, we),
    [r, I, a.tracks, we]
  ), An = c.useMemo(
    () => Ot ? ft.map((p) => ({ ...p, elementVolume: 0 })) : ft,
    [ft, Ot]
  ), pt = Nc(
    An,
    I,
    Ze,
    f,
    g,
    h,
    zt
  ), W = r && !I ? P : ca, De = c.useMemo(
    () => W ? a.tracks.find((p) => p.clips.some((T) => T.id === W.id)) : void 0,
    [a.tracks, W]
  ), yn = c.useMemo(
    () => a.tracks.some((p) => p.kind === "audio" && rn(p) && p.solo),
    [a.tracks]
  ), Jn = De ? typeof De.volumeDb == "number" ? De.volumeDb : typeof De.metadata?.volumeDb == "number" ? De.metadata.volumeDb : void 0 : void 0, en = Math.max(0, Math.min(1, jr(Jn))), un = Ot || !De || De.muted || !rn(De) || yn && !De.solo || en <= 0, _e = !!W, kn = !!(W && !ao(W) && Be.length === 0), _t = je?.blendOptions, nt = W && (W.id === _t?.fromSeed || W.id === _t?.toSeed) ? _t : void 0, rt = nt ? ka(W?.id === nt.fromSeed ? nt.toSeed : nt.fromSeed) : void 0, Ct = c.useMemo(
    () => a.nodeGraphs.find((p) => p.id === W?.nodeGraphId) ?? o,
    [a.nodeGraphs, W?.nodeGraphId, o]
  ), tn = W?.metadata?.storyboard === !0, ke = !!(!$ && !nt && xl(Ct, Tt) && (!W || !tn && W.mediaRef.kind !== "missing")), u = !$;
  cn.current = ke, En.current = u;
  const _ = ke ? bl : Sr, j = ke ? gl : wr, B = W?.mediaRef.uri, ae = B ? Ze?.[B] : void 0, ce = c.useRef(Ue);
  ce.current = Ue;
  const J = c.useCallback(() => {
    tt.current !== null && (clearTimeout(tt.current), tt.current = null), Ge.current += 1;
  }, []);
  c.useEffect(() => () => {
    J();
  }, [J]), c.useEffect(() => {
    J(), Xe.current = !1, jt.current = null, pn(!1), Ve(null), Bt({}), et({}), Pt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const p of [
      fn.current,
      jn.current,
      On.current,
      on.current
    ]) {
      const T = p?.getContext("2d");
      p && T && T.clearRect(0, 0, p.width, p.height);
    }
    Ce.syncLookaheadPins([]);
  }, [zt, J]);
  const fe = c.useCallback(
    (p) => {
      ce.current = p, Pt(p);
    },
    []
  ), G = c.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), he = c.useRef(null);
  c.useEffect(() => {
    J(), he.current = null, Ve(null), fe({ clipId: W?.id ?? "", uri: B ?? "", phase: "idle", attempt: 0 }), G.current = {
      clipId: W?.id ?? "",
      uri: B ?? "",
      url: B ? l?.[B] : void 0
    };
  }, [W?.id, B, J, fe]), c.useEffect(() => {
    const p = W?.id ?? "", T = B ?? "", U = T ? l?.[T] : void 0, Q = G.current;
    if (Q.clipId !== p || Q.uri !== T) {
      G.current = { clipId: p, uri: T, url: U };
      return;
    }
    if (U && U !== Q.url) {
      G.current = { clipId: p, uri: T, url: U }, T && (et((ye) => {
        if (!ye[T]) return ye;
        const Ne = { ...ye };
        return delete Ne[T], Ne;
      }), Bt((ye) => {
        if (!(T in ye)) return ye;
        const Ne = { ...ye };
        return delete Ne[T], Ne;
      }));
      const ee = he.current;
      if (!!(ee && ee.clipId === p && ee.uri === T && ee.gen === Ge.current && (ee.resolvedUrl === void 0 || ee.resolvedUrl === U))) {
        ee?.resolvedUrl === U && (he.current = null);
        return;
      }
      J(), he.current = null, Ve(null), fe({ clipId: p, uri: T, phase: "idle", attempt: 0 });
    }
  }, [W?.id, B, l, J, fe]), mt.current !== W?.id && (mt.current && W?.id && W.mediaRef.kind !== "missing" && !tn ? ut.current = {
    clipId: W.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : ut.current = null, mt.current = W?.id), (!W || W.mediaRef.kind === "missing" || Lt === W.id) && (Xe.current = !1);
  const Ae = c.useCallback(
    async (p, T = !0) => {
      if (h)
        return await h(p, { forceRefresh: T });
      if (v)
        return await v(p, { forceRefresh: T });
      if (f)
        try {
          const U = await f(p);
          return U ? { uri: p, playbackUrl: U } : { uri: p, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (U) {
          const Q = (U instanceof Error ? U.message : String(U ?? "")).toUpperCase(), ee = Q.includes("UNAUTHORIZED") || Q.includes("SANDBOX_VIOLATION") || Q.includes("INVALID_FILE_PATH") ? "unauthorized" : Q.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: p, playbackUrl: null, cause: ee, message: U instanceof Error ? U.message : String(U) };
        }
      return { uri: p, playbackUrl: null, cause: "unknown" };
    },
    [h, v, f]
  ), qe = c.useCallback(
    (p, T, U, Q = "decode_failed") => {
      if (U >= qa) {
        he.current = null, fe({
          clipId: p.id,
          uri: T,
          phase: "failed",
          attempt: qa,
          cause: Q
        });
        return;
      }
      J();
      const ee = Ge.current, Se = U + 1;
      fe({
        clipId: p.id,
        uri: T,
        phase: "retrying",
        attempt: Se,
        cause: Q
      });
      const ye = Ir[U];
      tt.current = setTimeout(() => {
        tt.current = null, Ge.current === ee && (he.current = { clipId: p.id, uri: T, gen: ee }, Ae(T, !0).then((Ne) => {
          if (Ge.current === ee) {
            if (Ne.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(Ne.playbackUrl)) {
              he.current?.gen === ee && (he.current.resolvedUrl = Ne.playbackUrl), h || Bt((Ee) => ({
                ...Ee,
                [T]: { url: Ne.playbackUrl, baseUrl: l?.[T] }
              })), Ve(null), Xt((Ee) => Ee + 1);
              return;
            }
            if (he.current = null, Ne.cause === "transcoding") {
              et((Ee) => ({ ...Ee, [T]: !0 })), fe({
                clipId: p.id,
                uri: T,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (Ne.cause === "unauthorized") {
              fe({
                clipId: p.id,
                uri: T,
                phase: "failed",
                attempt: Se,
                cause: "unauthorized"
              });
              return;
            }
            qe(p, T, Se, Ne.cause ?? Q);
          }
        }));
      }, ye);
    },
    [J, Ae, h, l, fe]
  ), ht = c.useCallback(
    (p) => {
      pn(p), p && (J(), he.current = null, Ve(null), fe({ clipId: W?.id ?? "", uri: B ?? "", phase: "idle", attempt: 0 }), B && et((T) => {
        if (!T[B]) return T;
        const U = { ...T };
        return delete U[B], U;
      }));
    },
    [J, W?.id, B, fe]
  ), ot = c.useCallback(() => {
    Oe.current || ((cn.current || En.current) && Me.current(), cn.current || ya.current());
  }, []), Je = c.useCallback(
    (p) => {
      if (!W?.id) return;
      const T = p?.uri ?? W.mediaRef.uri, U = p?.url ?? ae;
      if (U && Ce.evictByUrl(U), Ve(W.id), W.mediaRef.kind === "missing") return;
      if (!!!(h || v || f)) {
        fe({ clipId: W.id, uri: T, phase: "idle", attempt: 0 });
        return;
      }
      if (!h && T && Bt((ye) => ({
        ...ye,
        [T]: { url: null, baseUrl: l?.[T] }
      })), p?.cause === "unauthorized") {
        J(), he.current = null, fe({
          clipId: W.id,
          uri: T,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const ee = ce.current;
      if (ee.clipId === W.id && ee.uri === T && ee.phase === "retrying" && tt.current !== null)
        return;
      he.current = null;
      const Se = ee.clipId === W.id && ee.uri === T ? ee.attempt : 0;
      qe(W, T, Se, p?.cause ?? "decode_failed");
    },
    [
      W,
      ae,
      h,
      v,
      f,
      l,
      J,
      qe,
      fe
    ]
  ), Ye = c.useCallback(() => {
    if (!W || W.mediaRef.kind === "missing") return;
    const p = W.mediaRef.uri;
    J(), he.current = null;
    const T = Ge.current;
    ae && Ce.evictByUrl(ae), Ve(null), fe({ clipId: W.id, uri: p, phase: "retrying", attempt: 0 }), h || Bt((U) => ({
      ...U,
      [p]: { url: null, baseUrl: l?.[p] }
    })), Ae(p, !0).then((U) => {
      Ge.current === T && (U.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(U.playbackUrl) ? (h || Bt((Q) => ({
        ...Q,
        [p]: { url: U.playbackUrl, baseUrl: l?.[p] }
      })), Ve(null), fe({ clipId: W.id, uri: p, phase: "idle", attempt: 0 }), Xt((Q) => Q + 1)) : U.cause === "transcoding" ? (et((Q) => ({ ...Q, [p]: !0 })), fe({ clipId: W.id, uri: p, phase: "idle", attempt: 0 })) : (Ve(W.id), fe({
        clipId: W.id,
        uri: p,
        phase: "failed",
        attempt: qa,
        cause: U.cause ?? "missing_file"
      })));
    });
  }, [
    W,
    ae,
    J,
    h,
    l,
    Ae,
    fe
  ]), Pe = c.useCallback(() => {
    it.current.getImageDataCallCount += 1;
  }, []), be = $i(
    W,
    W ? xn - ve(W.timelineStart) : 0,
    I,
    un,
    _,
    j,
    Ze,
    f,
    g,
    kn,
    {
      volume: en,
      onAudioStatus: oa,
      retrySignal: Gt,
      mediaReloadSignal: xa,
      suppressAutoResolve: !!(W?.id && Ue.clipId === W.id && Ue.phase !== "idle"),
      zeroCopy: ke,
      liveHandleRef: jt,
      onReadyChange: ht,
      onFrameAvailable: ot,
      onError: Je,
      onGetImageDataCall: Pe
    }
  ), ie = pt.status === "error" ? pt : qt.status === "error" ? qt : pt.status === "blocked" ? pt : qt.status === "blocked" ? qt : { status: "idle" }, ue = c.useCallback(() => {
    pt.retryAudioPlayback(), Gn((p) => p + 1);
  }, [pt.retryAudioPlayback]), Re = c.useCallback(() => {
    ge((p) => p + 1);
  }, []), Le = yc(
    u ? Be : [],
    I,
    Ze,
    f,
    g,
    u,
    Re,
    ot,
    h,
    zt
  ), ze = kc(
    u ? [] : Be,
    I,
    _,
    j,
    Ze,
    f,
    g,
    Pe,
    h,
    zt
  ), bt = je?.transition.durationSec ?? 0, Rt = rt ? ve(rt.sourceRange.duration) : 0, Fe = (rt?.id === nt?.fromSeed ? Rt - bt : 0) + bt * (nt?.progress ?? 0), nn = $i(
    rt?.id !== W?.id ? rt : null,
    Fe,
    !1,
    !0,
    _,
    j,
    Ze,
    f,
    g,
    !1,
    {
      onGetImageDataCall: Pe
    }
  ), Dn = c.useMemo(() => ({
    ...W && !ke ? { [W.id]: be ?? Ms(W, _, j) } : {},
    ...rt && !ke ? { [rt.id]: nn ?? Ms(rt, _, j) } : {}
  }), [W, be, rt, nn, ke, _, j]), Et = ke ? !!(W && Lt !== W.id && (Xn || Xe.current)) : !!(sr(W?.id, Dn, nt) || tn), la = ke ? Et ? "true" : void 0 : be ? "true" : void 0;
  c.useEffect(() => {
    const p = ke && !!jt.current?.ready;
    I && _e && !Et && !p && W?.mediaRef.kind !== "missing" && (it.current.notReadyFlashCount += 1);
  }, [I, _e, Et, ke, W?.mediaRef.kind]);
  const Nn = !!(B && (m?.[B] === "pending" || Mt[B]) && !Et), Yn = !!(W && Ue.clipId === W.id && Ue.phase === "retrying"), Na = c.useMemo(() => {
    if (!W || W.mediaRef.kind === "missing" || Ue.clipId !== W.id || Ue.phase !== "failed") return null;
    const p = Ue.cause ?? "decode_failed", T = fl(p), U = pl(W.mediaRef.uri);
    return {
      clipId: W.id,
      clipName: W.name,
      fileName: U,
      uri: W.mediaRef.uri,
      cause: p,
      causeLabelZh: T,
      messageZh: `素材「${W.name}」(${U}) 加载失败：${T}`
    };
  }, [W, Ue]);
  c.useEffect(() => {
    const p = /* @__PURE__ */ new Set();
    if (Ze) {
      const T = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((U) => U.tracks)
      ];
      for (const U of T)
        for (const Q of U.clips) {
          const ee = Ze[Q.mediaRef.uri];
          ee && p.add(ee);
          for (const Se of Q.takes) {
            const ye = Ze[Se.mediaRef.uri];
            ye && p.add(ye);
          }
        }
    }
    Ce.pruneUnusedUrls(p);
  }, [a.tracks, a.timelines, Ze]);
  const ct = c.useCallback(
    (p) => {
      if (!Ze) return;
      const T = yl(a.tracks, p, Mr), U = [];
      for (const Q of T) {
        const ee = Ze[Q.uri];
        !ee || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(ee) || U.push({
          pinId: Q.pinId,
          url: ee,
          kind: Q.kind,
          seekTimeSec: Q.sourceStartSec
        });
      }
      Ce.syncLookaheadPins(U);
    },
    [a.tracks, Ze]
  );
  c.useEffect(() => {
    ct(xn);
  }, [ct, xn]);
  const an = c.useMemo(
    () => Ji(
      a,
      P,
      we,
      I
    ),
    [a, P, we, I]
  ), gt = c.useMemo(
    () => er(a, P, we, I),
    [a, P, we, I]
  ), $t = c.useMemo(
    () => Qi(
      a,
      P,
      we,
      I
    ),
    [a, P, we, I]
  ), Wt = c.useMemo(
    () => tr(
      a,
      P,
      we,
      I
    ),
    [a, P, we, I]
  ), sn = c.useMemo(() => {
    if (!$ || !o)
      return null;
    const p = O ?? {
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
      const T = so(a, {
        ...p,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: T.nodeGraphs.find((Q) => Q.id === o.id) ?? T.nodeGraphs[0] ?? o,
        luts: Ja(T.luts),
        label: p.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Tt,
        label: p.summaryZh ?? "Bot 新方案"
      };
    }
  }, [$, o, O, a, Tt]);
  c.useEffect(() => {
    if (ke) {
      Tn(!1), xt.current?.dispose(), Qe.current?.dispose(), xt.current = null, Qe.current = null;
      return;
    }
    let p = !1;
    Tn(!1);
    const T = pi(), U = pi();
    return xt.current = T, Qe.current = U, Promise.all([
      T.initialize(fn.current),
      U.initialize(on.current)
    ]).then(() => {
      p || Tn(!0);
    }), () => {
      p = !0, T.dispose(), U.dispose(), xt.current = null, Qe.current = null;
    };
  }, [ke]);
  const zn = c.useCallback(() => {
    if (typeof window > "u") return;
    const p = Ce.getStats(), T = {
      zeroCopyDrawCount: it.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: it.current.rgbaFallbackDrawCount,
      getImageDataCallCount: it.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: it.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: it.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...it.current.cutTransitionLatenciesMs],
      poolHits: p.hits,
      poolMisses: p.misses,
      videoPoolSize: p.videoPoolSize,
      audioPoolSize: p.audioPoolSize,
      canvasWidth: _,
      canvasHeight: j,
      zeroCopyActive: ke
    };
    window.__OVS_PREVIEW_PERF__ = T;
  }, [_, j, ke]), Hn = c.useCallback(() => {
    if (ke && W) {
      const p = fn.current, T = jt.current;
      if (p && T && T.ready && (T.kind === "image" || T.element.readyState >= 2 && !T.element.seeking)) {
        const Q = p.getContext("2d");
        if (Q && kl(Q, T.element, _, j, kn) && (Xe.current = !0, it.current.zeroCopyDrawCount += 1, ut.current && ut.current.clipId === W.id)) {
          const ee = typeof performance < "u" ? performance.now() : Date.now();
          it.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, ee - ut.current.startMs).toFixed(2))
          ), ut.current = null;
        }
      }
    }
    if (u) {
      const p = jn.current;
      if (p) {
        const T = p.getContext("2d");
        if (T) {
          T.clearRect(0, 0, _, j);
          const U = Le.current;
          if (U.length > 0) {
            let Q = !1;
            for (const ee of U) {
              if (!(ee.ready && (ee.kind === "image" || ee.element.readyState >= 2 && !ee.element.seeking))) continue;
              const ye = ee.kind === "video" ? ee.element.videoWidth : ee.element.naturalWidth, Ne = ee.kind === "video" ? ee.element.videoHeight : ee.element.naturalHeight;
              if (!ye || !Ne) continue;
              const Ee = Math.min(_ / ye, j / Ne), It = ye * Ee, At = Ne * Ee;
              T.drawImage(
                ee.element,
                (_ - It) / 2,
                (j - At) / 2,
                It,
                At
              ), Q = !0;
            }
            Q && (it.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    zn();
  }, [
    ke,
    u,
    W,
    _,
    j,
    kn,
    zn
  ]);
  Me.current = Hn, c.useEffect(() => {
    if (!ke && !u) {
      zn();
      return;
    }
    Hn();
  }, [
    ke,
    u,
    Xn,
    Ke,
    Be,
    W?.id,
    we,
    Hn,
    zn
  ]), c.useEffect(() => {
    if (!I || !ke && !u) return;
    let p = !1, T = 0, U = 0;
    const Q = (ee) => {
      p || (Hn(), ee - U >= 250 && (U = ee, ct(ve(_n.current))), T = requestAnimationFrame(Q));
    };
    return T = requestAnimationFrame(Q), () => {
      p = !0, cancelAnimationFrame(T);
    };
  }, [I, ke, u, Hn, ct]);
  const da = c.useCallback(() => {
    ke || !st || !Ct || !Et || !fi(Ct)?.ok || (bi({
      graph: Ct,
      luts: Tt,
      activeClip: W ?? null,
      width: _,
      height: j,
      renderer: xt.current ?? void 0,
      transitionBlend: nt,
      decodedFrames: Dn
    }), it.current.rgbaFallbackDrawCount += 1, $ && sn && on.current && (Qe.current?.attachFallbackCanvas(on.current), fi(sn.graph)?.ok && bi({
      graph: sn.graph,
      luts: sn.luts,
      activeClip: W ?? null,
      width: _,
      height: j,
      renderer: Qe.current ?? void 0,
      transitionBlend: nt,
      decodedFrames: Dn
    })), zn());
  }, [
    ke,
    st,
    Et,
    Ct,
    Tt,
    W,
    Dn,
    we,
    _,
    j,
    $,
    sn,
    nt,
    zn
  ]);
  ya.current = da, c.useEffect(() => {
    da();
  }, [da]), c.useEffect(() => {
    if (u) return;
    const p = jn.current;
    if (!p) return;
    const T = p.getContext("2d");
    if (!T) return;
    if (Be.length === 0) {
      T.clearRect(0, 0, _, j);
      return;
    }
    const U = Be.map((Se) => ze[Se.clip.id]), Q = wl(_, j, U);
    if (T.clearRect(0, 0, _, j), !Q) return;
    const ee = typeof T.createImageData == "function" ? T.createImageData(_, j) : new ImageData(_, j);
    ee.data.set(Q.data), T.putImageData(ee, 0, 0);
  }, [u, Be, ze, _, j]), c.useEffect(() => {
    const p = On.current;
    if (!p) return;
    const T = p.getContext("2d");
    if (!T) return;
    if ($t) {
      const Q = Io({
        scene: $t.scene,
        timeSec: $t.localTimeSec,
        width: _,
        height: j
      });
      Va(T, Q);
      return;
    }
    if (gt) {
      const Q = So({
        scene: gt.scene,
        timeSec: gt.localTimeSec,
        width: _,
        height: j
      });
      Va(T, Q);
      return;
    }
    if (Wt) {
      const Q = wo({
        templateId: Wt.templateId,
        timeSec: Wt.localTimeSec,
        params: Wt.params,
        width: _,
        height: j
      });
      Va(T, Q);
      return;
    }
    if (!an) {
      T.clearRect(0, 0, _, j);
      return;
    }
    const U = Mo({
      templateId: an.templateId,
      timeSec: an.localTimeSec,
      params: an.params,
      width: _,
      height: j
    });
    Va(T, U);
  }, [$t, gt, Wt, an, _, j]);
  const Ca = (p) => {
    const T = ra.current;
    if (!T) return;
    const U = T.getBoundingClientRect();
    if (U.width <= 0) return;
    const Q = Math.round(
      Math.max(0, Math.min(100, (p - U.left) / U.width * 100))
    );
    M(Q);
  }, Ia = (p) => {
    if (p.stopPropagation(), p.preventDefault(), Kt.current = p.pointerId, le(!0), typeof p.currentTarget.setPointerCapture == "function")
      try {
        p.currentTarget.setPointerCapture(p.pointerId);
      } catch {
      }
    Ca(p.clientX);
  }, ua = (p) => {
    Y && (Kt.current !== null && typeof p.pointerId == "number" && p.pointerId !== Kt.current || (p.stopPropagation(), Ca(p.clientX)));
  }, Sa = (p) => {
    if (Y && !(Kt.current !== null && typeof p.pointerId == "number" && p.pointerId !== Kt.current) && (p.stopPropagation(), Kt.current = null, le(!1), typeof p.currentTarget.releasePointerCapture == "function"))
      try {
        p.currentTarget.releasePointerCapture(p.pointerId);
      } catch {
      }
  }, Ut = (p) => {
    if (!gn || typeof p.button == "number" && p.button !== 0 || p.target instanceof Element && p.target.closest('[data-testid="split-compare-divider"]'))
      return;
    p.preventDefault(), yt.current?.(), yt.current = null;
    const T = p.currentTarget, U = p.pointerId;
    if (wt.current = U, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(U);
      } catch {
      }
    const Q = p.clientX, ee = p.clientY, Se = Nt.x, ye = Nt.y, Ne = (At) => {
      const Zt = At;
      if (wt.current !== null && typeof Zt.pointerId == "number" && Zt.pointerId !== wt.current || !Number.isFinite(Zt.clientX) || !Number.isFinite(Zt.clientY))
        return;
      const Fn = Zt.clientX - Q, at = Zt.clientY - ee;
      xe(Pn(Se + Fn, ye + at));
    }, Ee = () => {
      if (wt.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ne), window.removeEventListener("pointerup", It), window.removeEventListener("pointercancel", It), window.removeEventListener("blur", It)), typeof T.releasePointerCapture == "function")
        try {
          T.releasePointerCapture(U);
        } catch {
        }
    }, It = (At) => {
      At.type !== "blur" && wt.current !== null && typeof At.pointerId == "number" && At.pointerId !== wt.current || (yt.current = null, Ee(), sa(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ne), window.addEventListener("pointerup", It), window.addEventListener("pointercancel", It), window.addEventListener("blur", It)), yt.current = Ee, sa(!0);
  }, Cn = Math.max(0, Math.min(100, y)), wa = ir(a).length, Ma = me === "custom" && zi.some((p) => Math.abs(p - de) < 1e-4), Wn = me === "fit" ? "fit" : String(de), [In, Pa] = c.useState(!1), La = {
    ...ln ? {
      width: `${ln.width}px`,
      height: `${ln.height}px`
    } : {},
    ...me === "custom" ? {
      transform: `translate3d(${Nt.x}px, ${Nt.y}px, 0) scale(${bn})`
    } : {}
  };
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "aio-preview-stage",
      "data-testid": "zone-preview-stage",
      "data-ovs-target": "zone:preview",
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "aio-preview-head", children: [
          /* @__PURE__ */ n.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ n.jsx("span", { className: "aio-preview-clip-name", children: P?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ n.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ n.jsxs("div", { className: "aio-preview-zoom-controls", role: "group", "aria-label": t === "zh-CN" ? "预览缩放" : "Preview Zoom", children: [
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-out-btn",
                  "aria-label": t === "zh-CN" ? "缩小预览" : "Zoom out preview",
                  title: t === "zh-CN" ? "缩小预览 (Ctrl/Cmd+滚轮)" : "Zoom out (Ctrl/Cmd+Wheel)",
                  disabled: me === "custom" && de <= Vs,
                  onClick: () => Ln(Zi(bn, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ n.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Wn,
                  onChange: (p) => {
                    const T = p.target.value;
                    T === "fit" ? $n() : Ln(Number(T));
                  },
                  children: [
                    /* @__PURE__ */ n.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    me === "custom" && !Ma && /* @__PURE__ */ n.jsxs("option", { value: String(de), children: [
                      Math.round(de * 100),
                      "%"
                    ] }),
                    zi.map((p) => /* @__PURE__ */ n.jsxs("option", { value: String(p), children: [
                      Math.round(p * 100),
                      "%"
                    ] }, p))
                  ]
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-in-btn",
                  "aria-label": t === "zh-CN" ? "放大画面" : "Zoom in preview",
                  title: t === "zh-CN" ? "放大画面 (Ctrl/Cmd+滚轮)" : "Zoom in (Ctrl/Cmd+Wheel)",
                  disabled: me === "custom" && de >= Ks,
                  onClick: () => Ln(Zi(bn, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${me === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: $n,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${$ ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": $,
                onClick: z,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !q,
                onClick: R,
                children: q ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${L ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": L,
                title: L ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => te?.(),
                children: L ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!wa && /* @__PURE__ */ n.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => H?.(),
            children: [
              "含未绑定占位分镜 (",
              wa,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: qn,
              className: `aio-viewport-stage-box ${gn ? "aio-viewport-pannable" : ""} ${St ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ n.jsxs(
                "div",
                {
                  ref: ra,
                  className: `aio-viewport-frame aio-aspect-${re.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": me,
                  "data-preview-zoom-scale": bn.toFixed(2),
                  "data-preview-pan-x": String(Nt.x),
                  "data-preview-pan-y": String(Nt.y),
                  style: La,
                  onDragOver: (p) => {
                    !_e && H && p.dataTransfer.types.includes("Files") && p.preventDefault();
                  },
                  onDrop: (p) => {
                    !_e && H && p.dataTransfer.files.length && (p.preventDefault(), H(Array.from(p.dataTransfer.files)));
                  },
                  onPointerDown: Ut,
                  onDoubleClick: (p) => {
                    p.target instanceof Element && p.target.closest('[data-testid="split-compare-divider"]') || $n();
                  },
                  children: [
                    !_e && /* @__PURE__ */ n.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !H,
                            onClick: () => H?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: x, children: "AI 生成首镜" }),
                        S && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: S, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ n.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    _e && !Et && /* @__PURE__ */ n.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: W?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : Nn ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      "素材未就绪或待解码 · ",
                      /* @__PURE__ */ n.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                    ] }) : Yn ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: fn,
                        width: _,
                        height: j,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": W?.metadata?.storyboard === !0 ? W.name : void 0,
                        "data-decoded-media": la,
                        "data-active-transition-preset": je?.transition.presetId ?? "",
                        hidden: !Et,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      ke ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: jn,
                        width: _,
                        height: j,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": Be.length,
                        "data-overlay-clip-ids": Be.map((p) => p.clip.id).join(","),
                        hidden: !_e || Be.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: On,
                        width: _,
                        height: j,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": an?.templateId ?? "",
                        "data-motion-window-mode": an?.mode ?? "",
                        hidden: !_e,
                        "aria-hidden": "true"
                      }
                    ),
                    _e && je && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${je.displayNameZh} ${Math.round(je.progress * 100)}%` : `Transition · ${je.displayNameEn} ${Math.round(je.progress * 100)}%`
                      }
                    ),
                    _e && !je && $t && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${$t.titleZh}` : `Math Motion · ${$t.titleEn}`
                      }
                    ),
                    _e && !je && !$t && gt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${gt.titleZh}` : `3D · ${gt.titleEn}`
                      }
                    ),
                    _e && !je && !$t && !gt && Wt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Wt.titleZh}` : `Motion Canvas · ${Wt.titleEn}`
                      }
                    ),
                    _e && !je && !$t && !gt && !Wt && an && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${an.nameZh}` : `Motion · ${an.nameEn}`
                      }
                    ),
                    _e && Qt.length > 0 && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ n.jsx("div", { className: "aio-preview-subtitle-text", style: vn > 2 ? {
                          WebkitLineClamp: vn,
                          fontSize: `${10.5 / vn}cqh`
                        } : void 0, children: Qt.map((p, T) => /* @__PURE__ */ n.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: p.style && /^#[0-9a-f]{6}$/i.test(p.style.color) ? p.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${p.id}`,
                            children: [
                              T > 0 && /* @__PURE__ */ n.jsx("br", {}),
                              p.text
                            ]
                          },
                          p.id
                        )) })
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        className: `aio-layer-mask-pill ${In ? "aio-layer-mask-pill-active" : ""}`,
                        "data-testid": "preview-layer-mask-toggle",
                        "aria-pressed": In,
                        onPointerDown: (p) => p.stopPropagation(),
                        onDoubleClick: (p) => p.stopPropagation(),
                        onClick: (p) => {
                          p.stopPropagation(), Pa((T) => !T);
                        },
                        children: t === "zh-CN" ? "分层/遮罩" : "Layers/Mask"
                      }
                    ),
                    In && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-layer-mask-overlay",
                        "data-testid": "preview-layer-mask-overlay",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ n.jsx("span", { className: "aio-layer-mask-badge", children: t === "zh-CN" ? `图层/遮罩叠层 · ${(a.assetReferences ?? []).filter((p) => p.metadata?.layerRole || p.metadata?.maskJsonPath).length} 项` : `Layers/Mask · ${(a.assetReferences ?? []).filter((p) => p.metadata?.layerRole || p.metadata?.maskJsonPath).length}` })
                      }
                    ),
                    _e && $ && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Cn}%)` },
                              children: /* @__PURE__ */ n.jsx(
                                "canvas",
                                {
                                  ref: on,
                                  width: Hi,
                                  height: Wi,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !Et
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: t === "zh-CN" ? "修改前" : "Before" }),
                          /* @__PURE__ */ n.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: t === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                          /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "aio-split-divider",
                              "data-testid": "split-compare-divider",
                              role: "separator",
                              "aria-orientation": "vertical",
                              "aria-label": t === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                              "aria-valuemin": 0,
                              "aria-valuemax": 100,
                              "aria-valuenow": Cn,
                              tabIndex: 0,
                              style: { left: `${Cn}%` },
                              onMouseDown: (p) => p.stopPropagation(),
                              onDoubleClick: (p) => p.stopPropagation(),
                              onPointerDown: Ia,
                              onPointerMove: ua,
                              onPointerUp: Sa,
                              onPointerCancel: Sa,
                              onKeyDown: (p) => {
                                p.key === "ArrowLeft" ? (p.preventDefault(), M(Math.max(0, Cn - 5))) : p.key === "ArrowRight" && (p.preventDefault(), M(Math.min(100, Cn + 5)));
                              },
                              children: /* @__PURE__ */ n.jsx("span", { className: "aio-split-handle", "aria-hidden": "true", children: "↔" })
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
          _e && $ && /* @__PURE__ */ n.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ n.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Cn,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (p) => M(Number(p.target.value))
              }
            ),
            /* @__PURE__ */ n.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Cn,
              "%）"
            ] })
          ] })
        ] }),
        Yn && !Na && /* @__PURE__ */ n.jsx(
          "div",
          {
            role: "status",
            "data-testid": "preview-media-recovering-banner",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              padding: "6px 10px",
              borderRadius: 6,
              fontSize: 12,
              background: "rgba(56, 189, 248, 0.14)",
              color: "#7dd3fc"
            },
            children: /* @__PURE__ */ n.jsxs("span", { children: [
              "正在重新加载素材…（第 ",
              Math.max(1, Ue.attempt),
              "/",
              qa,
              " 次）"
            ] })
          }
        ),
        Na && /* @__PURE__ */ n.jsxs(
          "div",
          {
            role: "alert",
            "data-testid": "preview-video-error-banner",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              padding: "6px 10px",
              borderRadius: 6,
              fontSize: 12,
              background: "rgba(248, 113, 113, 0.15)",
              color: "#f87171"
            },
            children: [
              /* @__PURE__ */ n.jsx("span", { children: Na.messageZh }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: Ye,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !Ot && (ie.status === "blocked" || ie.status === "error") && /* @__PURE__ */ n.jsxs(
          "div",
          {
            role: "status",
            "data-testid": "preview-audio-status-banner",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              padding: "6px 10px",
              borderRadius: 6,
              fontSize: 12,
              background: ie.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: ie.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ n.jsx("span", { children: ie.message ?? (ie.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: ue,
                  children: ie.status === "blocked" ? "启用音频" : "重试音频"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-transport-bar", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "aio-transport-left", children: [
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-undo-btn",
                disabled: !D,
                title: "撤销 (Cmd+Z)",
                onClick: w,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !V,
                title: "重做 (Cmd+Shift+Z)",
                onClick: K,
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            )
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "aio-transport-center", children: [
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "preview-play-btn",
                onClick: A,
                children: I ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ot ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Ot,
                "aria-label": Ot ? t === "zh-CN" ? "取消静音" : "Unmute" : t === "zh-CN" ? "静音预览" : "Mute",
                title: Ot ? t === "zh-CN" ? "取消静音" : "Unmute preview" : t === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => va((p) => !p),
                children: Ot ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ n.jsx(
              Nl,
              {
                subscribePlayhead: C,
                getPlayhead: N,
                fallbackPlayhead: we
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((p) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${re === p ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${p}`,
              onClick: () => ne(p),
              children: p
            },
            p
          )) })
        ] })
      ]
    }
  );
}), Ml = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Kl({ project: e, clip: t, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: l, openSettings: f, focusPrompt: v }) {
  const [h, m] = c.useState(!1), [g, b] = c.useState([]), [k, C] = c.useState(""), N = c.useRef(null);
  c.useEffect(() => {
    v && N.current?.focus();
  }, [v]);
  const [I, D] = c.useState(5), [V, q] = c.useState("480p"), [$, y] = c.useState("16:9"), [O, L] = c.useState(!1), [te, H] = c.useState({}), [S, x] = c.useState(), [A, w] = c.useState(!1), [K, R] = c.useState(), z = e.modelPoolConfig ?? co, M = c.useMemo(() => lo(z.customFalEndpoints).filter((Z) => Z.modality === "video" && z.enabledModelIds.includes(Z.modelId)), [z]), P = t?.id ?? "new-shot", re = c.useMemo(() => {
    const Z = g.filter((Ie) => M.some((Te) => Te.modelId === Ie)), de = (Ie) => te[Ie]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: P,
      prompt: k.trim(),
      endpointIds: (Z.length ? Z : M.slice(0, 1).map((Ie) => Ie.modelId)).slice(0, h ? 3 : 1),
      dispatchMode: h ? "multi_model" : "single",
      durationSec: I,
      resolution: V,
      aspectRatio: $,
      audio: O,
      startImageUrl: te.startImageUrl?.trim() || void 0,
      endImageUrl: te.endImageUrl?.trim() || void 0,
      videoUrl: te.videoUrl?.trim() || void 0,
      referenceImageUrls: de("referenceImageUrls"),
      referenceVideoUrls: de("referenceVideoUrls"),
      referenceAudioUrls: de("referenceAudioUrls")
    };
  }, [k, M, g, h, P, e.id, I, V, $, O, te]);
  c.useEffect(() => {
    if (!s || !a || !i || !re.prompt || !re.endpointIds.length || !re.durationSec || re.durationSec < 2 || re.durationSec > 45) return;
    let Z = !0;
    const de = setTimeout(() => {
      i(re).then((Ie) => {
        Z && x({ request: re, quote: Ie });
      }).catch(() => {
        Z && x({ request: re, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      Z = !1, clearTimeout(de);
    };
  }, [s, a, i, re, e.costLedger, e.budgetGuard]);
  const ne = S?.request === re ? S.quote : void 0, Y = ne?.ok ? ne.reservedCostUsd : ne?.estimatedCostUsd, le = e.tracks.filter((Z) => Z.kind === "take-candidates").flatMap((Z) => Z.clips.flatMap((de) => de.takes.filter((Ie) => Ie.mediaRef.metadata?.gatewayProviderId === "fal").map((Ie) => ({ carrier: de, take: Ie })))), me = async () => {
    if (!(A || !ne?.ok)) {
      w(!0), R(void 0);
      try {
        R(await r({ ...re, confirmedMaxCostUsd: ne.reservedCostUsd }));
      } catch {
        R({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        w(!1);
      }
    }
  };
  return /* @__PURE__ */ n.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ n.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ n.jsx("textarea", { ref: N, value: k, maxLength: 4e3, disabled: A, onChange: (Z) => C(Z.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ n.jsxs("fieldset", { disabled: A, children: [
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: h, onChange: (Z) => m(Z.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ n.jsxs(
          "select",
          {
            multiple: h,
            value: h ? [...re.endpointIds] : re.endpointIds[0] ?? "",
            onChange: (Z) => b(Array.from(Z.target.selectedOptions, (de) => de.value).slice(0, 3)),
            children: [
              !M.length && /* @__PURE__ */ n.jsx("option", { value: "", children: "未启用视频模型" }),
              M.map((Z) => /* @__PURE__ */ n.jsx("option", { value: Z.modelId, children: Z.displayName }, Z.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "搜索与启用模型" }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ n.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (Z) => D(Number(Z.target.value)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ n.jsx("select", { value: V, onChange: (Z) => q(ui.parse(Z.target.value)), children: ui.options.map((Z) => /* @__PURE__ */ n.jsx("option", { children: Z }, Z)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ n.jsx("select", { value: $, onChange: (Z) => y(mi.parse(Z.target.value)), children: mi.options.map((Z) => /* @__PURE__ */ n.jsx("option", { children: Z }, Z)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: O, onChange: (Z) => L(Z.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ n.jsxs("details", { children: [
        /* @__PURE__ */ n.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Ml.map(([Z, de]) => /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
          de,
          /* @__PURE__ */ n.jsx(
            "input",
            {
              value: te[Z] ?? "",
              placeholder: Z.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (Ie) => H({ ...te, [Z]: Ie.target.value })
            }
          )
        ] }, Z))
      ] }),
      /* @__PURE__ */ n.jsxs("p", { "aria-live": "polite", children: [
        Y !== void 0 && `预占 $${Y.toFixed(2)} · `,
        ne?.ok ? "预算充足" : ne?.messageZh ?? "填写生成参数后显示预算与费用。",
        ne?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void me(), disabled: !ne?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ n.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (A || K) && /* @__PURE__ */ n.jsx("p", { role: "status", children: A ? "正在生成并下载候选镜头…" : K?.messageZh }),
    K?.lanes?.filter((Z) => !Z.ok).map((Z) => /* @__PURE__ */ n.jsxs("small", { children: [
      Z.endpointId,
      "：",
      Z.errorMessage ?? "生成失败"
    ] }, Z.endpointId)),
    le.map(({ carrier: Z, take: de }) => /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx("span", { children: de.label }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => l(Z.id, de.id), children: "预览" }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => o(de.id), children: "采用到主轨 V1" })
    ] }, de.id))
  ] });
}
export {
  Hl as A,
  Pl as B,
  Kl as F,
  Tc as G,
  Wl as M,
  Gc as N,
  Vl as P,
  Al as S,
  el as V,
  Dl as a,
  cs as b,
  Ec as c,
  Bl as d,
  Eo as e,
  Rc as f,
  Ja as g,
  Fl as h,
  gi as i,
  hs as j,
  Ll as k,
  Ce as l,
  Ol as m,
  dr as n,
  Zl as o,
  El as p,
  zl as q,
  bi as r,
  Ul as s,
  Do as t,
  $l as u,
  $s as v,
  Qc as w,
  Gi as x,
  Xi as y
};
