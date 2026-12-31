/* Bundled offline from IcestoneTech/video-studio-core@750caf8987c2e138a02ca478928b9b264d376f3b (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { U as bs, y as ge, x as mi, X as Vs, Y as to, o as Wo, u as Zo, createRationalTime as In, z as no, v as _s, getProjectTimelines as hi, getActiveTimelineId as fi, isTrackHidden as Ia, Z as wa, _ as Vo, $ as Ko, createTimeRange as er, a0 as Rs, a1 as tr, a2 as nr, a3 as qo, AESTHETIC_DIMENSION_KEYS as Go, AESTHETIC_DIMENSION_SPECS as Xo, a4 as Jo, a5 as ar, a6 as Yo, BROADCAST_MENTION_ALIASES as Qo, a7 as ec, a8 as tc, a9 as nc, isBuiltinDirectorSkillId as sr, aa as ac, trackParticipates as ca, ab as sc, ac as ic, B as ir, getMathExplainerTemplate as rr, e as rc, d as oc, ad as cc, ae as lc, H as or, i as cr } from "./core-schema.js";
import { A as dc, s as uc, C as mc, a as hc, b as fc, c as pc, M as bc } from "./workbench-modals.js";
import { c as gc, a as vc, e as ao, N as xc, r as Ks, C as yc, b as qs, W as kc, p as Nc, d as Cc, f as Ms, g as Sc, h as Ic, i as wc, j as lr, k as Mc, l as jc, m as Tc, n as _c } from "./ovs-engines.js";
const Rc = gc();
function $s(e) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...Rc])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function dr(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: ao(e) };
  } catch (n) {
    return n instanceof xc ? {
      ok: !1,
      errorCode: n.code,
      errorMessage: n.message,
      nodeIds: n.nodeIds
    } : {
      ok: !1,
      errorCode: "UNKNOWN_ERROR",
      errorMessage: n instanceof Error ? n.message : String(n),
      nodeIds: []
    };
  }
}
function ur() {
  return new kc();
}
function Dd(e) {
  return Nc(e);
}
function so(e, n, s) {
  const a = e ? n?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? n?.[s.fromSeed] : a, r = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function pi(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = vc(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(n, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const c = n * 0.075, p = n - 2 * c, g = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(c, 0, p, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${g * 0.036}px monospace`, r.fillText(`STORYBOARD · ${bs(e.timelineStart)} · ${ge(e.sourceRange.duration).toFixed(2)}s`, c, s * 0.14, p), r.fillStyle = "#f1ede7", r.font = `600 ${g * 0.08}px system-ui`;
  const h = [""];
  for (const { segment: f } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const v = h.length - 1, b = h[v] + f;
    if (r.measureText(b).width <= p) h[v] = b;
    else if (v === 0 && h[v] && r.measureText(f).width <= p) h.push(f.trimStart());
    else {
      let N = h[v].trimEnd();
      for (; N.includes(" ") && r.measureText(N + "…").width > p; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const S = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), (C) => C.segment);
      for (; S.length && r.measureText(S.join("") + "…").width > p; ) S.pop();
      h[v] = S.join("") + "…";
      break;
    }
  }
  return h.forEach((f, v) => r.fillText(f, c, s * (0.25 + v * 0.092), p)), r.fillStyle = "#c3bbb1", r.font = `${g * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", c, s * (0.26 + h.length * 0.092), p), r.restore(), { width: n, height: s, data: r.getImageData(0, 0, n, s).data };
}
function mr(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = so(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : pi(e.activeClip, n, s);
  if (r) {
    const p = { graph: e.graph, sourceFrame: r, luts: $s(e.luts) };
    return e.renderer?.renderFrame(p) ?? Ks(p, e.capability);
  }
  if (!i)
    return {
      frame: qs(n, s, [10, 14, 24, 255]),
      plan: ao(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? yc,
      renderTimeMs: 0
    };
  const { source: o } = i, c = $s(e.luts);
  if (a) {
    const p = i.from && !a.fadeFromBlack ? i.from : qs(n, s, [10, 14, 24, 255]), g = i.to && !a.fadeToBlack ? i.to : qs(n, s, [10, 14, 24, 255]), h = e.graph.nodes.find((v) => v.kind === "output"), f = h ? e.graph.edges.find((v) => v.toNodeId === h.id) : void 0;
    if (h && f) {
      const v = {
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
          ...e.graph.edges.filter((b) => b.id !== f.id),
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
            toNodeId: h.id,
            toPort: f.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: v,
        sourceFrame: p,
        secondarySources: { secondary: g },
        luts: c
      }) : Ks(
        {
          graph: v,
          sourceFrame: p,
          secondarySources: { secondary: g },
          luts: c
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: o,
    luts: c
  }) : Ks(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: c
    },
    e.capability
  );
}
function io(e) {
  return mi(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Fd(e, n) {
  const [s, a] = d.useState();
  d.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let g = !0;
    const h = mi(e.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(h.map(async (v) => {
      if (v.mediaRef.kind === "missing") f.add(v.id);
      else try {
        await n(v.mediaRef.uri);
      } catch {
        f.add(v.id);
      }
    })).then(() => {
      g && a({ project: e, ids: f });
    }), () => {
      g = !1;
    };
  }, [e, n]);
  const { video: i, audio: r, all: o } = mi(e.tracks), c = to(e.tracks, e.settings.fps).length > 0, p = n && s?.project === e ? o.filter((g) => s.ids.has(g.id)) : io(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !i.length && !r.length && !c,
    missing: p,
    draftLabel: p.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Od = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let wi = null;
function Mi(e, n = {}) {
  const s = n.videoCodec ?? "h264_videotoolbox", a = n.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: a,
    videoCodec: s,
    audioCodec: n.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: n.width ?? e.settings.width,
    height: n.height ?? e.settings.height,
    fps: n.fps ?? e.settings.fps,
    bitrateKbps: n.bitrateKbps ?? 18e3,
    pixelFormat: n.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: n.outputFileName ?? `${e.id}-rev${e.revision}.${a}`
  };
}
function $c(e, n, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (f) => f.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (f, v) => f + v.clips.length,
    0
  ), c = e.tracks.reduce((f, v) => f + v.clips.length, 0);
  if (n === "otio") {
    const f = hr(e, "otio", s);
    return {
      format: n,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${a}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: f,
          summary: {
            projectId: e.id,
            revision: e.revision,
            tracks: e.tracks.length,
            clips: c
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
        { label: "Clips", value: String(c) },
        { label: "Schema", value: `OTIO ${f.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const f = hr(e, "fcpxml", s);
    return {
      format: n,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${a}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: f,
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
  const p = Mi(e, s.localRender), g = s.alphaMode ?? "none", h = s.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: p.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: h,
        alphaMode: g,
        localRender: p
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
      { label: "Codec", value: p.videoCodec },
      { label: "Container", value: p.container },
      { label: "Alpha", value: g }
    ]
  };
}
function Gs(e, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : wi;
  if (!a)
    return $c(e, n, s);
  const i = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const f = a.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), v = a.validateOtioDocument(f.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: f.json,
      validationValid: v.valid,
      validationIssues: v.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: f.warnings,
      metrics: [
        { label: "Tracks", value: String(v.summary.trackCount) },
        { label: "Clips", value: String(v.summary.clipCount) },
        { label: "Gaps", value: String(v.summary.gapCount) },
        { label: "Markers", value: String(v.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const f = a.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), v = a.validateFcpxmlDocument(
      f.xml,
      e
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: f.xml,
      validationValid: v.valid,
      validationIssues: v.issues.map((b) => `${b.path}: ${b.message}`),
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
  const r = a.createDefaultLocalRenderSpec(
    e,
    s.localRender
  ), o = s.outputDir ?? ".work/renders";
  let c = s.overlayAssets;
  if (!c && s.captureOverlayAssets) {
    const f = s.captureOverlayAssets(e, r, { outputDir: o });
    f && typeof f == "object" && !("then" in f && typeof f.then == "function") && (c = f);
  }
  const p = c !== void 0 && Object.keys(c).length > 0, g = a.planFfmpegRender(e, r, {
    outputDir: o,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...p ? { commercialMotionOverlayMap: c } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), h = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${g.outputPath}`,
    `# Codec: ${g.videoCodec} (${g.pixelFormat}, alpha=${g.alphaMode}) + ${g.audioCodec}`,
    `# Duration: ${g.durationSeconds.toFixed(2)}s @ ${g.fps} fps (${g.width}x${g.height})`,
    "",
    g.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(g.args, null, 2)
  ];
  return {
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: r.outputFileName,
    mimeType: "text/plain",
    content: h.join(`
`),
    validationValid: g.args.length > 0 && g.executable === "ffmpeg",
    validationIssues: [],
    warnings: g.warnings,
    metrics: [
      { label: "Codec", value: g.videoCodec },
      { label: "Pixel Format", value: g.pixelFormat },
      { label: "Alpha", value: g.alphaMode },
      { label: "argv Tokens", value: String(g.args.length) }
    ]
  };
}
async function Bd(e, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Gs(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : wi, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Mi(e, s.localRender), r = s.outputDir ?? ".work/renders", c = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Gs(e, n, {
      ...s,
      overlayAssets: c
    });
  }
  return Gs(e, n, s);
}
function hr(e, n, s = {}) {
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Vs.parse({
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
  if (n === "fcpxml")
    return Vs.parse({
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
  const r = s.provider !== void 0 ? s.provider : wi, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Mi(e, s.localRender);
  return Vs.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const La = 0.25, Ha = 8, Xs = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ec(e, n) {
  const s = _s(e), a = _s(n);
  return s.num === a.num && s.den === a.den;
}
function bi(e, n) {
  return Ec(e.rate, n) ? { value: e.value, rate: n } : no(e, n, "nearest");
}
function Pd(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const s = n.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function oa(e, n) {
  return bi(e.sourceRange.duration, n).value;
}
function Ac(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const c = o.timelineStart.value + oa(o, s);
      c > i && (i = c);
    }
  return Math.max(a, i);
}
function fr(e, n) {
  if (n === "in")
    return Xs.find((a) => a > e + 1e-6) ?? Ha;
  for (let s = Xs.length - 1; s >= 0; s--) {
    const a = Xs[s];
    if (a < e - 1e-6)
      return a;
  }
  return La;
}
function Dc(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = bi(i.time, n);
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
        const r = bi(i.sourceRange.duration, n);
        for (const o of i.beatMarkers) {
          if (o.time.value < 0 || Wo(o.time, r) > 0) continue;
          const c = Zo(i.timelineStart, o.time, n);
          c.value >= 0 && s.push({
            id: o.id,
            frame: c.value,
            time: c,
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
function Fc(e, n, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, c = Math.max(1, Math.round(r * o)), p = [4, 5, 3, 2].find(
    (v) => c >= v && c % v === 0
  ), g = p ?? (c >= 4 ? 4 : Math.max(1, c)), h = [];
  let f = -1;
  for (let v = 0; v <= a; v += c) {
    v !== f && (h.push({
      frame: v,
      pct: Math.min(100, v / i * 100),
      label: bs(In(v, n)),
      isMajor: !0
    }), f = v);
    for (let b = 1; b < g; b += 1) {
      const N = p ? v + c / p * b : v + Math.round(c * b / g);
      N <= f || N >= v + c || N > a || (h.push({
        frame: N,
        pct: Math.min(100, N / i * 100),
        label: "",
        isMajor: !1
      }), f = N);
    }
  }
  return h;
}
function Oc(e, n = 48) {
  let s = 2166136261;
  for (let r = 0; r < e.length; r++)
    s ^= e.charCodeAt(r), s = Math.imul(s, 16777619);
  const a = [], i = Math.max(8, n);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const o = (s >>> 0) % 1e3 / 1e3, c = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), p = 0.2 + (0.45 * o + 0.3 * c);
    a.push(Number(Math.min(0.95, Math.max(0.18, p)).toFixed(3)));
  }
  return a;
}
const Bc = 550, Pc = 320, Js = 1800, pr = 8e3, gi = 40, Ys = 864e5, js = 9e4, br = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], Wa = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Qs = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function ji(e) {
  let n = 2166136261;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function zc(e) {
  const n = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(n), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(n, s);
  if (a) return n;
  if (i) return s;
}
function ro(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function oo(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function ei(e, n) {
  if (oo(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : br[ji(e) % br.length];
}
function ti(e) {
  return oo(e) ? wa[e].colorHex : Wa[ji(e) % Wa.length];
}
const gr = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function co(e) {
  let n = e.trim().toLowerCase();
  for (; gr.test(n); )
    n = n.replace(gr, "");
  return n;
}
const vi = /\b(clip:[A-Za-z0-9._:-]+|track-hidden:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Lc = {
  add_shot_clip: "track:V1",
  toggle_track: "track:V1",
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
}, Hc = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Uc = /* @__PURE__ */ new Set([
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
]), xi = [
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
], Wc = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Zc = /(https?:\/\/)[^/@\s]+@/gi, Vc = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, ni = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function Kc(e) {
  ni.lastIndex = 0;
  let n;
  const s = [];
  for (; (n = ni.exec(e)) !== null; ) {
    const r = n.index;
    let o = r + n[0].length;
    if (o < e.length) {
      const c = e[o];
      if (c === '"' || c === "'")
        for (o += 1; o < e.length; ) {
          const p = e[o];
          if (p === "\r" || p === `
`) break;
          if (p === "\\") {
            o += o + 1 < e.length && e[o + 1] !== "\r" && e[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, p === c) break;
        }
      else
        for (; o < e.length; ) {
          const p = e[o];
          if (/[\s,;}\]"']/.test(p)) break;
          o += 1;
        }
    }
    s.push({ start: r, end: o }), ni.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function yi(e) {
  return Kc(
    e.replace(Zc, "$1[redacted]@").replace(Wc, "[redacted]")
  ).replace(Vc, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function lo(e, n, s = 0) {
  for (const a of xi) {
    const i = e[a];
    if (typeof i == "string") {
      const r = yi(i);
      r && (n[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (n[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && lo(
        i,
        n,
        s + 1
      );
    }
}
function ki(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (lo(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const p of xi) {
      if (i[p] === void 0) continue;
      JSON.stringify({ ...o, [p]: i[p] }).length <= 200 && (o[p] = i[p]);
    }
    const c = JSON.stringify(o);
    return c === "{}" ? "" : c;
  }
  if (typeof e != "string") return "";
  const n = e.trim();
  if (!n) return "";
  if (n.startsWith("{"))
    try {
      const i = JSON.parse(n);
      if (i && typeof i == "object" && !Array.isArray(i))
        return ki(i);
    } catch {
    }
  const s = {}, a = vi.exec(n);
  a && (s.targetAnchor = a[1]);
  for (const i of xi) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(n);
    if (o && o[2]) {
      const c = yi(o[2]);
      c && (s[i] = c);
    }
  }
  return Object.keys(s).length > 0 ? ki(s) : n.startsWith("{") || n.startsWith("[") ? "" : yi(n).slice(0, 200);
}
function qc(e) {
  if (!e) return null;
  const n = vi.exec(e);
  if (n)
    return n[1];
  let s = null;
  const a = e.trim();
  if (a.startsWith("{"))
    try {
      const v = JSON.parse(a);
      v && typeof v == "object" && !Array.isArray(v) && (s = v);
    } catch {
      s = null;
    }
  const i = (v) => {
    const b = s?.[v];
    return typeof b == "string" && b.trim() ? b.trim() : new RegExp(
      `(?:\\b|")${v}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(e)?.[2]?.trim();
  }, r = i("targetAnchor") ?? i("anchor");
  if (r && vi.test(r))
    return r;
  const o = i("cueId");
  if (o) return `clip:${o}`;
  const c = i("clipId");
  if (c) return `clip:${c}`;
  const p = i("trackCode");
  if (p && /^[VAST][1-9]\d*$/i.test(p))
    return `track:${p.toUpperCase()}`;
  const g = i("trackId");
  if (g) {
    if (i("flag")?.toLowerCase() === "hidden")
      return `track-hidden:${g}`;
    const b = /^trk_?([VAST][1-9]\d*)$/i.exec(g);
    if (b) return `track:${b[1].toUpperCase()}`;
    if (/sub|caption/i.test(g)) return "track:S1";
    if (/audio|bgm|sfx/i.test(g)) return "track:A1";
    if (/take|candidate/i.test(g)) return "track:T1";
    if (/video|main/i.test(g)) return "track:V1";
  }
  const h = i("zone");
  return h === "preview" || h === "split_compare" || h === "pro_inspector" || h === "timeline_tabs" ? `zone:${h}` : i("timelineId") ? "zone:timeline_tabs" : null;
}
function vr(e, n) {
  if (!e) return null;
  const s = co(e);
  if (!s || Uc.has(s))
    return null;
  const a = qc(n), i = Lc[s];
  if (i)
    return a ?? i;
  if (!Hc.has(s))
    return null;
  if (a) return a;
  const r = (n ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function Bn(e, n = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function xr(e, n, s) {
  const a = s ? co(s) : void 0, i = {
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
    toggle_track: "切换轨道状态",
    update_color_grade: "调色审片",
    add_shot_clip: "落轨片段",
    snap_to_beats: "对齐音频节拍"
  }, r = (e ?? "").replace(/\s+/g, " ").trim();
  if (r && /[\u4e00-\u9fff]/.test(r)) {
    const o = r.split(/[。；;\n]/)[0]?.trim() || r;
    return Bn(o, 16);
  }
  if (a && i[a]) return i[a];
  if (r && i[r]) return i[r];
  if (r && !r.startsWith("{") && r.length <= 18 && !/^[0-9a-f-]{16,}$/i.test(r))
    return r;
  switch (n) {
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
function Gc(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((r, o) => ro(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of n)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = ji(r.botId) % Wa.length;
    let c = r.colorHex;
    for (let p = 0; p < Wa.length; p++) {
      const g = Wa[(o + p) % Wa.length];
      if (!s.has(g)) {
        c = g;
        break;
      }
    }
    s.add(c), a.set(r.botId, c);
  }
  return e.map((r) => {
    const o = a.get(r.botId) ?? r.colorHex;
    return o === r.colorHex ? r : { ...r, colorHex: o };
  });
}
function Xc(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Jc(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Xc(s.botId)}`
  });
}
function hs(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  e.forEach((a, i) => {
    const r = n.get(a.targetAnchor) ?? [];
    r.push(i), n.set(a.targetAnchor, r);
  });
  const s = e.map((a) => a);
  for (const a of n.values()) {
    if (a.length < 2) continue;
    a.sort(
      (r, o) => ro(e[r].botId, e[o].botId)
    );
    let i = !1;
    for (let r = 0; r < a.length; r++) {
      const o = e[a[r]].relativeOffset;
      if (!o) {
        i = !0;
        break;
      }
      for (let c = r + 1; c < a.length; c++) {
        const p = e[a[c]].relativeOffset;
        if (!p || Math.abs(o.x - p.x) < 0.16 && Math.abs(o.y - p.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, o) => {
      const c = Qs[o % Qs.length], p = Math.floor(o / Qs.length), g = Math.min(0.92, Math.max(0.08, c.x + p * 0.04)), h = Math.min(0.88, Math.max(0.12, c.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(g.toFixed(2)), y: Number(h.toFixed(2)) }
      };
    });
  }
  return Jc(Gc(s));
}
const Yc = {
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
function fs(e, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function Qc(e, n, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return fs(360 + n * 110 + r * 80, 555 + o * 24, s, a);
  if (e.startsWith("track-hidden:"))
    return fs(132, 540 + n * 32, s, a);
  const c = Yc[e] ?? { x: 480 + n * 90, y: 260 };
  return fs(c.x + (r - 0.5) * 90, c.y + (o - 0.5) * 40, s, a);
}
function el(e, n, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = n.targetAnchor.replace(/"/g, '\\"');
    let o = null;
    if (n.targetAnchor.startsWith("track-hidden:")) {
      const c = n.targetAnchor.slice(13).replace(/"/g, '\\"');
      o = e.querySelector(
        `[data-testid="track-hidden-${c}"]`
      ) ?? e.querySelector(
        `[data-ovs-target="${r}"]`
      );
    } else if (o = e.querySelector(
      `[data-ovs-target="${r}"]`
    ), o && n.targetAnchor.startsWith("track:") && /隐藏轨道|显示轨道/.test(n.actionBubbleZh)) {
      const c = o.querySelector(
        '[data-testid^="track-hidden-"]'
      );
      c && (o = c);
    }
    if (o) {
      const c = e.getBoundingClientRect(), p = o.getBoundingClientRect();
      if (p.width > 0 && p.height > 0) {
        const g = n.relativeOffset?.x ?? 0.5, h = n.relativeOffset?.y ?? 0.5;
        let f = p.left - c.left + p.width * g, v = p.top - c.top + p.height * h;
        const b = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (b) {
          const N = b.getBoundingClientRect();
          if (N.width > 0 && N.height > 0) {
            const S = N.left - c.left + 12, C = Math.max(
              S,
              N.right - c.left - 36
            );
            f = Math.max(S, Math.min(C, f));
            const I = N.top - c.top + 8, E = Math.max(
              I,
              N.bottom - c.top - 24
            );
            v = Math.max(I, Math.min(E, v));
          }
        }
        return fs(f, v, a, i);
      }
    }
  }
  return Qc(
    n.targetAnchor,
    s,
    a,
    i,
    n.relativeOffset
  );
}
function uo(e, n) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - s <= a;
}
function tl(e, n, s) {
  const a = hs(
    e.filter((h) => uo(h, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, c = Math.max(24, r - 320), p = Math.max(24, o - 88), g = [];
  for (let h = 0; h < a.length; h++) {
    const f = a[h];
    let { x: v, y: b } = el(n, f, h, r, o);
    for (let N = 0; N < 6 && g.some(
      (I) => Math.abs(I.point.x - v) < 156 && Math.abs(I.point.y - b) < 42
    ); N++) {
      const C = v + 164;
      C <= c ? v = C : (v = Math.max(12, v - 164), b = Math.min(p, Math.max(12, b + (N % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: f, point: fs(v, b, r, o) });
  }
  return g;
}
function zd(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return hs(s);
  if (s.length === 0) return hs(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return hs(Array.from(i.values()));
}
function yr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    n[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${n[a.kind]}`);
  }
  return s;
}
const nl = [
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
], al = [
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
function kr(e, n, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(n?.[a]))
      return !0;
  return !1;
}
function Ld(e, n) {
  const s = [], a = {};
  let i = 0;
  const r = hi(e), o = hi(n), c = new Map(r.map((x) => [x.id, x])), p = new Map(o.map((x) => [x.id, x])), g = fi(e), h = fi(n), f = g !== h;
  let v = !1;
  for (const x of o) {
    const $ = c.get(x.id);
    $ ? $.name !== x.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Bn(x.name, 8)}`
    }) : (x.id === h && (v = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${Bn(x.name, 8)}`
    }));
  }
  for (const x of r)
    p.has(x.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Bn(x.name, 8)}`
    });
  if (f && !v) {
    const x = p.get(h);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Bn(x?.name ?? h, 8)}`
    });
  }
  const b = f ? c.get(h) : void 0, N = f ? b?.tracks ?? [] : e.tracks, S = e.nodeGraphs, C = new Map(
    N.map((x) => [x.id, x])
  ), I = /* @__PURE__ */ new Map();
  for (const x of N)
    for (const $ of x.clips)
      I.set($.id, $);
  const E = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Set();
  for (const x of n.tracks)
    for (const $ of x.clips) {
      E.set($.id, $);
      for (const w of $.subtitleCues)
        A.add(w.id);
    }
  const q = yr(n.tracks), G = yr(N), k = new Map(
    S.map((x) => [x.id, x])
  ), B = new Map(
    n.nodeGraphs.map((x) => [x.id, x])
  );
  for (const x of n.tracks) {
    const $ = C.get(x.id), w = q.get(x.id) ?? "V1", J = `track:${w}`;
    !$ && x.clips.length === 0 ? (a[x.id] = i++, s.push({
      targetId: x.id,
      maskTargetId: x.id,
      targetAnchor: J,
      role: x.kind === "audio" ? "audio-beat-bot" : x.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${w}`
    })) : $ && Ia(x) !== Ia($) && s.push({
      targetId: `track-hidden:${x.id}`,
      targetAnchor: `track-hidden:${x.id}`,
      role: x.kind === "audio" ? "audio-beat-bot" : x.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "modify",
      actionBubbleZh: Ia(x) ? `隐藏轨道 ${w}` : `显示轨道 ${w}`
    });
    for (const R of x.clips) {
      const K = I.get(R.id);
      if (x.kind === "subtitle") {
        const Be = new Map(
          (K?.subtitleCues ?? []).map((xe) => [xe.id, xe])
        );
        for (const xe of R.subtitleCues) {
          const Le = Be.get(xe.id);
          !K || !Le ? (a[xe.id] = i++, s.push({
            targetId: xe.id,
            maskTargetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (xe.text !== Le.text || JSON.stringify(xe.range) !== JSON.stringify(Le.range)) && s.push({
            targetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "modify",
            actionBubbleZh: "更新字幕"
          });
        }
        if (K)
          for (const xe of K.subtitleCues)
            A.has(xe.id) || s.push({
              targetId: `deleted:${xe.id}`,
              targetAnchor: J,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Bn(xe.text, 8)}`
            });
        continue;
      }
      if (!K) {
        a[R.id] = i++;
        const Be = Bn(R.name, 10);
        x.kind === "audio" ? s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Be}`
        }) : x.kind === "take-candidates" ? s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Be}`
        }) : s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Be}`
        });
        continue;
      }
      const _ = Bn(R.name, 10), X = JSON.stringify(R.mediaRef) !== JSON.stringify(K.mediaRef) || R.activeTakeId !== K.activeTakeId || JSON.stringify(R.takes) !== JSON.stringify(K.takes), ce = JSON.stringify(R.transitionIn) !== JSON.stringify(K.transitionIn) || JSON.stringify(R.transitionOut) !== JSON.stringify(K.transitionOut), oe = JSON.stringify(R.motion3D) !== JSON.stringify(K.motion3D) || JSON.stringify(R.metadata?.commercialMotion) !== JSON.stringify(K.metadata?.commercialMotion) || JSON.stringify(R.metadata?.programmaticMotion) !== JSON.stringify(K.metadata?.programmaticMotion), ie = kr(
        K.metadata,
        R.metadata,
        nl
      ) || JSON.stringify(R.beatMarkers) !== JSON.stringify(K.beatMarkers), de = (Be) => Be ? Be.nodes.filter(
        (xe) => xe.kind !== "color_grade" && xe.kind !== "lut_3d"
      ) : null, pe = R.nodeGraphId !== K.nodeGraphId || JSON.stringify(
        K.nodeGraphId ? de(k.get(K.nodeGraphId)) : null
      ) !== JSON.stringify(
        R.nodeGraphId ? de(B.get(R.nodeGraphId)) : null
      ), L = JSON.stringify(R.postprocessing) !== JSON.stringify(K.postprocessing) || JSON.stringify(R.mathExplainer) !== JSON.stringify(K.mathExplainer) || kr(
        K.metadata,
        R.metadata,
        al
      ) || pe, me = R.name !== K.name, Ne = JSON.stringify(R.timelineStart) !== JSON.stringify(K.timelineStart) || JSON.stringify(R.sourceRange) !== JSON.stringify(K.sourceRange) || R.enabled !== K.enabled || JSON.stringify(R.markers) !== JSON.stringify(K.markers);
      if (X || ce || oe || ie || L || me || Ne) {
        let Be = x.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `调整 ${_}`;
        X ? (Be = x.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `替换镜头 ${_}`) : ce ? (Be = "edit-export-bot", xe = "添加转场动效") : oe ? (Be = "edit-export-bot", xe = "应用动效参数") : ie ? (Be = "audio-beat-bot", xe = `调整音频 ${_}`) : L ? (Be = "visual-grade-bot", xe = `调整效果 ${_}`) : me && (Be = "director-bot", xe = `重命名 ${_}`), s.push({
          targetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: Be,
          kind: "modify",
          actionBubbleZh: xe
        });
      }
    }
  }
  for (const x of N) {
    if (x.kind === "subtitle") continue;
    const $ = q.get(x.id) ?? G.get(x.id) ?? "V1";
    for (const w of x.clips)
      E.has(w.id) || s.push({
        targetId: `deleted:${w.id}`,
        targetAnchor: `track:${$}`,
        role: x.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Bn(w.name, 10)}`
      });
  }
  const U = /* @__PURE__ */ new Map();
  for (const x of S)
    for (const $ of x.nodes)
      ($.kind === "color_grade" || $.kind === "lut_3d") && U.set(`${x.id}:${$.id}`, $.params);
  let P = !1, ee = JSON.stringify(e.luts) !== JSON.stringify(n.luts), M = ee ? "应用 LUT 调色" : "更新调色";
  for (const x of n.nodeGraphs)
    for (const $ of x.nodes) {
      if ($.kind !== "color_grade" && $.kind !== "lut_3d") continue;
      const w = U.get(`${x.id}:${$.id}`);
      if (JSON.stringify(w) !== JSON.stringify($.params)) {
        if (P = !0, $.kind === "lut_3d")
          ee = !0, M = "应用 LUT 调色";
        else if ($.kind === "color_grade") {
          const J = Number($.params.temperature ?? 0), R = Number(w?.temperature ?? 0);
          J > R ? M = "应用暖色调" : J < R ? M = "应用冷色调" : ee || (M = "调整调色参数");
        }
      }
    }
  return (P || ee) && s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    kind: "zone",
    actionBubbleZh: M
  }), n.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    kind: "zone",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: a };
}
function ls(e, n, s, a) {
  const i = a?.find((p) => p.botId === e)?.displayName, r = s?.trim(), c = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return c && c !== e ? c : wa[n].displayNameZh;
}
function Nr(e) {
  const n = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return n ? `✓ 已落轨 ${Bn(n, 12)}` : "✓ 已落轨";
}
function Cr(e, n = gi) {
  if (e.length <= n) return e;
  const s = n - 1, a = e.slice(0, s), i = e.slice(s), r = i[i.length - 1], o = [];
  for (const c of i)
    c.maskTargetIds ? o.push(...c.maskTargetIds) : c.maskTargetId && o.push(c.maskTargetId);
  return a.push({
    ...r,
    ...o.length > 0 ? { maskTargetIds: o } : {}
  }), a;
}
class Hd {
  constructor(n, s) {
    this.onChange = n, this.reducedMotionOverride = s;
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
  syncLiveState(n, s = !0) {
    this.disposed || (this.teamLiveStatus = n.teamLiveStatus, this.roomMessages = n.roomMessages, n.discoveredBots && (this.discoveredBots = n.discoveredBots), this.recompute(Date.now(), s));
  }
  /**
   * Direct live-event hook for real-time Bot tool stream updates (Wave 2B `#1260`).
   * Strictly honors standing redline: non-UI tools and non-running states emit 0 cursors.
   */
  ingestLiveBotToolEvent(n, s = !0) {
    if (this.disposed) return;
    const a = n.botId.trim();
    if (!a) return;
    if (n.status !== "running") {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const i = ki(
      n.argsPreview ?? n.detail
    ), r = i || n.label, o = vr(n.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const c = this.discoveredBots.find((f) => f.botId === a), p = c ? `${c.role ?? ""} ${c.displayName}` : void 0, g = ei(a, p), h = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: n.displayName,
      role: g,
      targetAnchor: o,
      actionBubbleZh: xr(
        n.label ?? i,
        g,
        n.toolName
      ),
      timestampMs: n.timestampMs ?? h
    }), this.recompute(h, s);
  }
  startChoreography(n, s, a = !0) {
    if (this.disposed || n.steps.length === 0) return;
    if (this.isReducedMotion() || this.paused) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const i = Date.now(), r = this.annotateStepsWithActor(n.steps, s);
    if (this.activeChoreo) {
      const h = this.activeChoreo;
      s?.bots?.length && (h.actor = {
        ...h.actor ?? {},
        bots: s.bots
      });
      const f = h.phase === "dwelling", v = h.steps.length, b = [...h.steps];
      let N = Object.keys(h.enteringTargets).length;
      for (const S of r) {
        const I = (S.maskTargetIds ?? (S.maskTargetId ? [S.maskTargetId] : [])).filter(
          (A) => !h.revealedSet.has(A) && h.activeTargetId !== A
        );
        if (!(b.slice(h.stepIndex).some(
          (A) => A.targetId === S.targetId && A.kind === S.kind && A.actionBubbleZh === S.actionBubbleZh
        ) && I.length === 0)) {
          for (const A of I)
            h.pendingSet.add(A), h.enteringTargets[A] === void 0 && (h.enteringTargets[A] = N++);
          b.push({
            ...S,
            maskTargetId: I[0],
            maskTargetIds: I.length > 0 ? I : void 0
          });
        }
      }
      if (b.length === v)
        return;
      if (b.length > gi) {
        const S = b.slice(0, h.stepIndex + 1), C = Cr(
          b.slice(h.stepIndex + 1),
          Math.max(1, gi - S.length)
        );
        h.steps = [...S, ...C];
      } else
        h.steps = b;
      f && v < h.steps.length && (h.phase = "stepping", h.dwellStartedAtMs = void 0, h.stepIndex = v, this.activateCurrentStep(h), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Cr([...r]), c = { ...n.enteringTargets }, p = /* @__PURE__ */ new Set();
    for (const h of o) {
      const f = h.maskTargetIds ?? (h.maskTargetId ? [h.maskTargetId] : []);
      for (const v of f)
        p.add(v);
    }
    const g = {
      steps: o,
      enteringTargets: c,
      pendingSet: p,
      revealedSet: /* @__PURE__ */ new Set(),
      activeTargetId: null,
      actor: s,
      stepIndex: 0,
      phase: "stepping",
      startedAtMs: i
    };
    this.activateCurrentStep(g), this.activeChoreo = g, this.scheduleNextChoreoTick(), this.recompute(i, a);
  }
  annotateStepsWithActor(n, s) {
    if (!s) return [...n];
    const a = n[0]?.role, i = s.botId && s.botId !== "bot" ? s.botId : void 0, r = s.bots ?? this.discoveredBots;
    return n.map((o) => {
      if (o.actorBotId) return o;
      if (i && (n.length === 1 || o.role === a))
        return {
          ...o,
          actorBotId: i,
          actorDisplayName: ls(
            i,
            o.role,
            s.displayName,
            r
          )
        };
      const c = s.roleActors?.[o.role];
      if (c && c.botId !== "bot")
        return {
          ...o,
          actorBotId: c.botId,
          actorDisplayName: c.displayName ?? ls(c.botId, o.role, void 0, r)
        };
      const p = r.find(
        (g) => g.origin === "orca_real_bot" && ei(g.botId, `${g.role ?? ""} ${g.displayName}`) === o.role
      );
      return p ? {
        ...o,
        actorBotId: p.botId,
        actorDisplayName: p.displayName
      } : o;
    });
  }
  activateCurrentStep(n) {
    const s = n.activeTargetId;
    s && n.enteringTargets[s] !== void 0 && n.revealedSet.add(s);
    const a = n.steps[n.stepIndex];
    if (!a) return;
    const i = a.maskTargetIds ?? (a.maskTargetId ? [a.maskTargetId] : []);
    for (const r of i)
      n.pendingSet.delete(r), r !== a.targetId && n.revealedSet.add(r);
    n.pendingSet.delete(a.targetId), n.activeTargetId = a.targetId;
  }
  /**
   * Instant 0ms escape hatch: flushes all queued steps & visual masks so 100% of
   * targets reveal immediately and all choreography timers are cleared.
   */
  flushChoreography(n = !0) {
    this.clearChoreoTimer(), this.activeChoreo && (this.activeChoreo = null, this.recompute(Date.now(), n));
  }
  cancelChoreography(n = !0) {
    this.flushChoreography(n);
  }
  setPaused(n) {
    if (this.disposed || this.paused === n) return;
    if (this.paused = n, n) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), !0);
      return;
    }
    const s = Date.now();
    this.activeChoreo && this.scheduleNextChoreoTick(), this.recompute(s, !0);
  }
  reset(n = !1) {
    if (this.disposed) return;
    this.clearChoreoTimer(), this.activeChoreo = null, this.teamLiveStatus = [], this.roomMessages = [], this.liveToolEvents.clear();
    const s = this.cachedPresence.length > 0 || Object.keys(this.cachedEnteringTargets).length > 0 || this.cachedPendingTargetIds.length > 0 || this.cachedActiveTargetId !== null || this.cachedRevealedTargetIds.length > 0;
    this.cachedPresence = [], this.cachedEnteringTargets = {}, this.cachedPendingTargetIds = [], this.cachedActiveTargetId = null, this.cachedRevealedTargetIds = [], n && s && this.onChange();
  }
  dispose() {
    this.disposed = !0, this.clearChoreoTimer(), this.activeChoreo = null, this.liveToolEvents.clear(), this.cachedPresence = [], this.cachedEnteringTargets = {}, this.cachedPendingTargetIds = [], this.cachedActiveTargetId = null, this.cachedRevealedTargetIds = [];
  }
  clearChoreoTimer() {
    this.choreoTimer !== null && (clearTimeout(this.choreoTimer), this.choreoTimer = null);
  }
  computeStepDelayMs(n, s) {
    const a = n.steps.length, i = Math.max(0, s - n.startedAtMs);
    if (n.phase === "dwelling") {
      const g = Math.max(120, pr - i);
      return Math.min(Js, g);
    }
    const r = Math.max(1, a - n.stepIndex), o = Math.max(
      r * 40,
      pr - Js - i
    ), c = Math.floor(o / r), p = a > 8 ? Pc : Bc;
    return Math.max(40, Math.min(p, c));
  }
  scheduleNextChoreoTick() {
    this.clearChoreoTimer();
    const n = this.activeChoreo;
    if (this.disposed || this.paused || !n) return;
    const s = this.computeStepDelayMs(n, Date.now());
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
  buildWorkingCursors(n) {
    const s = /* @__PURE__ */ new Map();
    for (const o of this.roomMessages)
      o.senderType === "bot" && s.set(o.senderId, o);
    const a = /* @__PURE__ */ new Map();
    for (const o of this.teamLiveStatus)
      a.set(o.botId, o);
    const i = new Map(
      this.discoveredBots.map((o) => [o.botId, o])
    ), r = /* @__PURE__ */ new Map();
    for (const [o, c] of s.entries()) {
      const p = a.get(o);
      if (p && p.state !== "working") continue;
      const g = c.turnTrace?.state;
      if (g !== "working" && g !== "thinking") continue;
      const h = c.turnTrace?.activitySteps ?? [], f = c.turnTrace?.toolCalls ?? [], v = [...h].reverse().find((B) => B.kind === "tool" && B.state === "running"), b = [...f].reverse().find((B) => B.status === "running");
      if (!v && !b) continue;
      const N = v?.toolName ?? b?.toolName, S = v?.detail ?? b?.argsPreview ?? v?.label ?? b?.outputSummary, C = vr(N, S);
      if (!C) continue;
      const I = zc(c);
      if (I === void 0) continue;
      const E = Math.min(I, n);
      if (!p && n - E > js) continue;
      const A = i.get(o), q = A ? `${A.role ?? ""} ${A.displayName}` : void 0, G = ei(o, q), k = p?.state === "working";
      r.set(o, {
        botId: o,
        role: G,
        displayNameZh: ls(
          o,
          G,
          c.senderName,
          this.discoveredBots
        ),
        colorHex: ti(o),
        status: "working",
        targetAnchor: C,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: xr(
          v?.label ?? S,
          G,
          N
        ),
        updatedAtIso: k ? new Date(n).toISOString() : new Date(E).toISOString(),
        ttlMs: k ? Ys : js
      });
    }
    for (const [o, c] of this.liveToolEvents.entries()) {
      const p = a.get(o);
      p && p.state !== "working" || n - c.timestampMs > js || r.set(o, {
        botId: o,
        role: c.role,
        displayNameZh: ls(
          o,
          c.role,
          c.displayName,
          this.discoveredBots
        ),
        colorHex: ti(o),
        status: "working",
        targetAnchor: c.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: c.actionBubbleZh,
        updatedAtIso: new Date(Math.min(c.timestampMs, n)).toISOString(),
        ttlMs: p?.state === "working" ? Ys : js
      });
    }
    return Array.from(r.values());
  }
  buildChoreographyCursors(n) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = s.phase === "dwelling", r = new Date(
      i ? s.dwellStartedAtMs ?? n : n
    ).toISOString(), o = s.actor?.botId, c = s.actor?.bots ?? this.discoveredBots, p = s.steps[0].role, g = /* @__PURE__ */ new Map();
    for (let v = 0; v <= s.stepIndex; v++) {
      const b = s.steps[v], N = !!o && o !== "bot" && (b.role === p || s.steps.length === 1), S = b.actorBotId ?? (N ? o : b.role);
      g.set(S, b);
    }
    const h = a.actorBotId ?? (o && o !== "bot" && (a.role === p || s.steps.length === 1) ? o : a.role), f = [];
    for (const [v, b] of g.entries()) {
      const N = ls(
        v,
        b.role,
        b.actorDisplayName ?? (v === o ? s.actor?.displayName : void 0),
        c
      ), S = v === h, C = i && S || i ? Nr(b.actionBubbleZh) : b.actionBubbleZh;
      f.push({
        botId: v,
        role: b.role,
        displayNameZh: N,
        colorHex: ti(v),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: S && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: C,
        updatedAtIso: r,
        ttlMs: i ? Js : Ys
      });
    }
    return f;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const v of a) r.set(v.botId, v);
    for (const v of i) r.set(v.botId, v);
    const o = hs(Array.from(r.values())), c = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, p = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], g = this.activeChoreo ? this.activeChoreo.activeTargetId : null, h = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], f = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(c) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(p) || this.cachedActiveTargetId !== g || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(h);
    this.cachedPresence = o, this.cachedEnteringTargets = c, this.cachedPendingTargetIds = p, this.cachedActiveTargetId = g, this.cachedRevealedTargetIds = h, s && f && this.onChange();
  }
}
const mo = "ovs.workbench.layout.v1", ho = 356, Na = 304, sl = 580, fo = 312, Ca = 240, il = 540, po = 260, ai = 168, rl = 52, ps = 8, bo = 42, ol = 360, cl = 260, ll = 300, go = {
  compact: 38,
  standard: 52,
  wide: 74
};
function rn(e, n, s) {
  const a = Math.max(n, s), i = Math.round(e);
  return Math.max(n, Math.min(a, i));
}
function vo(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function dl(e, n, s) {
  const a = (n ? ps : 0) + (s ? ps : 0), o = (n ? Na : 0) + (s ? Ca : bo) + a, c = Math.min(
    ol,
    Math.max(cl, e - o)
  );
  return e < 480 ? Math.min(c, Math.max(180, Math.floor(e * 0.45))) : c;
}
function si(e, n, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, o = a?.leftHubActive ?? !0, c = a?.rightDrawerOpen ?? !0, p = (o ? ps : 0) + (c ? ps : 0), g = dl(
    i,
    o,
    c
  ), h = Math.max(
    180,
    Math.min(sl, Math.floor(i * 0.45))
  ), f = Math.max(
    180,
    Math.min(il, Math.floor(i * 0.4))
  );
  let v, b, N, S, C, I;
  if (o && c) {
    const U = Math.max(
      0,
      Math.floor(i - p - g)
    ), P = Math.min(Na, h), ee = Math.min(Ca, f);
    v = rn(s.leftHubWidth, P, h), b = rn(
      s.rightDrawerWidth,
      ee,
      f
    );
    let M = v + b - U;
    if (M > 0) {
      const w = Math.max(0, b - ee), J = Math.min(M, w);
      b -= J, M -= J;
    }
    if (M > 0) {
      const w = Math.max(0, v - P), J = Math.min(M, w);
      v -= J, M -= J;
    }
    if (M > 0) {
      const w = Math.min(M, Math.max(0, b - 160));
      b -= w, M -= w;
    }
    if (M > 0) {
      const w = Math.min(M, Math.max(0, v - 180));
      v -= w, M -= w;
    }
    if (M > 0) {
      const w = Math.min(M, b);
      b -= w, M -= w, v = Math.max(0, v - M);
    }
    const x = Math.max(
      0,
      Math.floor(i - b - p - g)
    ), $ = Math.max(
      0,
      Math.floor(i - v - p - g)
    );
    S = Math.max(v, Math.min(h, x)), N = Math.min(Na, S), I = Math.max(b, Math.min(f, $)), C = Math.min(Ca, I);
  } else if (o) {
    const U = Math.max(
      0,
      Math.floor(
        i - bo - p - g
      )
    );
    S = Math.max(
      Math.min(Na, U),
      Math.min(h, U)
    ), N = Math.min(Na, S), v = rn(s.leftHubWidth, N, S), I = f, C = Math.min(Ca, I), b = rn(s.rightDrawerWidth, C, I);
  } else if (c) {
    const U = Math.max(
      0,
      Math.floor(i - p - g)
    );
    I = Math.max(
      Math.min(Ca, U),
      Math.min(f, U)
    ), C = Math.min(Ca, I), b = rn(s.rightDrawerWidth, C, I), S = h, N = Math.min(Na, S), v = rn(s.leftHubWidth, N, S);
  } else
    S = h, N = Math.min(Na, S), v = rn(s.leftHubWidth, N, S), I = f, C = Math.min(Ca, I), b = rn(s.rightDrawerWidth, C, I);
  const E = rl + ps, A = Math.max(
    0,
    Math.floor(r - E - ai)
  ), q = Math.min(
    ll,
    A
  ), G = Math.max(
    ai,
    Math.floor(r - E - q)
  ), k = Math.min(ai, G), B = rn(
    s.timelineHeight,
    k,
    G
  );
  return {
    leftHubWidth: v,
    rightDrawerWidth: b,
    timelineHeight: B,
    bounds: {
      leftMin: N,
      leftMax: S,
      rightMin: C,
      rightMax: I,
      timelineMin: k,
      timelineMax: G
    }
  };
}
function ul() {
  const e = {
    leftHubWidth: ho,
    rightDrawerWidth: fo,
    timelineHeight: po,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(mo);
    if (!n) return e;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, c = vo(a.trackDensity) ? a.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: r,
      timelineHeight: o,
      trackDensity: c
    };
  } catch {
    return e;
  }
}
function ml(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        mo,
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
function Sr() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Ud(e, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [i, r] = d.useState(
    () => ul()
  ), [o, c] = d.useState(() => Sr()), [p, g] = d.useState("none"), [h, f] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const J = () => {
      const _ = e.current?.getBoundingClientRect(), X = Sr(), ce = _ && Number.isFinite(_.width) && _.width > 0 ? Math.round(_.width) : X.width, oe = _ && Number.isFinite(_.height) && _.height > 0 ? Math.round(_.height) : X.height;
      c(
        (ie) => ie.width === ce && ie.height === oe ? ie : { width: ce, height: oe }
      );
    };
    J(), window.addEventListener("resize", J);
    let R = null;
    return typeof ResizeObserver < "u" && e.current && (R = new ResizeObserver((K) => {
      const _ = K[0];
      if (!_) return;
      const { width: X, height: ce } = _.contentRect;
      if (X > 0 && ce > 0) {
        const oe = Math.round(X), ie = Math.round(ce);
        c(
          (de) => de.width === oe && de.height === ie ? de : { width: oe, height: ie }
        );
      }
    }), R.observe(e.current)), () => {
      window.removeEventListener("resize", J), R?.disconnect();
    };
  }, [e]);
  const v = d.useMemo(
    () => si(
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: S, timelineHeight: C } = v, I = i.trackDensity, E = go[I], A = d.useCallback(
    (J) => {
      r((R) => {
        const K = J(R);
        return ml(K), K;
      });
    },
    []
  ), q = d.useCallback(
    (J) => {
      Number.isFinite(J) && A((R) => {
        const K = si(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), _ = rn(
          J,
          K.bounds.leftMin,
          K.bounds.leftMax
        ), X = s && a && R.rightDrawerWidth > K.rightDrawerWidth ? K.rightDrawerWidth : R.rightDrawerWidth;
        return R.leftHubWidth === _ && R.rightDrawerWidth === X ? R : { ...R, leftHubWidth: _, rightDrawerWidth: X };
      });
    },
    [o.width, o.height, s, a, A]
  ), G = d.useCallback(() => {
    q(ho);
  }, [q]), k = d.useCallback(
    (J) => {
      Number.isFinite(J) && A((R) => {
        const K = si(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), _ = rn(
          J,
          K.bounds.rightMin,
          K.bounds.rightMax
        ), X = s && a && R.leftHubWidth > K.leftHubWidth ? K.leftHubWidth : R.leftHubWidth;
        return R.rightDrawerWidth === _ && R.leftHubWidth === X ? R : { ...R, leftHubWidth: X, rightDrawerWidth: _ };
      });
    },
    [o.width, o.height, s, a, A]
  ), B = d.useCallback(() => {
    k(fo);
  }, [k]), U = d.useCallback(
    (J) => {
      if (!Number.isFinite(J)) return;
      const R = rn(
        J,
        b.timelineMin,
        b.timelineMax
      );
      A(
        (K) => K.timelineHeight === R ? K : { ...K, timelineHeight: R }
      );
    },
    [b.timelineMin, b.timelineMax, A]
  ), P = d.useCallback(() => {
    const J = rn(
      po,
      b.timelineMin,
      b.timelineMax
    );
    A((R) => ({ ...R, timelineHeight: J }));
  }, [b.timelineMin, b.timelineMax, A]), ee = d.useCallback(
    (J) => {
      vo(J) && A(
        (R) => R.trackDensity === J ? R : { ...R, trackDensity: J }
      );
    },
    [A]
  ), M = d.useCallback(() => {
    g((J) => J === "preview" ? "none" : "preview");
  }, []), x = d.useCallback(() => {
    g((J) => J === "timeline" ? "none" : "timeline");
  }, []), $ = d.useCallback(() => {
    g("none");
  }, []), w = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${S}px`,
      "--aio-timeline-height": `${C}px`,
      "--aio-track-row-height": `${E}px`
    }),
    [N, S, C, E]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: S,
    timelineHeight: C,
    trackDensity: I,
    trackRowHeight: E,
    bounds: b,
    expandedZone: p,
    isResizing: h,
    layoutStyle: w,
    setLeftHubWidth: q,
    resetLeftHubWidth: G,
    setRightDrawerWidth: k,
    resetRightDrawerWidth: B,
    setTimelineHeight: U,
    resetTimelineHeight: P,
    setTrackDensity: ee,
    toggleExpandPreview: M,
    toggleExpandTimeline: x,
    restoreExpandedZone: $,
    setIsResizing: f
  };
}
const Ir = 8, wr = 10, Es = "data-ovs-preview-media-host";
function hl() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Es}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Es, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function Sa(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = hl();
  i && e.parentElement !== i && i.appendChild(e);
}
function fl(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(Es) === "true" && n.childElementCount === 0 && n.remove());
}
function Ni(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function ra(e) {
  Ni(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  fl(e);
}
function Mr(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class pl {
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
  countKind(n) {
    let s = 0;
    for (const a of this.entries)
      a.kind === n && (s += 1);
    return s;
  }
  evictOne(n, s) {
    const i = this.entries.filter((r) => r.kind === n && r.ownerId === null && r.pinnedBy.size === 0).sort((r, o) => r.lastUsedSeq - o.lastUsedSeq)[0] ?? (s ? this.entries.filter((r) => r.kind === n && r.ownerId === null).sort((r, o) => r.lastUsedSeq - o.lastUsedSeq)[0] : void 0);
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), ra(i.element), !0) : !1;
  }
  acquire(n, s, a, i) {
    const r = this.entries.find((f) => f.ownerId === n);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((f) => f.id !== r.id), ra(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, Sa(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(n);
    const o = this.entries.filter((f) => f.ownerId === null && f.kind === a && f.url === s).sort((f, v) => v.lastUsedSeq - f.lastUsedSeq);
    for (const f of o)
      f.element.error !== null && (this.entries = this.entries.filter((v) => v.id !== f.id), ra(f.element));
    const c = this.entries.filter((f) => f.ownerId === null && f.kind === a && f.url === s).sort((f, v) => v.lastUsedSeq - f.lastUsedSeq)[0];
    if (c)
      return this.poolHits += 1, c.ownerId = n, c.lastUsedSeq = ++this.seqCounter, Ni(c.element), c.element.playbackRate = 1, Sa(c.element, a, i?.clipId, i?.role), { entry: c, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const p = a === "video" ? Ir : wr;
    for (; this.countKind(a) >= p && this.evictOne(a, !0); )
      ;
    const g = document.createElement(a);
    g.crossOrigin = "anonymous", g.preload = "auto", g.playbackRate = 1, a === "video" && (g.playsInline = !0), Sa(g, a, i?.clipId, i?.role);
    const h = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: g,
      ownerId: n,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(h), g.src = s, { entry: h, hit: !1, reusedSameOwner: !1 };
  }
  release(n) {
    const s = this.entries.find((a) => a.ownerId === n);
    if (s) {
      Ni(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, Sa(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(n, s, a, i) {
    const r = this.entries.find((h) => h.kind === a && h.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((h) => h.id !== r.id), ra(r.element);
      else {
        if (r.pinnedBy.add(n), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const h = Mr(r.element, i);
          Math.abs(r.element.currentTime - h) > 0.05 && (r.element.currentTime = h);
        }
        return;
      }
    const o = a === "video" ? Ir : wr;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const c = document.createElement(a);
    c.crossOrigin = "anonymous", c.preload = "auto", c.muted = !0, c.playbackRate = 1, a === "video" && (c.playsInline = !0), Sa(c, a, void 0, "lookahead");
    const p = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: c,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([n]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(p);
    const g = () => {
      if (p.ownerId === null && c.readyState >= 1) {
        const h = Mr(c, i);
        Math.abs(c.currentTime - h) > 2e-3 && (c.currentTime = h);
      }
    };
    c.onloadedmetadata = g, c.src = s, c.readyState >= 1 && g();
  }
  syncLookaheadPins(n) {
    const s = new Set(n.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const i of a.pinnedBy)
        s.has(i) || a.pinnedBy.delete(i);
      a.ownerId === null && Sa(
        a.element,
        a.kind,
        void 0,
        a.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
    for (const a of n)
      this.prewarmLookahead(a.pinId, a.url, a.kind, a.seekTimeSec);
  }
  evictByUrl(n) {
    if (!n) return 0;
    let s = 0;
    const a = [];
    for (const i of this.entries)
      i.url === n ? (ra(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(n) {
    const s = this.entries.findIndex((i) => i.ownerId === n);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (ra(a.element), !0) : !1;
  }
  pruneUnusedUrls(n) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !n.has(a.url) ? ra(a.element) : s.push(a);
    this.entries = s;
  }
  getStats() {
    let n = 0, s = 0;
    for (const a of this.entries)
      a.kind === "video" ? n += 1 : s += 1;
    return {
      hits: this.poolHits,
      misses: this.poolMisses,
      videoPoolSize: n,
      audioPoolSize: s
    };
  }
  disposeAll() {
    for (const n of this.entries)
      ra(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${Es}="true"]`).forEach((n) => n.remove());
  }
}
const Me = new pl();
function Ti(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const la = /^ovs-media:\/\/local\/[a-f0-9]+$/, xo = [400, 1200, 2500], bl = xo.length;
function gl(e) {
  if (typeof e == "string")
    return la.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const n = e, s = typeof n.playbackUrl == "string" && la.test(n.playbackUrl) ? n.playbackUrl : null, a = typeof n.cause == "string" ? n.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function _i(e, n, s, a) {
  const i = d.useRef(/* @__PURE__ */ new Map()), r = d.useRef(!0), o = d.useRef(a), [c, p] = d.useState({}), g = d.useRef({ invalidateFn: e, resolveFn: n });
  g.current = { invalidateFn: e, resolveFn: n };
  const h = d.useCallback(() => {
    for (const C of i.current.values())
      C.timer !== null && (clearTimeout(C.timer), C.timer = null), C.gen += 1, C.inFlight = !1;
    i.current.clear();
  }, []);
  d.useEffect(() => (r.current = !0, () => {
    r.current = !1, h();
  }), [h]), d.useEffect(() => {
    o.current !== a && (o.current = a, h(), p({}), s({}));
  }, [a, h, s]);
  const f = d.useCallback(
    (C) => {
      const I = /* @__PURE__ */ new Set();
      for (const E of C) {
        if (!E.uri) continue;
        const A = `${E.clipId}\0${E.uri}`;
        I.add(A);
        let q = i.current.get(A);
        q || (q = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(A, q)), E.url && la.test(E.url) && (q.lastNonEmptyUrl !== void 0 && q.lastNonEmptyUrl !== E.url ? q.autoRetryResolvedUrl === E.url ? (q.autoRetryResolvedUrl = void 0, q.lastNonEmptyUrl = E.url) : (q.timer !== null && (clearTimeout(q.timer), q.timer = null), q.gen += 1, q.attempt = 0, q.inFlight = !1, q.exhausted = !1, q.autoRetryResolvedUrl = void 0, q.lastNonEmptyUrl = E.url) : q.lastNonEmptyUrl === void 0 && (q.lastNonEmptyUrl = E.url));
      }
      for (const [E, A] of i.current.entries())
        I.has(E) || (A.timer !== null && (clearTimeout(A.timer), A.timer = null), A.gen += 1, A.inFlight = !1, i.current.delete(E));
    },
    []
  ), v = d.useCallback((C, I) => {
    if (!I) return !1;
    const E = i.current.get(`${C}\0${I}`);
    return E ? E.timer !== null || E.inFlight || E.exhausted : !1;
  }, []), b = d.useCallback((C, I) => {
    if (!I) return;
    const E = i.current.get(`${C}\0${I}`);
    E && (E.timer !== null && (clearTimeout(E.timer), E.timer = null), E.attempt = 0, E.inFlight = !1, E.exhausted = !1, E.autoRetryResolvedUrl = void 0);
  }, []), N = d.useCallback((C, I) => {
    if (!I) return;
    const E = i.current.get(`${C}\0${I}`);
    E && (E.timer !== null && (clearTimeout(E.timer), E.timer = null), E.gen += 1, E.attempt = 0, E.inFlight = !1, E.exhausted = !1, E.autoRetryResolvedUrl = void 0);
  }, []), S = d.useCallback(
    (C, I, E, A, q) => {
      if (!I) {
        q?.();
        return;
      }
      const G = `${C}\0${I}`;
      let k = i.current.get(G);
      if (k || (k = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(G, k)), k.timer !== null || k.inFlight) return;
      if (k.exhausted || k.attempt >= bl) {
        k.exhausted = !0, q?.();
        return;
      }
      const { invalidateFn: B, resolveFn: U } = g.current;
      if (!B && !U) {
        k.exhausted = !0, q?.();
        return;
      }
      const P = xo[k.attempt];
      k.attempt += 1;
      const ee = k.gen;
      k.timer = setTimeout(() => {
        if (k.timer = null, !r.current || k.gen !== ee) return;
        const { invalidateFn: M, resolveFn: x } = g.current, $ = M ? M(I, { forceRefresh: !0 }) : x ? x(I) : null;
        if (!$) {
          k.exhausted = !0, q?.();
          return;
        }
        k.inFlight = !0, $.then(
          (w) => {
            if (!r.current || k.gen !== ee) return;
            k.inFlight = !1;
            const J = gl(w);
            if (J.playbackUrl) {
              k.autoRetryResolvedUrl = J.playbackUrl, (!A || !M) && s(
                (R) => R[E] === J.playbackUrl ? R : { ...R, [E]: J.playbackUrl }
              ), p((R) => ({ ...R, [C]: (R[C] ?? 0) + 1 }));
              return;
            }
            if (J.cause === "unauthorized") {
              k.exhausted = !0, q?.();
              return;
            }
            J.cause !== "transcoding" && S(C, I, E, A, q);
          },
          () => {
            !r.current || k.gen !== ee || (k.inFlight = !1, S(C, I, E, A, q));
          }
        );
      }, P);
    },
    [s]
  );
  return {
    reloadNonces: c,
    syncSpecs: f,
    isRetryingOrExhausted: v,
    markSuccess: b,
    resetForManualRetry: N,
    scheduleRetry: S
  };
}
function Ri(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function vl(e) {
  const n = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return n.includes("UNAUTHORIZED") || n.includes("SANDBOX_VIOLATION") || n.includes("INVALID_FILE_PATH") || n.includes("EACCES") || n.includes("EPERM") ? "unauthorized" : n.includes("ENOENT") || n.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function jr(e) {
  const n = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function yo(e, n, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && n?.({ status: "playing" });
      },
      (a) => {
        s && n?.(jr(a));
      }
    );
  } catch (a) {
    s && n?.(jr(a));
  }
}
function $i(e, n) {
  return e ? ge(e.sourceRange.startTime) + Math.min(Math.max(0, ge(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function Tr(e, n, s, a, i, r, o, c, p, g = !1, h) {
  const f = `decoded_${d.useId()}`, v = Ti(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", N = v ? o?.[v] : void 0, [S, C] = d.useState(), I = N ?? (S?.uri === v && S?.projectFilePath === p ? S?.url : void 0), [E, A] = d.useState(), q = d.useRef(null), G = $i(e, n), k = h?.volume ?? 1, B = h?.onAudioStatus, U = h?.retrySignal ?? 0, P = h?.mediaReloadSignal ?? 0, ee = h?.suppressAutoResolve === !0, M = h?.zeroCopy === !0, x = d.useRef({
    sourceTime: G,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: B,
    onReadyChange: h?.onReadyChange,
    onFrameAvailable: h?.onFrameAvailable,
    onError: h?.onError,
    onGetImageDataCall: h?.onGetImageDataCall,
    liveHandleRef: h?.liveHandleRef,
    clipId: e?.id
  });
  return x.current = {
    sourceTime: G,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: B,
    onReadyChange: h?.onReadyChange,
    onFrameAvailable: h?.onFrameAvailable,
    onError: h?.onError,
    onGetImageDataCall: h?.onGetImageDataCall,
    liveHandleRef: h?.liveHandleRef,
    clipId: e?.id
  }, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []), d.useEffect(() => {
    if (!v || N || !c || ee) return;
    let $ = !0;
    return c(v).then((w) => {
      if ($) {
        if (!w || !la.test(w)) {
          C(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
            uri: v,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        C({ uri: v, url: w, projectFilePath: p });
      }
    }).catch((w) => {
      $ && (C(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
        uri: v,
        kind: b ? "image" : "video",
        cause: vl(w),
        message: w instanceof Error ? w.message : String(w)
      }));
    }), () => {
      $ = !1;
    };
  }, [v, N, c, p, ee, b]), d.useEffect(() => {
    if (!I || !la.test(I)) {
      x.current.liveHandleRef && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onAudioStatus?.({ status: "idle" }), N !== void 0 && x.current.onError?.({
        uri: v,
        url: N,
        kind: b ? "image" : "video",
        cause: "expired"
      });
      return;
    }
    if (b) {
      x.current.onAudioStatus?.({ status: "idle" });
      const ie = new Image();
      if (ie.crossOrigin = "anonymous", M) {
        let L = !1;
        const me = () => {
          L || ie.naturalWidth > 0 && ie.naturalHeight > 0 && (L = !0, x.current.liveHandleRef && (x.current.liveHandleRef.current = {
            clipId: x.current.clipId,
            url: I,
            kind: "image",
            element: ie,
            ready: !0
          }), x.current.onReadyChange?.(!0), x.current.onFrameAvailable?.());
        };
        return x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "image",
          element: ie,
          ready: !1
        }), ie.onload = me, ie.onerror = () => {
          C(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: v, url: I, kind: "image", cause: "decode_failed" });
        }, x.current.onReadyChange?.(!1), ie.src = I, ie.complete && ie.naturalWidth > 0 && me(), () => {
          ie.onload = null, ie.onerror = null, ie.removeAttribute("src"), x.current.liveHandleRef?.current?.element === ie && (x.current.liveHandleRef.current = null);
        };
      }
      const de = document.createElement("canvas");
      de.width = i, de.height = r;
      const pe = de.getContext("2d", { willReadFrequently: !0 });
      return pe ? (ie.onload = () => {
        const L = ie.naturalWidth, me = ie.naturalHeight;
        if (!L || !me) return;
        const Ne = Math.min(i / L, r / me);
        g ? pe.clearRect(0, 0, i, r) : (pe.fillStyle = "#000", pe.fillRect(0, 0, i, r)), pe.drawImage(ie, (i - L * Ne) / 2, (r - me * Ne) / 2, L * Ne, me * Ne), x.current.onGetImageDataCall?.(), A({ url: I, frame: pe.getImageData(0, 0, i, r) });
      }, ie.onerror = () => {
        C(void 0), x.current.onError?.({ uri: v, url: I, kind: "image", cause: "decode_failed" });
      }, ie.src = I, () => {
        ie.onload = null, ie.onerror = null, ie.removeAttribute("src");
      }) : void 0;
    }
    const { entry: $ } = Me.acquire(f, I, "video", {
      clipId: x.current.clipId,
      role: g ? "overlay" : "primary"
    }), w = $.element;
    if (q.current = w, M) {
      let ie = !1;
      const de = (L = !1) => {
        const me = w.readyState >= 2 && !w.seeking;
        x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "video",
          element: w,
          ready: me
        }), me && !ie && (ie = !0, x.current.onReadyChange?.(!0)), L && me && x.current.onFrameAvailable?.();
      }, pe = () => {
        de(!0), x.current.playing && w.paused && Vt(w, x.current);
      };
      return w.onloadedmetadata = () => {
        Vt(w, x.current, !0), de(!1);
      }, w.onloadeddata = pe, w.oncanplay = pe, w.onseeked = () => de(!0), w.onerror = () => {
        ie = !1, Me.evictByUrl(I), C(void 0), x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: v, url: I, kind: "video", cause: "decode_failed" });
      }, Vt(w, x.current, !0), de(!1), ie || x.current.onReadyChange?.(!1), () => {
        q.current = null, x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), Me.release(f), x.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const J = document.createElement("canvas");
    J.width = i, J.height = r;
    const R = J.getContext("2d", { willReadFrequently: !0 });
    if (!R) {
      Me.release(f);
      return;
    }
    const K = (ie, de, pe) => {
      if (!de || !pe) return;
      const L = Math.min(i / de, r / pe);
      g ? R.clearRect(0, 0, i, r) : (R.fillStyle = "#000", R.fillRect(0, 0, i, r)), R.drawImage(ie, (i - de * L) / 2, (r - pe * L) / 2, de * L, pe * L), x.current.onGetImageDataCall?.(), A({ url: I, frame: R.getImageData(0, 0, i, r) });
    };
    let _;
    const X = () => {
      !w.seeking && w.readyState >= 2 && (K(w, w.videoWidth, w.videoHeight), x.current.onFrameAvailable?.());
    }, ce = () => {
      q.current === w && (X(), _ = w.requestVideoFrameCallback(ce));
    }, oe = () => {
      x.current.playing && w.paused && Vt(w, x.current);
    };
    return w.onloadedmetadata = () => Vt(w, x.current, !0), w.onloadeddata = () => {
      X(), oe();
    }, w.oncanplay = () => {
      X(), oe();
    }, w.onseeked = X, w.onerror = () => {
      Me.evictByUrl(I), C(void 0), x.current.onError?.({ uri: v, url: I, kind: "video", cause: "decode_failed" });
    }, w.requestVideoFrameCallback ? _ = w.requestVideoFrameCallback(ce) : w.ontimeupdate = X, Vt(w, x.current, !0), w.readyState >= 2 && X(), () => {
      q.current = null, _ !== void 0 && w.cancelVideoFrameCallback(_), Me.release(f), x.current.onAudioStatus?.({ status: "idle" });
    };
  }, [f, I, b, i, r, g, M, P]), d.useEffect(() => {
    q.current && (e?.id && Sa(q.current, "video", e.id, g ? "overlay" : "primary"), M && x.current.liveHandleRef?.current?.element === q.current && (x.current.liveHandleRef.current = {
      ...x.current.liveHandleRef.current,
      clipId: e?.id,
      ready: q.current.readyState >= 2
    }), Vt(q.current, x.current));
  }, [I, e?.id, G, s, a, k, U, g, M]), M ? void 0 : E?.url === I ? E?.frame : void 0;
}
function xl(e, n, s, a, i, r = !0, o, c, p, g) {
  const h = d.useId(), [f, v] = d.useState({}), b = _i(
    p,
    a,
    v,
    g ?? i ?? ""
  ), N = d.useRef([]), S = d.useRef(/* @__PURE__ */ new Map()), C = d.useRef({ playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: p });
  C.current = { playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: p }, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const I = r ? e.map((k) => {
    const B = Ti(k.clip) ? k.clip.mediaRef.uri : Ri(k.clip, s), U = `${i ?? ""}::${B ?? ""}`, P = B ? s?.[B] ?? f[U] : void 0, ee = $i(k.clip, k.sourceOffset), M = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: B, cacheKey: U, url: P, sourceTime: ee, reloadNonce: M };
  }) : [], E = I.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(I);
  }, [E, b.syncSpecs]);
  const A = I.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !A) return;
    let k = !0;
    for (const B of I) {
      if (!B.uri || B.url || b.isRetryingOrExhausted(B.clipId, B.uri)) continue;
      const { uri: U, cacheKey: P } = B;
      a(U).then((ee) => {
        !k || !ee || v((M) => M[P] === ee ? M : { ...M, [P]: ee });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [a, A]);
  const q = I.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|"), G = () => {
    const k = [];
    for (const B of I) {
      const U = S.current.get(B.clip.id);
      U && k.push({
        clipId: B.clip.id,
        url: U.url,
        kind: U.kind,
        element: U.element,
        ready: U.ready
      });
    }
    N.current = k;
  };
  return d.useEffect(() => {
    const k = S.current, B = /* @__PURE__ */ new Set();
    for (const U of I) {
      if (!U.url || !la.test(U.url)) continue;
      B.add(U.clip.id);
      const P = k.get(U.clip.id);
      if (P && P.url === U.url && P.reloadNonce === U.reloadNonce) {
        P.sync(U.sourceTime, C.current.playing);
        continue;
      }
      P && (P.cleanup(), k.delete(U.clip.id));
      const { url: ee, clip: M, uri: x, cacheKey: $, reloadNonce: w } = U, J = M.mediaRef.kind === "image", R = `overlay_zc_${h}_${M.id}`;
      if (J) {
        const K = new Image();
        K.crossOrigin = "anonymous";
        const _ = {
          ownerId: R,
          url: ee,
          reloadNonce: w,
          kind: "image",
          element: K,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            K.onload = null, K.onerror = null, K.removeAttribute("src");
          }
        };
        K.onload = () => {
          K.naturalWidth > 0 && K.naturalHeight > 0 && (b.markSuccess(M.id, x), _.ready = !0, G(), C.current.onAnyReady?.());
        }, K.onerror = () => {
          _.ready = !1, b.scheduleRetry(M.id, x, $, !!(x && s?.[x]));
        }, k.set(M.id, _), K.src = ee, K.complete && K.naturalWidth > 0 && (b.markSuccess(M.id, x), _.ready = !0, C.current.onAnyReady?.());
      } else {
        const { entry: K } = Me.acquire(R, ee, "video", {
          clipId: M.id,
          role: "overlay"
        }), _ = K.element;
        let X = { sourceTime: U.sourceTime, playing: C.current.playing, muted: !0 };
        const ce = {
          ownerId: R,
          url: ee,
          reloadNonce: w,
          kind: "video",
          element: _,
          ready: _.readyState >= 2,
          sync: (de, pe) => {
            X = { sourceTime: de, playing: pe, muted: !0 }, Vt(_, X);
          },
          cleanup: () => {
            Me.release(R);
          }
        }, oe = (de = !1) => {
          const pe = _.readyState >= 2 && !_.seeking, L = ce.ready;
          ce.ready = pe, pe && (b.markSuccess(M.id, x), G(), L || C.current.onAnyReady?.(), de && C.current.onFrameAvailable?.()), X.playing && _.paused && Vt(_, X);
        }, ie = () => oe(!0);
        _.onloadedmetadata = () => {
          Vt(_, X, !0), oe(!1);
        }, _.onloadeddata = ie, _.oncanplay = ie, _.onseeked = ie, _.onerror = () => {
          ce.ready = !1, Me.evictByUrl(ee), b.scheduleRetry(M.id, x, $, !!(x && s?.[x]));
        }, k.set(M.id, ce), Vt(_, X, !0);
      }
    }
    for (const [U, P] of k.entries())
      B.has(U) || (P.cleanup(), k.delete(U));
    G();
  }, [q, r]), d.useEffect(() => {
    for (const k of I)
      S.current.get(k.clip.id)?.sync(k.sourceTime, n);
    G();
  }, [n, e, q]), d.useEffect(() => () => {
    for (const k of S.current.values())
      k.cleanup();
    S.current.clear(), N.current = [];
  }, []), N;
}
function yl(e, n, s, a, i, r, o, c, p, g) {
  const h = d.useId(), [f, v] = d.useState({}), b = _i(
    p,
    r,
    v,
    g ?? o ?? ""
  ), [N, S] = d.useState({}), C = d.useRef(/* @__PURE__ */ new Map()), I = d.useRef({ playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: p });
  I.current = { playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: p }, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const E = e.map((k) => {
    const B = Ti(k.clip) ? k.clip.mediaRef.uri : Ri(k.clip, i), U = `${o ?? ""}::${B ?? ""}`, P = B ? i?.[B] ?? f[U] : void 0, ee = $i(k.clip, k.sourceOffset), M = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: B, cacheKey: U, url: P, sourceTime: ee, reloadNonce: M };
  }), A = E.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(E);
  }, [A, b.syncSpecs]);
  const q = E.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!r || !q) return;
    let k = !0;
    for (const B of E) {
      if (!B.uri || B.url || b.isRetryingOrExhausted(B.clipId, B.uri)) continue;
      const { uri: U, cacheKey: P } = B;
      r(U).then((ee) => {
        !k || !ee || v((M) => M[P] === ee ? M : { ...M, [P]: ee });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [r, q]);
  const G = E.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|");
  return d.useEffect(() => {
    const k = C.current, B = /* @__PURE__ */ new Set();
    for (const U of E) {
      if (!U.url || !la.test(U.url)) continue;
      B.add(U.clip.id);
      const P = k.get(U.clip.id);
      if (P && P.url === U.url && P.reloadNonce === U.reloadNonce) {
        P.sync(U.sourceTime, I.current.playing);
        continue;
      }
      P && (P.cleanup(), k.delete(U.clip.id));
      const { url: ee, clip: M, uri: x, cacheKey: $, reloadNonce: w } = U, J = M.mediaRef.kind === "image", R = document.createElement("canvas");
      R.width = s, R.height = a;
      const K = R.getContext("2d", { willReadFrequently: !0 });
      if (!K) continue;
      const _ = (X, ce, oe) => {
        if (!ce || !oe) return;
        const ie = Math.min(s / ce, a / oe);
        K.clearRect(0, 0, s, a), K.drawImage(X, (s - ce * ie) / 2, (a - oe * ie) / 2, ce * ie, oe * ie), I.current.onGetImageDataCall?.();
        const de = K.getImageData(0, 0, s, a);
        S((pe) => ({ ...pe, [M.id]: de }));
      };
      if (J) {
        const X = new Image();
        X.crossOrigin = "anonymous", X.onload = () => {
          b.markSuccess(M.id, x), _(X, X.naturalWidth, X.naturalHeight);
        }, X.onerror = () => {
          b.scheduleRetry(M.id, x, $, !!(x && i?.[x]));
        }, X.src = ee, k.set(M.id, {
          url: ee,
          reloadNonce: w,
          sync: () => {
          },
          cleanup: () => {
            X.onload = null, X.onerror = null, X.removeAttribute("src");
          }
        });
      } else {
        const X = `overlay_rgba_${h}_${M.id}`, { entry: ce } = Me.acquire(X, ee, "video", {
          clipId: M.id,
          role: "overlay"
        }), oe = ce.element;
        let ie = { sourceTime: U.sourceTime, playing: I.current.playing, muted: !0 }, de;
        const pe = () => {
          !oe.seeking && oe.readyState >= 2 && (b.markSuccess(M.id, x), _(oe, oe.videoWidth, oe.videoHeight));
        }, L = () => {
          k.has(M.id) && (pe(), de = oe.requestVideoFrameCallback(L));
        };
        oe.onloadedmetadata = () => Vt(oe, ie, !0), oe.onloadeddata = pe, oe.oncanplay = pe, oe.onseeked = pe, oe.onerror = () => {
          Me.evictByUrl(ee), b.scheduleRetry(M.id, x, $, !!(x && i?.[x]));
        }, oe.requestVideoFrameCallback ? de = oe.requestVideoFrameCallback(L) : oe.ontimeupdate = pe, Vt(oe, ie, !0), oe.readyState >= 2 && pe(), k.set(M.id, {
          url: ee,
          reloadNonce: w,
          sync: (me, Ne) => {
            ie = { sourceTime: me, playing: Ne, muted: !0 }, Vt(oe, ie);
          },
          cleanup: () => {
            de !== void 0 && oe.cancelVideoFrameCallback(de), Me.release(X);
          }
        });
      }
    }
    for (const [U, P] of k.entries())
      B.has(U) || (P.cleanup(), k.delete(U), S((ee) => {
        if (!(U in ee)) return ee;
        const M = { ...ee };
        return delete M[U], M;
      }));
  }, [G, s, a]), d.useEffect(() => {
    for (const k of E)
      C.current.get(k.clip.id)?.sync(k.sourceTime, n);
  }, [n, e, G]), d.useEffect(() => () => {
    for (const k of C.current.values())
      k.cleanup();
    C.current.clear();
  }, []), N;
}
function kl(e, n, s, a, i, r, o) {
  const c = d.useId(), [p, g] = d.useState({}), h = _i(
    r,
    a,
    g,
    o ?? i ?? ""
  ), [f, v] = d.useState({}), b = d.useRef(/* @__PURE__ */ new Map()), N = d.useRef({ clips: [], playing: n }), S = d.useRef(r);
  S.current = r, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const C = e.map((M) => {
    const x = Ri(M.clip, s), $ = `${i ?? ""}::${x ?? ""}`, w = x ? s?.[x] ?? p[$] : void 0, J = h.reloadNonces[M.clip.id] ?? 0;
    return {
      clipId: M.clip.id,
      uri: x,
      cacheKey: $,
      url: w,
      reloadNonce: J,
      sourceTimeSec: M.sourceTimeSec,
      elementVolume: M.elementVolume
    };
  });
  N.current = { clips: C, playing: n };
  const I = C.map((M) => `${M.clipId}:${M.uri ?? ""}:${M.url ?? ""}`).join("|");
  d.useEffect(() => {
    h.syncSpecs(C);
  }, [I, h.syncSpecs]);
  const E = d.useCallback((M, x) => {
    v(($) => {
      const w = $[M];
      return w?.status === x.status && w?.message === x.message ? $ : { ...$, [M]: x };
    });
  }, []), A = C.filter((M) => M.uri && !M.url && !h.isRetryingOrExhausted(M.clipId, M.uri)).map((M) => M.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !A) return;
    let M = !0;
    for (const x of C) {
      if (!x.uri || x.url || h.isRetryingOrExhausted(x.clipId, x.uri)) continue;
      const { uri: $, cacheKey: w } = x;
      a($).then((J) => {
        !M || !J || g((R) => R[w] === J ? R : { ...R, [w]: J });
      }).catch(() => {
      });
    }
    return () => {
      M = !1;
    };
  }, [a, A]);
  const q = C.map((M) => `${M.clipId}:${M.url ?? ""}:${M.reloadNonce}`).join("|"), G = C.map((M) => `${M.clipId}:${M.sourceTimeSec.toFixed(3)}:${M.elementVolume.toFixed(4)}`).join("|");
  d.useEffect(() => {
    const M = b.current, x = /* @__PURE__ */ new Set();
    for (const $ of N.current.clips) {
      if (!$.url || !la.test($.url)) continue;
      x.add($.clipId);
      let w = M.get($.clipId);
      if (w && (w.url !== $.url || w.reloadNonce !== $.reloadNonce) && (Me.release(w.ownerId), M.delete($.clipId), w = void 0), !w) {
        const J = `audio_${c}_${$.clipId}`, { entry: R } = Me.acquire(J, $.url, "audio", {
          clipId: $.clipId
        }), K = R.element, _ = $.clipId, X = (pe) => {
          const L = N.current.clips.find((me) => me.clipId === _);
          L && ii(
            K,
            L.sourceTimeSec,
            L.elementVolume,
            N.current.playing,
            pe,
            (me) => E(_, me)
          );
        }, ce = $.url, oe = $.uri, ie = $.cacheKey, de = () => {
          h.markSuccess(_, oe), N.current.playing && K.paused ? X(!1) : N.current.playing || E(_, { status: "idle" });
        };
        K.onloadedmetadata = () => X(!0), K.onloadeddata = de, K.oncanplay = de, K.onerror = () => {
          Me.evictByUrl(ce), E(_, { status: "error", message: "音频加载失败，请检查素材文件" }), h.scheduleRetry(_, oe, ie, !!(oe && s?.[oe]), () => {
            E(_, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, X(!0), w = { url: $.url, reloadNonce: $.reloadNonce, ownerId: J, element: K }, M.set($.clipId, w);
      }
    }
    for (const [$, w] of M.entries())
      x.has($) || (Me.release(w.ownerId), M.delete($));
    v(($) => {
      let w = !1;
      const J = {};
      for (const R of x)
        $[R] && (J[R] = $[R]);
      for (const R of Object.keys($))
        x.has(R) || (w = !0);
      return w ? J : $;
    });
  }, [q, c, E]), d.useEffect(() => {
    for (const M of N.current.clips) {
      const x = b.current.get(M.clipId);
      x && ii(
        x.element,
        M.sourceTimeSec,
        M.elementVolume,
        n,
        !1,
        ($) => E(M.clipId, $)
      );
    }
  }, [q, n, G, E]), d.useEffect(() => () => {
    for (const M of b.current.values())
      Me.release(M.ownerId);
    b.current.clear();
  }, []);
  const k = d.useCallback(() => {
    for (const [M, x] of b.current.entries()) {
      const $ = N.current.clips.find((w) => w.clipId === M);
      $ && (h.resetForManualRetry(M, $.uri), $.uri && x.element.error && (Me.evictByUrl(x.url), S.current?.($.uri, { forceRefresh: !0 })), ii(
        x.element,
        $.sourceTimeSec,
        $.elementVolume,
        N.current.playing,
        !1,
        (w) => E(M, w)
      ));
    }
  }, [E, h.resetForManualRetry]), B = Object.values(f), U = B.find((M) => M.status === "error");
  if (U) return { ...U, retryAudioPlayback: k };
  const P = B.find((M) => M.status === "blocked");
  return P ? { ...P, retryAudioPlayback: k } : {
    status: n && B.some((M) => M.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function ii(e, n, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, p = Math.min(Math.max(0, n), c);
    Number.isFinite(p) && (!a || i || !e.seeking) && Math.abs(e.currentTime - p) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = p);
  }
  a && e.paused ? yo(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function Vt(e, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, p = Math.min(Math.max(0, n), c);
  Number.isFinite(p) && (!s || o || !e.seeking) && Math.abs(e.currentTime - p) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = p), s && e.paused ? yo(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const Nl = 16;
function Wd({
  testId: e,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: o = !1,
  stepPx: c = Nl,
  title: p,
  onResizeStart: g,
  onResize: h,
  onResizeEnd: f,
  onReset: v
}) {
  const [b, N] = d.useState(!1), S = d.useRef(null), C = d.useRef(null), I = d.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: n,
    onResize: h,
    onResizeEnd: f
  });
  I.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: n,
    onResize: h,
    onResizeEnd: f
  };
  const E = d.useCallback(() => {
    const G = S.current;
    if (G) {
      if (S.current = null, C.current = null, G.cleanup(), G.captureElement && typeof G.captureElement.releasePointerCapture == "function")
        try {
          G.captureElement.releasePointerCapture(G.pointerId);
        } catch {
        }
      N(!1), I.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    E();
  }, [E]);
  const A = (G) => {
    if (typeof G.button == "number" && G.button !== 0) return;
    G.preventDefault(), G.stopPropagation(), E();
    const k = G.currentTarget, B = G.pointerId;
    if (C.current = B, typeof k.setPointerCapture == "function")
      try {
        k.setPointerCapture(B);
      } catch {
      }
    const U = n === "vertical" ? G.clientX : G.clientY, P = a, ee = (x) => {
      const $ = x;
      if (C.current !== null && typeof $.pointerId == "number" && $.pointerId !== C.current)
        return;
      const w = I.current, J = w.orientation === "vertical" ? $.clientX : $.clientY;
      if (!Number.isFinite(J)) return;
      const R = J - U, K = w.reverseDelta ? -R : R, _ = Math.max(
        w.min,
        Math.min(Math.max(w.min, w.max), Math.round(P + K))
      );
      w.onResize(_);
    }, M = (x) => {
      x.type !== "blur" && C.current !== null && typeof x.pointerId == "number" && x.pointerId !== C.current || E();
    };
    typeof window < "u" && (window.addEventListener("pointermove", ee), window.addEventListener("pointerup", M), window.addEventListener("pointercancel", M), window.addEventListener("blur", M)), S.current = {
      startPos: U,
      startValue: P,
      pointerId: G.pointerId,
      captureElement: k,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", ee), window.removeEventListener("pointerup", M), window.removeEventListener("pointercancel", M), window.removeEventListener("blur", M));
      }
    }, N(!0), g?.();
  }, q = (G) => {
    let k = 0;
    if (n === "vertical" ? G.key === "ArrowRight" ? k = 1 : G.key === "ArrowLeft" && (k = -1) : G.key === "ArrowDown" ? k = 1 : G.key === "ArrowUp" && (k = -1), k === 0) return;
    G.preventDefault();
    const B = (o ? -k : k) * c, U = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + B))
    );
    h(U);
  };
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": n,
      "aria-label": s,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, r),
      "aria-valuenow": Math.round(a),
      tabIndex: 0,
      title: p ?? s,
      "data-testid": e,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: A,
      onKeyDown: q,
      onDoubleClick: (G) => {
        G.preventDefault(), G.stopPropagation(), v();
      }
    }
  );
}
function Cl(e, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Sl(e, n, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const o = s?.liveSyncPhase;
  return o === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : o === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Il(e, n) {
  const s = n?.status ?? "not_connected", a = n?.repoFullName, i = a ? a.split("/")[1] || a : void 0, r = n?.branch || "main", o = n?.pendingChangeSummary?.length ?? 0, c = n?.behindCount ?? 0, p = n?.aheadCount ?? 0, g = !!n?.diverged;
  switch (s) {
    case "bound_clean":
      return i ? {
        label: g ? e === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : c > 0 ? e === "zh-CN" ? `${i} · 云端有新版本` : `${i} · Cloud Updates` : `${i} · ${r}`,
        dotClass: g || c > 0 ? "dot-warn" : "dot-ok",
        title: a
      } : {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "dirty_changes":
      return i ? {
        label: o > 0 ? `${i} · ${o} 待同步` : g ? e === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : p > 0 ? e === "zh-CN" ? `${i} · ${p} 待上传` : `${i} · ${p} Ahead` : `${i} · 待同步`,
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
function wl() {
  return /* @__PURE__ */ t.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ t.jsx("defs", { children: /* @__PURE__ */ t.jsxs("linearGradient", { id: "ovs-tb-ring", x1: "4", y1: "4", x2: "20", y2: "20", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ t.jsx("stop", { offset: "0%", stopColor: "#38BDF8" }),
      /* @__PURE__ */ t.jsx("stop", { offset: "100%", stopColor: "#6366F1" })
    ] }) }),
    /* @__PURE__ */ t.jsx("rect", { x: "1", y: "1", width: "22", height: "22", rx: "6", fill: "#0B101B", stroke: "#283548", strokeWidth: "1.2" }),
    /* @__PURE__ */ t.jsx("path", { d: "M17.2 7.8 A6.8 6.8 0 1 1 15.2 6.0", stroke: "url(#ovs-tb-ring)", strokeWidth: "2.1", strokeLinecap: "round" }),
    /* @__PURE__ */ t.jsx("circle", { cx: "17.8", cy: "6.2", r: "1.35", fill: "#F59E0B" }),
    /* @__PURE__ */ t.jsx("path", { d: "M9.6 8.3 L15.7 12 L9.6 15.7 Z", fill: "#38BDF8" })
  ] });
}
function Ml() {
  return /* @__PURE__ */ t.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx(
    "path",
    {
      d: "M2 4.25C2 3.56 2.56 3 3.25 3h3.1l1.2 1.5h5.2c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H3.25C2.56 13 2 12.44 2 11.75v-7.5z",
      stroke: "currentColor",
      strokeWidth: "1.35",
      strokeLinejoin: "round"
    }
  ) });
}
function jl() {
  return /* @__PURE__ */ t.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const Zd = d.memo(function({
  projectName: n,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: r = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: p,
  orcaHostProbe: g,
  activeBotCount: h,
  pendingProposalCount: f,
  pendingNeedsMeCount: v = 0,
  githubBinding: b,
  orcaPopoverOpen: N,
  githubPopoverOpen: S,
  systemPopoverOpen: C,
  projectMenuOpen: I = !1,
  onRenameProject: E,
  onToggleProjectMenu: A,
  onToggleOrcaPopover: q,
  onToggleGitHubPopover: G,
  onToggleSplitCompare: k,
  onTogglePluginProposals: B,
  onOpenExportModal: U,
  onToggleLocale: P,
  onToggleSystemPopover: ee
}) {
  const [M, x] = d.useState(!1), [$, w] = d.useState(n), J = () => {
    x(!1);
    const ce = $.trim();
    ce && ce !== n ? E(ce) : w(n);
  }, R = Cl(g, p), K = Sl(
    s,
    g,
    p,
    h,
    f,
    v
  ), _ = Il(s, b), X = f + v;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "data-testid": "topbar-brand-logo", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx(wl, {}) }),
          M ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: $,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ce) => w(ce.target.value),
              onBlur: J,
              onKeyDown: (ce) => {
                ce.key === "Enter" && J(), ce.key === "Escape" && (w(n), x(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: s === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                w(n), x(!0);
              },
              children: /* @__PURE__ */ t.jsx("span", { className: "aio-title-text", children: n })
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn aio-open-project-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-testid": "topbar-open-project-menu-btn",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开已有项目或新建工程 (Cmd+O)" : "Open or switch project (Cmd+O)",
              onClick: A,
              children: [
                /* @__PURE__ */ t.jsx(Ml, {}),
                /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? "打开项目 ▾" : "Open ▾" })
              ]
            }
          )
        ] }),
        a === "orca-plugin" ? /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${R}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsxs("span", { children: [
                  i ?? "Orca 原生协作群",
                  r ? ` · ★ ${r}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": c,
              "aria-haspopup": "dialog",
              onClick: B,
              children: /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${X})` : `Proposals / Needs Me (${X})` })
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${o ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": o,
              onClick: k,
              children: s === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: U,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${C ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": C,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: ee,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: "⚙" })
              ]
            }
          )
        ] }) : /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-controls", children: [
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": N,
              "aria-haspopup": "dialog",
              onClick: q,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${R}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: K })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${S ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": S,
              "aria-haspopup": "dialog",
              title: _.title,
              onClick: G,
              children: [
                /* @__PURE__ */ t.jsx(jl, {}),
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${_.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: _.label })
              ]
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: U,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": s === "zh-CN" ? "切换语言" : "Switch language",
              onClick: P,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${C ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": C,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: ee,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: "⚙" })
              ]
            }
          )
        ] })
      ]
    }
  );
});
function Tl(e, n) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(n));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function _l(e, n) {
  const s = Tl(e, n);
  return `${Math.round(e / s)}:${Math.round(n / s)}`;
}
function Rl(e) {
  let n = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = ge(a.timelineStart) + ge(a.sourceRange.duration);
      i > n && (n = i);
    }
  return n;
}
const $l = d.memo(function({
  locale: n,
  project: s,
  importingProject: a = !1,
  onSwitchTimeline: i,
  onCreateTimeline: r,
  onDuplicateTimeline: o,
  onRenameTimeline: c,
  onDeleteTimeline: p,
  onImportProjectAsTimeline: g,
  onMultiAspectReframe: h,
  reframingTimeline: f = !1,
  onScoreTimelineSfx: v,
  scoringTimelineSfx: b = !1
}) {
  const N = hi(s), S = fi(s), [C, I] = d.useState(null), [E, A] = d.useState(""), q = d.useRef(!1), G = (P) => {
    c && (q.current = !1, I(P.id), A(P.name));
  }, k = (P) => {
    if (q.current) return;
    q.current = !0;
    const ee = E.trim();
    I(null), ee && ee !== P.name && c && c(P.id, ee);
  }, B = () => {
    q.current || (q.current = !0, I(null));
  }, U = N.length > 1 && !!p;
  return /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: "aio-timeline-tabbar",
      "data-testid": "timeline-tab-bar",
      "data-ovs-target": "zone:timeline_tabs",
      role: "tablist",
      "aria-label": n === "zh-CN" ? "多时间轴列表" : "Timelines",
      children: [
        /* @__PURE__ */ t.jsx("div", { className: "aio-timeline-tabs-scroll", children: N.map((P) => {
          const ee = P.id === S, M = C === P.id, x = Rl(P), $ = _l(P.settings.width, P.settings.height);
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": ee,
              tabIndex: 0,
              className: `aio-tl-tab ${ee ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${P.id}`,
              onClick: () => {
                M || i?.(P.id);
              },
              onKeyDown: (w) => {
                !M && (w.key === "Enter" || w.key === " ") && (w.preventDefault(), i?.(P.id));
              },
              onDoubleClick: (w) => {
                w.stopPropagation(), G(P);
              },
              children: [
                M ? /* @__PURE__ */ t.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${P.id}`,
                    value: E,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (w) => w.stopPropagation(),
                    onChange: (w) => A(w.target.value),
                    onBlur: () => k(P),
                    onKeyDown: (w) => {
                      w.key === "Enter" ? (w.preventDefault(), k(P)) : w.key === "Escape" && (w.preventDefault(), w.stopPropagation(), B());
                    }
                  }
                ) : /* @__PURE__ */ t.jsx("span", { className: "aio-tl-tab-name", title: `${P.name} (${$}, ${P.settings.fps}fps)`, children: P.name }),
                /* @__PURE__ */ t.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  $,
                  " · ",
                  x.toFixed(1),
                  "s"
                ] }),
                c && !M && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${P.id}`,
                    title: n === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": n === "zh-CN" ? `重命名 ${P.name}` : `Rename ${P.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), G(P);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${P.id}`,
                    title: n === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": n === "zh-CN" ? `复制 ${P.name}` : `Duplicate ${P.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), o(P.id);
                    },
                    children: "⧉"
                  }
                ),
                U && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${P.id}`,
                    title: n === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": n === "zh-CN" ? `删除 ${P.name}` : `Delete ${P.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), p?.(P.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            P.id
          );
        }) }),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-tabbar-actions", children: [
          r && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-add-btn",
              onClick: r,
              children: n === "zh-CN" ? "+ 新建时间轴" : "+ New Timeline"
            }
          ),
          o && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-duplicate-btn",
              onClick: () => o(S),
              children: n === "zh-CN" ? "复制当前" : "Duplicate"
            }
          ),
          g && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-import-btn",
              disabled: a,
              onClick: g,
              children: a ? n === "zh-CN" ? "导入中…" : "Importing…" : n === "zh-CN" ? "导入工程为时间轴" : "Import Project"
            }
          ),
          h && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-multi-reframe-btn",
              disabled: f,
              onClick: h,
              children: f ? n === "zh-CN" ? "重构中…" : "Reframing…" : n === "zh-CN" ? "多画幅" : "Multi-Aspect"
            }
          ),
          v && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-cut-sfx-btn",
              disabled: b,
              onClick: v,
              children: b ? n === "zh-CN" ? "配效中…" : "Scoring…" : n === "zh-CN" ? "卡点配效" : "Cut SFX"
            }
          )
        ] })
      ]
    }
  );
});
function Vd({
  presence: e,
  containerRef: n,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: i,
  activeTargetId: r
}) {
  const [o, c] = d.useState(
    () => a ?? Date.now()
  ), [p, g] = d.useState(0), h = a ?? o, f = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (a !== void 0 || s || e.length === 0) return;
    c(Date.now());
    const b = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(b);
  }, [a, s, e]), d.useEffect(() => {
    if (typeof window > "u" || s) return;
    const b = () => g((S) => S + 1);
    window.addEventListener("resize", b);
    const N = typeof requestAnimationFrame == "function" ? requestAnimationFrame(b) : null;
    return () => {
      window.removeEventListener("resize", b), N !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(N);
    };
  }, [e, s]);
  const v = d.useMemo(
    () => s ? [] : tl(e, n?.current, h),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, h, n, p, s]
  );
  return s || v.length === 0 ? null : /* @__PURE__ */ t.jsx(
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
      children: v.map(({ bot: b, point: N }) => {
        const S = b.actionBubbleZh.startsWith("✓"), C = !f && !S, I = `${b.botId}:${b.targetAnchor}:${r ?? ""}:${b.actionBubbleZh}`;
        return /* @__PURE__ */ t.jsxs(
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
              transform: `translate3d(${N.x}px, ${N.y}px, 0)`,
              transition: f ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
              willChange: f ? "auto" : "transform"
            },
            children: [
              C && /* @__PURE__ */ t.jsx(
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
                  children: /* @__PURE__ */ t.jsx(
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
              /* @__PURE__ */ t.jsx(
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
                  children: /* @__PURE__ */ t.jsx(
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
              /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "bot-cursor-pill",
                  style: {
                    pointerEvents: "none",
                    background: b.colorHex,
                    color: "#ffffff"
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-name", children: b.displayNameZh }),
                    /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-bubble", children: b.actionBubbleZh })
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
const El = 8, ds = 0.05, ri = 212;
function _r(e) {
  let n = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (p) => {
    n && e.onMove(p);
  }, r = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", c), e.windowTarget.removeEventListener("pointercancel", o), e.windowTarget.removeEventListener("blur", o), e.windowTarget.removeEventListener("lostpointercapture", o), e.captureTarget?.removeEventListener("lostpointercapture", o);
  }, o = () => {
    if (n) {
      n = !1, r();
      try {
        e.onAbort();
      } finally {
        a();
      }
    }
  }, c = () => {
    if (n) {
      n = !1, r();
      try {
        e.onCommit();
      } catch (p) {
        e.onCommitError?.(p);
      } finally {
        a();
      }
    }
  };
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", c), e.windowTarget.addEventListener("pointercancel", o), e.windowTarget.addEventListener("blur", o), e.windowTarget.addEventListener("lostpointercapture", o), e.captureTarget?.addEventListener("lostpointercapture", o), {
    isActive: () => n,
    dispose: () => {
      o();
    }
  };
}
function Al() {
  let e = !1;
  return {
    open: () => {
      e = !1;
    },
    handleKeyDown: (n, s, a) => n === "Enter" ? e ? !1 : (e = !0, s(), !0) : n === "Escape" ? e ? !1 : (e = !0, a(), !0) : !1,
    handleExplicitSave: (n) => e ? !1 : (e = !0, n(), !0),
    handleBlur: (n, s) => e || n ? !1 : (e = !0, s(), !0)
  };
}
function Dl(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Fl(e, n) {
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
        shortLabel: n === "zh-CN" ? r === 1 ? "V1 主画面" : `${o} 叠加画面` : `${o} Video`
      });
    } else if (i.kind === "take-candidates") {
      const o = `T${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: n === "zh-CN" ? `${o} 候选镜头` : `${o} Takes`
      });
    } else if (i.kind === "audio") {
      const o = `A${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: n === "zh-CN" ? r === 1 ? i.markers.some((c) => c.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${o} 辅助音频` : `${o} Audio`
      });
    } else {
      const o = `S${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: n === "zh-CN" ? `${o} 字幕` : `${o} Captions`
      });
    }
  }
  return a;
}
function Ol(e) {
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
function Bl(e, n) {
  const s = Math.max(1, oa(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const o = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function Pl(e, n) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, n)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function Rr(e) {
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
const zl = (e) => () => {
};
function Ei(e, n, s) {
  const a = d.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return d.useSyncExternalStore(
    n ?? zl,
    a,
    () => e
  );
}
const Ll = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: o
}) {
  const c = Ei(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: bs(c)
      }
    ),
    /* @__PURE__ */ t.jsx(
      "input",
      {
        type: "range",
        className: "aio-sr-scrub-input",
        "data-testid": "timeline-scrub-range",
        "aria-label": "播放头帧位置",
        min: 0,
        max: i,
        step: 1,
        value: c.value,
        onChange: (p) => o(In(Number(p.target.value), r))
      }
    )
  ] });
}), Hl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const o = Ei(n, s, a), c = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return d.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${c}%` },
      title: bs(o)
    }
  );
}), Ul = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Ei(n, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${o}%` },
      "aria-hidden": "true"
    }
  );
}), Kd = d.memo(function({
  onImportMedia: n,
  importingMedia: s,
  locale: a,
  project: i,
  tracks: r,
  playhead: o,
  subscribePlayhead: c,
  getPlayhead: p,
  selectedClipId: g,
  botPresence: h,
  botActions: f,
  choreoEnteringTargets: v,
  choreoPendingTargetIds: b,
  choreoActiveTargetId: N = null,
  choreoRevealedTargetIds: S,
  isPlaying: C = !1,
  isHumanTimelineDragging: I = !1,
  cursorsHidden: E = !1,
  onFlushBotChoreography: A,
  canUndo: q = !1,
  canRedo: G = !1,
  lastTimelineError: k = null,
  nowMs: B,
  onSelectClip: U,
  onScrubPlayhead: P,
  onSplitAtPlayhead: ee,
  onSplitClipAtFrame: M,
  onMoveClip: x,
  onTrimClip: $,
  onRippleDeleteClip: w,
  onCloseTrackGaps: J,
  onSnapCutsToBeats: R,
  onToggleTrackSolo: K,
  onToggleTrackMute: _,
  onToggleTrackLock: X,
  onToggleTrackHidden: ce,
  onIsolateTrackVisibility: oe,
  onShowAllHiddenTracks: ie,
  onToggleClipEnabled: de,
  onAddVideoTrack: pe,
  onAddAudioTrack: L,
  onInsertMediaClip: me,
  onUpsertSubtitleCue: Ne,
  onUndo: Be,
  onRedo: xe,
  onBeginTimelineTransaction: Le,
  onEndTimelineTransaction: Kt,
  trackDensity: yt,
  onChangeTrackDensity: wn,
  isExpanded: on = !1,
  onToggleExpand: Mn,
  onSwitchTimeline: da,
  onCreateTimeline: Kn,
  onDuplicateTimeline: Mt,
  onRenameTimeline: Ma,
  onDeleteTimeline: ua,
  onImportProjectAsTimeline: qn,
  importingTimelineProject: hn = !1,
  onCutDeadAir: fn,
  cuttingDeadAir: jn = !1,
  onMultiAspectReframe: $t,
  reframingTimeline: Tn = !1,
  onScoreTimelineSfx: cn,
  scoringTimelineSfx: _n = !1
}) {
  const [nt, qt] = d.useState("select"), [Rn, Gn] = d.useState(!0), [He, Xn] = d.useState(1), [Pn, Jn] = d.useState("standard"), Yn = yt ?? Pn, qa = d.useCallback(
    (u) => {
      wn ? wn(u) : Jn(u);
    },
    [wn]
  ), $n = d.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const D = Math.max(La, Math.min(Ha, u)), F = Math.round(D / ds) * ds, O = Math.max(La, Math.min(Ha, F));
    return Number(O.toFixed(2));
  }, []), [zn, ja] = d.useState(!1), [lt, En] = d.useState(null), [Gt, We] = d.useState(
    null
  ), [kt, Ke] = d.useState(null), [at, Pe] = d.useState(null), [zt, Qn] = d.useState(null), [Ga, ze] = d.useState(
    () => B ?? Date.now()
  ), Lt = d.useRef(null), Ht = d.useRef(null), Ln = d.useRef(null), pn = d.useCallback(
    () => p ? p() : o,
    [p, o]
  ), ma = d.useRef({ zoom: 1, displayTotalFrames: 1 }), dt = d.useRef(null), ut = d.useRef(null), st = d.useRef(null);
  st.current = kt;
  const mt = d.useRef(null);
  mt.current = at;
  const et = d.useRef(
    Al()
  ), Je = d.useRef(null), Hn = d.useRef(null), Et = B ?? Ga;
  d.useEffect(() => {
    if (B !== void 0 || h.length === 0) return;
    ze(Date.now());
    const u = setInterval(() => {
      ze(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [B, h]), d.useEffect(() => () => {
    Je.current?.dispose(), Je.current = null, dt.current && clearTimeout(dt.current), ut.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(ut.current);
  }, []);
  const Nt = d.useCallback((u) => {
    Qn(u), dt.current && clearTimeout(dt.current), dt.current = setTimeout(() => {
      Qn(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!k) {
      Hn.current = null;
      return;
    }
    k !== Hn.current && (Hn.current = k, Nt(k));
  }, [k, Nt]);
  const ye = i.settings.fps, ln = Ac(i, 15), $e = He < 1 ? Math.max(ln, Math.round(ln / He)) : ln, Ta = d.useMemo(
    () => r.reduce((u, D) => u + D.clips.length, 0),
    [r]
  ), ht = d.useMemo(
    () => r.filter((u) => Ia(u)).length,
    [r]
  ), jt = Ta === 0, bn = d.useMemo(
    () => Fl(r, a),
    [r, a]
  ), dn = d.useMemo(() => Dc(i), [i]), gn = d.useMemo(
    () => dn.filter((u) => u.isDownbeat).map((u) => u.frame),
    [dn]
  ), ea = d.useMemo(
    () => Vo(i),
    [i]
  ), vn = d.useMemo(
    () => Fc($e, ye, He),
    [$e, ye, He]
  );
  ma.current = { zoom: He, displayTotalFrames: $e };
  const An = d.useCallback(
    (u, D) => {
      const F = u.getBoundingClientRect(), O = Lt.current?.getBoundingClientRect() ?? null, Z = u.scrollLeft, se = u.clientWidth > 0 ? u.clientWidth : F.width, Y = O && O.width > 0 ? Math.max(0, O.left - F.left + Z) : ri, he = O && O.width > 0 ? O.width : u.scrollWidth > Y ? u.scrollWidth - Y : se > Y ? Math.max(
        1,
        (D > 1 ? se * D : se) - Y
      ) : 0, Ee = u.scrollWidth > se ? u.scrollWidth - se : D > 1 && se > 0 ? Math.max(0, Math.round(se * D) - se) : 0;
      return {
        scrollRect: F,
        rulerRect: O,
        oldScrollLeft: Z,
        viewportWidth: se,
        gutterWidth: Y,
        trackWidth: he,
        maxScrollLeft: Ee
      };
    },
    []
  ), ta = d.useCallback(
    (u) => {
      const D = Ht.current;
      if (!D) return;
      const F = ma.current, O = An(D, F.zoom);
      if (O.trackWidth <= 0) return;
      let Z;
      if (typeof u == "number" && Number.isFinite(u))
        Z = u;
      else {
        const Ee = Math.min(
          100,
          Math.max(0, pn().value / Math.max(1, F.displayTotalFrames) * 100)
        ), ne = O.scrollRect.left + O.gutterWidth - O.oldScrollLeft + Ee / 100 * O.trackWidth, ke = O.scrollRect.left + O.gutterWidth, It = O.scrollRect.left + O.viewportWidth;
        ne >= ke && ne <= It ? Z = ne : Z = ke + Math.max(0, It - ke) / 2;
      }
      const se = Z - O.scrollRect.left - O.gutterWidth, he = (O.oldScrollLeft + se) / O.trackWidth * Math.max(1, F.displayTotalFrames);
      Ln.current = {
        anchorFrame: he,
        anchorViewportOffset: se,
        gutterWidth: O.gutterWidth
      };
    },
    [An, pn]
  ), Xt = d.useCallback(
    (u, D) => {
      Ln.current || ta(D), Xn((F) => {
        const O = typeof u == "function" ? u(F) : u;
        return $n(O);
      });
    },
    [ta, $n]
  );
  d.useLayoutEffect(() => {
    const u = Ln.current;
    if (!u) return;
    Ln.current = null;
    const D = Ht.current;
    if (!D) return;
    const F = An(D, He);
    if (F.trackWidth <= 0) return;
    const Z = u.anchorFrame / Math.max(1, $e) * F.trackWidth - u.anchorViewportOffset, se = Math.max(
      0,
      Math.min(F.maxScrollLeft, Math.round(Z))
    );
    D.scrollLeft = se;
  }, [He, $e, An]), d.useEffect(() => {
    const u = Ht.current;
    if (!u) return;
    const D = (F) => {
      if (!(F.ctrlKey || F.metaKey)) return;
      F.preventDefault();
      const O = F.deltaY < 0, Z = O ? 1.2 : 1 / 1.2;
      Xt((se) => {
        let Y = $n(se * Z);
        return O && Y <= se && se < Ha ? Y = $n(se + ds) : !O && Y >= se && se > La && (Y = $n(se - ds)), Y;
      }, F.clientX);
    };
    return u.addEventListener("wheel", D, { passive: !1 }), () => {
      u.removeEventListener("wheel", D);
    };
  }, [$n, Xt]);
  const Un = d.useCallback(
    (u) => {
      const D = u && u > 0 ? u : Lt.current?.getBoundingClientRect().width || 960, F = Math.max(1, $e / Math.max(1, ye));
      return Math.max(10, D / F);
    },
    [$e, ye]
  ), ft = d.useCallback(
    (u) => {
      const D = [];
      for (const F of r)
        for (const O of F.clips) {
          if (u && O.id === u) continue;
          const Z = O.timelineStart.value, se = Z + oa(O, ye);
          D.push(Z, se);
        }
      return D;
    },
    [r, ye]
  ), Jt = d.useCallback(
    (u, D) => Ko({
      rawFrame: u,
      snappingEnabled: Rn,
      snapTolerancePx: El,
      zoomPxPerSec: Un(D?.laneWidthPx),
      fps: ye,
      playheadFrame: D?.excludePlayhead ? -1 : pn().value,
      clipEdgeFrames: ft(D?.excludeClipId),
      downbeatFrames: gn
    }),
    [
      Rn,
      Un,
      ye,
      pn,
      ft,
      gn
    ]
  ), it = d.useCallback(
    (u) => u ? r.find((D) => D.clips.some((F) => F.id === u)) ?? null : null,
    [r]
  ), tt = d.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const F = bn.get(u.id)?.shortLabel ?? u.name;
      return Nt(
        a === "zh-CN" ? `「${F}」轨道已锁定，请先解锁后再编辑` : `Track "${F}" is locked. Unlock it before editing.`
      ), !0;
    },
    [bn, Nt, a]
  ), Ct = d.useCallback(() => {
    if (!g) return;
    const u = it(g);
    tt(u) || ee(g);
  }, [g, it, tt, ee]), ha = d.useCallback(() => {
    if (!g || !w) return;
    const u = it(g);
    tt(u) || (w(g), Nt(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    g,
    w,
    it,
    tt,
    Nt,
    a
  ]), rt = d.useCallback(() => {
    const u = it(g), D = u && u.kind === "video" ? u : r.find((F) => F.kind === "video") ?? r[0];
    D && (tt(D) || J(D.id));
  }, [g, it, r, tt, J]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const u = (D) => {
      if (Dl(D.target)) return;
      const F = D.key.toLowerCase();
      if ((D.metaKey || D.ctrlKey) && F === "b") {
        D.preventDefault(), Ct();
        return;
      }
      if (!(D.metaKey || D.ctrlKey || D.altKey)) {
        if (D.shiftKey && F === "z") {
          D.preventDefault(), Xn(1);
          return;
        }
        if (D.shiftKey && F === "v") {
          D.preventDefault();
          const O = it(g) ?? r.find((Z) => Z.kind === "video") ?? r[0];
          O && ce?.(O.id);
          return;
        }
        if (!D.shiftKey) {
          if (F === "d") {
            if (g && de) {
              D.preventDefault();
              const O = it(g);
              tt(O) || de(g);
            }
            return;
          }
          if (F === "a" || F === "v") {
            D.preventDefault(), qt("select"), En(null);
            return;
          }
          if (F === "b") {
            D.preventDefault(), qt("blade");
            return;
          }
          if (F === "n") {
            D.preventDefault(), Gn((O) => !O);
            return;
          }
          (D.key === "Delete" || D.key === "Backspace") && g && w && (D.preventDefault(), ha());
        }
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    Ct,
    ha,
    g,
    w,
    r,
    it,
    tt,
    ce,
    de
  ]);
  const Wn = d.useCallback(
    (u, D) => {
      const F = Math.max(1, D.width), O = Math.min(1, Math.max(0, (u - D.left) / F)), Z = Math.min(ln, Math.round(O * $e)), se = Jt(Z, {
        excludePlayhead: !0,
        laneWidthPx: F
      });
      We(se.guideFrame), P(In(se.frame, ye));
    },
    [ln, $e, Jt, P, ye]
  ), _a = (u) => {
    if (u.button !== 0) return;
    const D = Lt.current;
    if (!D) return;
    u.preventDefault(), Je.current?.dispose(), Je.current = null;
    let F = null;
    const O = () => {
      ut.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(ut.current), ut.current = null), F = null;
    }, Z = () => {
      ut.current = null, !(F === null || !Lt.current) && (Wn(F, Lt.current.getBoundingClientRect()), F = null);
    }, se = _r({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: Le,
      onEndTransaction: () => {
        Je.current = null, Kt?.();
      },
      onMove: (Y) => {
        F = Y.clientX, typeof requestAnimationFrame == "function" ? ut.current === null && (ut.current = requestAnimationFrame(Z)) : Z();
      },
      onCommit: () => {
        const Y = F;
        O(), Y !== null && Lt.current && Wn(Y, Lt.current.getBoundingClientRect()), We(null);
      },
      onAbort: () => {
        O(), We(null);
      },
      onCommitError: (Y) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", Y);
      }
    });
    Je.current = se;
    try {
      const Y = D.getBoundingClientRect();
      Wn(u.clientX, Y);
    } catch (Y) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", Y), se.dispose();
    }
  }, pt = (u, D, F, O) => {
    if (u.button !== 0 || nt === "blade" && D === "move" || (u.stopPropagation(), tt(F))) return;
    Je.current?.dispose(), Je.current = null;
    const se = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), Y = Math.max(1, se?.width ?? 960), he = O.timelineStart.value, Ee = Math.max(1, oa(O, ye)), ne = he + Ee, ke = Math.max(0, O.sourceRange.startTime.value), It = Bl(O, ye);
    let At = 0, Ut;
    if (F.kind === "video" || F.kind === "subtitle")
      for (const fe of F.clips) {
        if (fe.id === O.id) continue;
        const le = fe.timelineStart.value, Qe = le + oa(fe, ye);
        Qe <= he && Qe > At && (At = Qe), le >= ne && (Ut === void 0 || le < Ut) && (Ut = le);
      }
    U(O.id);
    const en = {
      kind: D,
      clipId: O.id,
      sourceTrackId: F.id,
      sourceTrackKind: F.kind,
      startClientX: u.clientX,
      origStartFrame: he,
      origDurationFrames: Ee,
      origSourceInFrame: ke,
      mediaDurationFrames: It,
      minNeighborStartFrame: At,
      maxNeighborEndFrame: Ut,
      laneWidthPx: Y,
      currentStartFrame: he,
      currentDurationFrames: Ee,
      targetTrackId: F.id,
      targetTrackKind: F.kind,
      deltaFrames: 0
    };
    Ke(en), st.current = en;
    const bt = (fe) => {
      const le = st.current;
      if (!le) return;
      const Qe = fe.clientX - le.startClientX, ue = Math.round(Qe / le.laneWidthPx * $e);
      if (le.kind === "move") {
        const Oe = Math.max(0, le.origStartFrame + ue), Ze = Jt(Oe, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        });
        We(Ze.guideFrame);
        let Re = le.targetTrackId, gt = le.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const kn = document.elementsFromPoint(
            fe.clientX,
            fe.clientY
          );
          for (const Fn of kn) {
            const Dt = Fn.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Dt) {
              const Ft = r.find((Ot) => Ot.id === Dt);
              Ft && (Re = Ft.id, gt = Ft.kind);
              break;
            }
          }
        }
        const Xe = {
          ...le,
          currentStartFrame: Ze.frame,
          targetTrackId: Re,
          targetTrackKind: gt,
          deltaFrames: Ze.frame - le.origStartFrame
        };
        st.current = Xe, Ke(Xe);
      } else if (le.kind === "trim-in") {
        const Oe = le.origStartFrame + ue, Ze = Jt(Oe, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), Re = nr({
          edge: "in",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: le.origStartFrame + le.origDurationFrames,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: Ze.frame,
          fps: ye,
          minStartFrame: le.minNeighborStartFrame
        });
        We(Ze.snapped ? Re.clampedFrame : null);
        const gt = {
          ...le,
          currentStartFrame: Re.nextStartFrame,
          currentDurationFrames: Re.nextEndFrame - Re.nextStartFrame,
          deltaFrames: Re.nextStartFrame - le.origStartFrame
        };
        st.current = gt, Ke(gt);
      } else {
        const Oe = le.origStartFrame + le.origDurationFrames, Ze = Oe + ue, Re = Jt(Ze, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), gt = nr({
          edge: "out",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: Oe,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: Re.frame,
          fps: ye,
          maxEndFrame: le.maxNeighborEndFrame
        });
        We(Re.snapped ? gt.clampedFrame : null);
        const Xe = {
          ...le,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextEndFrame - Oe
        };
        st.current = Xe, Ke(Xe);
      }
    }, ot = _r({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: Le,
      onEndTransaction: () => {
        Je.current = null, Kt?.();
      },
      onMove: bt,
      onAbort: () => {
        st.current = null, Ke(null), We(null);
      },
      onCommit: () => {
        const fe = st.current;
        if (st.current = null, Ke(null), We(null), !!fe)
          if (fe.kind === "move") {
            const le = r.find(
              (Qe) => Qe.id === fe.targetTrackId
            );
            le && le.kind !== fe.sourceTrackKind ? Nt(
              a === "zh-CN" ? `「${Rr(fe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${fe.sourceTrackKind} clip onto ${le.kind} track`
            ) : le && le.locked ? tt(le) : x && (fe.currentStartFrame !== fe.origStartFrame || fe.targetTrackId !== fe.sourceTrackId) && x(
              fe.clipId,
              fe.targetTrackId,
              In(fe.currentStartFrame, ye)
            );
          } else fe.kind === "trim-in" && $ ? fe.deltaFrames !== 0 && $(
            fe.clipId,
            "in",
            In(fe.deltaFrames, ye)
          ) : fe.kind === "trim-out" && $ && fe.deltaFrames !== 0 && $(
            fe.clipId,
            "out",
            In(fe.deltaFrames, ye)
          );
      },
      onCommitError: (fe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", fe), Nt(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Je.current = ot;
  }, W = (u, D) => {
    const F = D.timelineStart.value, O = Math.max(1, oa(D, ye)), Z = F + O, Y = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let he;
    if (Y && Y.width > 0) {
      const ke = Math.min(
        1,
        Math.max(0, (u.clientX - Y.left) / Y.width)
      );
      he = Math.round(ke * $e);
    } else
      he = Math.round(F + O / 2);
    const Ee = Jt(he, {
      excludeClipId: D.id,
      laneWidthPx: Y?.width
    }), ne = tr(ye);
    return O >= ne * 2 ? Math.min(Z - ne, Math.max(F + ne, Ee.frame)) : Math.min(Z - 1, Math.max(F + 1, Ee.frame));
  }, St = (u, D, F) => {
    if (nt === "blade") {
      if (u.stopPropagation(), tt(D)) return;
      const O = F.timelineStart.value, Z = Math.max(1, oa(F, ye)), se = O + Z, Y = tr(ye), he = lt && lt.clipId === F.id ? lt.frame : W(u, F);
      if (Z < Y * 2 || he - O < Y || se - he < Y) {
        Nt(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${Y} 帧` : `Cannot split: both resulting segments must be at least ${Y} frames`
        ), En(null);
        return;
      }
      M ? M(F.id, he) : (P(In(he, ye)), ee(F.id)), En(null);
      return;
    }
    U(F.id);
  }, xn = (u, D, F) => {
    if (!me) return;
    const O = u.kind === "audio" ? "audio" : "video", Z = D ? r.find((Y) => Y.id === D) : (() => {
      const Y = r.filter((Ee) => Ee.kind === O);
      return Y.find((Ee) => !Ee.locked) ?? Y[0];
    })();
    if (!Z) return;
    if (Z.kind !== O) {
      Nt(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Rr(Z.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (tt(Z)) return;
    me(Z.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: F ?? pn().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ye * 4)),
      mode: "insert"
    });
    const se = bn.get(Z.id);
    Nt(
      a === "zh-CN" ? `已将素材插入到 ${se?.shortLabel ?? Z.name}` : `Inserted media onto ${se?.shortLabel ?? Z.name}`
    );
  }, Zn = (u, D) => {
    u.preventDefault();
    const F = u.dataTransfer?.getData("application/x-ovs-media");
    if (F)
      try {
        const O = JSON.parse(F), Z = u.currentTarget.getBoundingClientRect(), se = Z.width > 0 ? Math.min(1, Math.max(0, (u.clientX - Z.left) / Z.width)) : 0, Y = Math.round(se * $e);
        xn(O, D.id, Y);
      } catch {
      }
  }, Tt = d.useCallback(() => {
    const u = mt.current;
    if (!u || !Ne) {
      mt.current = null, Pe(null);
      return;
    }
    const D = u.text.trim();
    if (!D) {
      mt.current = null, Pe(null);
      return;
    }
    const F = Math.max(0, Math.round(u.startFrame)), O = Math.max(F + 1, Math.round(u.endFrame));
    mt.current = null, Pe(null), Ne(u.trackId, u.clipId, {
      id: u.cueId,
      range: er(
        In(F, ye),
        In(O - F, ye)
      ),
      text: D
    });
  }, [Ne, ye]), Dn = d.useCallback(() => {
    mt.current = null, Pe(null);
  }, []), Ue = (u) => {
    if (tt(u) || !Ne) return;
    const D = u.clips[0];
    if (!D) return;
    const F = Math.max(0, pn().value), O = Math.max(12, Math.round(ye * 2)), Z = `cue_custom_${Date.now().toString(36).slice(-5)}`, se = {
      id: Z,
      range: er(
        In(F, ye),
        In(O, ye)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    Ne(u.id, D.id, se), et.current.open();
    const Y = {
      trackId: u.id,
      clipId: D.id,
      cueId: Z,
      text: se.text,
      startFrame: F,
      endFrame: F + O
    };
    mt.current = Y, Pe(Y);
  }, Yt = h.filter(
    (u) => uo(u, Et)
  ), Qt = d.useMemo(
    () => new Set(b ?? []),
    [b]
  ), Ye = d.useMemo(
    () => new Set(S ?? []),
    [S]
  ), _t = (u, D) => {
    if (E)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const F = Qt.has(u), O = N === u, Z = Ye.has(u);
    return F && !O && !Z ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : O ? {
      choreoState: "active",
      choreoClass: D ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : Z ? {
      choreoState: "revealed",
      choreoClass: "ovs-choreo-revealed",
      isMaskedPending: !1
    } : D ? {
      choreoState: void 0,
      choreoClass: "ovs-choreo-enter",
      isMaskedPending: !1
    } : {
      choreoState: void 0,
      choreoClass: "",
      isMaskedPending: !1
    };
  }, Rt = N ? N.startsWith("clip:") || N.startsWith("track:") || N.startsWith("zone:") ? N : `clip:${N}` : Yt.find((u) => u.targetAnchor.startsWith("clip:"))?.targetAnchor;
  d.useEffect(() => {
    if (E || C || I || kt !== null)
      return;
    const u = Ht.current;
    if (!u || !Rt || !Rt.startsWith("clip:")) return;
    const D = Rt.replace(/"/g, '\\"'), F = u.querySelector(
      `[data-ovs-target="${D}"]`
    );
    if (!F) return;
    const O = u.getBoundingClientRect(), Z = F.getBoundingClientRect();
    if (O.width <= 0 || Z.width <= 0) return;
    const se = O.left + ri + 12, Y = O.right - 12;
    if (Z.left >= se && Z.right <= Y)
      return;
    const he = Math.max(
      80,
      O.width - ri
    ), Ee = Z.left < se ? Z.left - se - he * 0.2 : Z.right - Y + he * 0.2, ne = Math.max(0, u.scrollLeft + Ee);
    if (typeof u.scrollTo == "function") {
      const ke = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      u.scrollTo({
        left: ne,
        behavior: ke ? "auto" : "smooth"
      });
    } else
      u.scrollLeft = ne;
  }, [
    Rt,
    E,
    C,
    I,
    kt
  ]);
  const yn = f.slice(-3).reverse(), Ce = yn.length > 0 ? yn.map((u) => ({
    id: u.id,
    name: wa[u.role].displayNameZh,
    color: wa[u.role].colorHex,
    text: u.summaryZh
  })) : Yt.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), Ge = (u) => Yt.find((D) => D.targetAnchor === u) ?? null, ve = (u) => {
    const D = Oc(u.id, 36), F = D.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${F} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: D.map((O, Z) => {
          const se = Math.max(2, O * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: Z * 4 + 0.5,
              y: (14 - se) / 2,
              width: 2.5,
              height: se,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Z
          );
        })
      }
    );
  }, be = d.useCallback(() => {
    (Qt.size > 0 || N !== null || Ye.size > 0 || Object.keys(v ?? {}).length > 0) && A?.();
  }, [
    Qt,
    N,
    Ye,
    v,
    A
  ]);
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${nt === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": nt,
      "data-snapping-enabled": Rn ? "true" : "false",
      "data-track-density": Yn,
      onPointerDownCapture: be,
      onMouseDownCapture: be,
      style: {
        "--aio-track-row-height": `${go[Yn]}px`
      },
      children: [
        /* @__PURE__ */ t.jsx(
          $l,
          {
            locale: a,
            project: i,
            importingProject: hn,
            onSwitchTimeline: da,
            onCreateTimeline: Kn,
            onDuplicateTimeline: Mt,
            onRenameTimeline: Ma,
            onDeleteTimeline: ua,
            onImportProjectAsTimeline: qn,
            onMultiAspectReframe: $t,
            reframingTimeline: Tn,
            onScoreTimelineSfx: cn,
            scoringTimelineSfx: _n
          }
        ),
        /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ t.jsx("span", { className: "aio-ticker-label", children: a === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Ce.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ce.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: u.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ t.jsx("strong", { children: u.name }),
                /* @__PURE__ */ t.jsx("span", { children: u.text })
              ] }, u.id)) }),
              zt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: zt
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            n && /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "aio-tool-btn",
                "data-testid": "timeline-import-media-btn",
                onClick: n,
                disabled: s,
                children: s ? "导入中…" : "导入素材"
              }
            ),
            /* @__PURE__ */ t.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${nt === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": nt === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    qt("select"), En(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${nt === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": nt === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => qt("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${Rn ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": Rn,
                title: "磁吸对齐开关 (N)",
                onClick: () => Gn((u) => !u),
                children: a === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: jt || !g,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Ct,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: jt || !g || !w,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: ha,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: jt,
                onClick: rt,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: jt,
                onClick: R,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-cut-dead-air-btn",
                disabled: !!jn || !fn || !r.some(
                  (u) => (u.kind === "audio" || u.kind === "video") && u.clips.some(
                    (D) => D.enabled && D.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(D.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => fn?.(),
                children: jn ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !q || !Be,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => Be?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !G || !xe,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => xe?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${zn ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": zn,
                onClick: () => ja((u) => !u),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            ),
            ht > 0 && /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "aio-tool-btn aio-unhide-all-btn",
                "data-testid": "timeline-unhide-all-tracks-btn",
                title: a === "zh-CN" ? "显示所有已隐藏轨道" : "Show all hidden tracks",
                onClick: () => ie?.(),
                children: a === "zh-CN" ? `已隐藏 ${ht} 轨 · 全部显示` : `${ht} Hidden · Show All`
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ t.jsx(
              Ll,
              {
                fallbackPlayhead: o,
                subscribePlayhead: c,
                getPlayhead: p,
                totalFrames: ln,
                fps: ye,
                onScrubPlayhead: P
              }
            ),
            /* @__PURE__ */ t.jsx(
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
                ].map((u) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Yn === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": Yn === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => qa(u.id),
                    children: a === "zh-CN" ? u.zh : u.en
                  },
                  u.id
                ))
              }
            ),
            /* @__PURE__ */ t.jsxs("div", { className: "aio-zoom-group", children: [
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-out-btn",
                  "aria-label": a === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: a === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: He <= La,
                  onClick: () => Xt((u) => fr(u, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "input",
                {
                  type: "range",
                  className: "aio-zoom-slider",
                  "data-testid": "timeline-zoom-slider",
                  "aria-label": "时间轴缩放",
                  min: La,
                  max: Ha,
                  step: ds,
                  value: He,
                  onChange: (u) => Xt(Number(u.target.value))
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": a === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: a === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: He >= Ha,
                  onClick: () => Xt((u) => fr(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(He * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Xn(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${on ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": on,
                title: on ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Mn?.(),
                children: on ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        zn && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ea.map((u) => {
            const D = Rs(u.label), F = (u.durationFrames / Math.max(1, ye)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (O) => {
                  O.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(u)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: D }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    F,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${u.mediaAssetId}`,
                      onClick: () => xn(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        jt && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Ht, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: He > 1 ? `${Math.round(He * 100)}%` : "100%" },
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "aio-ruler-row", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-ruler-corner", children: [
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-add-track-btn",
                      "data-testid": "timeline-add-video-track-btn",
                      title: "新增视频叠加轨 (V2)",
                      disabled: !pe,
                      onClick: () => pe?.(),
                      children: "+V"
                    }
                  ),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-add-track-btn",
                      "data-testid": "timeline-add-audio-track-btn",
                      title: "新增辅助音频轨 (A2)",
                      disabled: !L,
                      onClick: () => L?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Lt,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": ln,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: _a,
                    children: [
                      vn.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      Gt !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Gt / Math.max(1, $e) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        Hl,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: c,
                          getPlayhead: p,
                          displayTotalFrames: $e,
                          rulerRef: Lt
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const D = bn.get(u.id), F = D?.anchor ?? `track:${u.id}`, O = D?.shortLabel ?? u.name, Z = Ge(F), se = Ia(u), Y = kt !== null && kt.kind === "move" && kt.targetTrackId === u.id && kt.sourceTrackId !== u.id, he = v?.[u.id], Ee = _t(
                  u.id,
                  he !== void 0
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${se ? "aio-track-hidden" : ""} ${Y ? "aio-track-drop-target" : ""} ${Ee.choreoClass}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-track-hidden": se ? "true" : "false",
                    "data-ovs-target": F,
                    "data-choreo-state": Ee.choreoState,
                    "data-ovs-choreo-entering": he !== void 0 ? "true" : void 0,
                    style: Z || he !== void 0 || Ee.isMaskedPending ? {
                      ...Ee.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...Z ? {
                        boxShadow: `inset 0 0 0 1.5px ${Z.colorHex}`,
                        background: `${Z.colorHex}12`
                      } : {},
                      ...he !== void 0 ? { "--stagger-index": he } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: O }),
                          se && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-hidden-badge",
                              "data-testid": `track-hidden-badge-${u.id}`,
                              children: a === "zh-CN" ? "已隐藏" : "Hidden"
                            }
                          ),
                          Z && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${F}`,
                              style: { background: Z.colorHex },
                              children: Z.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && Ne && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Ue(u),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn aio-eye-btn ${se ? "aio-hidden-active" : ""}`,
                              "data-testid": `track-hidden-${u.id}`,
                              "data-ovs-target": `track-hidden:${u.id}`,
                              "aria-pressed": se,
                              "aria-label": a === "zh-CN" ? se ? "显示轨道" : "隐藏轨道" : se ? "Enable Track" : "Disable Track",
                              title: a === "zh-CN" ? "隐藏轨道 / 显示轨道 (Shift+V · Option+点击独显)" : "Disable / Enable Track (Shift+V · Alt+Click Isolate)",
                              onClick: (ne) => {
                                ne.altKey && oe ? oe(u.id) : ce?.(u.id);
                              },
                              children: se ? /* @__PURE__ */ t.jsx("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M2 2L14 14M6.5 6.6A2.2 2.2 0 0 0 9.4 9.5M4.2 4.4C2.7 5.4 1.7 6.8 1.2 8c1 2.4 3.7 4.2 6.8 4.2 1.2 0 2.3-.3 3.3-.8M8 3.8c3.1 0 5.8 1.8 6.8 4.2-.4.9-1 1.8-1.8 2.5", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }) : /* @__PURE__ */ t.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
                                /* @__PURE__ */ t.jsx("path", { d: "M1.2 8C2.2 5.6 4.9 3.8 8 3.8s5.8 1.8 6.8 4.2c-1 2.4-3.7 4.2-6.8 4.2S2.2 10.4 1.2 8Z", stroke: "currentColor", strokeWidth: "1.4", strokeLinejoin: "round" }),
                                /* @__PURE__ */ t.jsx("circle", { cx: "8", cy: "8", r: "2.1", stroke: "currentColor", strokeWidth: "1.4" })
                              ] })
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${u.id}`,
                              "aria-pressed": u.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => K?.(u.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${u.id}`,
                              "aria-pressed": u.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => _(u.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${u.id}`,
                              "aria-pressed": u.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => X(u.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${u.id}`,
                          onDragOver: (ne) => ne.preventDefault(),
                          onDrop: (ne) => Zn(ne, u),
                          onMouseLeave: () => {
                            lt?.trackId === u.id && En(null);
                          },
                          children: [
                            u.locked && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${u.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            dn.filter((ne) => ne.isDownbeat).map((ne) => {
                              const ke = Math.min(
                                100,
                                ne.frame / Math.max(1, $e) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ke}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${ne.id}`
                              );
                            }),
                            Gt !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Gt / Math.max(1, $e) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            lt && lt.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, lt.frame / Math.max(1, $e) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              Ul,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: c,
                                getPlayhead: p,
                                displayTotalFrames: $e
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (ne) => ne.subtitleCues.map((ke) => {
                                const It = ke.range.startTime.value, At = Math.max(1, ke.range.duration.value), Ut = It / Math.max(1, $e) * 100, en = Math.max(
                                  8,
                                  At / Math.max(1, $e) * 100
                                ), bt = at !== null && at.cueId === ke.id, ot = v?.[ke.id], fe = `clip:${ke.id}`, le = Ge(fe), Qe = _t(
                                  ke.id,
                                  ot !== void 0
                                );
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${ne.enabled ? "" : "aio-clip-disabled"} ${bt ? "aio-subtitle-editing" : ""} ${Qe.choreoClass}`,
                                    "data-testid": `subtitle-cue-${ke.id}`,
                                    "data-clip-enabled": ne.enabled ? "true" : "false",
                                    "data-ovs-target": fe,
                                    "data-choreo-state": Qe.choreoState,
                                    "data-ovs-choreo-entering": ot !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Ut}%`,
                                      width: `${en}%`,
                                      ...Qe.isMaskedPending ? {
                                        opacity: 0,
                                        transform: "translateY(-10px) scale(0.94)"
                                      } : !ne.enabled || u.muted ? { opacity: 0.45 } : { opacity: 1 },
                                      ...le ? {
                                        borderColor: le.colorHex,
                                        boxShadow: `0 0 0 1.5px ${le.colorHex}`
                                      } : {},
                                      ...ot !== void 0 ? { "--stagger-index": ot } : {}
                                    },
                                    onClick: () => U(ne.id),
                                    onDoubleClick: (ue) => {
                                      if (ue.stopPropagation(), tt(u)) return;
                                      et.current.open();
                                      const Oe = {
                                        trackId: u.id,
                                        clipId: ne.id,
                                        cueId: ke.id,
                                        text: ke.text,
                                        startFrame: It,
                                        endFrame: It + At
                                      };
                                      mt.current = Oe, Pe(Oe);
                                    },
                                    children: bt ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (ue) => ue.stopPropagation(),
                                        onPointerDown: (ue) => ue.stopPropagation(),
                                        onBlur: (ue) => {
                                          const Oe = ue.relatedTarget, Ze = !!(Oe && ue.currentTarget.contains(Oe));
                                          et.current.handleBlur(
                                            Ze,
                                            Tt
                                          );
                                        },
                                        children: [
                                          /* @__PURE__ */ t.jsx(
                                            "input",
                                            {
                                              type: "text",
                                              className: "aio-subtitle-inline-input",
                                              "data-testid": "subtitle-inline-text-input",
                                              autoFocus: !0,
                                              value: at.text,
                                              onChange: (ue) => {
                                                const Oe = ue.target.value;
                                                Pe((Ze) => {
                                                  const Re = Ze ? { ...Ze, text: Oe } : null;
                                                  return mt.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), et.current.handleKeyDown(
                                                  ue.key,
                                                  Tt,
                                                  Dn
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ t.jsx(
                                            "input",
                                            {
                                              type: "number",
                                              className: "aio-subtitle-frame-input",
                                              "data-testid": "subtitle-inline-start-input",
                                              "aria-label": "入点帧",
                                              min: 0,
                                              value: at.startFrame,
                                              onChange: (ue) => {
                                                const Oe = Number(ue.target.value);
                                                Pe((Ze) => {
                                                  const Re = Ze ? { ...Ze, startFrame: Oe } : null;
                                                  return mt.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), et.current.handleKeyDown(
                                                  ue.key,
                                                  Tt,
                                                  Dn
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ t.jsx(
                                            "input",
                                            {
                                              type: "number",
                                              className: "aio-subtitle-frame-input",
                                              "data-testid": "subtitle-inline-end-input",
                                              "aria-label": "出点帧",
                                              min: 1,
                                              value: at.endFrame,
                                              onChange: (ue) => {
                                                const Oe = Number(ue.target.value);
                                                Pe((Ze) => {
                                                  const Re = Ze ? { ...Ze, endFrame: Oe } : null;
                                                  return mt.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), et.current.handleKeyDown(
                                                  ue.key,
                                                  Tt,
                                                  Dn
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ t.jsx(
                                            "button",
                                            {
                                              type: "button",
                                              className: "aio-sub-save-btn",
                                              "data-testid": "subtitle-inline-save-btn",
                                              onClick: () => {
                                                et.current.handleExplicitSave(
                                                  Tt
                                                );
                                              },
                                              children: "完成"
                                            }
                                          )
                                        ]
                                      }
                                    ) : /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-sub-cue-text",
                                        title: "双击行内编辑字幕内容与起止帧",
                                        children: ke.text
                                      }
                                    )
                                  },
                                  ke.id
                                );
                              })
                            ) : u.clips.map((ne) => {
                              const ke = kt?.clipId === ne.id, It = ke ? kt.currentStartFrame : ne.timelineStart.value, At = ke ? kt.currentDurationFrames : Math.max(1, oa(ne, ye)), Ut = It / Math.max(1, $e) * 100, en = Math.max(
                                4,
                                At / Math.max(1, $e) * 100
                              ), bt = ne.id === g, ot = `clip:${ne.id}`, fe = Ge(ot), le = v?.[ne.id], Qe = _t(
                                ne.id,
                                le !== void 0
                              );
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": bt,
                                  "data-testid": `timeline-clip-${ne.id}`,
                                  "data-clip-start-frame": It,
                                  "data-clip-duration-frames": At,
                                  "data-clip-enabled": ne.enabled ? "true" : "false",
                                  "data-ovs-target": ot,
                                  "data-choreo-state": Qe.choreoState,
                                  "data-ovs-choreo-entering": le !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Ol(u.kind)} ${ne.enabled ? "" : "aio-clip-disabled"} ${bt ? "clip-selected" : ""} ${ke ? "clip-dragging" : ""} ${Qe.choreoClass}`,
                                  style: {
                                    left: `${Ut}%`,
                                    width: `${en}%`,
                                    ...Qe.isMaskedPending ? {
                                      opacity: 0,
                                      transform: "translateY(-10px) scale(0.94)"
                                    } : !ne.enabled || (u.kind === "audio" || u.kind === "subtitle") && u.muted ? { opacity: 0.45 } : { opacity: 1 },
                                    ...fe ? {
                                      borderColor: fe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${fe.colorHex}`
                                    } : {},
                                    ...le !== void 0 ? { "--stagger-index": le } : {}
                                  },
                                  onPointerDown: (ue) => pt(ue, "move", u, ne),
                                  onMouseMove: (ue) => {
                                    if (nt !== "blade" || u.locked) return;
                                    const Oe = W(ue, ne);
                                    En({
                                      trackId: u.id,
                                      clipId: ne.id,
                                      frame: Oe
                                    });
                                  },
                                  onClick: (ue) => St(ue, u, ne),
                                  onKeyDown: (ue) => {
                                    (ue.key === "Enter" || ue.key === " ") && (ue.preventDefault(), U(ne.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${ne.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ue) => pt(ue, "trim-in", u, ne)
                                      }
                                    ),
                                    ne.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${ne.id}`,
                                        title: `入场转场 · ${ne.transitionIn.presetId} (${ne.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          ne.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: ne.name }),
                                      ne.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${ne.id}`,
                                          title: `公式与架构动效 · ${ne.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      ne.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${ne.id}`,
                                          title: `3D 动效 · ${ne.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!ne.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${ne.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      fe && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${ne.id}`,
                                          style: { background: fe.colorHex },
                                          children: fe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && ve(ne),
                                    ne.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${ne.id}`,
                                        title: `出场转场 · ${ne.transitionOut.presetId} (${ne.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          ne.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ke && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Pl(kt.deltaFrames, ye)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${ne.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ue) => pt(ue, "trim-out", u, ne)
                                      }
                                    )
                                  ]
                                },
                                ne.id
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
}), Wl = [0.5, 1, 1.5];
function Zl({
  locale: e,
  request: n,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = e === "zh-CN", r = n.recommendedCeilingUsd || 0.5, o = Number.isFinite(s) && s > 0 ? s : r, [c, p] = d.useState(() => o.toFixed(2)), [g, h] = d.useState(!1);
  return d.useEffect(() => {
    g || p(o.toFixed(2));
  }, [o, g]), /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: "needs-me-plan-table provider-budget-card",
      "data-testid": "provider-budget-approval-card",
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "needs-me-plan-totals", children: [
          /* @__PURE__ */ t.jsxs("span", { "data-testid": "provider-budget-model-id", children: [
            i ? "目标模型：" : "Model: ",
            /* @__PURE__ */ t.jsx("strong", { children: n.modelId })
          ] }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-route-pill needs-route-paid", "data-testid": "provider-budget-modality", children: n.modality })
        ] }),
        /* @__PURE__ */ t.jsx("div", { className: "provider-budget-price-row", children: n.pricingUnknown ? /* @__PURE__ */ t.jsx(
          "span",
          {
            className: "needs-route-pill needs-route-warn",
            "data-testid": "provider-pricing-unknown-warning",
            children: i ? "暂无官方实时单价" : "Official live pricing unavailable"
          }
        ) : /* @__PURE__ */ t.jsxs("span", { className: "provider-budget-estimate", "data-testid": "provider-budget-estimate", children: [
          i ? "预估单次花费：" : "Estimated cost: ",
          /* @__PURE__ */ t.jsxs("strong", { children: [
            "$",
            (n.estimatedCostUsd ?? 0).toFixed(2)
          ] })
        ] }) }),
        /* @__PURE__ */ t.jsxs("div", { className: "provider-budget-ceiling-row", children: [
          /* @__PURE__ */ t.jsxs("label", { className: "provider-budget-ceiling-label", children: [
            /* @__PURE__ */ t.jsx("span", { children: i ? "单次预算上限 (USD)：" : "Per-call ceiling (USD):" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "number",
                min: "0.01",
                max: "1000",
                step: "0.05",
                className: "ovs-settings-input provider-budget-ceiling-input",
                "data-testid": "provider-budget-ceiling-input",
                value: c,
                onFocus: () => h(!0),
                onChange: (f) => {
                  const v = f.target.value;
                  p(v);
                  const b = Number.parseFloat(v);
                  Number.isFinite(b) && b > 0 && a(b);
                },
                onBlur: () => {
                  h(!1);
                  const f = Number.parseFloat(c);
                  if (Number.isFinite(f) && f > 0) {
                    const v = Math.min(1e3, Math.max(0.01, f));
                    a(v), p(v.toFixed(2));
                  } else
                    p(o.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Wl.map((f) => {
            const v = Math.abs(o - f) < 1e-3, b = Math.abs(f - r) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${v ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${f.toFixed(2)}`,
                onClick: () => {
                  h(!1), p(f.toFixed(2)), a(f);
                },
                children: [
                  "$",
                  f.toFixed(2),
                  b ? i ? "（推荐）" : " (Rec)" : ""
                ]
              },
              f
            );
          }) })
        ] })
      ]
    }
  );
}
const Vl = {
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
function Kl(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function ql({
  locale: e,
  card: n,
  activePlan: s,
  conflictSession: a,
  autoApprovePolicy: i,
  conflictAuditLog: r,
  rolledBackAuditIds: o = [],
  activeCompareCandidateId: c,
  errorMessage: p,
  actionPending: g = !1,
  onSelectOption: h,
  onFreeformReply: f,
  onToggleSplitComparePatch: v,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: N
}) {
  const [S, C] = d.useState(""), [I, E] = d.useState({}), [A, q] = d.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), G = d.useRef(!0), k = d.useRef(!1), [B, U] = d.useState(!1);
  d.useEffect(() => (G.current = !0, () => {
    G.current = !1;
  }), []);
  const P = Vl[n.triggerKind], ee = i ?? qo, M = [...n.options].sort((_, X) => _.recommended && !X.recommended ? -1 : !_.recommended && X.recommended ? 1 : 0), x = s ? Math.round(
    s.steps.reduce((_, X) => {
      const ce = I[X.stepId], oe = ce?.enabledByUser ?? X.enabledByUser, ie = !!ce?.downgradeToLocal;
      return !oe || ie || X.routeTier !== "external_paid_hero" ? _ : _ + X.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (_) => {
    _.preventDefault();
    const X = S.trim();
    X && (f(n, X), C(""));
  }, w = a?.candidates[0] ?? null, J = Rs(n.pausedNodeId), R = new Set(o), K = (r ?? []).filter(
    (_) => !R.has(_.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${P.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": P.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? P.badgeZh : P.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${J}` : `Paused: ${J}` })
        ] }),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: n.contextSummaryZh }),
        !n.providerBudgetRequest && n.triggerKind === "pre_generation_cost_approval" && s && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "needs-me-plan-table",
            "data-testid": "needs-me-cost-breakdown",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "needs-me-plan-totals", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "预计本次花费：",
                  /* @__PURE__ */ t.jsxs("strong", { children: [
                    "$",
                    (x ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((_) => {
                const X = I[_.stepId], ce = X?.enabledByUser ?? _.enabledByUser, oe = !!X?.downgradeToLocal, ie = Kl(_, oe);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ce ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${_.stepId}`,
                    "data-route-tier": oe ? "local_zero_cost" : _.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ce,
                            onChange: (de) => E((pe) => ({
                              ...pe,
                              [_.stepId]: {
                                ...pe[_.stepId],
                                enabledByUser: de.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: _.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${ie.cls}`, children: ie.label }),
                        _.routeTier === "external_paid_hero" && !oe && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${_.stepId}`,
                            onClick: () => E((de) => ({
                              ...de,
                              [_.stepId]: {
                                ...de[_.stepId],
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
        n.providerBudgetRequest && /* @__PURE__ */ t.jsx(
          Zl,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: A,
            onChangeCeilingUsd: q
          }
        ),
        n.triggerKind === "budget_cap_exceeded" && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "needs-me-cap-banner",
            role: "alert",
            "data-testid": "needs-me-budget-cap-banner",
            children: [
              /* @__PURE__ */ t.jsx("strong", { children: "已触发预算保护熔断 · 自动切回“生成前先询问”" }),
              /* @__PURE__ */ t.jsx("span", { children: "已完成步骤已自动缓存保留，重试或继续绝不重复扣费。" })
            ]
          }
        ),
        n.triggerKind === "multi_bot_conflict_decision" && a && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              a.cascadingConflict && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                a.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              a.status === "all_fail_qc" && a.failingQcItemsZh && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ t.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ t.jsx("ul", { children: a.failingQcItemsZh.map((_) => /* @__PURE__ */ t.jsx("li", { children: _ }, _)) })
              ] }),
              w && a.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    w.score.weightedTotal,
                    " 分"
                  ] }),
                  v && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${c === w.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => v(
                        w.candidateId,
                        w.patchPayload
                      ),
                      children: c === w.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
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
                ].map((_) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: _.label }),
                    /* @__PURE__ */ t.jsx("span", { children: _.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${_.val}%` }
                    }
                  ) })
                ] }, _.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((_, X) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${_.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      X + 1,
                      " ",
                      _.origin === "hybrid_merged" ? "融合最优" : _.authorBotIds.map((ce) => Rs(ce)).join(" + "),
                      " · ",
                      _.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      _.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                _.candidateId
              )) }),
              b && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "needs-me-policy-row",
                  "data-testid": "conflict-auto-approve-policy-row",
                  children: /* @__PURE__ */ t.jsxs("label", { className: "aio-checkbox-row", children: [
                    /* @__PURE__ */ t.jsx(
                      "input",
                      {
                        type: "checkbox",
                        "data-testid": "conflict-auto-approve-toggle",
                        checked: ee.mode === "authorized_bot_auto",
                        onChange: (_) => b(_.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      ee.mode === "authorized_bot_auto" ? `开启 · >=${ee.minOutcomeScore}分且领先+${ee.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              K.length > 0 && N && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: K.slice(-2).map((_, X) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  X + 1,
                  " · ",
                  _.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${_.auditId}`,
                    onClick: () => N(_.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, _.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        p && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: p
          }
        ),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: M.map((_) => {
          const X = n.providerBudgetRequest, oe = !!X && _.actionType === "approve_plan" ? X?.pricingUnknown ? `允许并预留 $${A.toFixed(2)} 上限${_.recommended ? "（推荐）" : ""}` : Math.abs(A - (X?.recommendedCeilingUsd ?? 0)) < 1e-3 ? _.labelZh : `确认生成（上限 $${A.toFixed(2)}）${_.recommended ? "（推荐）" : ""}` : _.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${_.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${_.optionId}`,
              "data-action-type": _.actionType,
              disabled: !!(g || B),
              "aria-busy": !!(g || B),
              onClick: () => {
                if (g || k.current) return;
                const ie = n.providerBudgetRequest && _.actionType === "approve_plan" ? {
                  ..._,
                  payload: {
                    ..._.payload,
                    maxBudgetCeilingUsd: A
                  }
                } : _;
                k.current = !0;
                const de = h(
                  n,
                  ie,
                  I
                );
                de && typeof de.then == "function" ? (U(!0), de.finally(() => {
                  k.current = !1, G.current && U(!1);
                }).catch(() => {
                })) : k.current = !1;
              },
              children: oe
            },
            _.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: $, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: S,
              onChange: (_) => C(_.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Gl(e) {
  if (!e) return "";
  const n = Date.parse(e);
  if (!Number.isFinite(n)) return e;
  try {
    return new Date(n).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  } catch {
    return e;
  }
}
const oi = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function $r({
  locale: e,
  snapshot: n,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = d.useState([]), [c, p] = d.useState(""), [g, h] = d.useState(!1), f = n.snapshotId ?? n.itemId ?? n.gateId ?? n.approvalId ?? n.sessionId ?? "native", v = s || g;
  if (n.status === "resolved") {
    const S = Gl(n.resolvedAtIso), C = n.selectedSummary || "已确认";
    return /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${f}`,
        "data-needme-source": n.source,
        children: [
          /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: oi[n.source] }),
            n.itemId && /* @__PURE__ */ t.jsxs("span", { className: "needs-me-paused-pill", children: [
              "#",
              n.itemId
            ] })
          ] }),
          n.context && /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", children: n.context }),
          /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", children: n.question }),
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: "needs-me-resolved-pill",
              "data-testid": `native-needs-me-lock-${f}`,
              children: [
                "✓ 已确认：",
                C,
                S ? ` · ${S}` : ""
              ]
            }
          )
        ]
      }
    );
  }
  const b = async (S, C) => {
    const I = S.trim();
    if (!(!I || v || !i)) {
      h(!0);
      try {
        await i(n, I, C);
      } finally {
        h(!1);
      }
    }
  }, N = [...n.options ?? []].sort((S, C) => S.recommended && !C.recommended ? -1 : !S.recommended && C.recommended ? 1 : 0);
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${f}`,
      "data-needme-source": n.source,
      "aria-label": oi[n.source],
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: oi[n.source] }),
          (n.botName || n.botId || n.itemId) && /* @__PURE__ */ t.jsxs("span", { className: "needs-me-paused-pill", children: [
            [n.botName ?? n.botId, n.itemId ? `#${n.itemId}` : ""].filter(Boolean).join(" · "),
            n.version !== void 0 ? ` v${n.version}` : ""
          ] })
        ] }),
        n.title && /* @__PURE__ */ t.jsx("div", { className: "needs-me-native-title", children: n.title }),
        n.context && /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", "data-testid": `native-needs-me-context-${f}`, children: n.context }),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": `native-needs-me-question-${f}`, children: n.question }),
        a && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `native-needs-me-error-${f}`,
            children: a
          }
        ),
        N.length > 0 && n.multiSelect ? /* @__PURE__ */ t.jsxs("div", { className: "needs-me-multi-options", "data-testid": `native-needs-me-multi-${f}`, children: [
          N.map((S) => {
            const C = r.includes(S.optionId);
            return /* @__PURE__ */ t.jsxs("label", { className: "needs-me-multi-option-row", children: [
              /* @__PURE__ */ t.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: C,
                  disabled: v,
                  "data-testid": `native-needs-me-checkbox-${S.optionId}`,
                  onChange: (I) => {
                    const E = I.target.checked;
                    o(
                      (A) => E ? [...A, S.optionId] : A.filter((q) => q !== S.optionId)
                    );
                  }
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { children: [
                /* @__PURE__ */ t.jsx("strong", { children: S.label }),
                S.recommended ? "（推荐）" : "",
                S.detail ? /* @__PURE__ */ t.jsxs("small", { children: [
                  " — ",
                  S.detail
                ] }) : null
              ] })
            ] }, S.optionId);
          }),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": `native-needs-me-multi-submit-${f}`,
              disabled: v || r.length === 0,
              onClick: () => {
                const S = N.filter((C) => r.includes(C.optionId)).map((C) => C.label);
                S.length > 0 && b(S.join(" + "), S);
              },
              children: e === "zh-CN" ? `确认已选（${r.length} 项）` : `Confirm (${r.length})`
            }
          )
        ] }) : N.length > 0 ? /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: N.map((S) => /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${S.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `native-needs-me-option-${S.optionId}`,
            disabled: v,
            title: S.detail,
            onClick: () => void b(S.label, [S.label]),
            children: [
              S.label,
              S.recommended ? "（推荐）" : ""
            ]
          },
          S.optionId
        )) }) : null,
        /* @__PURE__ */ t.jsxs(
          "form",
          {
            className: "needs-me-reply-form",
            onSubmit: (S) => {
              S.preventDefault();
              const C = c.trim();
              C && (p(""), b(C));
            },
            children: [
              /* @__PURE__ */ t.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-chat-input",
                  "data-testid": `native-needs-me-freeform-${f}`,
                  placeholder: e === "zh-CN" ? "输入自定义确认意见…" : "Enter custom decision…",
                  value: c,
                  disabled: v,
                  onChange: (S) => p(S.target.value)
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "submit",
                  className: "btn btn-secondary btn-compact",
                  disabled: v || !c.trim(),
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
function Xl(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function Ai(e) {
  const n = e.trim();
  if (!(!n || /[\s\u0000-\u001f\u007f\\]/u.test(n))) {
    if (/^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(n)) return n;
    if (/^https:\/\//i.test(n))
      try {
        const s = new URL(n);
        return s.protocol !== "https:" || s.username || s.password ? void 0 : s.href;
      } catch {
        return;
      }
  }
}
function Va(e, n = 0, s) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), i = new Int32Array(e.length), r = [];
  for (let f = 0; f < e.length; f++)
    e[f] === "\\" && /[\\`*_[\]()]/.test(e[f + 1] ?? "") ? a[++f] = 1 : e[f] === "(" ? r.push(f) : e[f] === ")" && r.length && (i[r.pop()] = f);
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), p = new Int32Array(e.length + 1);
  for (let f = e.length - 1; f >= 0; f--)
    o[f] = e[f] === "`" ? f : o[f + 1], c[f] = !a[f] && e[f] === "*" ? f : c[f + 1], p[f] = !a[f] && e[f] === "]" ? f : p[f + 1];
  const g = [];
  let h = 0;
  for (let f = 0; f < e.length; f++) {
    let v, b;
    if (a[f + 1])
      b = f + 1, v = e[b];
    else if (e[f] === "`" && o[f + 1] > f + 1)
      b = o[f + 1], v = /* @__PURE__ */ t.jsx("code", { children: e.slice(f + 1, b) }, f);
    else if (e[f] === "!" && e[f + 1] === "[") {
      const N = p[f + 2];
      if (N <= f + 1 || e[N + 1] !== "(" || (b = i[N + 1], b <= N + 2)) continue;
      const S = e.slice(f + 2, N).trim();
      let C = e.slice(N + 2, b).trim();
      if (C.startsWith("<") && C.includes(">"))
        C = C.slice(1, C.indexOf(">")).trim();
      else {
        const E = /\s+["']/.exec(C);
        E && (C = C.slice(0, E.index).trim());
      }
      const I = Ai(C);
      if (I)
        v = /* @__PURE__ */ t.jsx(
          "img",
          {
            className: "ovs-chat-md-image",
            src: I,
            alt: S,
            loading: "lazy",
            onClick: s?.onImageClick ? () => s.onImageClick(I, S) : void 0
          },
          f
        );
      else {
        const E = s?.resolveLocalImage?.(C, S);
        v = E !== void 0 ? /* @__PURE__ */ t.jsx(d.Fragment, { children: E }, f) : /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-md-blocked-img", children: S || "未授权媒体" }, f);
      }
    } else if (e[f] === "[") {
      const N = p[f + 1];
      if (N <= f + 1 || e[N + 1] !== "(" || (b = i[N + 1], b <= N + 2)) continue;
      const S = Xl(e.slice(N + 2, b)), C = Va(e.slice(f + 1, N), n + 1, s);
      v = S ? /* @__PURE__ */ t.jsx("a", { href: S, target: "_blank", rel: "noopener noreferrer", children: C }, f) : /* @__PURE__ */ t.jsx(d.Fragment, { children: C }, f);
    } else if (e[f] === "*") {
      const N = e[f + 1] === "*", S = f + (N ? 2 : 1), C = c[S] ?? 0;
      if (C <= S || N && e[C + 1] !== "*") continue;
      const I = Va(e.slice(S, C), n + 1, s);
      b = C + (N ? 1 : 0), v = N ? /* @__PURE__ */ t.jsx("strong", { children: I }, f) : /* @__PURE__ */ t.jsx("em", { children: I }, f);
    } else continue;
    g.push(e.slice(h, f), v), h = b + 1, f = b;
  }
  return g.push(e.slice(h)), g;
}
const ko = /^\s*```/, No = /^\s*(#{1,6})\s+(.+)$/, Ci = /^\s*([-*]|(\d+)\.)\s+(.+)$/, ms = /^\s*>\s?/, Er = (e) => ko.test(e) || No.test(e) || Ci.test(e) || ms.test(e);
function Si(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function Jl(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = Si(e), a = Si(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Ar = (e, n) => Va(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, n);
function Dr(e, n) {
  return e.map((s, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Va(s, 0, n)
  ] }, a));
}
function Ii({
  text: e,
  onImageClick: n,
  resolveLocalImage: s,
  className: a
}) {
  const i = n || s ? { onImageClick: n, resolveLocalImage: s } : void 0, r = e.split(/\r\n?|\n/), o = [];
  let c = 0;
  for (; c < r.length; ) {
    const p = c, g = r[c++];
    if (!g.trim()) continue;
    const h = g.match(No), f = g.match(Ci), v = Jl(g, r[c]);
    if (ko.test(g)) {
      const b = [];
      for (; c < r.length && !/^\s*```\s*$/.test(r[c]); ) b.push(r[c++]);
      c < r.length && c++, o.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: b.join(`
`) }) }, p));
    } else if (h) {
      const b = h[1].length === 1 ? "h1" : h[1].length === 2 ? "h2" : "h3";
      o.push(/* @__PURE__ */ t.jsx(b, { children: Va(h[2], 0, i) }, p));
    } else if (f) {
      const b = f[2] !== void 0, N = [f[3]];
      for (; ; ) {
        const C = r[c]?.match(Ci);
        if (!C || b !== (C[2] !== void 0)) break;
        N.push(C[3]), c++;
      }
      const S = b ? "ol" : "ul";
      o.push(/* @__PURE__ */ t.jsx(S, { start: b ? Number(f[2]) : void 0, children: N.map((C, I) => /* @__PURE__ */ t.jsx("li", { children: Va(C, 0, i) }, I)) }, p));
    } else if (ms.test(g)) {
      const b = [g.replace(ms, "")];
      for (; c < r.length && ms.test(r[c]); ) b.push(r[c++].replace(ms, ""));
      o.push(/* @__PURE__ */ t.jsx("blockquote", { children: Dr(b, i) }, p));
    } else if (v) {
      c++;
      const b = [];
      for (; c < r.length && r[c].trim() && !Er(r[c]); )
        b.push(Si(r[c++]));
      o.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((N, S) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[S] }, children: Ar(N, i) }, S)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: b.map((N, S) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((C, I) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[I] }, children: Ar(N[I] ?? "", i) }, I)) }, S)) })
      ] }) }, p));
    } else {
      const b = [g];
      for (; c < r.length && r[c].trim() && !Er(r[c]); ) b.push(r[c++]);
      o.push(/* @__PURE__ */ t.jsx("p", { children: Dr(b, i) }, p));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${a ? ` ${a}` : ""}`, children: o });
}
function Yl({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i,
  onLocalizedClipRedo: r
}) {
  const { report: o } = e, [c, p] = d.useState(!1), [g, h] = d.useState(!1), [f, v] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [b, N] = d.useState(!1), [S, C] = d.useState(null), I = f ?? e.contactSheetPreviewDataUrl, E = async () => {
    const k = !c;
    if (p(k), C(null), k && !I && s && (e.videoPath || e.contactSheetPngPath)) {
      N(!0);
      try {
        const B = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        B && B.startsWith("data:image/png;base64,") && v(B);
      } catch (B) {
        C(
          B instanceof Error ? B.message : "接触表预览加载失败。"
        );
      } finally {
        N(!1);
      }
    }
  }, A = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", q = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", G = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "ovs-aesthetic-badge-card",
      "data-testid": "aesthetic-score-badge",
      "aria-label": `成片审美评分 ${o.totalScore} 分 ${o.gradeTier} 级`,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "ovs-aesthetic-badge-head", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-score-cluster", children: [
            /* @__PURE__ */ t.jsx(
              "span",
              {
                className: `ovs-aesthetic-tier-pill ${A}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: q })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Go.map((k) => {
          const B = Xo[k], U = o.dimensions[k];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${U.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: B.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  U.earnedPoints,
                  "/",
                  U.maxPoints
                ] })
              ]
            },
            k
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((k, B) => /* @__PURE__ */ t.jsx("li", { children: k }, B)) }),
        (o.telemetry.plasticAiLookDetected || o.telemetry.collageStyleMismatchDetected || o.continuityWarningsZh && o.continuityWarningsZh.length > 0) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-veto-badges", children: [
          o.telemetry.plasticAiLookDetected && /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "PLASTIC_AI_LOOK_VETO" }),
          o.telemetry.collageStyleMismatchDetected && /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "COLLAGE_STYLE_MISMATCH_VETO" }),
          o.continuityWarningsZh?.map((k, B) => /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-continuity-warn", children: k }, B))
        ] }),
        o.surgicalCritiques.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-critique-list", children: o.surgicalCritiques.map((k, B) => /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-critique-row", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-critique-meta", children: [
            /* @__PURE__ */ t.jsx("code", { children: k.clipId }),
            /* @__PURE__ */ t.jsx("span", { children: k.timecode ?? k.timecodeRange })
          ] }),
          /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-critique-issue", children: k.issueZh }),
          r && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "aesthetic-localized-redo-btn",
              onClick: () => r(k),
              children: "局部重做该镜头"
            }
          )
        ] }, `${k.clipId}_${B}`)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void E(),
              children: c ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": g,
              onClick: () => h((k) => !k),
              children: "✨ 品味纠偏并沉淀到团队经验"
            }
          ),
          /* @__PURE__ */ t.jsx(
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
        c && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-contact-sheet-drawer",
            "data-testid": "contact-sheet-preview-drawer",
            children: [
              b && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              S && /* @__PURE__ */ t.jsx("div", { className: "ovs-taste-error", role: "alert", children: S }),
              I ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: I,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !b && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: G ? `已生成本地 1920x1080 接触表（${G}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ t.jsx(
          dc,
          {
            open: g,
            report: o,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => h(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function Ql({
  data: e,
  onStartShoot: n,
  onSwitchLook: s
}) {
  const a = e.lutLabel ?? e.lutId, i = [
    e.bpm !== void 0 ? `${e.bpm} BPM` : null,
    e.pacing ?? null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "ovs-treatment-card",
      "data-testid": "visual-treatment-card",
      "aria-label": e.title,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "ovs-treatment-header", children: [
          /* @__PURE__ */ t.jsx("span", { className: "ovs-treatment-kicker", children: "视觉方案" }),
          /* @__PURE__ */ t.jsx("strong", { className: "ovs-treatment-title", children: e.title })
        ] }),
        (a || i || e.budgetLabel) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-meta", children: [
          a && /* @__PURE__ */ t.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-lut", children: [
            "影调：",
            a
          ] }),
          i && /* @__PURE__ */ t.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-pacing", children: [
            "节奏：",
            i
          ] }),
          e.budgetLabel && /* @__PURE__ */ t.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-budget", children: [
            "预算：",
            e.budgetLabel
          ] })
        ] }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-hook", children: [
          /* @__PURE__ */ t.jsx("span", { className: "ovs-treatment-section-label", children: "0-3s 黄金开场" }),
          /* @__PURE__ */ t.jsx("p", { className: "ovs-treatment-section-text", children: e.hook0to3s })
        ] }),
        e.midBeats && e.midBeats.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-beats", children: [
          /* @__PURE__ */ t.jsx("span", { className: "ovs-treatment-section-label", children: "中段节拍与转场" }),
          /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-beat-list", children: e.midBeats.map((r, o) => {
            const c = typeof r == "string" ? r : r.timecode ? `${r.timecode} · ${r.label}` : r.label;
            return /* @__PURE__ */ t.jsx("li", { children: c }, o);
          }) })
        ] }),
        e.ctaEndcard && /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-cta", children: [
          /* @__PURE__ */ t.jsx("span", { className: "ovs-treatment-section-label", children: "收尾落版" }),
          /* @__PURE__ */ t.jsx("span", { className: "ovs-treatment-section-text", children: e.ctaEndcard })
        ] }),
        e.activeSimPreferences && e.activeSimPreferences.length > 0 && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-treatment-sim-prefs",
            "data-testid": "treatment-sim-preferences",
            children: [
              /* @__PURE__ */ t.jsx("span", { className: "ovs-treatment-section-label", children: "已生效团队品味偏好" }),
              /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-pref-list", children: e.activeSimPreferences.map((r, o) => /* @__PURE__ */ t.jsx("li", { children: r }, o)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "treatment-start-shoot-btn",
              onClick: () => n?.(e),
              children: "立即按此开拍"
            }
          ),
          /* @__PURE__ */ t.jsx(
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
function ed({
  visibleMembers: e,
  totalMessageCount: n,
  botMessageCountById: s,
  liveByBot: a,
  selectedBotId: i,
  sessionsForSelectedBot: r,
  loadingSessions: o = !1,
  activeInspectSessionId: c,
  activeInspectSessionTitle: p,
  onSelectAll: g,
  onSelectBot: h,
  onOpenBotSessions: f,
  onSelectInspectSession: v,
  onQuickMentionBot: b
}) {
  const [N, S] = d.useState(!1), C = i ? e.find((A) => A.botId === i) ?? null : null, I = c ? r.find((A) => A.sessionId === c) ?? null : null, E = c ? I?.title || p || c : "当前项目合并流";
  return /* @__PURE__ */ t.jsxs("div", { className: "ovs-bots-filter-wrap", children: [
    /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: "ovs-bots-filter-bar",
        "data-testid": "bots-history-filter-bar",
        role: "tablist",
        "aria-label": "成员对话过滤",
        children: [
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": i === null,
              className: `ovs-filter-pill ${i === null ? "ovs-filter-pill-active" : ""}`,
              "data-testid": "bots-filter-all-btn",
              onClick: () => {
                S(!1), g();
              },
              children: [
                /* @__PURE__ */ t.jsx("span", { children: "全部成员" }),
                /* @__PURE__ */ t.jsxs("span", { className: "ovs-filter-count", children: [
                  "(",
                  n,
                  ")"
                ] })
              ]
            }
          ),
          e.map((A) => {
            const q = i === A.botId, G = a.get(A.botId), k = s.get(A.botId) ?? 0, B = G?.state === "working" ? "dot-working" : G?.state === "waiting" ? "dot-warn" : G?.state === "offline" || A.paused ? "dot-muted" : "dot-ok";
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": q,
                className: `ovs-filter-pill ${q ? "ovs-filter-pill-active" : ""}`,
                "data-testid": `bots-filter-member-${A.botId}`,
                title: `${A.displayName} (${k})`,
                onClick: () => {
                  S(!1), q ? g() : h(A.botId);
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${B}`, "aria-hidden": "true" }),
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-filter-name", children: A.displayName }),
                  /* @__PURE__ */ t.jsxs("span", { className: "ovs-filter-count", children: [
                    "(",
                    k,
                    ")"
                  ] })
                ]
              },
              A.botId
            );
          })
        ]
      }
    ),
    C && /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: "ovs-single-bot-session-bar",
        "data-testid": "bots-single-bot-session-bar",
        children: [
          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-session-picker", children: [
            /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: "ovs-inline-session-trigger",
                "data-testid": "inline-session-switcher-btn",
                "aria-expanded": N,
                onClick: () => {
                  const A = !N;
                  S(A), A && f?.(C.botId);
                },
                children: [
                  /* @__PURE__ */ t.jsxs("span", { className: "ovs-inline-session-label", children: [
                    "当前会话: ",
                    E
                  ] }),
                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: "▾" })
                ]
              }
            ),
            N && /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "ovs-inline-session-dropdown",
                "data-testid": "inline-session-dropdown",
                role: "listbox",
                "aria-label": `${C.displayName} 会话列表`,
                children: [
                  /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "option",
                      "aria-selected": c === null,
                      className: `ovs-inline-session-option ${c === null ? "ovs-inline-session-option-active" : ""}`,
                      "data-testid": "inline-session-option-project-merged",
                      onClick: () => {
                        S(!1), v(C.botId, null);
                      },
                      children: [
                        /* @__PURE__ */ t.jsx("span", { children: "当前项目合并流" }),
                        /* @__PURE__ */ t.jsx("small", { children: "默认" })
                      ]
                    }
                  ),
                  o && r.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "ovs-inline-session-empty", children: "正在读取会话列表…" }) : r.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "ovs-inline-session-empty", children: "暂无其他会话" }) : r.map((A) => {
                    const q = c === A.sessionId;
                    return /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        "aria-selected": q,
                        className: `ovs-inline-session-option ${q ? "ovs-inline-session-option-active" : ""}`,
                        "data-testid": `inline-session-option-${A.sessionId}`,
                        onClick: () => {
                          S(!1), v(C.botId, A.sessionId);
                        },
                        children: [
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-inline-session-opt-title", children: A.title }),
                          /* @__PURE__ */ t.jsxs("span", { className: "ovs-inline-session-opt-badges", children: [
                            A.isHome && /* @__PURE__ */ t.jsx("small", { children: "Home" }),
                            !A.isHome && !A.isGroupReadonlyProxy && /* @__PURE__ */ t.jsx("small", { children: "协作" }),
                            A.isGroupReadonlyProxy && /* @__PURE__ */ t.jsx("small", { children: "群只读" }),
                            A.state === "closed" && /* @__PURE__ */ t.jsx("small", { children: "历史" }),
                            A.modelId && /* @__PURE__ */ t.jsx("small", { children: A.modelId })
                          ] })
                        ]
                      },
                      A.sessionId
                    );
                  })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "ovs-single-bot-session-actions", children: [
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "ovs-inline-action-pill",
                "data-testid": "back-to-unified-stream-btn",
                onClick: () => {
                  S(!1), g();
                },
                children: "返回当前项目合并流"
              }
            ),
            /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: "ovs-inline-action-pill ovs-inline-action-primary",
                "data-testid": "quick-mention-bot-btn",
                onClick: () => b(C),
                children: [
                  "发消息给 ",
                  C.displayName
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}
const td = /(https?:\/\/)[^/@\s]+@/gi, nd = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, ci = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, ad = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function Za(e) {
  if (!e) return;
  let n = e.replace(td, "$1[redacted]@").replace(nd, "[redacted]");
  ci.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = ci.exec(n)) !== null; ) {
    const r = s.index;
    let o = r + s[0].length;
    if (o < n.length) {
      const c = n[o];
      if (c === '"' || c === "'")
        for (o += 1; o < n.length; ) {
          const p = n[o];
          if (p === "\r" || p === `
`) break;
          if (p === "\\") {
            o += o + 1 < n.length && n[o + 1] !== "\r" && n[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, p === c) break;
        }
      else
        for (; o < n.length && !/[\s,;}\]"']/.test(n[o]); ) o += 1;
    }
    a.push({ start: r, end: o }), ci.lastIndex = o;
  }
  if (a.length > 0) {
    const r = [];
    let o = 0;
    for (const c of a)
      c.start > o && r.push(n.slice(o, c.start)), r.push("[redacted]"), o = c.end;
    o < n.length && r.push(n.slice(o)), n = r.join("");
  }
  return n.replace(ad, "[path]").replace(/\0/g, "").trim() || void 0;
}
function za(e) {
  return e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`;
}
function Fr(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Co(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
const sd = d.memo(function({
  startedAtMs: n
}) {
  const [s, a] = d.useState(Date.now);
  d.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [n]);
  const i = Co(n, Math.max(s, n));
  return i !== void 0 ? /* @__PURE__ */ t.jsx(t.Fragment, { children: ` · ${i}s` }) : null;
});
function id(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? null : e < 1e3 ? `${Math.round(e)}ms` : `${(e / 1e3).toFixed(1)}s`;
}
function rd({ messageId: e, steps: n, live: s }) {
  const a = d.useRef(null);
  return d.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ t.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((i) => {
    const r = id(i.durationMs), o = Za(i.argsPreview), c = Za(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), p = (o && o !== "[path]" ? o : c) || o, g = Za(i.outputPreview);
    return /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ t.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ t.jsx(Ii, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ t.jsxs("span", { children: [
          Za(i.label) ?? i.label,
          " ",
          i.toolName && i.toolName !== i.label && /* @__PURE__ */ t.jsx("code", { children: i.toolName }),
          r && /* @__PURE__ */ t.jsxs("small", { className: "ovs-tool-call-duration", children: [
            " · ",
            r
          ] })
        ] }),
        p && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-args", "data-testid": `tool-step-args-${i.stepId}`, children: p }),
        g && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-output", "data-testid": `tool-step-output-${i.stepId}`, children: g })
      ] })
    ] }, i.stepId);
  }) });
}
function Ua(e) {
  const n = e.trim().replace(/\/+/g, "/");
  return n.startsWith("/private/tmp/") || n.startsWith("/private/var/") ? n.slice(8) : n;
}
function li(e) {
  return e.trim().replace(/^(?:\.\/)+/, "").replace(/\/+/g, "/");
}
function od(e) {
  if (!e) return null;
  const n = Ua(e), s = n.lastIndexOf("/");
  return s > 0 ? n.slice(0, s) : null;
}
function Or(e) {
  const n = e.trim();
  return !!(!n || /[\u0000-\u001f\u007f]/.test(e) || n.includes("\\") || /^(?:file|javascript|vbscript|data):/i.test(n) || n.split("/").includes(".."));
}
function Br(e, n, s) {
  const a = n.find(
    (o) => o.sourceUriOrPath === e || o.playbackUrl === e
  );
  if (a) return a;
  const i = Ua(e), r = n.find(
    (o) => Ua(o.sourceUriOrPath) === i
  );
  if (r) return r;
  if (!e.startsWith("/") && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)) {
    const o = li(e);
    if (!o || o.split("/").includes("..")) return;
    if (s) {
      const c = Ua(`${s}/${o}`);
      return n.find(
        (p) => Ua(p.sourceUriOrPath) === c || li(p.sourceUriOrPath) === o
      );
    }
    return n.find(
      (c) => li(c.sourceUriOrPath) === o || c.sourceUriOrPath.startsWith("/") && Ua(c.sourceUriOrPath).endsWith(`/${o}`)
    );
  }
}
function cd(e, n, s) {
  const a = e.trim();
  if (Or(a)) return;
  let i = a;
  if (a.includes("%")) {
    try {
      i = decodeURIComponent(a);
    } catch {
      i = a;
    }
    if (Or(i)) return;
  }
  const r = Br(a, n, s);
  if (r) return r;
  const o = i.trim();
  if (o !== a)
    return Br(o, n, s);
}
function us(e, n, s) {
  return `${e ?? ""}\0${n}\0${s.mediaId}\0${s.sourceUriOrPath}`;
}
function Pr(e, n) {
  if (n.size === 0) return [...e];
  const s = (a) => {
    const i = n.get(a.sourceUriOrPath);
    if (!i) return a;
    if (i.ok && i.authorized && i.playbackUrl)
      return {
        ...a,
        authorized: !0,
        playbackUrl: i.playbackUrl,
        mimeType: i.mimeType ?? a.mimeType,
        sizeBytes: i.sizeBytes ?? a.sizeBytes
      };
    if (a.authorized || a.playbackUrl) {
      const { playbackUrl: r, ...o } = a;
      return { ...o, authorized: !1 };
    }
    return a;
  };
  return e.map((a) => {
    const i = a.turnTrace;
    if (!i) return a;
    const r = !!i.intermediateMedia?.length, o = !!i.activitySteps?.some((c) => c.mediaItems?.length);
    return !r && !o ? a : {
      ...a,
      turnTrace: {
        ...i,
        ...r ? { intermediateMedia: i.intermediateMedia.map(s) } : {},
        ...o ? {
          activitySteps: i.activitySteps.map(
            (c) => c.mediaItems?.length ? { ...c, mediaItems: c.mediaItems.map(s) } : c
          )
        } : {}
      }
    };
  });
}
function ld(e) {
  return e === "video" ? "🎞️" : e === "audio" ? "🎵" : e === "image" ? "🖼️" : "📄";
}
function dd(e, n) {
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
  for (const i of n)
    for (const r of i.mediaItems ?? []) a(r);
  return [...s.values()];
}
function ud({
  messageId: e,
  items: n,
  isUnavailable: s,
  onOpenLightbox: a,
  onAuthorizeMedia: i,
  onAddToTimeline: r,
  onMediaError: o
}) {
  return n.length === 0 ? null : /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "ovs-intermediate-media-gallery",
      "data-testid": `intermediate-media-gallery-${e}`,
      children: n.map((c) => {
        const p = c.caption && c.caption.trim() && c.caption.trim() !== c.displayName.trim() ? c.caption.trim() : null;
        if (!!s?.(e, c))
          return /* @__PURE__ */ t.jsx(
            "div",
            {
              className: "ovs-intermediate-media-card ovs-intermediate-media-unavailable",
              "data-testid": `intermediate-media-card-${c.mediaId}`,
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-intermediate-media-unavailable-body",
                  "data-testid": `intermediate-media-unavailable-${c.mediaId}`,
                  children: [
                    /* @__PURE__ */ t.jsx("span", { className: "ovs-intermediate-media-unavailable-icon", "aria-hidden": "true", children: "🗂️" }),
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-meta", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: c.displayName }),
                      p && /* @__PURE__ */ t.jsx("small", { children: p }),
                      /* @__PURE__ */ t.jsx("small", { children: "预览资源已移动或清理" })
                    ] })
                  ]
                }
              )
            },
            c.mediaId
          );
        const h = c.authorized && c.playbackUrl ? Ai(c.playbackUrl) : void 0;
        return !c.authorized || !h ? /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-unauth",
            "data-testid": `intermediate-media-unauth-${c.mediaId}`,
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-meta", children: [
                /* @__PURE__ */ t.jsx("strong", { children: c.displayName }),
                p && /* @__PURE__ */ t.jsx("small", { children: p }),
                /* @__PURE__ */ t.jsxs("small", { title: c.sourceUriOrPath, children: [
                  "待用户确认访问本机素材：",
                  c.sourceUriOrPath
                ] })
              ] }),
              i && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": `authorize-intermediate-media-${c.mediaId}`,
                  onClick: () => void i(e, c),
                  children: "授权并预览"
                }
              )
            ]
          },
          c.mediaId
        ) : /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-card",
            "data-testid": `intermediate-media-card-${c.mediaId}`,
            children: [
              c.kind === "image" ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  src: h,
                  alt: c.caption || c.displayName,
                  className: "ovs-intermediate-media-thumb",
                  loading: "lazy",
                  onClick: () => a(h, c.caption || c.displayName, c),
                  onError: () => o?.(e, c, h)
                }
              ) : c.kind === "video" ? /* @__PURE__ */ t.jsx(
                "video",
                {
                  src: h,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-video",
                  onError: () => o?.(e, c, h)
                }
              ) : c.kind === "audio" ? /* @__PURE__ */ t.jsx(
                "audio",
                {
                  src: h,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-audio",
                  onError: () => o?.(e, c, h)
                }
              ) : /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-file", children: [
                "📄 ",
                c.displayName
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-footer", children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-intermediate-media-name", title: c.caption || c.displayName, children: c.caption || c.displayName }),
                /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-actions", children: [
                  (c.kind === "image" || c.kind === "video") && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `preview-intermediate-media-${c.mediaId}`,
                      onClick: () => a(h, c.caption || c.displayName, c),
                      children: "放大预览"
                    }
                  ),
                  r && (c.kind === "image" || c.kind === "video" || c.kind === "audio") && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `add-intermediate-media-timeline-${c.mediaId}`,
                      onClick: () => void r(c),
                      children: "添加到时间轴"
                    }
                  )
                ] })
              ] })
            ]
          },
          c.mediaId
        );
      })
    }
  );
}
function md(e, n) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, o]) => o > 1 ? `${r} ×${o}` : r).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const hd = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], di = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, fd = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function pd(e) {
  return wa[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function bd(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const qd = d.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: p,
  permissionMode: g = "ask_before_generating",
  budgetGuard: h = tc,
  costLedger: f = [],
  vaultRecords: v = [],
  onRefreshProviderBalance: b,
  activeExecutionPlan: N = null,
  pendingNeedsMeCards: S = [],
  conflictSessions: C = [],
  autoApprovePolicy: I,
  conflictAuditLog: E = [],
  rolledBackAuditIds: A = [],
  initialCostLedgerOpen: q = !1,
  roomTitle: G = null,
  roomMode: k = "local_builtin_studio",
  orcaGroupTitle: B,
  orcaConnected: U = !1,
  discoveredBots: P,
  defaultResponderBotId: ee = "director-bot",
  roomMessages: M = [],
  harnessManifest: x,
  continueInOrcaNote: $ = null,
  orcaDispatchFeedback: w,
  projectName: J = "未命名工程",
  environments: R = [],
  activeEnvironmentId: K = "local",
  onSelectEnvironment: _,
  installedEngines: X = [],
  loadingEngines: ce = !1,
  engineModels: oe = [],
  loadingModels: ie = !1,
  selectedAgentId: de = null,
  selectedModelId: pe = null,
  selectedEffort: L = null,
  onSelectEngine: me,
  onSelectModel: Ne,
  onSelectEffort: Be,
  memberSessions: xe = [],
  memberSessionsByBot: Le,
  inspectedSessionBotId: Kt = null,
  activeSessionId: yt = null,
  loadingSessions: wn = !1,
  onOpenSessionsPopover: on,
  onSelectSessionMember: Mn,
  onLoadMemberSessions: da,
  onReadMemberSessionHistory: Kn,
  onSelectSession: Mt,
  onCreateNewSession: Ma,
  onRenameSession: ua,
  mentionOnlyMode: qn = !1,
  onToggleMentionOnlyMode: hn,
  onSteerNowMessage: fn,
  onResolveRuntimeApproval: jn,
  onRecoverFailedMessage: $t,
  onOpenRoleSoulEditor: Tn,
  queuedFollowUps: cn = [],
  nativeFollowUp: _n = !1,
  canRetryOrcaReply: nt,
  onRetryOrcaReply: qt,
  canUndoChatActions: Rn,
  onUndoChatActions: Gn,
  onAdoptChatActions: He,
  onConfirmChatMedia: Xn,
  onConfirmAllChatMedia: Pn,
  teamLiveStatus: Jn = [],
  initialTeamMenuOpen: Yn = !1,
  initialMoreMenuOpen: qa = !1,
  initialMembersPopoverOpen: $n = !1,
  onSetDefaultResponderBotId: zn,
  onOpenManageBotsDrawer: ja,
  onOpenImportOrcaGroupWizard: lt,
  onOpenCreateTeamTemplateWizard: En,
  onRetryOrcaDispatch: Gt,
  onPickAttachments: We,
  onDropAttachments: kt,
  onSendRoomMessage: Ke,
  onInterruptTurn: at,
  onQueueFollowUp: Pe,
  onRunFourBotDemo: zt,
  onSendInstruction: Qn,
  onAcceptPatch: Ga,
  onRetryPatch: ze,
  onRejectPatch: Lt,
  onToggleComparePatch: Ht,
  onPromoteTakeProposal: Ln,
  onChangePermissionMode: pn,
  onUpdateBudgetCap: ma,
  onSelectNeedsMeOption: dt,
  onFreeformNeedsMeReply: ut,
  onToggleSplitCompareCandidate: st,
  onToggleAutoApprovePolicy: mt,
  onRollbackConflictAudit: et,
  shotRoutingPreview: Je = null,
  onOpenModelSettings: Hn,
  virtualGroupRelayStatus: Et = null,
  onStopTeamCollaboration: Nt,
  defaultAestheticScopeTag: ye,
  onLoadContactSheetPreview: ln,
  onSubmitTasteCorrection: $e,
  onDirectExportFromAesthetic: Ta,
  onLocalizedClipRedo: ht,
  hostAdapter: jt,
  onProviderNeedsMeCard: bn,
  onApproveUniversalProviderBudget: dn,
  onRejectUniversalProviderBudget: gn,
  onUpsertNeedsMeCard: ea,
  onDismissNeedsMeCard: vn,
  disableProviderNeedsMeSubscription: An = !1,
  pendingNeedsMeDecisionIds: ta,
  onResumeApprovedProviderTurn: Xt,
  nativeNeedMeSnapshots: Un = [],
  nativeNeedMeErrors: ft,
  onResolveNativeNeedMe: Jt,
  onAuthorizeIntermediateMedia: it,
  onAddIntermediateMediaToTimeline: tt,
  projectFilePath: Ct = null,
  unavailableIntermediateMediaKeys: ha,
  onResolveIntermediateMedia: rt,
  onRefreshBrokenMedia: Wn
}) {
  const _a = d.useRef(0);
  d.useEffect(() => {
    _a.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = _a.current);
  });
  const [pt, W] = d.useState(""), [St, xn] = d.useState(Yn), [Zn, Tt] = d.useState(qa), [Dn, Ue] = d.useState(
    $n
  ), [Yt, Qt] = d.useState(q), [Ye, _t] = d.useState(!1), [Rt, yn] = d.useState(!1), [Ce, Ge] = d.useState(!1), [ve, be] = d.useState(!1), [u, D] = d.useState(null), [F, O] = d.useState({}), [Z, se] = d.useState(null), Y = d.useRef(0), he = d.useRef(Ct);
  he.current = Ct;
  const Ee = d.useRef(Ct), [ne, ke] = d.useState(() => /* @__PURE__ */ new Set()), It = d.useRef(/* @__PURE__ */ new Set()), At = d.useRef(/* @__PURE__ */ new Map());
  d.useEffect(() => {
    Ee.current !== Ct && (Ee.current = Ct, Y.current += 1, se(null), O({}), ke((l) => l.size === 0 ? l : /* @__PURE__ */ new Set()), It.current.clear(), At.current.clear());
  }, [Ct]);
  const Ut = d.useMemo(() => od(Ct), [Ct]), [en, bt] = d.useState({}), [ot, fe] = d.useState([]), [le, Qe] = d.useState(null), [ue, Oe] = d.useState(!1), [Ze, Re] = d.useState(!1), [gt, Xe] = d.useState(!1), [kn, Fn] = d.useState(null), [tn, Dt] = d.useState(), [Ft, Ot] = d.useState(-1), [Nn, nn] = d.useState([]), Bt = d.useRef(), [fa, na] = d.useState({}), [pa, Xa] = d.useState({}), [vt, On] = d.useState(null);
  d.useEffect(() => {
    if (!vt) return;
    const l = (y) => {
      y.key === "Escape" && On(null);
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [vt]);
  const [gs, Ra] = d.useState([]), [As, un] = d.useState(null), [Ja, Ds] = d.useState({}), Pt = d.useRef(/* @__PURE__ */ new Set()), [$a, aa] = d.useState(() => /* @__PURE__ */ new Set()), Ya = d.useRef(ea);
  Ya.current = ea;
  const Qa = An ? void 0 : jt?.onProviderNeedsMeCard ?? bn;
  d.useEffect(() => {
    if (!Qa) return;
    const l = Qa((y) => {
      if (Ya.current) {
        Ya.current(y);
        return;
      }
      Ra((z) => {
        const ae = z.findIndex((j) => j.decisionId === y.decisionId);
        return ae >= 0 ? z.map((j, H) => H === ae ? y : j) : [...z, y];
      });
    });
    return () => {
      l?.();
    };
  }, [Qa]);
  const Cn = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const y of S)
      l.set(y.decisionId, y);
    for (const y of gs)
      l.has(y.decisionId) || l.set(y.decisionId, y);
    return Array.from(l.values());
  }, [S, gs]), Fs = async (l, y, z) => {
    if (Pt.current.has(l.decisionId))
      return;
    if (un(null), dt) {
      Pt.current.add(l.decisionId), aa(new Set(Pt.current));
      try {
        await dt(l, y, z);
      } finally {
        Pt.current.delete(l.decisionId), aa(new Set(Pt.current));
      }
      return;
    }
    if (!l.providerBudgetRequest) return;
    const ae = l.providerBudgetRequest;
    if (y.actionType === "cancel") {
      const j = jt?.rejectUniversalProviderBudget ?? gn;
      Pt.current.add(l.decisionId), aa(new Set(Pt.current));
      try {
        j && await Promise.resolve(j({ decisionId: l.decisionId })).catch(
          () => {
          }
        );
      } finally {
        Pt.current.delete(l.decisionId), aa(new Set(Pt.current)), Ra(
          (H) => H.filter((De) => De.decisionId !== l.decisionId)
        ), vn?.(l.decisionId);
      }
      return;
    }
    if (y.actionType === "approve_plan" || y.actionType === "raise_cap") {
      const j = jt?.approveUniversalProviderBudget ?? dn;
      if (!j) {
        un(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const H = y.payload?.maxBudgetCeilingUsd, De = typeof H == "number" && Number.isFinite(H) && H > 0 ? H : ae.recommendedCeilingUsd;
      Pt.current.add(l.decisionId), aa(new Set(Pt.current));
      try {
        const Ie = await j({
          projectId: ae.projectId,
          providerId: ae.providerId,
          modelId: ae.modelId,
          inputSha256: ae.inputSha256,
          maxBudgetCeilingUsd: De,
          decisionId: l.decisionId
        });
        if (!Ie.ok) {
          un(Ie.messageZh);
          return;
        }
        Ra((je) => je.filter((Te) => Te.decisionId !== l.decisionId)), vn?.(l.decisionId), Xt?.({
          card: l,
          approvalToken: Ie.approvalToken,
          maxBudgetCeilingUsd: Ie.maxBudgetCeilingUsd
        }), Ke?.({
          content: `已批准 ${ae.modelId} 单次预算上限 $${Ie.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${Ie.approvalToken} 继续执行。`
        });
      } catch (Ie) {
        un(
          Ie instanceof Error ? Ie.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        Pt.current.delete(l.decisionId), aa(new Set(Pt.current));
      }
    }
  }, vs = d.useRef(null), Ea = d.useRef(null), Os = d.useRef(null), Aa = d.useRef(null), Da = d.useRef(!0), es = d.useRef(0), Wt = d.useRef(null), m = d.useRef(null), T = Jo(f);
  d.useEffect(() => {
    const l = Aa.current;
    l && Da.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [M]), d.useEffect(() => {
    const l = Aa.current;
    if (!l || typeof ResizeObserver > "u") return;
    const y = new ResizeObserver(() => {
      Da.current && (l.scrollTop = l.scrollHeight);
    });
    return y.observe(l), () => y.disconnect();
  }, []);
  const V = P?.filter((l) => l.origin === "orca_real_bot") ?? [], Q = k === "orca_linked_group" ? V.filter(ar) : [], te = Q.length > 0 ? Q : Yo(ee), Ae = tn?.query ?? "", Se = Q.filter(({ displayName: l }) => l.toLowerCase().includes(Ae)), _e = /* @__PURE__ */ new Set([...Nn, ...[...M].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), mn = [
    ...Qo.some((l) => l.includes(Ae)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(_e).flatMap((l) => Se.filter(({ botId: y }) => y === l))
  ], Sn = Se.filter(({ botId: l }) => !_e.has(l)), an = [...mn, ...Sn], ba = !!(tn && an.length);
  d.useEffect(() => {
    if (Bt.current === void 0 || !Wt.current) return;
    const l = Bt.current;
    Bt.current = void 0, Wt.current.focus(), Wt.current.setSelectionRange(l, l);
  }, [pt]);
  const ga = Q.filter((l) => !l.paused).length, va = Q.length > 0 ? "orca_linked_group" : "local_builtin_studio", Oi = va === "local_builtin_studio" && V.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    V.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: lt, children: "导入已有团队" })
  ] }), sa = te.find((l) => l.botId === ee) ?? te[0] ?? null, ts = x ?? ec({
    roomMode: va,
    orcaConnected: U,
    linkedBotCount: ga
  }), Fa = [...M].reverse().find(
    (l) => !l.readOnlySideChat && l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), xa = () => {
    xn(!1), Tt(!1), Ue(!1);
  }, wt = () => {
    Dt(void 0), Re(!1), Xe(!1), Qt(!1), _t(!1), yn(!1), Ge(!1), be(!1);
  }, Bi = St || Zn || Dn || ba || Ze || gt || Yt || Ye || Rt || Ce || ve;
  d.useEffect(() => {
    if (!Bi) return;
    const l = (z) => {
      z.key === "Escape" && (xa(), wt());
    }, y = (z) => {
      const ae = z.target;
      if (ae instanceof Node) {
        if (!vs.current?.contains(ae)) {
          xa(), wt();
          return;
        }
        Ea.current?.contains(ae) || xa(), Os.current?.contains(ae) || wt();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", y), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", y);
    };
  }, [Bi]);
  const To = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Bs = (l, y) => {
    const z = l.slice(0, y), ae = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(z), j = ae?.[1]?.toLowerCase();
    if (j === void 0 || j.includes(" ") && !Q.some(({ displayName: Ie }) => Ie.toLowerCase().startsWith(j))) {
      Dt(void 0);
      return;
    }
    const H = y - (ae?.[1]?.length ?? 0) - 1, De = l[H - 1];
    if (De && /[._%+@-]/.test(De)) {
      Dt(void 0);
      return;
    }
    tn?.start === H && tn.end === y && tn.query === j || (Dt({ start: H, end: y, query: j }), Ot(-1), Xe(!1), Qt(!1));
  }, _o = (l, y) => {
    W(l), l.startsWith("/") ? (Re(!0), Dt(void 0), Xe(!1), Qt(!1)) : (Re(!1), Bs(l, y));
  }, Ps = async (l) => {
    Qe(null);
    try {
      const y = await l();
      fe((z) => [...new Map(
        [...z, ...y].map((ae) => [ae.filePath, ae])
      ).values()].slice(0, 16));
    } catch (y) {
      Qe(y instanceof Error ? y.message : String(y));
    }
  }, Pi = (l) => Ps(
    async () => l.map((y) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: ac(y.name),
      filePath: y.name,
      displayName: y.name,
      ...y.type ? { mimeType: y.type } : {},
      sizeBytes: y.size
    }))
  ), Ro = (l) => {
    l.preventDefault(), Oe(!1);
    const y = Array.from(l.dataTransfer.files);
    y.length && (kt ? Ps(() => kt(y)) : Pi(y));
  }, xs = (l = "idle") => {
    const y = pt.trim();
    if (!(!y && ot.length === 0)) {
      if (l === "steer_now" && fn) {
        fn({
          content: y,
          ...ot.length > 0 ? { attachments: ot } : {},
          ...kn ? { selectedSkillId: kn } : {}
        }), W(""), fe([]), Fn(null), wt(), Wt.current && (Wt.current.style.height = "auto");
        return;
      }
      if (l === "queue" && !_n && Pe) {
        Pe(y), W(""), Fn(null), Wt.current && (Wt.current.style.height = "auto");
        return;
      }
      Ke ? Ke({
        content: y,
        ...ot.length > 0 ? { attachments: ot } : {},
        ...kn ? { selectedSkillId: kn } : {}
      }) : Qn(y), W(""), fe([]), Fn(null), wt(), Wt.current && (Wt.current.style.height = "auto");
    }
  }, $o = (l) => {
    l.preventDefault(), xs(Fa ? "queue" : "idle");
  }, Eo = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (ba) {
        if (l.key === "Escape") {
          l.preventDefault(), Dt(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const y = an.length, z = Ft < 0 ? l.key === "ArrowDown" ? 0 : y - 1 : (Ft + (l.key === "ArrowDown" ? 1 : -1) + y) % y;
          Ot(z), document.getElementById(`mention-option-${an[z]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const y = an[Math.max(Ft, 0)];
          y && zi(y);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), xs(Fa ? "queue" : "idle"));
    }
  }, zi = (l) => {
    if (!tn) return;
    const y = `@${l.displayName} `, z = pt.slice(tn.end).replace(/^ +/, "");
    Bt.current = tn.start + y.length, W(pt.slice(0, tn.start) + y + z), l.botId !== "everyone" && nn((ae) => [l.botId, ...ae.filter((j) => j !== l.botId)]), Dt(void 0);
  }, Ao = (l) => {
    na((y) => ({
      ...y,
      [l]: !y[l]
    }));
  }, ia = sa ? sa.displayName : "分镜导演", zs = X.find((l) => l.agentId === de) ?? X.find((l) => l.isDefault) ?? X[0] ?? null, ya = oe.find((l) => l.modelId === pe) ?? oe.find((l) => l.isDefault) ?? oe[0] ?? null, Do = R.find((l) => l.id === K) ?? R[0] ?? { label: "本机" }, ys = xe.find((l) => l.sessionId === yt) ?? null, ks = U && X.length > 0, Li = ks ? [
    zs?.displayName ?? zs?.agentId,
    ya?.label ?? ya?.modelId,
    ya && ya.effortsKnown !== !1 && ya.efforts.length > 0 ? L ?? ya.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Ns = new Map(Jn.map((l) => [l.botId, l])), Fo = Jn.filter(({ state: l }) => l === "working").length, Oo = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const y of M)
      y.senderType === "bot" && l.set(y.senderId, (l.get(y.senderId) ?? 0) + 1);
    return l;
  }, [M]), Cs = d.useMemo(
    () => new Map(te.map((l) => [l.botId, l.displayName])),
    [te]
  ), Hi = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const y of xe)
      y.title && l.set(y.sessionId, y.title);
    if (Le)
      for (const y of Object.values(Le))
        for (const z of y)
          z.title && l.set(z.sessionId, z.title);
    return l;
  }, [xe, Le]), Ls = u ? F[u] ?? null : null, Bo = u ? Le?.[u] ?? (Kt === u ? xe : []) : [], Ui = () => {
    Y.current += 1, D(null), se(null);
  }, Wi = (l) => {
    Y.current += 1, D(l), Mn?.(l), da?.(l);
    const y = F[l] ?? null;
    y ? (Z?.botId !== l || Z?.sessionId !== y) && Us(l, y) : se(null);
  }, ns = (l, y, z = he.current) => {
    const ae = us(z, l, y);
    ke((j) => {
      if (j.has(ae)) return j;
      const H = new Set(j);
      return H.add(ae), H;
    });
  }, Zi = (l, y, z = he.current) => {
    const ae = us(z, l, y);
    ke((j) => {
      if (!j.has(ae)) return j;
      const H = new Set(j);
      return H.delete(ae), H;
    });
  }, Vi = (l, y) => !!(ha?.has(`${l}\0${y.sourceUriOrPath}`) || ne.has(us(Ct, l, y))), Hs = (l, y, z = he.current) => {
    Zi(l, y, z);
    const ae = /* @__PURE__ */ new Map([
      [
        y.sourceUriOrPath,
        {
          ok: !0,
          authorized: y.authorized,
          sourceUriOrPath: y.sourceUriOrPath,
          playbackUrl: y.playbackUrl,
          displayName: y.displayName,
          kind: y.kind,
          mimeType: y.mimeType,
          sizeBytes: y.sizeBytes
        }
      ]
    ]);
    se((j) => j && {
      ...j,
      messages: j.messages.map(
        (H) => H.messageId === l ? Pr([H], ae)[0] : H
      )
    });
  }, Us = async (l, y) => {
    const z = ++Y.current, ae = he.current;
    if (O((H) => ({ ...H, [l]: y })), !y) {
      se(null);
      return;
    }
    if (!Kn) {
      se(null);
      return;
    }
    const j = Le?.[l]?.find((H) => H.sessionId === y)?.title ?? Hi.get(y);
    se({
      botId: l,
      sessionId: y,
      sessionTitle: j,
      loading: !0,
      messages: []
    });
    try {
      const H = await Kn({
        memberId: l,
        sessionId: y,
        limit: 60
      });
      if (Y.current !== z || he.current !== ae)
        return;
      if (!H.ok) {
        se({
          botId: l,
          sessionId: y,
          sessionTitle: j,
          loading: !1,
          error: H.error ?? "读取会话记录失败。",
          messages: []
        });
        return;
      }
      const De = Cs.get(l), Ie = H.messages.map(
        (je) => je.senderType === "bot" && je.senderId === l && De ? { ...je, senderName: De } : je
      );
      if (se({
        botId: l,
        sessionId: y,
        sessionTitle: H.sessionTitle ?? j,
        loading: !1,
        messages: Ie
      }), rt) {
        const je = /* @__PURE__ */ new Map();
        for (const Te of Ie) {
          const ct = [
            ...Te.turnTrace?.intermediateMedia ?? [],
            ...Te.turnTrace?.activitySteps?.flatMap((Ve) => Ve.mediaItems ?? []) ?? []
          ];
          for (const Ve of ct)
            Ve.sourceUriOrPath.startsWith(("https:"+"//")) || Ve.sourceUriOrPath.startsWith(("http:"+"//")) || Ve.authorized && Ve.playbackUrl?.startsWith(("https:"+"//")) || je.has(Ve.sourceUriOrPath) || je.set(Ve.sourceUriOrPath, Ve);
        }
        if (je.size > 0) {
          const Te = [...je.entries()], ct = await Promise.all(
            Te.map(async ([xt, sn]) => {
              try {
                const Vn = await rt({
                  mediaPathOrUri: xt,
                  displayName: sn.displayName,
                  caption: sn.caption,
                  kind: sn.kind,
                  projectFilePath: ae ?? void 0
                });
                return [xt, Vn];
              } catch {
                return [
                  xt,
                  {
                    ok: !1,
                    authorized: !1,
                    sourceUriOrPath: xt,
                    displayName: sn.displayName,
                    kind: sn.kind
                  }
                ];
              }
            })
          );
          if (Y.current !== z || he.current !== ae)
            return;
          const Ve = new Map(ct);
          ke((xt) => {
            const sn = new Set(xt);
            let Vn = !1;
            for (const os of Ie) {
              const Zs = [
                ...os.turnTrace?.intermediateMedia ?? [],
                ...os.turnTrace?.activitySteps?.flatMap((ka) => ka.mediaItems ?? []) ?? []
              ];
              for (const ka of Zs) {
                const Ba = Ve.get(ka.sourceUriOrPath);
                if (!Ba) continue;
                const Pa = us(ae, os.messageId, ka);
                Ba.ok ? sn.delete(Pa) && (Vn = !0) : sn.has(Pa) || (sn.add(Pa), Vn = !0);
              }
            }
            return Vn ? sn : xt;
          }), se((xt) => !xt || xt.botId !== l || xt.sessionId !== y || Y.current !== z || he.current !== ae ? xt : {
            ...xt,
            messages: Pr(xt.messages, Ve)
          });
        }
      }
    } catch (H) {
      if (Y.current !== z || he.current !== ae)
        return;
      se({
        botId: l,
        sessionId: y,
        sessionTitle: j,
        loading: !1,
        error: H instanceof Error ? H.message : "读取会话记录失败。",
        messages: []
      });
    }
  }, Ki = async (l, y) => {
    if (!it) return;
    const z = Y.current, ae = he.current, j = await it(l, y);
    if (!(Y.current !== z || he.current !== ae)) {
      if (j && typeof j == "object" && "ok" in j) {
        j.ok && j.authorized && j.playbackUrl ? Hs(
          l,
          {
            ...y,
            authorized: !0,
            playbackUrl: j.playbackUrl,
            mimeType: j.mimeType ?? y.mimeType,
            sizeBytes: j.sizeBytes ?? y.sizeBytes
          },
          ae
        ) : j.ok || ns(l, y, ae);
        return;
      }
      if (Oa && rt) {
        const H = await rt({
          mediaPathOrUri: y.sourceUriOrPath,
          displayName: y.displayName,
          caption: y.caption,
          kind: y.kind,
          projectFilePath: ae ?? void 0
        }).catch(() => null);
        if (Y.current !== z || he.current !== ae)
          return;
        H?.ok && H.authorized && H.playbackUrl ? Hs(
          l,
          {
            ...y,
            authorized: !0,
            playbackUrl: H.playbackUrl,
            mimeType: H.mimeType ?? y.mimeType,
            sizeBytes: H.sizeBytes ?? y.sizeBytes
          },
          ae
        ) : H && !H.ok && ns(l, y, ae);
      }
    }
  }, Po = async (l, y, z) => {
    const ae = Y.current, j = he.current, H = us(j, l, y), De = `${H}\0${z}`, Ie = At.current.get(H) ?? 0;
    if (It.current.has(De) || Ie >= 1) {
      ns(l, y, j);
      return;
    }
    It.current.add(De), At.current.set(H, Ie + 1);
    const je = Wn ?? (rt ? async (Te, ct) => await rt({
      mediaPathOrUri: ct.sourceUriOrPath,
      displayName: ct.displayName,
      caption: ct.caption,
      kind: ct.kind,
      projectFilePath: j ?? void 0
    }) : void 0);
    if (!je) {
      ns(l, y, j);
      return;
    }
    try {
      const Te = await je(l, y);
      if (Y.current !== ae || he.current !== j)
        return;
      if (Te && Te.ok && Te.authorized && Te.playbackUrl && Te.playbackUrl !== z) {
        Zi(l, y, j), Oa && Hs(
          l,
          {
            ...y,
            authorized: !0,
            playbackUrl: Te.playbackUrl,
            mimeType: Te.mimeType ?? y.mimeType,
            sizeBytes: Te.sizeBytes ?? y.sizeBytes
          },
          j
        );
        return;
      }
    } catch {
      if (Y.current !== ae || he.current !== j)
        return;
    }
    ns(l, y, j);
  }, zo = (l) => {
    const y = `@${l.displayName} `;
    W((z) => z.trimStart().startsWith(`@${l.displayName}`) ? z : `${y}${z}`), nn((z) => [l.botId, ...z.filter((ae) => ae !== l.botId)]), Wt.current?.focus();
  }, Oa = !!(u && Ls && Z && Z.botId === u && Z.sessionId === Ls), Ss = d.useMemo(() => u ? Oa && Z ? Z.messages : M.filter(
    (l) => l.senderType === "bot" && l.senderId === u
  ) : M, [u, M, Oa, Z]), as = ts.mcpServers[0], Ws = G?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ss = va === "orca_linked_group" ? `${ga} 位真实 Bot 已连接 · ${Fo} 位工作中 · 默认负责人：${ia}` : `本地协作模式 · 默认负责人：${ia}（连接 Orca 后可切换真实团队）`, Lo = new Set(A), is = [...E].reverse().find((l) => !Lo.has(l.auditId)), Ho = i.length > 0 || r.length > 0, qi = u !== null || M.length > 0 || Cn.length > 0 || !!(Je && Je.length > 0) || !!(is && et), Is = h.projectCostCapUsd <= 0 || h.runCostCapUsd <= 0, rs = Is ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${T.toFixed(2)}/$${bd(
    h.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: vs,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": va,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: Ea,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ga > 0 && U ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ga > 0 && U ? "green" : "muted",
                    title: B ? `${B} · ${ss}` : ss,
                    "aria-label": B ? `${B} · ${ss}` : ss
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": B ? !0 : void 0, title: B ?? Ws, children: B ? `Orca Group · ${B}` : Ws }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Dn,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${ia}）`,
                    onClick: () => {
                      const l = !Dn;
                      xa(), Ue(l);
                    },
                    children: [
                      va === "local_builtin_studio" ? "内置预览 · " : "",
                      te.length,
                      " 人"
                    ]
                  }
                ),
                Cn.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      Cn.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${St ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": St,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !St;
                      xa(), xn(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Zn ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Zn,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !Zn;
                      xa(), Tt(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              Dn && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-members-popover",
                  "data-testid": "room-member-bar",
                  role: "list",
                  "aria-label": "协作成员列表",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-header-popover-head", children: [
                      /* @__PURE__ */ t.jsxs("span", { children: [
                        "协作成员（默认：★ ",
                        ia,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: va === "orca_linked_group" ? `${ga} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    te.map((l) => {
                      const y = l.botId === sa?.botId, z = U && l.origin === "orca_real_bot" && ar(l) && !l.paused, ae = Ns.get(l.botId), j = ae?.state === "waiting" ? "dot-warn" : ae?.state === "offline" ? "dot-muted" : z ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${y ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(y),
                          "data-online-dot": z ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${j}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", title: l.displayName, children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { className: "ovs-member-popover-status-chip", children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : ae ? di[ae.state] : z ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${y ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${l.botId}`,
                                title: y ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${l.displayName}）`,
                                "aria-label": `设 ${l.displayName} 为默认负责人`,
                                "aria-pressed": y,
                                onClick: () => {
                                  zn?.(l.botId), Ue(!1);
                                },
                                children: y ? "★ 默认" : "☆ 设为默认"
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
              St && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-header-menu",
                  "data-testid": "room-team-menu-popover",
                  role: "menu",
                  children: [
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-import-orca-group-btn",
                        onClick: () => {
                          xn(!1), lt?.();
                        },
                        children: "导入已有团队"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-create-team-template-btn",
                        onClick: () => {
                          xn(!1), En?.();
                        },
                        children: "从模板创建团队"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-manage-studio-bots-btn",
                        onClick: () => {
                          xn(!1), ja?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Tn && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          xn(!1), Tn(sa?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    as && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${as.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: as.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Zn && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-header-menu",
                  "data-testid": "room-more-menu-popover",
                  role: "menu",
                  children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-header-menu-section-label", children: "示例场景体验" }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-4bot-demo",
                        disabled: s,
                        onClick: () => {
                          Tt(!1), zt("brand-15s-flagship");
                        },
                        children: "示例：品牌宣传片"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-tech-unboxing",
                        disabled: s,
                        onClick: () => {
                          Tt(!1), zt("tech-unboxing-15s");
                        },
                        children: "科技新品开箱快剪 15s"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-mood-color",
                        disabled: s,
                        onClick: () => {
                          Tt(!1), zt("mood-color-demo");
                        },
                        children: "情绪氛围短片调色演示"
                      }
                    ),
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-header-menu-divider" }),
                    /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-cost-ledger-btn",
                        onClick: () => {
                          Tt(!1), wt(), Qt((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          rs,
                          "）"
                        ]
                      }
                    ),
                    Hn && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Tt(!1), Hn();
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
        Jn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: te.map(({ botId: l, displayName: y }) => {
          const z = Ns.get(l), ae = z ? `${y} · ${di[z.state]}` : "", j = u === l;
          return z && /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `ovs-team-live-item ${j ? "ovs-team-live-item-active" : ""}`,
              "data-testid": `team-live-pill-${l}`,
              "data-state": z.state,
              "data-active-chat-id": z.activeChatId,
              "aria-pressed": j,
              title: `${ae}${z.activeSummary ? ` — ${z.activeSummary}` : ""}`,
              onClick: () => {
                j ? Ui() : Wi(l);
              },
              children: [
                /* @__PURE__ */ t.jsxs("span", { className: "ovs-team-live-head", title: ae, children: [
                  /* @__PURE__ */ t.jsx("strong", { className: "ovs-team-live-label", children: y }),
                  " ",
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-team-live-status", children: `· ${di[z.state]}` })
                ] }),
                z.activeSummary && /* @__PURE__ */ t.jsx("small", { className: "ovs-team-live-summary", children: z.activeSummary })
              ]
            },
            l
          );
        }) }),
        te.length > 0 && (va === "orca_linked_group" || M.length > 0 || Jn.length > 0) && /* @__PURE__ */ t.jsx(
          ed,
          {
            visibleMembers: te,
            totalMessageCount: M.length,
            botMessageCountById: Oo,
            liveByBot: Ns,
            selectedBotId: u,
            sessionsForSelectedBot: Bo,
            loadingSessions: wn,
            activeInspectSessionId: Ls,
            activeInspectSessionTitle: Z?.sessionTitle,
            onSelectAll: Ui,
            onSelectBot: Wi,
            onOpenBotSessions: (l) => {
              Mn?.(l), da?.(l);
            },
            onSelectInspectSession: (l, y) => {
              Us(l, y);
            },
            onQuickMentionBot: zo
          }
        ),
        Oi,
        Et && !Et.cancelled && (Et.activeRelays.length > 0 || Et.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                n === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, Et.hopCount)}/${Et.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, Et.hopCount)}/${Et.maxHops})`,
                Et.queuedTargets.length > 0 && (n === "zh-CN" ? ` · 排队 ${Et.queuedTargets.length} 项` : ` · ${Et.queuedTargets.length} queued`)
              ] }),
              Nt && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Nt,
                  children: n === "zh-CN" ? "一键停止团队协作" : "Stop team collaboration"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: Aa,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? Da.current = !0 : l.scrollTop < es.current && (Da.current = !1), es.current = l.scrollTop;
            },
            onClick: xa,
            children: [
              B && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${B}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${B}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              $ && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: $
                }
              ),
              a && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: a
                }
              ),
              p && !Cn.some(
                (l) => !!l.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: p
                }
              ),
              !qi && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Oi,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: hd.map((l) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ke ? Ke({ content: l }) : Qn(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              Oa && Z?.loading && /* @__PURE__ */ t.jsx("div", { className: "aio-hub-banner aio-hub-banner-info", "data-testid": "inspected-session-loading", children: "正在读取该会话历史记录…" }),
              Oa && Z?.error && /* @__PURE__ */ t.jsx("div", { className: "aio-guardrail-alert", role: "alert", "data-testid": "inspected-session-error", children: Z.error }),
              u && !Z?.loading && !Z?.error && Ss.length === 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-single-bot-empty-hint", "data-testid": "single-bot-empty-hint", children: [
                "暂无「",
                Cs.get(u) ?? u,
                "」在当前筛选范围的对话记录；可切换上方「当前会话」查看其历史/协作会话，或点击「发消息给 ",
                Cs.get(u) ?? u,
                "」。"
              ] }),
              (() => {
                const l = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map();
                for (const j of Ss)
                  j.senderType === "bot" && y.set(j.senderId, j.messageId);
                const z = /* @__PURE__ */ new Map();
                for (const j of Ss) {
                  const H = j.turnTrace, De = H?.activitySteps?.length ? H.activitySteps : H ? Fr(H) : [], Ie = /* @__PURE__ */ new Map();
                  for (const je of De)
                    if (je.kind === "need_me" && je.needMeSnapshot) {
                      const Te = za(je.needMeSnapshot);
                      Ie.set(Te, je.needMeSnapshot), l.add(Te);
                    }
                  for (const je of H?.needMeSnapshots ?? []) {
                    const Te = za(je);
                    Ie.set(Te, je), l.add(Te);
                  }
                  if (j.senderType === "bot" && y.get(j.senderId) === j.messageId) {
                    for (const je of Un)
                      if (je.botId && je.botId === j.senderId) {
                        const Te = za(je);
                        !l.has(Te) && !Ie.has(Te) && (Ie.set(Te, je), l.add(Te));
                      }
                  }
                  Ie.size > 0 && z.set(j.messageId, [...Ie.values()]);
                }
                const ae = [];
                for (const j of Un) {
                  const H = za(j);
                  l.has(H) || (l.add(H), ae.push(j));
                }
                return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                  Ss.map((j) => {
                    const H = j.turnTrace, De = H?.actionExecution, Ie = w?.[j.messageId], je = !!fa[j.messageId], Te = !!pa[j.messageId], ct = H?.state === "working", Ve = H?.activitySteps?.length ? H.activitySteps : H ? Fr(H) : [], xt = [...Ve].reverse().find((re) => re.kind === "tool" && re.state === "running"), sn = [...Ve].reverse().find((re) => re.kind === "assistant_note"), Vn = ct && H.agentStatusDetail === "waiting_approval", os = ct ? void 0 : Co(H?.startedAtMs, H?.completedAtMs), Zs = Vn ? "等待确认中" : xt ? `正在执行：${xt.label}` : "思考中", ka = j.orcaChatId ?? H?.orcaChatId, Ba = j.readOnlySideChat && j.senderType === "bot" ? H?.orcaChatTitle ?? (ka ? Hi.get(ka) : void 0) ?? Ns.get(j.senderId)?.activeSummary ?? "侧聊协同" : void 0, Pa = !ct || j.content !== sn?.label && j.content !== sn?.detail && !(H.orcaChatId && Ve.length && j.content.startsWith("已发送给「")), ws = Ve.filter(
                      (re) => re.kind === "assistant_note" && (ct || !Pa || re.label.trim() !== j.content.trim())
                    ), Uo = !ct && ws.length > 0 && (ws.length > 1 || ws.some(
                      (re) => re.state === "info" || !!re.timestampIso || !!re.mediaItems?.length || /[#*\n`![|]/.test(re.label)
                    )), cs = Ve.filter((re) => re.kind === "thinking"), Gi = dd(H, Ve), Xi = (re, Fe) => {
                      const we = cd(re, Gi, Ut);
                      if (!we) return;
                      const Zt = Fe || we.displayName, Yi = ld(we.kind);
                      if (Vi(j.messageId, we))
                        return /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-unavailable",
                            "data-testid": "chat-md-resolved-media-chip",
                            "data-media-status": "unavailable",
                            title: we.sourceUriOrPath,
                            children: [
                              Yi,
                              " ",
                              Zt,
                              " · 资源已移动或清理"
                            ]
                          }
                        );
                      const Qi = we.authorized && we.playbackUrl ? Ai(we.playbackUrl) : void 0;
                      return Qi ? /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-authorized",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "authorized",
                          title: Fe || we.caption || we.displayName,
                          onClick: () => On({
                            src: Qi,
                            alt: Fe || we.caption || we.displayName,
                            media: we
                          }),
                          children: [
                            Yi,
                            " ",
                            Zt
                          ]
                        }
                      ) : /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-pending",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "pending",
                          title: we.sourceUriOrPath,
                          onClick: () => void Ki(j.messageId, we),
                          children: [
                            "🔒 ",
                            Zt,
                            " · 待授权预览"
                          ]
                        }
                      );
                    }, Ji = z.get(j.messageId) ?? [];
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${j.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${j.messageId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ t.jsx("strong", { children: j.senderName }),
                            Ba && /* @__PURE__ */ t.jsxs(
                              "span",
                              {
                                className: "ovs-peer-session-badge",
                                "data-testid": `peer-session-badge-${j.messageId}`,
                                title: Ba,
                                children: [
                                  "协作会话 · ",
                                  Ba
                                ]
                              }
                            ),
                            H && /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${H.state}`,
                                "data-testid": `turn-state-pill-${j.messageId}`,
                                children: fd[H.state]
                              }
                            )
                          ] }),
                          ct && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${j.messageId}`, title: H.thinkingSummary, children: [
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Zs,
                              Ve.length > 0 && ` · ${Ve.length} 步`,
                              H?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(sd, { startedAtMs: H.startedAtMs })
                            ] }),
                            at && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${j.messageId}`,
                                onClick: () => at(j.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          Ve.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !ct && /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${j.messageId}`,
                                "aria-expanded": je,
                                onClick: () => Ao(j.messageId),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: je ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsx("span", { children: md(Ve, os) })
                                ]
                              }
                            ),
                            (ct || je) && /* @__PURE__ */ t.jsx(rd, { messageId: j.messageId, steps: Ve, live: ct })
                          ] }),
                          Uo && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${j.messageId}`,
                              children: ws.map((re, Fe) => /* @__PURE__ */ t.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${j.messageId}-${Fe}`,
                                  children: /* @__PURE__ */ t.jsx(
                                    Ii,
                                    {
                                      text: re.label,
                                      onImageClick: (we, Zt) => On({ src: we, alt: Zt }),
                                      resolveLocalImage: Xi
                                    }
                                  )
                                },
                                re.stepId
                              ))
                            }
                          ),
                          Ji.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${j.messageId}`,
                              children: Ji.map((re) => {
                                const Fe = za(re);
                                return /* @__PURE__ */ t.jsx(
                                  $r,
                                  {
                                    locale: n,
                                    snapshot: re,
                                    errorMessage: ft?.[Fe] ?? null,
                                    onResolve: Jt
                                  },
                                  Fe
                                );
                              })
                            }
                          ),
                          Pa && (j.senderType === "bot" && (H?.state === "done" || !H) ? uc(j.content).map((re, Fe) => {
                            if (re.kind === "treatment") {
                              const we = (Zt) => {
                                Ke ? Ke({ content: Zt }) : Qn(Zt);
                              };
                              return /* @__PURE__ */ t.jsx(
                                Ql,
                                {
                                  data: re.data,
                                  onStartShoot: (Zt) => we(`按视觉方案「${Zt.title}」立即按此开拍执行`),
                                  onSwitchLook: (Zt) => we(`保留「${Zt.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${j.messageId}_t_${Fe}`
                              );
                            }
                            return re.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                              Yl,
                              {
                                data: re.data,
                                defaultScopeTag: ye,
                                onLoadContactSheetPreview: ln,
                                onSubmitTasteCorrection: $e,
                                onDirectExport: Ta,
                                onLocalizedClipRedo: ht
                              },
                              `${j.messageId}_r_${Fe}`
                            ) : /* @__PURE__ */ t.jsx(
                              Ii,
                              {
                                text: re.text,
                                onImageClick: (we, Zt) => On({ src: we, alt: Zt }),
                                resolveLocalImage: Xi
                              },
                              `${j.messageId}_m_${Fe}`
                            );
                          }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: j.content })),
                          /* @__PURE__ */ t.jsx(
                            ud,
                            {
                              messageId: j.messageId,
                              items: Gi,
                              isUnavailable: Vi,
                              onOpenLightbox: (re, Fe, we) => On({ src: re, alt: Fe, media: we }),
                              onAuthorizeMedia: it ? Ki : void 0,
                              onAddToTimeline: tt,
                              onMediaError: (re, Fe, we) => void Po(re, Fe, we)
                            }
                          ),
                          De && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ t.jsx("span", { children: De.summaryZh }),
                            De.status === "applied" && Rn?.(De.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Gn?.(j.messageId), children: "撤销" }),
                            De.pendingActions?.some((re) => re.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => He?.(j.messageId), children: "采纳到时间轴" }),
                            De.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              De.skippedCount,
                              " 项：",
                              De.warnings?.at(-1)
                            ] }),
                            De.pendingMediaAuthorizations && De.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!Ja[j.messageId],
                                    onChange: (re) => {
                                      const Fe = re.currentTarget.checked;
                                      Ds((we) => ({ ...we, [j.messageId]: Fe }));
                                    }
                                  }
                                ),
                                " ",
                                "同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ t.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "confirm-all-pending-media-btn",
                                  disabled: !Pn,
                                  onClick: () => Pn?.(j.messageId, !!Ja[j.messageId]),
                                  children: `全部上轨（共 ${De.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            De.pendingMediaAuthorizations?.map((re) => /* @__PURE__ */ t.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (Fe) => {
                                  Fe.preventDefault(), Xn?.(j.messageId, re.requestId, new FormData(Fe.currentTarget).has("directory"));
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: re.title ?? re.fileName }),
                                  /* @__PURE__ */ t.jsx("small", { title: re.filePath, children: re.filePath }),
                                  /* @__PURE__ */ t.jsxs("small", { children: [
                                    { video: "视频", audio: "音频", image: "图片" }[re.mediaKind],
                                    " · ",
                                    re.sizeBytes.toLocaleString(),
                                    " B · ",
                                    re.targetTrack ?? (re.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                    " · ",
                                    re.startFrame !== void 0 ? `${re.startFrame} 帧` : re.startSec !== void 0 ? `${re.startSec} 秒` : "轨道末尾"
                                  ] }),
                                  /* @__PURE__ */ t.jsxs("label", { children: [
                                    /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                    " 同时授权所在输出目录"
                                  ] }),
                                  /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Xn, children: "确认授权并导入时间轴" })
                                ]
                              },
                              re.requestId
                            )),
                            De.pendingActions?.map((re, Fe) => re.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              re.prompt
                            ] }, Fe))
                          ] }),
                          j.senderType === "system" && j.content === nc && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: lt,
                              children: "导入已有团队"
                            }
                          ),
                          (j.orcaChatId ?? H?.orcaChatId) && (Vn || H?.state === "blocked" && nt?.(j.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            Vn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${j.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: en[j.messageId] ?? "",
                                    onChange: (re) => {
                                      const Fe = re.target.value;
                                      bt((we) => ({ ...we, [j.messageId]: Fe }));
                                    }
                                  }
                                ),
                                /* @__PURE__ */ t.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    className: "btn btn-primary btn-compact",
                                    "data-testid": "inline-approval-reply-submit",
                                    onClick: () => {
                                      const re = j.orcaChatId ?? H?.orcaChatId ?? "", Fe = (en[j.messageId] ?? "").trim() || "同意继续";
                                      jn && re ? jn({
                                        kind: "chat_waiting_reply",
                                        environmentId: H?.orcaChatEnvironment ?? K,
                                        sessionId: re,
                                        replyText: Fe
                                      }) : Ke && Ke({ content: Fe }), bt((we) => ({ ...we, [j.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            H?.state === "blocked" && nt?.(j.messageId) && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => qt?.(j.messageId),
                                children: "重试获取回复"
                              }
                            )
                          ] }),
                          Ie && /* @__PURE__ */ t.jsxs("div", { role: "error" in Ie ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                            "error" in Ie ? `未能投递至执行引擎：${Ie.error}` : `已投递 · 回执：${Ie.messageId}`,
                            "error" in Ie && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                              /* @__PURE__ */ t.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "recovery-retry-btn",
                                  onClick: () => {
                                    $t ? $t(j, { kind: "retry", labelZh: "一键重试投递" }) : Gt?.(j);
                                  },
                                  children: "一键重试投递"
                                }
                              ),
                              /* @__PURE__ */ t.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-secondary btn-compact",
                                  "data-testid": "recovery-cold-launch-btn",
                                  onClick: () => {
                                    $t ? $t(j, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Gt?.(j);
                                  },
                                  children: "自动重启新会话并重发"
                                }
                              ),
                              /* @__PURE__ */ t.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-secondary btn-compact",
                                  "data-testid": "recovery-fallback-model-btn",
                                  onClick: () => {
                                    $t ? $t(j, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (wt(), Ge(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          j.attachments && j.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: j.attachments.map((re) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            re.displayName
                          ] }, re.attachmentId)) }),
                          (H?.thinkingSummary || cs.length > 0) && !ct && /* @__PURE__ */ t.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${j.messageId}`,
                                "aria-expanded": Te,
                                onClick: () => Xa((re) => ({
                                  ...re,
                                  [j.messageId]: !re[j.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: Te ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${j.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        cs.length > 0 ? `（${cs.length} 段）` : ""
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            Te && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "ovs-thinking-detail-list",
                                "data-testid": `turn-thinking-drawer-${j.messageId}`,
                                children: cs.length > 0 ? cs.map((re) => /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Za(re.label) ?? re.label }, re.stepId)) : /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Za(H?.thinkingSummary) ?? H?.thinkingSummary })
                              }
                            )
                          ] }),
                          H?.artifactLinks && H.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${j.messageId}`,
                              children: H.artifactLinks.map((re) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                                re.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                re.labelZh
                              ] }, re.artifactId))
                            }
                          ),
                          H && !H.orcaChatId && (H.state === "working" || H.state === "thinking" || H.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${j.messageId}`,
                              onClick: () => at?.(j.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      j.messageId
                    );
                  }),
                  ae.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: ae.map((j) => {
                    const H = za(j);
                    return /* @__PURE__ */ t.jsx(
                      $r,
                      {
                        locale: n,
                        snapshot: j,
                        errorMessage: ft?.[H] ?? null,
                        onResolve: Jt
                      },
                      H
                    );
                  }) })
                ] });
              })(),
              Je && Je.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Je.reduce((l, y) => l + y.estimatedCostUsd, 0).toFixed(2),
                        Je.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: Je.map((l, y) => {
                      const z = l.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ t.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${y + 1}`,
                          "data-channel": l.chosenChannel,
                          children: [
                            /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              y + 1,
                              " 镜 ·",
                              " ",
                              l.shotSemanticClass === "title_typography" ? "标题字卡" : l.shotSemanticClass === "infographic_motion" ? "数据动效" : l.shotSemanticClass === "brand_endcard" ? "品牌落版" : l.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: z ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: z ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((ae) => Rs(ae)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              Cn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: Cn.map((l) => {
                const y = l.conflictId ? C.find(
                  (ae) => ae.conflictId === l.conflictId
                ) ?? null : null, z = (l.planId && N?.planId === l.planId, N);
                return /* @__PURE__ */ t.jsx(
                  ql,
                  {
                    locale: n,
                    card: l,
                    activePlan: z,
                    conflictSession: y,
                    autoApprovePolicy: I,
                    conflictAuditLog: E,
                    rolledBackAuditIds: A,
                    activeCompareCandidateId: c,
                    errorMessage: l.providerBudgetRequest ? As ?? p : null,
                    actionPending: !!(ta?.has(l.decisionId) || $a.has(l.decisionId)),
                    onSelectOption: (ae, j, H) => Fs(ae, j, H),
                    onFreeformReply: (ae, j) => ut?.(ae, j),
                    onToggleSplitComparePatch: st,
                    onToggleAutoApprovePolicy: mt,
                    onRollbackConflictAudit: et
                  },
                  l.decisionId
                );
              }) }),
              is && et && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      is.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      is.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => et(is.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              qi && Ho && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((l) => {
                    const y = pd(l.authorBotId), z = o === l.patchId;
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${l.patchId}`,
                        style: { borderLeftColor: y.colorHex },
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${y.colorHex}26`,
                                  color: y.colorHex,
                                  borderColor: `${y.colorHex}66`
                                },
                                children: y.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ t.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ t.jsx("p", { className: "aio-proposal-summary", children: l.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${l.patchId}`,
                                onClick: () => Ga(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${z ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => Ht(l.patchId),
                                children: z ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => ze(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => Lt(l.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      l.patchId
                    );
                  }),
                  r.slice(0, 3).map((l) => /* @__PURE__ */ t.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${l.takeId}`,
                      style: {
                        borderLeftColor: wa["director-bot"].colorHex
                      },
                      children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-card-head", children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-bot-tag",
                              style: {
                                background: "rgba(79, 70, 229, 0.16)",
                                color: "#a5b4fc",
                                borderColor: "rgba(79, 70, 229, 0.45)"
                              },
                              children: wa["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ t.jsx("p", { className: "aio-proposal-summary", children: l.label }),
                        /* @__PURE__ */ t.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${l.takeId}`,
                            onClick: () => Ln(l.clipId, l.takeId),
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
        /* @__PURE__ */ t.jsxs(
          "form",
          {
            ref: Os,
            className: `ovs-composer-dock${ue ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: $o,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Oe(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Oe(!1);
            },
            onDrop: Ro,
            children: [
              /* @__PURE__ */ t.jsx(
                mc,
                {
                  open: Yt,
                  locale: n,
                  permissionMode: g,
                  budgetGuard: h,
                  projectSpentUsd: T,
                  costLedger: f,
                  vaultRecords: v,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: pn,
                  onUpdateBudgetCap: ma,
                  onOpenModelSettings: Hn
                }
              ),
              /* @__PURE__ */ t.jsx(
                hc,
                {
                  open: Ye,
                  locale: n,
                  onPickAttachment: () => {
                    wt(), We ? Ps(We) : m.current?.click();
                  },
                  onTriggerMention: () => {
                    const l = Wt.current;
                    if (wt(), !l) return;
                    l.focus();
                    const { selectionStart: y, selectionEnd: z } = l, ae = pt.slice(0, y), j = ae + (ae && !/[\s\p{P}]$/u.test(ae) ? " @" : "@"), H = j + pt.slice(z);
                    Bt.current = j.length, W(H), Bs(H, j.length);
                  },
                  onTriggerSlash: () => {
                    wt(), Re(!0);
                  },
                  onTriggerSkills: () => {
                    wt(), Xe(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                fc,
                {
                  open: Rt,
                  locale: n,
                  members: te,
                  defaultResponderBotId: sa?.botId ?? null,
                  mentionOnly: qn,
                  onSelectResponder: (l) => {
                    hn?.(!1), zn?.(l), yn(!1);
                  },
                  onSelectMentionOnly: () => {
                    hn?.(!0), yn(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                pc,
                {
                  open: Ce,
                  locale: n,
                  orcaConnected: U,
                  loadingEngines: ce,
                  loadingModels: ie,
                  engines: X,
                  models: oe,
                  selectedAgentId: zs?.agentId ?? null,
                  selectedModelId: ya?.modelId ?? null,
                  selectedEffort: L,
                  hasActiveSession: !!(yt || M.some((l) => l.orcaChatId || l.turnTrace?.orcaChatId)),
                  onSelectEngine: (l) => me?.(l),
                  onSelectModel: (l, y) => {
                    Ne?.(l, y), Ge(!1);
                  },
                  onSelectEffort: (l) => {
                    Be?.(l), Ge(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                bc,
                {
                  open: ve,
                  locale: n,
                  memberName: Cs.get(Kt ?? sa?.botId ?? "") ?? ia,
                  members: te,
                  selectedMemberId: Kt ?? sa?.botId ?? null,
                  onSelectMember: (l) => {
                    Mn?.(l), da?.(l);
                  },
                  environments: R,
                  activeEnvironmentId: K,
                  sessions: Kt && Le ? Le[Kt] ?? [] : xe,
                  activeSessionId: yt,
                  loading: wn,
                  onClose: () => be(!1),
                  onSelectEnvironment: _,
                  onSelectSession: (l) => {
                    Mt?.(l), be(!1);
                  },
                  onInspectSession: Kn ? (l) => {
                    const y = Kt ?? sa?.botId ?? null;
                    be(!1), y && (D(y), Us(y, l));
                  } : void 0,
                  onCreateNewSession: () => {
                    Ma?.(), be(!1);
                  },
                  onRenameSession: (l, y) => ua?.(l, y)
                }
              ),
              !We && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: m,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Pi(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              le && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                le
              ] }),
              ba && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", mn], ["BOTS", Sn]].map(([l, y]) => y.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: l }),
                    y.map((z, ae) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${z.botId}`,
                        "data-testid": `mention-option-${z.botId}`,
                        "aria-selected": an[Math.max(Ft, 0)]?.botId === z.botId,
                        onMouseDown: (j) => j.preventDefault(),
                        onClick: () => zi(z),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ae % 3}`, children: z.botId === "everyone" ? "👥" : z.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: z.displayName }),
                          z.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      z.botId
                    ))
                  ] }, l))
                }
              ),
              Ze && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: ts.slashCommands.map((l) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        W(`${l.command} `), Re(!1);
                      },
                      children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ t.jsx("strong", { children: l.command }),
                          /* @__PURE__ */ t.jsx("span", { children: l.labelZh })
                        ] }),
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-menu-item-desc", children: l.available ? l.descriptionZh : l.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    l.command
                  ))
                }
              ),
              gt && (() => {
                const l = ts.installedSkills.filter(
                  (z) => z.category !== "director" && !sr(z.skillId)
                ), y = ts.installedSkills.filter(
                  (z) => z.category === "director" || sr(z.skillId)
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                    "data-testid": "skills-picker-popover",
                    role: "listbox",
                    "aria-label": "快捷技能列表",
                    children: [
                      l.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "快捷指令",
                          "data-testid": "skills-group-quick",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "快捷指令" }),
                            l.map((z) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${z.skillId}`,
                                onClick: () => {
                                  W(z.triggerPromptZh), Fn(null), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: z.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: z.descriptionZh })
                                ]
                              },
                              z.skillId
                            ))
                          ]
                        }
                      ),
                      y.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            y.map((z) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${z.skillId}`,
                                onClick: () => {
                                  W(z.triggerPromptZh), Fn(z.skillId), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: z.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: z.descriptionZh })
                                ]
                              },
                              z.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                kn && (() => {
                  const l = ts.installedSkills.find(
                    (y) => y.skillId === kn
                  );
                  return /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "ovs-attachment-chip-row",
                      "data-testid": "composer-active-skill-row",
                      children: /* @__PURE__ */ t.jsxs(
                        "span",
                        {
                          className: "ovs-attachment-chip ovs-active-skill-pill",
                          "data-testid": "composer-active-skill-pill",
                          children: [
                            /* @__PURE__ */ t.jsxs("span", { children: [
                              "✦ ",
                              l?.labelZh ?? kn
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Fn(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                ot.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: ot.map((l) => /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${l.attachmentId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("span", { children: [
                            l.kind === "image" ? "🖼️" : l.kind === "video" ? "🎞️" : l.kind === "audio" ? "🎵" : "📄",
                            " ",
                            l.displayName
                          ] }),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${l.displayName}`,
                              onClick: () => fe(
                                (y) => y.filter(
                                  (z) => z.attachmentId !== l.attachmentId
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
                cn.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      cn.length,
                      "）：",
                      cn[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: Wt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${ia}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: pt,
                    "aria-autocomplete": "list",
                    "aria-controls": ba ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ba && Ft >= 0 ? `mention-option-${an[Ft]?.botId}` : void 0,
                    onChange: (l) => {
                      _o(l.target.value, l.target.selectionStart), To(l.target);
                    },
                    onSelect: (l) => {
                      const y = l.currentTarget;
                      y.selectionStart === y.selectionEnd && !y.value.startsWith("/") ? Bs(y.value, y.selectionStart) : Dt(void 0);
                    },
                    onKeyDown: Eo
                  }
                ),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-composer-toolbar",
                    "data-testid": "harness-composer-toolbar",
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-left", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ye ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": Ye,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const l = !Ye;
                              wt(), _t(l);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Rt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Rt,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const l = !Rt;
                              wt(), yn(l);
                            },
                            children: n === "zh-CN" ? `回复：${qn ? "仅 @" : ia} ▾` : `Replies: ${qn ? "Mentions" : ia} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Is ? "ovs-composer-budget-local" : ""} ${Yt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": Is ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${rs}` : `Guardrail & budget: ${rs}`,
                            "aria-expanded": Yt,
                            title: Is ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${h.runCostCapUsd.toFixed(2)} · 工程 ${rs}）`,
                            onClick: () => {
                              const l = !Yt;
                              wt(), Qt(l);
                            },
                            children: [
                              "🛡 ",
                              rs
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ce ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !ks,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ce,
                            title: Li,
                            onClick: () => {
                              if (!ks) return;
                              const l = !Ce;
                              wt(), Ge(l);
                            },
                            children: [
                              Li,
                              ks ? " ▾" : ""
                            ]
                          }
                        ),
                        Fa ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Fa.turnTrace?.workerLinks?.length || !Fa.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => at?.(Fa.messageId),
                              children: "■"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-send-btn ovs-composer-circle-btn",
                              "data-testid": "harness-queue-followup-btn",
                              "aria-label": "队列追问",
                              title: "加入追问队列",
                              onClick: () => xs("queue"),
                              children: "↵"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-steer-btn ovs-composer-circle-btn",
                              "data-testid": "composer-steer-now-btn",
                              "aria-label": "立即插话 (--now)",
                              title: "立即插话转向 (--now)",
                              onClick: () => xs("steer_now"),
                              children: "⚡"
                            }
                          )
                        ] }) : /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "submit",
                            className: "ovs-composer-send-btn ovs-composer-circle-btn",
                            "data-testid": "bot-chat-send-btn",
                            "aria-label": n === "zh-CN" ? "发送" : "Send",
                            title: "发送 (Enter)",
                            children: "↑"
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-composer-context-footer",
                  "data-testid": "composer-context-footer",
                  children: [
                    /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "ovs-footer-chip",
                        "data-testid": "footer-host-picker-btn",
                        "aria-expanded": ve,
                        onClick: () => {
                          const l = !ve;
                          wt(), l && on?.(), be(l);
                        },
                        children: [
                          "🖥 ",
                          Do.label,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "ovs-footer-chip ovs-footer-chip-center",
                        "data-testid": "footer-team-session-btn",
                        "aria-expanded": ve,
                        onClick: () => {
                          const l = !ve;
                          wt(), l && on?.(), be(l);
                        },
                        children: [
                          "👥 ",
                          B || J || Ws,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: ys ? ys.title : ss,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${as?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ys ? ys.title : as?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        vt && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": vt.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => On(null),
            children: /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (l) => l.stopPropagation(),
                children: [
                  /* @__PURE__ */ t.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ t.jsx("strong", { children: vt.alt }),
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      vt.media && tt && (vt.media.kind === "image" || vt.media.kind === "video" || vt.media.kind === "audio") && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            tt(vt.media), On(null);
                          },
                          children: "添加到时间轴"
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "lightbox-close-btn",
                          "aria-label": "关闭预览",
                          onClick: () => On(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "ovs-media-lightbox-body", children: vt.media?.kind === "video" ? /* @__PURE__ */ t.jsx(
                    "video",
                    {
                      src: vt.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": vt.alt
                    }
                  ) : /* @__PURE__ */ t.jsx("img", { src: vt.src, alt: vt.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), So = [400, 1200, 2500], Ts = So.length;
function gd(e) {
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
function vd(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const Di = 0.25, Fi = 4, ui = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], zr = [0.5, 1, 1.5, 2, 3], xd = 960, yd = 540, Io = 480, wo = 270, Lr = Io, Hr = wo, Mo = 4;
function kd(e) {
  if (!e) return !0;
  if (e.domainMin[0] !== 0 || e.domainMin[1] !== 0 || e.domainMin[2] !== 0 || e.domainMax[0] !== 1 || e.domainMax[1] !== 1 || e.domainMax[2] !== 1)
    return !1;
  const n = e.size, s = Math.max(1, n - 1);
  let a = 0;
  for (let i = 0; i < n; i++)
    for (let r = 0; r < n; r++)
      for (let o = 0; o < n; o++)
        if (Math.abs((e.data[a++] ?? 0) - o / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - r / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - i / s) > 1e-4)
          return !1;
  return !0;
}
function Nd(e, n) {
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
            const a = n.find((i) => i.id === s.params.lutId);
            if (!kd(a)) return !1;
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
function Cd(e, n, s = Mo) {
  const a = [], i = n + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !ca(r)))
      for (const o of r.clips) {
        if (!o.enabled || o.mediaRef.kind === "missing" || o.mediaRef.kind === "image" || o.metadata?.storyboard === !0)
          continue;
        const c = ge(o.timelineStart);
        c > n && c <= i && a.push({
          pinId: `${r.id}:${o.id}`,
          uri: o.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, ge(o.sourceRange.startTime)),
          timelineStartSec: c
        });
      }
  return a.sort((r, o) => r.timelineStartSec - o.timelineStartSec), a;
}
function Sd(e, n, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, o = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!r || !o) return !1;
  const c = Math.min(s / r, a / o), p = r * c, g = o * c, h = (s - p) / 2, f = (a - g) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, h, f, p, g), !0;
}
function Id({
  subscribePlayhead: e,
  getPlayhead: n,
  fallbackPlayhead: s
}) {
  const a = d.useCallback((r) => () => {
  }, []), i = d.useSyncExternalStore(
    e ?? a,
    n ?? (() => s),
    () => s
  );
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: bs(e && n ? i : s) });
}
function Ur(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(Di, Math.min(Fi, e));
  return Math.round(n * 100) / 100;
}
function Wr(e, n) {
  if (n === "in")
    return ui.find((a) => a > e + 1e-4) ?? Fi;
  for (let s = ui.length - 1; s >= 0; s -= 1) {
    const a = ui[s];
    if (a < e - 1e-4)
      return a;
  }
  return Di;
}
function wd(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Md(e, n) {
  const s = _s(e.rate), a = _s(n);
  return s.num === a.num && s.den === a.den ? e.value : no(e, n, "nearest").value;
}
function Zr(e, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Md(n, a));
  return to(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function jd(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Vr(e, n) {
  const s = Math.max(0, ge(n)), a = e.tracks.filter(
    (c) => c.kind === "video" && ca(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !i || c.solo), o = [];
  for (const c of r) {
    const p = c.clips.find((g) => {
      if (!g.enabled || jd(g)) return !1;
      const h = s - ge(g.timelineStart);
      return h >= 0 && h < ge(g.sourceRange.duration);
    });
    p && o.push({
      track: c,
      clip: p,
      sourceOffset: s - ge(p.timelineStart)
    });
  }
  return o;
}
function Td(e, n, s) {
  const a = s.filter((r) => !!(r && r.width === e && r.height === n));
  if (a.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const r of a) {
    const o = r.data;
    for (let c = 0; c < i.length; c += 4) {
      const p = o[c + 3] ?? 0;
      if (p === 0) continue;
      if (p === 255) {
        i[c] = o[c], i[c + 1] = o[c + 1], i[c + 2] = o[c + 2], i[c + 3] = 255;
        continue;
      }
      const g = p / 255, h = (i[c + 3] ?? 0) / 255, f = g + h * (1 - g);
      f <= 0 || (i[c] = Math.round((o[c] * g + i[c] * h * (1 - g)) / f), i[c + 1] = Math.round((o[c + 1] * g + i[c + 1] * h * (1 - g)) / f), i[c + 2] = Math.round((o[c + 2] * g + i[c + 2] * h * (1 - g)) / f), i[c + 3] = Math.round(f * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function jo(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Kr(e, n) {
  const s = Math.max(0, ge(n)), a = e.filter(
    (c) => c.kind === "audio" && ca(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !c.muted && (!i || c.solo)), o = [];
  for (const c of r) {
    const p = typeof c.volumeDb == "number" ? c.volumeDb : typeof c.metadata?.volumeDb == "number" ? c.metadata.volumeDb : void 0, g = jo(p), h = Math.max(0, Math.min(1, g));
    for (const f of c.clips) {
      if (!f.enabled || f.mediaRef.kind === "missing") continue;
      const v = ge(f.timelineStart), b = ge(f.sourceRange.duration), N = s - v;
      if (N < 0 || N >= b) continue;
      const S = ge(f.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, N));
      o.push({
        track: c,
        clip: f,
        sourceTimeSec: S,
        gain: g,
        elementVolume: h
      });
    }
  }
  return o;
}
function Ka(e) {
  const n = e.tracks.filter(
    (a) => a.kind === "video" && ca(a)
  );
  return n.some((a) => a.solo) ? n.filter((a) => a.solo) : n;
}
function qr(e, n, s) {
  const a = Math.max(0, ge(s));
  let i = null;
  for (const b of Ka(e)) {
    for (const N of b.clips) {
      if (!N.enabled) continue;
      const S = ge(N.timelineStart), C = S + Math.max(0.04, ge(N.sourceRange.duration));
      if (a >= S - 1e-4 && a <= C + 1e-4) {
        if (N.transitionIn || N.transitionOut) {
          i = N;
          break;
        }
        i || (i = N);
      }
    }
    if (i && (i.transitionIn || i.transitionOut))
      break;
  }
  if (i || (i = n), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const r = ge(i.timelineStart), o = Math.max(0.04, ge(i.sourceRange.duration)), c = r + o;
  if (a < r - 1e-4 || a > c + 1e-4)
    return null;
  const p = e.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), g = p ? [...p.clips].sort(
    (b, N) => ge(b.timelineStart) - ge(N.timelineStart)
  ) : [], h = g.findIndex((b) => b.id === i.id), f = h > 0 ? g[h - 1] ?? null : null, v = h >= 0 && h < g.length - 1 ? g[h + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, N = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), S = a - r;
    if (S >= -1e-4 && S <= N + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, S / N)), I = ir(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: C,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: C,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: f?.id,
          toSeed: i.id,
          fadeFromBlack: f === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const b = i.transitionOut, N = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), S = c - N;
    if (a >= S - 1e-4 && a <= c + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, (a - S) / N)), I = ir(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: C,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: C,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: i.id,
          toSeed: v?.id,
          fadeToBlack: v === null
        }
      };
    }
  }
  return null;
}
function Gr(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = Mc.safeParse(s.templateId);
  if (!a.success) return null;
  const i = jc(a.data), r = Tc.safeParse({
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
function Xr(e, n, s, a) {
  const i = Math.max(0, ge(s));
  let r = null, o = null;
  for (const g of Ka(e)) {
    for (const h of g.clips) {
      if (!h.enabled) continue;
      const f = ge(h.timelineStart), v = Math.max(0.04, ge(h.sourceRange.duration)), b = f + v;
      if (i >= f - 1e-4 && i <= b + 1e-4) {
        const N = Gr(h);
        if (N) {
          r = h, o = N;
          break;
        }
      }
    }
    if (r && o)
      break;
  }
  if (r && o) {
    const g = ge(r.timelineStart), h = Math.max(0, i - g), f = Math.min(o.params.durationSec, h);
    return {
      ...o,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: f
    };
  }
  if (a)
    return null;
  const c = Gr(n);
  if (!n || !c)
    return null;
  const p = Math.min(
    c.params.durationSec,
    Math.max(0.35, c.params.durationSec * 0.35)
  );
  return {
    ...c,
    clipId: n.id,
    mode: "audition",
    localTimeSec: p
  };
}
function Jr(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = rc.safeParse(s.templateId);
  if (!a.success) return null;
  const i = _c(a.data), r = oc.safeParse({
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
function Yr(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ka(e))
    for (const c of o.clips) {
      if (!c.enabled || !c.mathExplainer) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = rr(c.mathExplainer.templateId);
        return {
          clipId: c.id,
          scene: c.mathExplainer,
          titleZh: h.title,
          titleEn: h.titleEn,
          mode: a ? "playback" : "scrub",
          localTimeSec: Math.min(
            c.mathExplainer.durationSec,
            Math.max(0, i - p)
          )
        };
      }
    }
  if (a || !n?.mathExplainer) return null;
  const r = rr(n.mathExplainer.templateId);
  return {
    clipId: n.id,
    scene: n.mathExplainer,
    titleZh: r.title,
    titleEn: r.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      n.mathExplainer.durationSec,
      Math.max(0.45, n.mathExplainer.durationSec * 0.45)
    )
  };
}
function Qr(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ka(e))
    for (const c of o.clips) {
      if (!c.enabled || !c.motion3D) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = lr(c.motion3D.presetId);
        return {
          clipId: c.id,
          scene: c.motion3D,
          titleZh: h.title,
          titleEn: h.titleEn,
          mode: a ? "playback" : "scrub",
          localTimeSec: Math.min(c.motion3D.durationSec, Math.max(0, i - p))
        };
      }
    }
  if (a || !n?.motion3D) return null;
  const r = lr(n.motion3D.presetId);
  return {
    clipId: n.id,
    scene: n.motion3D,
    titleZh: r.title,
    titleEn: r.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      n.motion3D.durationSec,
      Math.max(0.4, n.motion3D.durationSec * 0.4)
    )
  };
}
function eo(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ka(e))
    for (const c of o.clips) {
      if (!c.enabled) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = Jr(c);
        if (h)
          return {
            clipId: c.id,
            ...h,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(h.params.durationSec, Math.max(0, i - p))
          };
      }
    }
  if (a) return null;
  const r = Jr(n);
  return !n || !r ? null : {
    clipId: n.id,
    ...r,
    mode: "audition",
    localTimeSec: Math.min(
      r.params.durationSec,
      Math.max(0.45, r.params.durationSec * 0.45)
    )
  };
}
const Gd = d.memo(function({
  locale: n,
  embedBotChat: s = !0,
  project: a,
  activeClip: i,
  auditioning: r = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: p,
  resolveMediaPlaybackUrlDetail: g,
  onInvalidatePlaybackUrl: h,
  previewProxyStatusByUri: f,
  projectFilePath: v,
  luts: b,
  playhead: N,
  subscribePlayhead: S,
  getPlayhead: C,
  isPlaying: I,
  canUndo: E,
  canRedo: A,
  cursorsHidden: q,
  splitCompareOpen: G,
  splitPositionPct: k,
  comparePatch: B,
  isExpanded: U = !1,
  onToggleExpand: P,
  onImportMedia: ee,
  onOpenProject: M,
  onGenerateFirstShot: x,
  onTogglePlay: $,
  onUndo: w,
  onRedo: J,
  onToggleCursorsHidden: R,
  onToggleSplitCompare: K,
  onChangeSplitPosition: _,
  onOpenEditingRoom: X,
  viralityReport: ce = null,
  viralityOverlayOpen: oe,
  onToggleViralityOverlay: ie
}) {
  const de = Ka(a), pe = new Set(de.map((m) => m.id)), L = i?.enabled && !a.tracks.some(
    (m) => (!ca(m) || m.kind === "video" && !pe.has(m.id)) && m.clips.some((T) => T.id === i.id)
  ) ? i : null, [me, Ne] = d.useState("16:9"), [Be, xe] = d.useState(!1), [Le, Kt] = d.useState("fit"), [yt, wn] = d.useState(1), [on, Mn] = d.useState({
    x: 0,
    y: 0
  }), [da, Kn] = d.useState(!1), [Mt, Ma] = d.useState({ width: 0, height: 0 }), ua = d.useRef(null), qn = d.useRef(null), hn = d.useRef(null), fn = d.useRef(null), jn = d.useRef(null), $t = d.useRef(null), Tn = d.useRef(null), cn = d.useRef(null), _n = d.useRef(null), nt = d.useRef(null), qt = d.useRef(null), [Rn, Gn] = d.useState(!1), [He, Xn] = d.useState(!1), [Pn, Jn] = d.useState({ status: "idle" }), [Yn, qa] = d.useState(0), [$n, zn] = d.useState(0), [ja, lt] = d.useState({}), [En, Gt] = d.useState({}), [We, kt] = d.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Ke = d.useRef(null), at = d.useRef(0), Pe = d.useMemo(() => {
    const m = Object.entries(ja);
    if (m.length === 0) return c;
    const T = { ...c ?? {} };
    for (const [V, Q] of m) {
      const te = c?.[V];
      te && te !== Q.baseUrl || (Q.url ? T[V] = Q.url : delete T[V]);
    }
    return T;
  }, [c, ja]), zt = d.useRef({
    key: "",
    time: N
  }), Qn = d.useCallback((m) => () => {
  }, []), Ga = d.useCallback(() => {
    const m = C ? C() : N;
    if (!I) {
      const qe = `paused:${m.value}:${m.rate}`;
      return zt.current.key !== qe && (zt.current = { key: qe, time: m }), zt.current.time;
    }
    const T = Math.max(0, ge(m)), V = Vr(a, m).map((qe) => `${qe.track.id}:${qe.clip.id}`).join(","), Q = Kr(a.tracks, m).map((qe) => `${qe.track.id}:${qe.clip.id}`).join(","), te = Zr(a.tracks, m, a.settings.fps).map((qe) => qe.id).join(","), Ae = qr(a, L, m), Se = !!(Xr(a, L, m, !0) || Qr(a, L, m, !0) || Yr(a, L, m, !0) || eo(a, L, m, !0)), _e = Ae || Se ? `dyn:${m.value}:${m.rate}` : `play:${V}|${Q}|${te}|${Math.floor(T)}`;
    return zt.current.key !== _e && (zt.current = { key: _e, time: m }), zt.current.time;
  }, [C, N, I, a, L]), ze = d.useSyncExternalStore(
    S ?? Qn,
    Ga,
    () => N
  ), Lt = d.useRef(ze);
  Lt.current = C ? C() : N;
  const Ht = d.useRef(null), [Ln, pn] = d.useState(!1), [ma, dt] = d.useState(null), ut = d.useRef(!1), st = d.useRef(null), mt = d.useRef(void 0), et = `${a.id}\0${v ?? ""}\0${a.activeTimelineId ?? ""}`, Je = d.useRef(et), [Hn, Et] = d.useState(0), Nt = d.useRef(I);
  Nt.current = I;
  const ye = d.useRef(() => {
  }), ln = d.useRef(() => {
  }), $e = d.useRef(!0), Ta = d.useRef(!0);
  Je.current !== et && (Je.current = et, ut.current = !1, Ht.current = null, st.current = null, mt.current = void 0, zt.current = { key: "", time: N });
  const ht = d.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  d.useEffect(() => {
    const m = ua.current;
    if (!m) return;
    (() => {
      const Q = m.getBoundingClientRect();
      if (Q.width > 0 && Q.height > 0) {
        const te = Math.floor(Q.width), Ae = Math.floor(Q.height);
        Ma(
          (Se) => Se.width === te && Se.height === Ae ? Se : { width: te, height: Ae }
        );
      }
    })();
    let V = null;
    return typeof ResizeObserver < "u" && (V = new ResizeObserver((Q) => {
      const te = Q[0];
      if (!te) return;
      const Ae = Math.floor(te.contentRect.width), Se = Math.floor(te.contentRect.height);
      Ae > 0 && Se > 0 && Ma(
        (_e) => _e.width === Ae && _e.height === Se ? _e : { width: Ae, height: Se }
      );
    }), V.observe(m)), () => {
      V?.disconnect();
    };
  }, []);
  const jt = d.useMemo(() => {
    if (Mt.width <= 0 || Mt.height <= 0) return null;
    const m = wd(me), T = Math.max(1, Mt.width - 4), V = Math.max(1, Mt.height - 4), Q = Math.max(1, Math.floor(Math.min(T, V * m))), te = Math.max(1, Math.floor(Q / m));
    return { width: Q, height: te };
  }, [Mt.width, Mt.height, me]), bn = Le === "fit" ? 1 : yt, dn = Le === "custom" && yt > 1, gn = d.useMemo(() => {
    if (!dn) return { maxX: 0, maxY: 0 };
    const m = jt?.width ?? Lr, T = jt?.height ?? Hr, V = Mt.width > 0 ? Mt.width : m, Q = Mt.height > 0 ? Mt.height : T;
    return {
      maxX: Math.max(0, Math.round((m * yt - V) / 2)),
      maxY: Math.max(0, Math.round((T * yt - Q) / 2))
    };
  }, [dn, jt, Mt.width, Mt.height, yt]), ea = d.useCallback(
    (m, T) => ({
      x: Math.max(-gn.maxX, Math.min(gn.maxX, Math.round(m))),
      y: Math.max(-gn.maxY, Math.min(gn.maxY, Math.round(T)))
    }),
    [gn.maxX, gn.maxY]
  ), vn = d.useMemo(
    () => dn ? ea(on.x, on.y) : { x: 0, y: 0 },
    [dn, ea, on.x, on.y]
  ), An = d.useCallback(() => {
    Kt("fit"), wn(1), Mn({ x: 0, y: 0 });
  }, []), ta = d.useCallback((m) => {
    const T = Ur(m);
    Kt("custom"), wn(T), T <= 1 && Mn({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const m = ua.current;
    if (!m) return;
    const T = (V) => {
      if (!(V.ctrlKey || V.metaKey)) return;
      V.preventDefault();
      const Q = V.deltaY < 0 ? 1.2 : 1 / 1.2;
      Kt("custom"), wn((te) => {
        const Ae = Ur(te * Q);
        return Ae <= 1 && Mn({ x: 0, y: 0 }), Ae;
      });
    };
    return m.addEventListener("wheel", T, { passive: !1 }), () => {
      m.removeEventListener("wheel", T);
    };
  }, []), d.useEffect(() => () => {
    _n.current?.(), _n.current = null;
  }, []);
  const Xt = d.useMemo(() => $s(b), [b]), Un = d.useMemo(
    () => Zr(
      a.tracks,
      ze,
      a.settings.fps
    ),
    [a.tracks, ze, a.settings.fps]
  ), ft = d.useMemo(
    () => qr(a, L, ze),
    [a, L, ze]
  ), Jt = Math.max(2, Un.reduce((m, T) => m + T.text.split(/\r?\n/).length, 0)), it = ge(ze), tt = (m) => m ? a.tracks.filter(ca).flatMap((T) => T.clips).find((T) => T.id === m && T.enabled) : void 0, Ct = d.useMemo(
    () => Vr(a, ze),
    [a, ze]
  ), ha = Ct[0]?.clip, rt = d.useMemo(
    () => r && !I ? [] : Ct.slice(1),
    [r, I, Ct]
  ), Wn = d.useMemo(
    () => r && !I ? [] : Kr(a.tracks, ze),
    [r, I, a.tracks, ze]
  ), _a = d.useMemo(
    () => He ? Wn.map((m) => ({ ...m, elementVolume: 0 })) : Wn,
    [Wn, He]
  ), pt = kl(
    _a,
    I,
    Pe,
    p,
    v,
    h,
    et
  ), W = r && !I ? L : ha, St = d.useMemo(
    () => W ? a.tracks.find((m) => m.clips.some((T) => T.id === W.id)) : void 0,
    [a.tracks, W]
  ), xn = d.useMemo(
    () => a.tracks.some((m) => m.kind === "audio" && ca(m) && m.solo),
    [a.tracks]
  ), Zn = St ? typeof St.volumeDb == "number" ? St.volumeDb : typeof St.metadata?.volumeDb == "number" ? St.metadata.volumeDb : void 0 : void 0, Tt = Math.max(0, Math.min(1, jo(Zn))), Dn = He || !St || St.muted || !ca(St) || xn && !St.solo || Tt <= 0, Ue = !!W, Yt = !!(W && !sc(W) && rt.length === 0), Qt = ft?.blendOptions, Ye = W && (W.id === Qt?.fromSeed || W.id === Qt?.toSeed) ? Qt : void 0, _t = Ye ? tt(W?.id === Ye.fromSeed ? Ye.toSeed : Ye.fromSeed) : void 0, Rt = d.useMemo(
    () => a.nodeGraphs.find((m) => m.id === W?.nodeGraphId) ?? o,
    [a.nodeGraphs, W?.nodeGraphId, o]
  ), yn = W?.metadata?.storyboard === !0, Ce = !!(!G && !Ye && Nd(Rt, Xt) && (!W || !yn && W.mediaRef.kind !== "missing")), Ge = !G;
  $e.current = Ce, Ta.current = Ge;
  const ve = Ce ? xd : Io, be = Ce ? yd : wo, u = W?.mediaRef.uri, D = u ? Pe?.[u] : void 0, F = d.useRef(We);
  F.current = We;
  const O = d.useCallback(() => {
    Ke.current !== null && (clearTimeout(Ke.current), Ke.current = null), at.current += 1;
  }, []);
  d.useEffect(() => () => {
    O();
  }, [O]), d.useEffect(() => {
    O(), ut.current = !1, Ht.current = null, pn(!1), dt(null), lt({}), Gt({}), kt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const m of [
      hn.current,
      fn.current,
      jn.current,
      $t.current
    ]) {
      const T = m?.getContext("2d");
      m && T && T.clearRect(0, 0, m.width, m.height);
    }
    Me.syncLookaheadPins([]);
  }, [et, O]);
  const Z = d.useCallback(
    (m) => {
      F.current = m, kt(m);
    },
    []
  ), se = d.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), Y = d.useRef(null);
  d.useEffect(() => {
    O(), Y.current = null, dt(null), Z({ clipId: W?.id ?? "", uri: u ?? "", phase: "idle", attempt: 0 }), se.current = {
      clipId: W?.id ?? "",
      uri: u ?? "",
      url: u ? c?.[u] : void 0
    };
  }, [W?.id, u, O, Z]), d.useEffect(() => {
    const m = W?.id ?? "", T = u ?? "", V = T ? c?.[T] : void 0, Q = se.current;
    if (Q.clipId !== m || Q.uri !== T) {
      se.current = { clipId: m, uri: T, url: V };
      return;
    }
    if (V && V !== Q.url) {
      se.current = { clipId: m, uri: T, url: V }, T && (Gt((Se) => {
        if (!Se[T]) return Se;
        const _e = { ...Se };
        return delete _e[T], _e;
      }), lt((Se) => {
        if (!(T in Se)) return Se;
        const _e = { ...Se };
        return delete _e[T], _e;
      }));
      const te = Y.current;
      if (!!(te && te.clipId === m && te.uri === T && te.gen === at.current && (te.resolvedUrl === void 0 || te.resolvedUrl === V))) {
        te?.resolvedUrl === V && (Y.current = null);
        return;
      }
      O(), Y.current = null, dt(null), Z({ clipId: m, uri: T, phase: "idle", attempt: 0 });
    }
  }, [W?.id, u, c, O, Z]), mt.current !== W?.id && (mt.current && W?.id && W.mediaRef.kind !== "missing" && !yn ? st.current = {
    clipId: W.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : st.current = null, mt.current = W?.id), (!W || W.mediaRef.kind === "missing" || ma === W.id) && (ut.current = !1);
  const he = d.useCallback(
    async (m, T = !0) => {
      if (h)
        return await h(m, { forceRefresh: T });
      if (g)
        return await g(m, { forceRefresh: T });
      if (p)
        try {
          const V = await p(m);
          return V ? { uri: m, playbackUrl: V } : { uri: m, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (V) {
          const Q = (V instanceof Error ? V.message : String(V ?? "")).toUpperCase(), te = Q.includes("UNAUTHORIZED") || Q.includes("SANDBOX_VIOLATION") || Q.includes("INVALID_FILE_PATH") ? "unauthorized" : Q.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: m, playbackUrl: null, cause: te, message: V instanceof Error ? V.message : String(V) };
        }
      return { uri: m, playbackUrl: null, cause: "unknown" };
    },
    [h, g, p]
  ), Ee = d.useCallback(
    (m, T, V, Q = "decode_failed") => {
      if (V >= Ts) {
        Y.current = null, Z({
          clipId: m.id,
          uri: T,
          phase: "failed",
          attempt: Ts,
          cause: Q
        });
        return;
      }
      O();
      const te = at.current, Ae = V + 1;
      Z({
        clipId: m.id,
        uri: T,
        phase: "retrying",
        attempt: Ae,
        cause: Q
      });
      const Se = So[V];
      Ke.current = setTimeout(() => {
        Ke.current = null, at.current === te && (Y.current = { clipId: m.id, uri: T, gen: te }, he(T, !0).then((_e) => {
          if (at.current === te) {
            if (_e.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(_e.playbackUrl)) {
              Y.current?.gen === te && (Y.current.resolvedUrl = _e.playbackUrl), h || lt((qe) => ({
                ...qe,
                [T]: { url: _e.playbackUrl, baseUrl: c?.[T] }
              })), dt(null), zn((qe) => qe + 1);
              return;
            }
            if (Y.current = null, _e.cause === "transcoding") {
              Gt((qe) => ({ ...qe, [T]: !0 })), Z({
                clipId: m.id,
                uri: T,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (_e.cause === "unauthorized") {
              Z({
                clipId: m.id,
                uri: T,
                phase: "failed",
                attempt: Ae,
                cause: "unauthorized"
              });
              return;
            }
            Ee(m, T, Ae, _e.cause ?? Q);
          }
        }));
      }, Se);
    },
    [O, he, h, c, Z]
  ), ne = d.useCallback(
    (m) => {
      pn(m), m && (O(), Y.current = null, dt(null), Z({ clipId: W?.id ?? "", uri: u ?? "", phase: "idle", attempt: 0 }), u && Gt((T) => {
        if (!T[u]) return T;
        const V = { ...T };
        return delete V[u], V;
      }));
    },
    [O, W?.id, u, Z]
  ), ke = d.useCallback(() => {
    Nt.current || (($e.current || Ta.current) && ye.current(), $e.current || ln.current());
  }, []), It = d.useCallback(
    (m) => {
      if (!W?.id) return;
      const T = m?.uri ?? W.mediaRef.uri, V = m?.url ?? D;
      if (V && Me.evictByUrl(V), dt(W.id), W.mediaRef.kind === "missing") return;
      if (!!!(h || g || p)) {
        Z({ clipId: W.id, uri: T, phase: "idle", attempt: 0 });
        return;
      }
      if (!h && T && lt((Se) => ({
        ...Se,
        [T]: { url: null, baseUrl: c?.[T] }
      })), m?.cause === "unauthorized") {
        O(), Y.current = null, Z({
          clipId: W.id,
          uri: T,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const te = F.current;
      if (te.clipId === W.id && te.uri === T && te.phase === "retrying" && Ke.current !== null)
        return;
      Y.current = null;
      const Ae = te.clipId === W.id && te.uri === T ? te.attempt : 0;
      Ee(W, T, Ae, m?.cause ?? "decode_failed");
    },
    [
      W,
      D,
      h,
      g,
      p,
      c,
      O,
      Ee,
      Z
    ]
  ), At = d.useCallback(() => {
    if (!W || W.mediaRef.kind === "missing") return;
    const m = W.mediaRef.uri;
    O(), Y.current = null;
    const T = at.current;
    D && Me.evictByUrl(D), dt(null), Z({ clipId: W.id, uri: m, phase: "retrying", attempt: 0 }), h || lt((V) => ({
      ...V,
      [m]: { url: null, baseUrl: c?.[m] }
    })), he(m, !0).then((V) => {
      at.current === T && (V.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(V.playbackUrl) ? (h || lt((Q) => ({
        ...Q,
        [m]: { url: V.playbackUrl, baseUrl: c?.[m] }
      })), dt(null), Z({ clipId: W.id, uri: m, phase: "idle", attempt: 0 }), zn((Q) => Q + 1)) : V.cause === "transcoding" ? (Gt((Q) => ({ ...Q, [m]: !0 })), Z({ clipId: W.id, uri: m, phase: "idle", attempt: 0 })) : (dt(W.id), Z({
        clipId: W.id,
        uri: m,
        phase: "failed",
        attempt: Ts,
        cause: V.cause ?? "missing_file"
      })));
    });
  }, [
    W,
    D,
    O,
    h,
    c,
    he,
    Z
  ]), Ut = d.useCallback(() => {
    ht.current.getImageDataCallCount += 1;
  }, []), en = Tr(
    W,
    W ? it - ge(W.timelineStart) : 0,
    I,
    Dn,
    ve,
    be,
    Pe,
    p,
    v,
    Yt,
    {
      volume: Tt,
      onAudioStatus: Jn,
      retrySignal: Yn,
      mediaReloadSignal: $n,
      suppressAutoResolve: !!(W?.id && We.clipId === W.id && We.phase !== "idle"),
      zeroCopy: Ce,
      liveHandleRef: Ht,
      onReadyChange: ne,
      onFrameAvailable: ke,
      onError: It,
      onGetImageDataCall: Ut
    }
  ), bt = pt.status === "error" ? pt : Pn.status === "error" ? Pn : pt.status === "blocked" ? pt : Pn.status === "blocked" ? Pn : { status: "idle" }, ot = d.useCallback(() => {
    pt.retryAudioPlayback(), qa((m) => m + 1);
  }, [pt.retryAudioPlayback]), fe = d.useCallback(() => {
    Et((m) => m + 1);
  }, []), le = xl(
    Ge ? rt : [],
    I,
    Pe,
    p,
    v,
    Ge,
    fe,
    ke,
    h,
    et
  ), Qe = yl(
    Ge ? [] : rt,
    I,
    ve,
    be,
    Pe,
    p,
    v,
    Ut,
    h,
    et
  ), ue = ft?.transition.durationSec ?? 0, Oe = _t ? ge(_t.sourceRange.duration) : 0, Ze = (_t?.id === Ye?.fromSeed ? Oe - ue : 0) + ue * (Ye?.progress ?? 0), Re = Tr(
    _t?.id !== W?.id ? _t : null,
    Ze,
    !1,
    !0,
    ve,
    be,
    Pe,
    p,
    v,
    !1,
    {
      onGetImageDataCall: Ut
    }
  ), gt = d.useMemo(() => ({
    ...W && !Ce ? { [W.id]: en ?? pi(W, ve, be) } : {},
    ..._t && !Ce ? { [_t.id]: Re ?? pi(_t, ve, be) } : {}
  }), [W, en, _t, Re, Ce, ve, be]), Xe = Ce ? !!(W && ma !== W.id && (Ln || ut.current)) : !!(so(W?.id, gt, Ye) || yn), kn = Ce ? Xe ? "true" : void 0 : en ? "true" : void 0;
  d.useEffect(() => {
    const m = Ce && !!Ht.current?.ready;
    I && Ue && !Xe && !m && W?.mediaRef.kind !== "missing" && (ht.current.notReadyFlashCount += 1);
  }, [I, Ue, Xe, Ce, W?.mediaRef.kind]);
  const Fn = !!(u && (f?.[u] === "pending" || En[u]) && !Xe), tn = !!(W && We.clipId === W.id && We.phase === "retrying"), Dt = d.useMemo(() => {
    if (!W || W.mediaRef.kind === "missing" || We.clipId !== W.id || We.phase !== "failed") return null;
    const m = We.cause ?? "decode_failed", T = gd(m), V = vd(W.mediaRef.uri);
    return {
      clipId: W.id,
      clipName: W.name,
      fileName: V,
      uri: W.mediaRef.uri,
      cause: m,
      causeLabelZh: T,
      messageZh: `素材「${W.name}」(${V}) 加载失败：${T}`
    };
  }, [W, We]);
  d.useEffect(() => {
    const m = /* @__PURE__ */ new Set();
    if (Pe) {
      const T = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((V) => V.tracks)
      ];
      for (const V of T)
        for (const Q of V.clips) {
          const te = Pe[Q.mediaRef.uri];
          te && m.add(te);
          for (const Ae of Q.takes) {
            const Se = Pe[Ae.mediaRef.uri];
            Se && m.add(Se);
          }
        }
    }
    Me.pruneUnusedUrls(m);
  }, [a.tracks, a.timelines, Pe]);
  const Ft = d.useCallback(
    (m) => {
      if (!Pe) return;
      const T = Cd(a.tracks, m, Mo), V = [];
      for (const Q of T) {
        const te = Pe[Q.uri];
        !te || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(te) || V.push({
          pinId: Q.pinId,
          url: te,
          kind: Q.kind,
          seekTimeSec: Q.sourceStartSec
        });
      }
      Me.syncLookaheadPins(V);
    },
    [a.tracks, Pe]
  );
  d.useEffect(() => {
    Ft(it);
  }, [Ft, it]);
  const Ot = d.useMemo(
    () => Xr(
      a,
      L,
      ze,
      I
    ),
    [a, L, ze, I]
  ), Nn = d.useMemo(
    () => Qr(a, L, ze, I),
    [a, L, ze, I]
  ), nn = d.useMemo(
    () => Yr(
      a,
      L,
      ze,
      I
    ),
    [a, L, ze, I]
  ), Bt = d.useMemo(
    () => eo(
      a,
      L,
      ze,
      I
    ),
    [a, L, ze, I]
  ), fa = d.useMemo(() => {
    if (!G || !o)
      return null;
    const m = B ?? {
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
      const T = ic(a, {
        ...m,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: T.nodeGraphs.find((Q) => Q.id === o.id) ?? T.nodeGraphs[0] ?? o,
        luts: $s(T.luts),
        label: m.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Xt,
        label: m.summaryZh ?? "Bot 新方案"
      };
    }
  }, [G, o, B, a, Xt]);
  d.useEffect(() => {
    if (Ce) {
      Gn(!1), Tn.current?.dispose(), cn.current?.dispose(), Tn.current = null, cn.current = null;
      return;
    }
    let m = !1;
    Gn(!1);
    const T = ur(), V = ur();
    return Tn.current = T, cn.current = V, Promise.all([
      T.initialize(hn.current),
      V.initialize($t.current)
    ]).then(() => {
      m || Gn(!0);
    }), () => {
      m = !0, T.dispose(), V.dispose(), Tn.current = null, cn.current = null;
    };
  }, [Ce]);
  const na = d.useCallback(() => {
    if (typeof window > "u") return;
    const m = Me.getStats(), T = {
      zeroCopyDrawCount: ht.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: ht.current.rgbaFallbackDrawCount,
      getImageDataCallCount: ht.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: ht.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: ht.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...ht.current.cutTransitionLatenciesMs],
      poolHits: m.hits,
      poolMisses: m.misses,
      videoPoolSize: m.videoPoolSize,
      audioPoolSize: m.audioPoolSize,
      canvasWidth: ve,
      canvasHeight: be,
      zeroCopyActive: Ce
    };
    window.__OVS_PREVIEW_PERF__ = T;
  }, [ve, be, Ce]), pa = d.useCallback(() => {
    if (Ce && W) {
      const m = hn.current, T = Ht.current;
      if (m && T && T.ready && (T.kind === "image" || T.element.readyState >= 2 && !T.element.seeking)) {
        const Q = m.getContext("2d");
        if (Q && Sd(Q, T.element, ve, be, Yt) && (ut.current = !0, ht.current.zeroCopyDrawCount += 1, st.current && st.current.clipId === W.id)) {
          const te = typeof performance < "u" ? performance.now() : Date.now();
          ht.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, te - st.current.startMs).toFixed(2))
          ), st.current = null;
        }
      }
    } else if (!W) {
      ut.current = !1;
      const m = hn.current, T = m?.getContext("2d");
      m && T && T.clearRect(0, 0, m.width, m.height);
      const V = Ht.current;
      if (V?.kind === "video")
        try {
          V.element.pause();
        } catch {
        }
    }
    if (Ge) {
      const m = fn.current;
      if (m) {
        const T = m.getContext("2d");
        if (T) {
          T.clearRect(0, 0, ve, be);
          const V = le.current;
          if (V.length > 0) {
            let Q = !1;
            for (const te of V) {
              if (!(te.ready && (te.kind === "image" || te.element.readyState >= 2 && !te.element.seeking))) continue;
              const Se = te.kind === "video" ? te.element.videoWidth : te.element.naturalWidth, _e = te.kind === "video" ? te.element.videoHeight : te.element.naturalHeight;
              if (!Se || !_e) continue;
              const qe = Math.min(ve / Se, be / _e), mn = Se * qe, Sn = _e * qe;
              T.drawImage(
                te.element,
                (ve - mn) / 2,
                (be - Sn) / 2,
                mn,
                Sn
              ), Q = !0;
            }
            Q && (ht.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    na();
  }, [
    Ce,
    Ge,
    W,
    ve,
    be,
    Yt,
    na
  ]);
  ye.current = pa, d.useEffect(() => {
    if (!Ue) {
      ut.current = !1;
      for (const m of [
        hn.current,
        fn.current,
        jn.current,
        $t.current
      ]) {
        const T = m?.getContext("2d");
        m && T && T.clearRect(0, 0, m.width, m.height);
      }
    }
  }, [Ue]), d.useEffect(() => {
    if (!Ce && !Ge) {
      na();
      return;
    }
    pa();
  }, [
    Ce,
    Ge,
    Ln,
    Hn,
    rt,
    W?.id,
    ze,
    pa,
    na
  ]), d.useEffect(() => {
    if (!I || !Ce && !Ge) return;
    let m = !1, T = 0, V = 0;
    const Q = (te) => {
      m || (pa(), te - V >= 250 && (V = te, Ft(ge(Lt.current))), T = requestAnimationFrame(Q));
    };
    return T = requestAnimationFrame(Q), () => {
      m = !0, cancelAnimationFrame(T);
    };
  }, [I, Ce, Ge, pa, Ft]);
  const Xa = d.useCallback(() => {
    Ce || !Rn || !Rt || !Xe || !dr(Rt)?.ok || (mr({
      graph: Rt,
      luts: Xt,
      activeClip: W ?? null,
      width: ve,
      height: be,
      renderer: Tn.current ?? void 0,
      transitionBlend: Ye,
      decodedFrames: gt
    }), ht.current.rgbaFallbackDrawCount += 1, G && fa && $t.current && (cn.current?.attachFallbackCanvas($t.current), dr(fa.graph)?.ok && mr({
      graph: fa.graph,
      luts: fa.luts,
      activeClip: W ?? null,
      width: ve,
      height: be,
      renderer: cn.current ?? void 0,
      transitionBlend: Ye,
      decodedFrames: gt
    })), na());
  }, [
    Ce,
    Rn,
    Xe,
    Rt,
    Xt,
    W,
    gt,
    ze,
    ve,
    be,
    G,
    fa,
    Ye,
    na
  ]);
  ln.current = Xa, d.useEffect(() => {
    Xa();
  }, [Xa]), d.useEffect(() => {
    if (Ge) return;
    const m = fn.current;
    if (!m) return;
    const T = m.getContext("2d");
    if (!T) return;
    if (rt.length === 0) {
      T.clearRect(0, 0, ve, be);
      return;
    }
    const V = rt.map((Ae) => Qe[Ae.clip.id]), Q = Td(ve, be, V);
    if (T.clearRect(0, 0, ve, be), !Q) return;
    const te = typeof T.createImageData == "function" ? T.createImageData(ve, be) : new ImageData(ve, be);
    te.data.set(Q.data), T.putImageData(te, 0, 0);
  }, [Ge, rt, Qe, ve, be]), d.useEffect(() => {
    const m = jn.current;
    if (!m) return;
    const T = m.getContext("2d");
    if (!T) return;
    if (nn) {
      const Q = Cc({
        scene: nn.scene,
        timeSec: nn.localTimeSec,
        width: ve,
        height: be
      });
      Ms(T, Q);
      return;
    }
    if (Nn) {
      const Q = Sc({
        scene: Nn.scene,
        timeSec: Nn.localTimeSec,
        width: ve,
        height: be
      });
      Ms(T, Q);
      return;
    }
    if (Bt) {
      const Q = Ic({
        templateId: Bt.templateId,
        timeSec: Bt.localTimeSec,
        params: Bt.params,
        width: ve,
        height: be
      });
      Ms(T, Q);
      return;
    }
    if (!Ot) {
      T.clearRect(0, 0, ve, be);
      return;
    }
    const V = wc({
      templateId: Ot.templateId,
      timeSec: Ot.localTimeSec,
      params: Ot.params,
      width: ve,
      height: be
    });
    Ms(T, V);
  }, [nn, Nn, Bt, Ot, ve, be]);
  const vt = (m) => {
    const T = qn.current;
    if (!T) return;
    const V = T.getBoundingClientRect();
    if (V.width <= 0) return;
    const Q = Math.round(
      Math.max(0, Math.min(100, (m - V.left) / V.width * 100))
    );
    _(Q);
  }, On = (m) => {
    if (m.stopPropagation(), m.preventDefault(), qt.current = m.pointerId, xe(!0), typeof m.currentTarget.setPointerCapture == "function")
      try {
        m.currentTarget.setPointerCapture(m.pointerId);
      } catch {
      }
    vt(m.clientX);
  }, gs = (m) => {
    Be && (qt.current !== null && typeof m.pointerId == "number" && m.pointerId !== qt.current || (m.stopPropagation(), vt(m.clientX)));
  }, Ra = (m) => {
    if (Be && !(qt.current !== null && typeof m.pointerId == "number" && m.pointerId !== qt.current) && (m.stopPropagation(), qt.current = null, xe(!1), typeof m.currentTarget.releasePointerCapture == "function"))
      try {
        m.currentTarget.releasePointerCapture(m.pointerId);
      } catch {
      }
  }, As = (m) => {
    if (!dn || typeof m.button == "number" && m.button !== 0 || m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]'))
      return;
    m.preventDefault(), _n.current?.(), _n.current = null;
    const T = m.currentTarget, V = m.pointerId;
    if (nt.current = V, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(V);
      } catch {
      }
    const Q = m.clientX, te = m.clientY, Ae = vn.x, Se = vn.y, _e = (Sn) => {
      const an = Sn;
      if (nt.current !== null && typeof an.pointerId == "number" && an.pointerId !== nt.current || !Number.isFinite(an.clientX) || !Number.isFinite(an.clientY))
        return;
      const ba = an.clientX - Q, ga = an.clientY - te;
      Mn(ea(Ae + ba, Se + ga));
    }, qe = () => {
      if (nt.current = null, typeof window < "u" && (window.removeEventListener("pointermove", _e), window.removeEventListener("pointerup", mn), window.removeEventListener("pointercancel", mn), window.removeEventListener("blur", mn)), typeof T.releasePointerCapture == "function")
        try {
          T.releasePointerCapture(V);
        } catch {
        }
    }, mn = (Sn) => {
      Sn.type !== "blur" && nt.current !== null && typeof Sn.pointerId == "number" && Sn.pointerId !== nt.current || (_n.current = null, qe(), Kn(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", _e), window.addEventListener("pointerup", mn), window.addEventListener("pointercancel", mn), window.addEventListener("blur", mn)), _n.current = qe, Kn(!0);
  }, un = Math.max(0, Math.min(100, k)), Ja = io(a).length, Ds = Le === "custom" && zr.some((m) => Math.abs(m - yt) < 1e-4), Pt = Le === "fit" ? "fit" : String(yt), [$a, aa] = d.useState(!1), [Ya, Qa] = d.useState(!1), Cn = oe ?? Ya, Fs = I === !0 && !$a && !Cn, vs = () => {
    ie ? ie() : Qa((m) => !m);
  }, Ea = a.tracks.filter((m) => m.kind === "video"), Aa = Ea.some((m) => m.clips.length > 0) && Ea.every((m) => Ia(m)), Da = Ea.some(
    (m) => !Ia(m) && m.clips.some((T) => {
      if (T.enabled) return !1;
      const V = ge(T.timelineStart), Q = ge(T.sourceRange.duration);
      return it >= V && it < V + Q;
    })
  ), es = !Ue && (Aa || Da), Wt = {
    ...jt ? {
      width: `${jt.width}px`,
      height: `${jt.height}px`
    } : {},
    ...Le === "custom" ? {
      transform: `translate3d(${vn.x}px, ${vn.y}px, 0) scale(${bn})`
    } : {}
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "aio-preview-stage",
      "data-testid": "zone-preview-stage",
      "data-ovs-target": "zone:preview",
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-head", children: [
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: L?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-zoom-controls", role: "group", "aria-label": n === "zh-CN" ? "预览缩放" : "Preview Zoom", children: [
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-out-btn",
                  "aria-label": n === "zh-CN" ? "缩小预览" : "Zoom out preview",
                  title: n === "zh-CN" ? "缩小预览 (Ctrl/Cmd+滚轮)" : "Zoom out (Ctrl/Cmd+Wheel)",
                  disabled: Le === "custom" && yt <= Di,
                  onClick: () => ta(Wr(bn, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": n === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Pt,
                  onChange: (m) => {
                    const T = m.target.value;
                    T === "fit" ? An() : ta(Number(T));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    Le === "custom" && !Ds && /* @__PURE__ */ t.jsxs("option", { value: String(yt), children: [
                      Math.round(yt * 100),
                      "%"
                    ] }),
                    zr.map((m) => /* @__PURE__ */ t.jsxs("option", { value: String(m), children: [
                      Math.round(m * 100),
                      "%"
                    ] }, m))
                  ]
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-in-btn",
                  "aria-label": n === "zh-CN" ? "放大画面" : "Zoom in preview",
                  title: n === "zh-CN" ? "放大画面 (Ctrl/Cmd+滚轮)" : "Zoom in (Ctrl/Cmd+Wheel)",
                  disabled: Le === "custom" && yt >= Fi,
                  onClick: () => ta(Wr(bn, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${Le === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: n === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: An,
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${G ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": G,
                onClick: K,
                children: n === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !q,
                onClick: R,
                children: q ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${U ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": U,
                title: U ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => P?.(),
                children: U ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Ja && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => ee?.(),
            children: [
              "含未绑定占位分镜 (",
              Ja,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              ref: ua,
              className: `aio-viewport-stage-box ${dn ? "aio-viewport-pannable" : ""} ${da ? "aio-viewport-panning" : ""} ${Fs ? "aio-viewport-stage-playing-clean" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-layer-mask-pill aio-virality-pill ${Cn ? "aio-layer-mask-pill-active" : ""}`,
                    "data-testid": "preview-virality-overlay-toggle",
                    "aria-pressed": Cn,
                    style: { position: "absolute", top: 10, right: 10, zIndex: 7 },
                    onPointerDown: (m) => m.stopPropagation(),
                    onDoubleClick: (m) => m.stopPropagation(),
                    onClick: (m) => {
                      m.stopPropagation(), vs();
                    },
                    children: n === "zh-CN" ? "热力/安全区" : "Heatmap/Safe"
                  }
                ),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: qn,
                    className: `aio-viewport-frame aio-aspect-${me.replace(":", "-")}`,
                    "data-testid": "preview-viewport-frame",
                    "data-all-video-hidden": Aa ? "true" : "false",
                    "data-preview-zoom-mode": Le,
                    "data-preview-zoom-scale": bn.toFixed(2),
                    "data-preview-pan-x": String(vn.x),
                    "data-preview-pan-y": String(vn.y),
                    style: Wt,
                    onDragOver: (m) => {
                      !Ue && ee && m.dataTransfer.types.includes("Files") && m.preventDefault();
                    },
                    onDrop: (m) => {
                      !Ue && ee && m.dataTransfer.files.length && (m.preventDefault(), ee(Array.from(m.dataTransfer.files)));
                    },
                    onPointerDown: As,
                    onDoubleClick: (m) => {
                      m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]') || An();
                    },
                    children: [
                      !Ue && !es && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                        /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary",
                              "data-testid": "blank-import-media",
                              disabled: !ee,
                              onClick: () => ee?.(),
                              children: "+ 导入本地素材"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: x, children: "AI 生成首镜" }),
                          M && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: M, children: "打开工程" })
                        ] }),
                        /* @__PURE__ */ t.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                      ] }),
                      Ue && !Xe && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: W?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : Fn ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                        "素材未就绪或待解码 · ",
                        /* @__PURE__ */ t.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                      ] }) : tn ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: hn,
                          width: ve,
                          height: be,
                          className: "aio-preview-canvas",
                          "data-testid": "compositor-preview-canvas",
                          "data-storyboard": W?.metadata?.storyboard === !0 ? W.name : void 0,
                          "data-decoded-media": kn,
                          "data-active-transition-preset": ft?.transition.presetId ?? "",
                          hidden: !Xe,
                          "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                        },
                        Ce ? "zero-copy-2d" : "rgba-compositor"
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: fn,
                          width: ve,
                          height: be,
                          className: "aio-preview-video-overlay-canvas",
                          "data-testid": "preview-video-overlay-canvas",
                          "data-overlay-count": rt.length,
                          "data-overlay-clip-ids": rt.map((m) => m.clip.id).join(","),
                          hidden: !Ue || rt.length === 0,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: jn,
                          width: ve,
                          height: be,
                          className: "aio-preview-motion-canvas",
                          "data-testid": "preview-motion-overlay-canvas",
                          "data-motion-template": Ot?.templateId ?? "",
                          "data-motion-window-mode": Ot?.mode ?? "",
                          hidden: !Ue,
                          "aria-hidden": "true"
                        }
                      ),
                      Ue && ft && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill",
                          "data-testid": "preview-live-transition-badge",
                          children: n === "zh-CN" ? `转场 · ${ft.displayNameZh} ${Math.round(ft.progress * 100)}%` : `Transition · ${ft.displayNameEn} ${Math.round(ft.progress * 100)}%`
                        }
                      ),
                      Ue && !ft && nn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-math-explainer-badge",
                          children: n === "zh-CN" ? `公式动效 · ${nn.titleZh}` : `Math Motion · ${nn.titleEn}`
                        }
                      ),
                      Ue && !ft && !nn && Nn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-3d-badge",
                          children: n === "zh-CN" ? `3D · ${Nn.titleZh}` : `3D · ${Nn.titleEn}`
                        }
                      ),
                      Ue && !ft && !nn && !Nn && Bt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-programmatic-badge",
                          children: n === "zh-CN" ? `编程动效 · ${Bt.titleZh}` : `Motion Canvas · ${Bt.titleEn}`
                        }
                      ),
                      Ue && !ft && !nn && !Nn && !Bt && Ot && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-motion-badge",
                          children: n === "zh-CN" ? `动效 · ${Ot.nameZh}` : `Motion · ${Ot.nameEn}`
                        }
                      ),
                      (Ue || es) && Un.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-subtitle-overlay",
                          "data-testid": "preview-subtitle-overlay",
                          "aria-live": "polite",
                          children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Jt > 2 ? {
                            WebkitLineClamp: Jt,
                            fontSize: `${10.5 / Jt}cqh`
                          } : void 0, children: Un.map((m, T) => /* @__PURE__ */ t.jsxs(
                            "span",
                            {
                              className: "aio-preview-subtitle-line",
                              style: { whiteSpace: "pre-line", color: m.style && /^#[0-9a-f]{6}$/i.test(m.style.color) ? m.style.color : void 0 },
                              "data-testid": `preview-subtitle-cue-${m.id}`,
                              children: [
                                T > 0 && /* @__PURE__ */ t.jsx("br", {}),
                                m.text
                              ]
                            },
                            m.id
                          )) })
                        }
                      ),
                      /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-preview-top-left-pills",
                          "data-testid": "preview-top-left-pills",
                          children: [
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `aio-layer-mask-pill ${$a ? "aio-layer-mask-pill-active" : ""}`,
                                "data-testid": "preview-layer-mask-toggle",
                                "aria-pressed": $a,
                                onPointerDown: (m) => m.stopPropagation(),
                                onDoubleClick: (m) => m.stopPropagation(),
                                onClick: (m) => {
                                  m.stopPropagation(), aa((T) => !T);
                                },
                                children: n === "zh-CN" ? "分层/遮罩" : "Layers/Mask"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "aio-layer-mask-pill aio-editing-room-pill",
                                "data-testid": "preview-editing-room-btn",
                                onPointerDown: (m) => m.stopPropagation(),
                                onDoubleClick: (m) => m.stopPropagation(),
                                onClick: (m) => {
                                  m.stopPropagation(), X?.();
                                },
                                children: n === "zh-CN" ? "局部改片" : "Editing Room"
                              }
                            )
                          ]
                        }
                      ),
                      $a && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-layer-mask-overlay",
                          "data-testid": "preview-layer-mask-overlay",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ t.jsx("span", { className: "aio-layer-mask-badge", children: n === "zh-CN" ? `图层/遮罩叠层 · ${(a.assetReferences ?? []).filter((m) => m.metadata?.layerRole || m.metadata?.maskJsonPath).length} 项` : `Layers/Mask · ${(a.assetReferences ?? []).filter((m) => m.metadata?.layerRole || m.metadata?.maskJsonPath).length}` })
                        }
                      ),
                      Cn && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          "data-testid": "preview-virality-overlay",
                          "aria-hidden": "true",
                          style: {
                            position: "absolute",
                            inset: 0,
                            pointerEvents: "none",
                            zIndex: 6
                          },
                          children: [
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  inset: 0,
                                  background: ce?.attentionHeatmap?.peakHotspots?.length ? `radial-gradient(circle at ${Math.round(ce.attentionHeatmap.peakHotspots[0].xNorm * 100)}% ${Math.round(ce.attentionHeatmap.peakHotspots[0].yNorm * 100)}%, rgba(239, 68, 68, 0.30), rgba(245, 158, 11, 0.18) 32%, rgba(56, 189, 248, 0.10) 64%, transparent 86%)` : "radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.24), rgba(56, 189, 248, 0.12) 45%, transparent 78%)"
                                }
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  top: 0,
                                  left: 0,
                                  right: 0,
                                  height: "11%",
                                  borderBottom: "1.5px dashed rgba(251, 191, 36, 0.72)",
                                  background: "rgba(251, 191, 36, 0.06)"
                                }
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  left: "82%",
                                  right: 0,
                                  top: "42%",
                                  bottom: "12%",
                                  border: "1.5px dashed rgba(248, 113, 113, 0.85)",
                                  background: "rgba(239, 68, 68, 0.14)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: 10,
                                  fontWeight: 700,
                                  color: "#fecaca"
                                },
                                children: n === "zh-CN" ? "交互禁区" : "UI Rail"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  left: 0,
                                  right: 0,
                                  bottom: 0,
                                  height: "20%",
                                  borderTop: "1.5px dashed rgba(248, 113, 113, 0.85)",
                                  background: "rgba(239, 68, 68, 0.12)",
                                  display: "flex",
                                  alignItems: "flex-end",
                                  justifyContent: "flex-end",
                                  padding: "4px 8px",
                                  fontSize: 10,
                                  fontWeight: 700,
                                  color: "#fecaca"
                                },
                                children: ce?.dualBrainGate ? `${ce.dualBrainGate.releaseVerdict} · Hook ${ce.hookScore ?? 0}` : n === "zh-CN" ? "底部文案/安全区" : "Safe-Zone Bottom"
                              }
                            )
                          ]
                        }
                      ),
                      Ue && G && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-split-compare-overlay",
                          "data-testid": "split-compare-overlay",
                          children: [
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-split-after-clip",
                                style: { clipPath: `inset(0 0 0 ${un}%)` },
                                children: /* @__PURE__ */ t.jsx(
                                  "canvas",
                                  {
                                    ref: $t,
                                    width: Lr,
                                    height: Hr,
                                    className: "aio-preview-canvas aio-preview-canvas-after",
                                    "data-testid": "split-compare-after-canvas",
                                    hidden: !Xe
                                  }
                                )
                              }
                            ),
                            /* @__PURE__ */ t.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: n === "zh-CN" ? "修改前" : "Before" }),
                            /* @__PURE__ */ t.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: n === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-split-divider",
                                "data-testid": "split-compare-divider",
                                role: "separator",
                                "aria-orientation": "vertical",
                                "aria-label": n === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                                "aria-valuemin": 0,
                                "aria-valuemax": 100,
                                "aria-valuenow": un,
                                tabIndex: 0,
                                style: { left: `${un}%` },
                                onMouseDown: (m) => m.stopPropagation(),
                                onDoubleClick: (m) => m.stopPropagation(),
                                onPointerDown: On,
                                onPointerMove: gs,
                                onPointerUp: Ra,
                                onPointerCancel: Ra,
                                onKeyDown: (m) => {
                                  m.key === "ArrowLeft" ? (m.preventDefault(), _(Math.max(0, un - 5))) : m.key === "ArrowRight" && (m.preventDefault(), _(Math.min(100, un + 5)));
                                },
                                children: /* @__PURE__ */ t.jsx("span", { className: "aio-split-handle", "aria-hidden": "true", children: "↔" })
                              }
                            )
                          ]
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          Ue && G && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: un,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (m) => _(Number(m.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              un,
              "%）"
            ] })
          ] })
        ] }),
        tn && !Dt && /* @__PURE__ */ t.jsx(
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
            children: /* @__PURE__ */ t.jsxs("span", { children: [
              "正在重新加载素材…（第 ",
              Math.max(1, We.attempt),
              "/",
              Ts,
              " 次）"
            ] })
          }
        ),
        Dt && /* @__PURE__ */ t.jsxs(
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
              /* @__PURE__ */ t.jsx("span", { children: Dt.messageZh }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: At,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !He && (bt.status === "blocked" || bt.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: bt.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: bt.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: bt.message ?? (bt.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: ot,
                  children: bt.status === "blocked" ? "启用音频" : "重试音频"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-bar", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-left", children: [
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-undo-btn",
                disabled: !E,
                title: "撤销 (Cmd+Z)",
                onClick: w,
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !A,
                title: "重做 (Cmd+Shift+Z)",
                onClick: J,
                children: n === "zh-CN" ? "重做" : "Redo"
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-center", children: [
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "preview-play-btn",
                onClick: $,
                children: I ? n === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : n === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${He ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": He,
                "aria-label": He ? n === "zh-CN" ? "取消静音" : "Unmute" : n === "zh-CN" ? "静音预览" : "Mute",
                title: He ? n === "zh-CN" ? "取消静音" : "Unmute preview" : n === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => Xn((m) => !m),
                children: He ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              Id,
              {
                subscribePlayhead: S,
                getPlayhead: C,
                fallbackPlayhead: ze
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((m) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${me === m ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${m}`,
              onClick: () => Ne(m),
              children: m
            },
            m
          )) })
        ] })
      ]
    }
  );
}), _d = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Xd({ project: e, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: c, openSettings: p, focusPrompt: g }) {
  const [h, f] = d.useState(!1), [v, b] = d.useState([]), [N, S] = d.useState(""), C = d.useRef(null);
  d.useEffect(() => {
    g && C.current?.focus();
  }, [g]);
  const [I, E] = d.useState(5), [A, q] = d.useState("480p"), [G, k] = d.useState("16:9"), [B, U] = d.useState(!1), [P, ee] = d.useState({}), [M, x] = d.useState(), [$, w] = d.useState(!1), [J, R] = d.useState(), K = e.modelPoolConfig ?? cc, _ = d.useMemo(() => lc(K.customFalEndpoints).filter((L) => L.modality === "video" && K.enabledModelIds.includes(L.modelId)), [K]), X = n?.id ?? "new-shot", ce = d.useMemo(() => {
    const L = v.filter((Ne) => _.some((Be) => Be.modelId === Ne)), me = (Ne) => P[Ne]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: X,
      prompt: N.trim(),
      endpointIds: (L.length ? L : _.slice(0, 1).map((Ne) => Ne.modelId)).slice(0, h ? 3 : 1),
      dispatchMode: h ? "multi_model" : "single",
      durationSec: I,
      resolution: A,
      aspectRatio: G,
      audio: B,
      startImageUrl: P.startImageUrl?.trim() || void 0,
      endImageUrl: P.endImageUrl?.trim() || void 0,
      videoUrl: P.videoUrl?.trim() || void 0,
      referenceImageUrls: me("referenceImageUrls"),
      referenceVideoUrls: me("referenceVideoUrls"),
      referenceAudioUrls: me("referenceAudioUrls")
    };
  }, [N, _, v, h, X, e.id, I, A, G, B, P]);
  d.useEffect(() => {
    if (!s || !a || !i || !ce.prompt || !ce.endpointIds.length || !ce.durationSec || ce.durationSec < 2 || ce.durationSec > 45) return;
    let L = !0;
    const me = setTimeout(() => {
      i(ce).then((Ne) => {
        L && x({ request: ce, quote: Ne });
      }).catch(() => {
        L && x({ request: ce, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      L = !1, clearTimeout(me);
    };
  }, [s, a, i, ce, e.costLedger, e.budgetGuard]);
  const oe = M?.request === ce ? M.quote : void 0, ie = oe?.ok ? oe.reservedCostUsd : oe?.estimatedCostUsd, de = e.tracks.filter((L) => L.kind === "take-candidates").flatMap((L) => L.clips.flatMap((me) => me.takes.filter((Ne) => Ne.mediaRef.metadata?.gatewayProviderId === "fal").map((Ne) => ({ carrier: me, take: Ne })))), pe = async () => {
    if (!($ || !oe?.ok)) {
      w(!0), R(void 0);
      try {
        R(await r({ ...ce, confirmedMaxCostUsd: oe.reservedCostUsd }));
      } catch {
        R({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        w(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: C, value: N, maxLength: 4e3, disabled: $, onChange: (L) => S(L.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: $, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: h, onChange: (L) => f(L.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: h,
            value: h ? [...ce.endpointIds] : ce.endpointIds[0] ?? "",
            onChange: (L) => b(Array.from(L.target.selectedOptions, (me) => me.value).slice(0, 3)),
            children: [
              !_.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              _.map((L) => /* @__PURE__ */ t.jsx("option", { value: L.modelId, children: L.displayName }, L.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (L) => E(Number(L.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: A, onChange: (L) => q(or.parse(L.target.value)), children: or.options.map((L) => /* @__PURE__ */ t.jsx("option", { children: L }, L)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: G, onChange: (L) => k(cr.parse(L.target.value)), children: cr.options.map((L) => /* @__PURE__ */ t.jsx("option", { children: L }, L)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: B, onChange: (L) => U(L.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        _d.map(([L, me]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          me,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: P[L] ?? "",
              placeholder: L.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (Ne) => ee({ ...P, [L]: Ne.target.value })
            }
          )
        ] }, L))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        ie !== void 0 && `预占 $${ie.toFixed(2)} · `,
        oe?.ok ? "预算充足" : oe?.messageZh ?? "填写生成参数后显示预算与费用。",
        oe?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void pe(), disabled: !oe?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    ($ || J) && /* @__PURE__ */ t.jsx("p", { role: "status", children: $ ? "正在生成并下载候选镜头…" : J?.messageZh }),
    J?.lanes?.filter((L) => !L.ok).map((L) => /* @__PURE__ */ t.jsxs("small", { children: [
      L.endpointId,
      "：",
      L.errorMessage ?? "生成失败"
    ] }, L.endpointId)),
    de.map(({ carrier: L, take: me }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: me.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(L.id, me.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => o(me.id), children: "采用到主轨 V1" })
    ] }, me.id))
  ] });
}
export {
  Zd as A,
  Hd as B,
  Xd as F,
  jl as G,
  Vd as M,
  ql as N,
  Gd as P,
  Od as S,
  Ql as V,
  Bd as a,
  Gs as b,
  Rl as c,
  Ld as d,
  Rc as e,
  _l as f,
  $s as g,
  Pd as h,
  hr as i,
  ei as j,
  Ud as k,
  Me as l,
  zd as m,
  uo as n,
  qd as o,
  Dd as p,
  Wd as q,
  mr as r,
  Kd as s,
  Ac as t,
  Fd as u,
  ki as v,
  Yl as w,
  qr as x,
  Gr as y
};
