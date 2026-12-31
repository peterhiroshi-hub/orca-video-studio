/* Bundled offline from IcestoneTech/video-studio-core@0a64904dfa73364a971db843c2ca88d8b9468b50 (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { U as ps, y as ge, x as hi, X as Ks, Y as to, o as Wo, u as Zo, createRationalTime as In, z as no, v as Rs, getProjectTimelines as pi, getActiveTimelineId as fi, isTrackHidden as da, Z as wa, _ as Vo, $ as Ko, createTimeRange as er, a0 as $s, a1 as tr, a2 as nr, a3 as qo, AESTHETIC_DIMENSION_KEYS as Go, AESTHETIC_DIMENSION_SPECS as Xo, a4 as Jo, a5 as ar, a6 as Yo, BROADCAST_MENTION_ALIASES as Qo, a7 as ec, a8 as tc, a9 as nc, isBuiltinDirectorSkillId as sr, aa as ac, trackParticipates as la, ab as sc, ac as ic, B as ir, getMathExplainerTemplate as rr, e as rc, d as oc, ad as cc, ae as lc, H as or, i as cr } from "./core-schema.js";
import { A as dc, s as uc, C as mc, a as hc, b as pc, c as fc, M as bc } from "./workbench-modals.js";
import { c as gc, a as vc, e as ao, N as xc, r as qs, C as yc, b as Gs, W as kc, p as Nc, d as Cc, f as js, g as Sc, h as Ic, i as wc, j as lr, k as Mc, l as jc, m as Tc, n as _c } from "./ovs-engines.js";
const Rc = gc();
function Es(e) {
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
function bi(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = vc(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(n, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const c = n * 0.075, f = n - 2 * c, g = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(c, 0, f, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${g * 0.036}px monospace`, r.fillText(`STORYBOARD · ${ps(e.timelineStart)} · ${ge(e.sourceRange.duration).toFixed(2)}s`, c, s * 0.14, f), r.fillStyle = "#f1ede7", r.font = `600 ${g * 0.08}px system-ui`;
  const h = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const v = h.length - 1, b = h[v] + p;
    if (r.measureText(b).width <= f) h[v] = b;
    else if (v === 0 && h[v] && r.measureText(p).width <= f) h.push(p.trimStart());
    else {
      let N = h[v].trimEnd();
      for (; N.includes(" ") && r.measureText(N + "…").width > f; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const S = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), (C) => C.segment);
      for (; S.length && r.measureText(S.join("") + "…").width > f; ) S.pop();
      h[v] = S.join("") + "…";
      break;
    }
  }
  return h.forEach((p, v) => r.fillText(p, c, s * (0.25 + v * 0.092), f)), r.fillStyle = "#c3bbb1", r.font = `${g * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", c, s * (0.26 + h.length * 0.092), f), r.restore(), { width: n, height: s, data: r.getImageData(0, 0, n, s).data };
}
function mr(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = so(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : bi(e.activeClip, n, s);
  if (r) {
    const f = { graph: e.graph, sourceFrame: r, luts: Es(e.luts) };
    return e.renderer?.renderFrame(f) ?? qs(f, e.capability);
  }
  if (!i)
    return {
      frame: Gs(n, s, [10, 14, 24, 255]),
      plan: ao(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? yc,
      renderTimeMs: 0
    };
  const { source: o } = i, c = Es(e.luts);
  if (a) {
    const f = i.from && !a.fadeFromBlack ? i.from : Gs(n, s, [10, 14, 24, 255]), g = i.to && !a.fadeToBlack ? i.to : Gs(n, s, [10, 14, 24, 255]), h = e.graph.nodes.find((v) => v.kind === "output"), p = h ? e.graph.edges.find((v) => v.toNodeId === h.id) : void 0;
    if (h && p) {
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
          ...e.graph.edges.filter((b) => b.id !== p.id),
          {
            id: "__tr_e_primary",
            fromNodeId: p.fromNodeId,
            fromPort: p.fromPort,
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
            toPort: p.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: v,
        sourceFrame: f,
        secondarySources: { secondary: g },
        luts: c
      }) : qs(
        {
          graph: v,
          sourceFrame: f,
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
  }) : qs(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: c
    },
    e.capability
  );
}
function io(e) {
  return hi(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Fd(e, n) {
  const [s, a] = d.useState();
  d.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let g = !0;
    const h = hi(e.tracks).all, p = /* @__PURE__ */ new Set();
    return Promise.all(h.map(async (v) => {
      if (v.mediaRef.kind === "missing") p.add(v.id);
      else try {
        await n(v.mediaRef.uri);
      } catch {
        p.add(v.id);
      }
    })).then(() => {
      g && a({ project: e, ids: p });
    }), () => {
      g = !1;
    };
  }, [e, n]);
  const { video: i, audio: r, all: o } = hi(e.tracks), c = to(e.tracks, e.settings.fps).length > 0, f = n && s?.project === e ? o.filter((g) => s.ids.has(g.id)) : io(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !i.length && !r.length && !c,
    missing: f,
    draftLabel: f.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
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
let Mi = null;
function ji(e, n = {}) {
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
    (p) => p.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (p, v) => p + v.clips.length,
    0
  ), c = e.tracks.reduce((p, v) => p + v.clips.length, 0);
  if (n === "otio") {
    const p = hr(e, "otio", s);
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
          manifest: p,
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
        { label: "Schema", value: `OTIO ${p.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = hr(e, "fcpxml", s);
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
          manifest: p,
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
  const f = ji(e, s.localRender), g = s.alphaMode ?? "none", h = s.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: f.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: h,
        alphaMode: g,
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
      { label: "Alpha", value: g }
    ]
  };
}
function Xs(e, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Mi;
  if (!a)
    return $c(e, n, s);
  const i = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const p = a.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), v = a.validateOtioDocument(p.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: p.json,
      validationValid: v.valid,
      validationIssues: v.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Tracks", value: String(v.summary.trackCount) },
        { label: "Clips", value: String(v.summary.clipCount) },
        { label: "Gaps", value: String(v.summary.gapCount) },
        { label: "Markers", value: String(v.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = a.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), v = a.validateFcpxmlDocument(
      p.xml,
      e
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: p.xml,
      validationValid: v.valid,
      validationIssues: v.issues.map((b) => `${b.path}: ${b.message}`),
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
  const r = a.createDefaultLocalRenderSpec(
    e,
    s.localRender
  ), o = s.outputDir ?? ".work/renders";
  let c = s.overlayAssets;
  if (!c && s.captureOverlayAssets) {
    const p = s.captureOverlayAssets(e, r, { outputDir: o });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (c = p);
  }
  const f = c !== void 0 && Object.keys(c).length > 0, g = a.planFfmpegRender(e, r, {
    outputDir: o,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...f ? { commercialMotionOverlayMap: c } : {},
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
      return Xs(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Mi, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : ji(e, s.localRender), r = s.outputDir ?? ".work/renders", c = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Xs(e, n, {
      ...s,
      overlayAssets: c
    });
  }
  return Xs(e, n, s);
}
function hr(e, n, s = {}) {
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Ks.parse({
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
    return Ks.parse({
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
  const r = s.provider !== void 0 ? s.provider : Mi, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : ji(e, s.localRender);
  return Ks.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const Pa = 0.25, za = 8, Js = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ec(e, n) {
  const s = Rs(e), a = Rs(n);
  return s.num === a.num && s.den === a.den;
}
function gi(e, n) {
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
function ca(e, n) {
  return gi(e.sourceRange.duration, n).value;
}
function Ac(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const c = o.timelineStart.value + ca(o, s);
      c > i && (i = c);
    }
  return Math.max(a, i);
}
function pr(e, n) {
  if (n === "in")
    return Js.find((a) => a > e + 1e-6) ?? za;
  for (let s = Js.length - 1; s >= 0; s--) {
    const a = Js[s];
    if (a < e - 1e-6)
      return a;
  }
  return Pa;
}
function Dc(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = gi(i.time, n);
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
        const r = gi(i.sourceRange.duration, n);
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
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, c = Math.max(1, Math.round(r * o)), f = [4, 5, 3, 2].find(
    (v) => c >= v && c % v === 0
  ), g = f ?? (c >= 4 ? 4 : Math.max(1, c)), h = [];
  let p = -1;
  for (let v = 0; v <= a; v += c) {
    v !== p && (h.push({
      frame: v,
      pct: Math.min(100, v / i * 100),
      label: ps(In(v, n)),
      isMajor: !0
    }), p = v);
    for (let b = 1; b < g; b += 1) {
      const N = f ? v + c / f * b : v + Math.round(c * b / g);
      N <= p || N >= v + c || N > a || (h.push({
        frame: N,
        pct: Math.min(100, N / i * 100),
        label: "",
        isMajor: !1
      }), p = N);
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
    const o = (s >>> 0) % 1e3 / 1e3, c = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), f = 0.2 + (0.45 * o + 0.3 * c);
    a.push(Number(Math.min(0.95, Math.max(0.18, f)).toFixed(3)));
  }
  return a;
}
const Bc = 550, Pc = 320, Ys = 1800, fr = 8e3, vi = 40, Qs = 864e5, Ts = 9e4, br = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], Ha = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], ei = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Ti(e) {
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
function ti(e, n) {
  if (oo(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : br[Ti(e) % br.length];
}
function ni(e) {
  return oo(e) ? wa[e].colorHex : Ha[Ti(e) % Ha.length];
}
const gr = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function co(e) {
  let n = e.trim().toLowerCase();
  for (; gr.test(n); )
    n = n.replace(gr, "");
  return n;
}
const xi = /\b(clip:[A-Za-z0-9._:-]+|track-hidden:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Lc = {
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
]), yi = [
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
], Wc = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Zc = /(https?:\/\/)[^/@\s]+@/gi, Vc = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, ai = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function Kc(e) {
  ai.lastIndex = 0;
  let n;
  const s = [];
  for (; (n = ai.exec(e)) !== null; ) {
    const r = n.index;
    let o = r + n[0].length;
    if (o < e.length) {
      const c = e[o];
      if (c === '"' || c === "'")
        for (o += 1; o < e.length; ) {
          const f = e[o];
          if (f === "\r" || f === `
`) break;
          if (f === "\\") {
            o += o + 1 < e.length && e[o + 1] !== "\r" && e[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, f === c) break;
        }
      else
        for (; o < e.length; ) {
          const f = e[o];
          if (/[\s,;}\]"']/.test(f)) break;
          o += 1;
        }
    }
    s.push({ start: r, end: o }), ai.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function ki(e) {
  return Kc(
    e.replace(Zc, "$1[redacted]@").replace(Wc, "[redacted]")
  ).replace(Vc, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function lo(e, n, s = 0) {
  for (const a of yi) {
    const i = e[a];
    if (typeof i == "string") {
      const r = ki(i);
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
function Ni(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (lo(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const f of yi) {
      if (i[f] === void 0) continue;
      JSON.stringify({ ...o, [f]: i[f] }).length <= 200 && (o[f] = i[f]);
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
        return Ni(i);
    } catch {
    }
  const s = {}, a = xi.exec(n);
  a && (s.targetAnchor = a[1]);
  for (const i of yi) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(n);
    if (o && o[2]) {
      const c = ki(o[2]);
      c && (s[i] = c);
    }
  }
  return Object.keys(s).length > 0 ? Ni(s) : n.startsWith("{") || n.startsWith("[") ? "" : ki(n).slice(0, 200);
}
function qc(e) {
  if (!e) return null;
  const n = xi.exec(e);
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
  if (r && xi.test(r))
    return r;
  const o = i("cueId");
  if (o) return `clip:${o}`;
  const c = i("clipId");
  if (c) return `clip:${c}`;
  const f = i("trackCode");
  if (f && /^[VAST][1-9]\d*$/i.test(f))
    return `track:${f.toUpperCase()}`;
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
    const o = Ti(r.botId) % Ha.length;
    let c = r.colorHex;
    for (let f = 0; f < Ha.length; f++) {
      const g = Ha[(o + f) % Ha.length];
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
function us(e) {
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
        const f = e[a[c]].relativeOffset;
        if (!f || Math.abs(o.x - f.x) < 0.16 && Math.abs(o.y - f.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, o) => {
      const c = ei[o % ei.length], f = Math.floor(o / ei.length), g = Math.min(0.92, Math.max(0.08, c.x + f * 0.04)), h = Math.min(0.88, Math.max(0.12, c.y));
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
function ms(e, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function Qc(e, n, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return ms(360 + n * 110 + r * 80, 555 + o * 24, s, a);
  if (e.startsWith("track-hidden:"))
    return ms(132, 540 + n * 32, s, a);
  const c = Yc[e] ?? { x: 480 + n * 90, y: 260 };
  return ms(c.x + (r - 0.5) * 90, c.y + (o - 0.5) * 40, s, a);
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
      const c = e.getBoundingClientRect(), f = o.getBoundingClientRect();
      if (f.width > 0 && f.height > 0) {
        const g = n.relativeOffset?.x ?? 0.5, h = n.relativeOffset?.y ?? 0.5;
        let p = f.left - c.left + f.width * g, v = f.top - c.top + f.height * h;
        const b = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (b) {
          const N = b.getBoundingClientRect();
          if (N.width > 0 && N.height > 0) {
            const S = N.left - c.left + 12, C = Math.max(
              S,
              N.right - c.left - 36
            );
            p = Math.max(S, Math.min(C, p));
            const I = N.top - c.top + 8, E = Math.max(
              I,
              N.bottom - c.top - 24
            );
            v = Math.max(I, Math.min(E, v));
          }
        }
        return ms(p, v, a, i);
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
  const a = us(
    e.filter((h) => uo(h, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, c = Math.max(24, r - 320), f = Math.max(24, o - 88), g = [];
  for (let h = 0; h < a.length; h++) {
    const p = a[h];
    let { x: v, y: b } = el(n, p, h, r, o);
    for (let N = 0; N < 6 && g.some(
      (I) => Math.abs(I.point.x - v) < 156 && Math.abs(I.point.y - b) < 42
    ); N++) {
      const C = v + 164;
      C <= c ? v = C : (v = Math.max(12, v - 164), b = Math.min(f, Math.max(12, b + (N % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: p, point: ms(v, b, r, o) });
  }
  return g;
}
function zd(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return us(s);
  if (s.length === 0) return us(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return us(Array.from(i.values()));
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
  const r = pi(e), o = pi(n), c = new Map(r.map((x) => [x.id, x])), f = new Map(o.map((x) => [x.id, x])), g = fi(e), h = fi(n), p = g !== h;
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
    f.has(x.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Bn(x.name, 8)}`
    });
  if (p && !v) {
    const x = f.get(h);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Bn(x?.name ?? h, 8)}`
    });
  }
  const b = p ? c.get(h) : void 0, N = p ? b?.tracks ?? [] : e.tracks, S = e.nodeGraphs, C = new Map(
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
    })) : $ && da(x) !== da($) && s.push({
      targetId: `track-hidden:${x.id}`,
      targetAnchor: `track-hidden:${x.id}`,
      role: x.kind === "audio" ? "audio-beat-bot" : x.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "modify",
      actionBubbleZh: da(x) ? `隐藏轨道 ${w}` : `显示轨道 ${w}`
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
      const _ = Bn(R.name, 10), X = JSON.stringify(R.mediaRef) !== JSON.stringify(K.mediaRef) || R.activeTakeId !== K.activeTakeId || JSON.stringify(R.takes) !== JSON.stringify(K.takes), oe = JSON.stringify(R.transitionIn) !== JSON.stringify(K.transitionIn) || JSON.stringify(R.transitionOut) !== JSON.stringify(K.transitionOut), re = JSON.stringify(R.motion3D) !== JSON.stringify(K.motion3D) || JSON.stringify(R.metadata?.commercialMotion) !== JSON.stringify(K.metadata?.commercialMotion) || JSON.stringify(R.metadata?.programmaticMotion) !== JSON.stringify(K.metadata?.programmaticMotion), se = kr(
        K.metadata,
        R.metadata,
        nl
      ) || JSON.stringify(R.beatMarkers) !== JSON.stringify(K.beatMarkers), de = (Be) => Be ? Be.nodes.filter(
        (xe) => xe.kind !== "color_grade" && xe.kind !== "lut_3d"
      ) : null, fe = R.nodeGraphId !== K.nodeGraphId || JSON.stringify(
        K.nodeGraphId ? de(k.get(K.nodeGraphId)) : null
      ) !== JSON.stringify(
        R.nodeGraphId ? de(B.get(R.nodeGraphId)) : null
      ), H = JSON.stringify(R.postprocessing) !== JSON.stringify(K.postprocessing) || JSON.stringify(R.mathExplainer) !== JSON.stringify(K.mathExplainer) || kr(
        K.metadata,
        R.metadata,
        al
      ) || fe, me = R.name !== K.name, Ne = JSON.stringify(R.timelineStart) !== JSON.stringify(K.timelineStart) || JSON.stringify(R.sourceRange) !== JSON.stringify(K.sourceRange) || R.enabled !== K.enabled || JSON.stringify(R.markers) !== JSON.stringify(K.markers);
      if (X || oe || re || se || H || me || Ne) {
        let Be = x.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `调整 ${_}`;
        X ? (Be = x.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `替换镜头 ${_}`) : oe ? (Be = "edit-export-bot", xe = "添加转场动效") : re ? (Be = "edit-export-bot", xe = "应用动效参数") : se ? (Be = "audio-beat-bot", xe = `调整音频 ${_}`) : H ? (Be = "visual-grade-bot", xe = `调整效果 ${_}`) : me && (Be = "director-bot", xe = `重命名 ${_}`), s.push({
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
  const W = /* @__PURE__ */ new Map();
  for (const x of S)
    for (const $ of x.nodes)
      ($.kind === "color_grade" || $.kind === "lut_3d") && W.set(`${x.id}:${$.id}`, $.params);
  let P = !1, Q = JSON.stringify(e.luts) !== JSON.stringify(n.luts), M = Q ? "应用 LUT 调色" : "更新调色";
  for (const x of n.nodeGraphs)
    for (const $ of x.nodes) {
      if ($.kind !== "color_grade" && $.kind !== "lut_3d") continue;
      const w = W.get(`${x.id}:${$.id}`);
      if (JSON.stringify(w) !== JSON.stringify($.params)) {
        if (P = !0, $.kind === "lut_3d")
          Q = !0, M = "应用 LUT 调色";
        else if ($.kind === "color_grade") {
          const J = Number($.params.temperature ?? 0), R = Number(w?.temperature ?? 0);
          J > R ? M = "应用暖色调" : J < R ? M = "应用冷色调" : Q || (M = "调整调色参数");
        }
      }
    }
  return (P || Q) && s.push({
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
function os(e, n, s, a) {
  const i = a?.find((f) => f.botId === e)?.displayName, r = s?.trim(), c = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return c && c !== e ? c : wa[n].displayNameZh;
}
function Nr(e) {
  const n = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return n ? `✓ 已落轨 ${Bn(n, 12)}` : "✓ 已落轨";
}
function Cr(e, n = vi) {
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
    const i = Ni(
      n.argsPreview ?? n.detail
    ), r = i || n.label, o = vr(n.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const c = this.discoveredBots.find((p) => p.botId === a), f = c ? `${c.role ?? ""} ${c.displayName}` : void 0, g = ti(a, f), h = Date.now();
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
      const p = h.phase === "dwelling", v = h.steps.length, b = [...h.steps];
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
      if (b.length > vi) {
        const S = b.slice(0, h.stepIndex + 1), C = Cr(
          b.slice(h.stepIndex + 1),
          Math.max(1, vi - S.length)
        );
        h.steps = [...S, ...C];
      } else
        h.steps = b;
      p && v < h.steps.length && (h.phase = "stepping", h.dwellStartedAtMs = void 0, h.stepIndex = v, this.activateCurrentStep(h), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Cr([...r]), c = { ...n.enteringTargets }, f = /* @__PURE__ */ new Set();
    for (const h of o) {
      const p = h.maskTargetIds ?? (h.maskTargetId ? [h.maskTargetId] : []);
      for (const v of p)
        f.add(v);
    }
    const g = {
      steps: o,
      enteringTargets: c,
      pendingSet: f,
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
          actorDisplayName: os(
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
          actorDisplayName: c.displayName ?? os(c.botId, o.role, void 0, r)
        };
      const f = r.find(
        (g) => g.origin === "orca_real_bot" && ti(g.botId, `${g.role ?? ""} ${g.displayName}`) === o.role
      );
      return f ? {
        ...o,
        actorBotId: f.botId,
        actorDisplayName: f.displayName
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
      const g = Math.max(120, fr - i);
      return Math.min(Ys, g);
    }
    const r = Math.max(1, a - n.stepIndex), o = Math.max(
      r * 40,
      fr - Ys - i
    ), c = Math.floor(o / r), f = a > 8 ? Pc : Bc;
    return Math.max(40, Math.min(f, c));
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
      const f = a.get(o);
      if (f && f.state !== "working") continue;
      const g = c.turnTrace?.state;
      if (g !== "working" && g !== "thinking") continue;
      const h = c.turnTrace?.activitySteps ?? [], p = c.turnTrace?.toolCalls ?? [], v = [...h].reverse().find((B) => B.kind === "tool" && B.state === "running"), b = [...p].reverse().find((B) => B.status === "running");
      if (!v && !b) continue;
      const N = v?.toolName ?? b?.toolName, S = v?.detail ?? b?.argsPreview ?? v?.label ?? b?.outputSummary, C = vr(N, S);
      if (!C) continue;
      const I = zc(c);
      if (I === void 0) continue;
      const E = Math.min(I, n);
      if (!f && n - E > Ts) continue;
      const A = i.get(o), q = A ? `${A.role ?? ""} ${A.displayName}` : void 0, G = ti(o, q), k = f?.state === "working";
      r.set(o, {
        botId: o,
        role: G,
        displayNameZh: os(
          o,
          G,
          c.senderName,
          this.discoveredBots
        ),
        colorHex: ni(o),
        status: "working",
        targetAnchor: C,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: xr(
          v?.label ?? S,
          G,
          N
        ),
        updatedAtIso: k ? new Date(n).toISOString() : new Date(E).toISOString(),
        ttlMs: k ? Qs : Ts
      });
    }
    for (const [o, c] of this.liveToolEvents.entries()) {
      const f = a.get(o);
      f && f.state !== "working" || n - c.timestampMs > Ts || r.set(o, {
        botId: o,
        role: c.role,
        displayNameZh: os(
          o,
          c.role,
          c.displayName,
          this.discoveredBots
        ),
        colorHex: ni(o),
        status: "working",
        targetAnchor: c.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: c.actionBubbleZh,
        updatedAtIso: new Date(Math.min(c.timestampMs, n)).toISOString(),
        ttlMs: f?.state === "working" ? Qs : Ts
      });
    }
    return Array.from(r.values());
  }
  buildChoreographyCursors(n) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = s.phase === "dwelling", r = new Date(
      i ? s.dwellStartedAtMs ?? n : n
    ).toISOString(), o = s.actor?.botId, c = s.actor?.bots ?? this.discoveredBots, f = s.steps[0].role, g = /* @__PURE__ */ new Map();
    for (let v = 0; v <= s.stepIndex; v++) {
      const b = s.steps[v], N = !!o && o !== "bot" && (b.role === f || s.steps.length === 1), S = b.actorBotId ?? (N ? o : b.role);
      g.set(S, b);
    }
    const h = a.actorBotId ?? (o && o !== "bot" && (a.role === f || s.steps.length === 1) ? o : a.role), p = [];
    for (const [v, b] of g.entries()) {
      const N = os(
        v,
        b.role,
        b.actorDisplayName ?? (v === o ? s.actor?.displayName : void 0),
        c
      ), S = v === h, C = i && S || i ? Nr(b.actionBubbleZh) : b.actionBubbleZh;
      p.push({
        botId: v,
        role: b.role,
        displayNameZh: N,
        colorHex: ni(v),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: S && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: C,
        updatedAtIso: r,
        ttlMs: i ? Ys : Qs
      });
    }
    return p;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const v of a) r.set(v.botId, v);
    for (const v of i) r.set(v.botId, v);
    const o = us(Array.from(r.values())), c = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, f = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], g = this.activeChoreo ? this.activeChoreo.activeTargetId : null, h = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], p = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(c) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(f) || this.cachedActiveTargetId !== g || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(h);
    this.cachedPresence = o, this.cachedEnteringTargets = c, this.cachedPendingTargetIds = f, this.cachedActiveTargetId = g, this.cachedRevealedTargetIds = h, s && p && this.onChange();
  }
}
const mo = "ovs.workbench.layout.v1", ho = 356, Ca = 304, sl = 580, po = 312, Sa = 240, il = 540, fo = 260, si = 168, rl = 52, hs = 8, bo = 42, ol = 360, cl = 260, ll = 300, go = {
  compact: 38,
  standard: 52,
  wide: 74
};
function on(e, n, s) {
  const a = Math.max(n, s), i = Math.round(e);
  return Math.max(n, Math.min(a, i));
}
function vo(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function dl(e, n, s) {
  const a = (n ? hs : 0) + (s ? hs : 0), o = (n ? Ca : 0) + (s ? Sa : bo) + a, c = Math.min(
    ol,
    Math.max(cl, e - o)
  );
  return e < 480 ? Math.min(c, Math.max(180, Math.floor(e * 0.45))) : c;
}
function ii(e, n, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, o = a?.leftHubActive ?? !0, c = a?.rightDrawerOpen ?? !0, f = (o ? hs : 0) + (c ? hs : 0), g = dl(
    i,
    o,
    c
  ), h = Math.max(
    180,
    Math.min(sl, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(il, Math.floor(i * 0.4))
  );
  let v, b, N, S, C, I;
  if (o && c) {
    const W = Math.max(
      0,
      Math.floor(i - f - g)
    ), P = Math.min(Ca, h), Q = Math.min(Sa, p);
    v = on(s.leftHubWidth, P, h), b = on(
      s.rightDrawerWidth,
      Q,
      p
    );
    let M = v + b - W;
    if (M > 0) {
      const w = Math.max(0, b - Q), J = Math.min(M, w);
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
      Math.floor(i - b - f - g)
    ), $ = Math.max(
      0,
      Math.floor(i - v - f - g)
    );
    S = Math.max(v, Math.min(h, x)), N = Math.min(Ca, S), I = Math.max(b, Math.min(p, $)), C = Math.min(Sa, I);
  } else if (o) {
    const W = Math.max(
      0,
      Math.floor(
        i - bo - f - g
      )
    );
    S = Math.max(
      Math.min(Ca, W),
      Math.min(h, W)
    ), N = Math.min(Ca, S), v = on(s.leftHubWidth, N, S), I = p, C = Math.min(Sa, I), b = on(s.rightDrawerWidth, C, I);
  } else if (c) {
    const W = Math.max(
      0,
      Math.floor(i - f - g)
    );
    I = Math.max(
      Math.min(Sa, W),
      Math.min(p, W)
    ), C = Math.min(Sa, I), b = on(s.rightDrawerWidth, C, I), S = h, N = Math.min(Ca, S), v = on(s.leftHubWidth, N, S);
  } else
    S = h, N = Math.min(Ca, S), v = on(s.leftHubWidth, N, S), I = p, C = Math.min(Sa, I), b = on(s.rightDrawerWidth, C, I);
  const E = rl + hs, A = Math.max(
    0,
    Math.floor(r - E - si)
  ), q = Math.min(
    ll,
    A
  ), G = Math.max(
    si,
    Math.floor(r - E - q)
  ), k = Math.min(si, G), B = on(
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
    rightDrawerWidth: po,
    timelineHeight: fo,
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
  ), [o, c] = d.useState(() => Sr()), [f, g] = d.useState("none"), [h, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const J = () => {
      const _ = e.current?.getBoundingClientRect(), X = Sr(), oe = _ && Number.isFinite(_.width) && _.width > 0 ? Math.round(_.width) : X.width, re = _ && Number.isFinite(_.height) && _.height > 0 ? Math.round(_.height) : X.height;
      c(
        (se) => se.width === oe && se.height === re ? se : { width: oe, height: re }
      );
    };
    J(), window.addEventListener("resize", J);
    let R = null;
    return typeof ResizeObserver < "u" && e.current && (R = new ResizeObserver((K) => {
      const _ = K[0];
      if (!_) return;
      const { width: X, height: oe } = _.contentRect;
      if (X > 0 && oe > 0) {
        const re = Math.round(X), se = Math.round(oe);
        c(
          (de) => de.width === re && de.height === se ? de : { width: re, height: se }
        );
      }
    }), R.observe(e.current)), () => {
      window.removeEventListener("resize", J), R?.disconnect();
    };
  }, [e]);
  const v = d.useMemo(
    () => ii(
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
        const K = ii(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), _ = on(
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
        const K = ii(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), _ = on(
          J,
          K.bounds.rightMin,
          K.bounds.rightMax
        ), X = s && a && R.leftHubWidth > K.leftHubWidth ? K.leftHubWidth : R.leftHubWidth;
        return R.rightDrawerWidth === _ && R.leftHubWidth === X ? R : { ...R, leftHubWidth: X, rightDrawerWidth: _ };
      });
    },
    [o.width, o.height, s, a, A]
  ), B = d.useCallback(() => {
    k(po);
  }, [k]), W = d.useCallback(
    (J) => {
      if (!Number.isFinite(J)) return;
      const R = on(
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
    const J = on(
      fo,
      b.timelineMin,
      b.timelineMax
    );
    A((R) => ({ ...R, timelineHeight: J }));
  }, [b.timelineMin, b.timelineMax, A]), Q = d.useCallback(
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
    expandedZone: f,
    isResizing: h,
    layoutStyle: w,
    setLeftHubWidth: q,
    resetLeftHubWidth: G,
    setRightDrawerWidth: k,
    resetRightDrawerWidth: B,
    setTimelineHeight: W,
    resetTimelineHeight: P,
    setTrackDensity: Q,
    toggleExpandPreview: M,
    toggleExpandTimeline: x,
    restoreExpandedZone: $,
    setIsResizing: p
  };
}
const Ir = 8, wr = 10, As = "data-ovs-preview-media-host";
function hl() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${As}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(As, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function Ia(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = hl();
  i && e.parentElement !== i && i.appendChild(e);
}
function pl(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(As) === "true" && n.childElementCount === 0 && n.remove());
}
function Ci(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function oa(e) {
  Ci(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  pl(e);
}
function Mr(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class fl {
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), oa(i.element), !0) : !1;
  }
  acquire(n, s, a, i) {
    const r = this.entries.find((p) => p.ownerId === n);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((p) => p.id !== r.id), oa(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, Ia(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(n);
    const o = this.entries.filter((p) => p.ownerId === null && p.kind === a && p.url === s).sort((p, v) => v.lastUsedSeq - p.lastUsedSeq);
    for (const p of o)
      p.element.error !== null && (this.entries = this.entries.filter((v) => v.id !== p.id), oa(p.element));
    const c = this.entries.filter((p) => p.ownerId === null && p.kind === a && p.url === s).sort((p, v) => v.lastUsedSeq - p.lastUsedSeq)[0];
    if (c)
      return this.poolHits += 1, c.ownerId = n, c.lastUsedSeq = ++this.seqCounter, Ci(c.element), c.element.playbackRate = 1, Ia(c.element, a, i?.clipId, i?.role), { entry: c, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const f = a === "video" ? Ir : wr;
    for (; this.countKind(a) >= f && this.evictOne(a, !0); )
      ;
    const g = document.createElement(a);
    g.crossOrigin = "anonymous", g.preload = "auto", g.playbackRate = 1, a === "video" && (g.playsInline = !0), Ia(g, a, i?.clipId, i?.role);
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
      Ci(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, Ia(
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
        this.entries = this.entries.filter((h) => h.id !== r.id), oa(r.element);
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
    c.crossOrigin = "anonymous", c.preload = "auto", c.muted = !0, c.playbackRate = 1, a === "video" && (c.playsInline = !0), Ia(c, a, void 0, "lookahead");
    const f = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: c,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([n]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(f);
    const g = () => {
      if (f.ownerId === null && c.readyState >= 1) {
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
      a.ownerId === null && Ia(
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
      i.url === n ? (oa(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(n) {
    const s = this.entries.findIndex((i) => i.ownerId === n);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (oa(a.element), !0) : !1;
  }
  pruneUnusedUrls(n) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !n.has(a.url) ? oa(a.element) : s.push(a);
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
      oa(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${As}="true"]`).forEach((n) => n.remove());
  }
}
const we = new fl();
function _i(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const ua = /^ovs-media:\/\/local\/[a-f0-9]+$/, xo = [400, 1200, 2500], bl = xo.length;
function gl(e) {
  if (typeof e == "string")
    return ua.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const n = e, s = typeof n.playbackUrl == "string" && ua.test(n.playbackUrl) ? n.playbackUrl : null, a = typeof n.cause == "string" ? n.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function Ri(e, n, s, a) {
  const i = d.useRef(/* @__PURE__ */ new Map()), r = d.useRef(!0), o = d.useRef(a), [c, f] = d.useState({}), g = d.useRef({ invalidateFn: e, resolveFn: n });
  g.current = { invalidateFn: e, resolveFn: n };
  const h = d.useCallback(() => {
    for (const C of i.current.values())
      C.timer !== null && (clearTimeout(C.timer), C.timer = null), C.gen += 1, C.inFlight = !1;
    i.current.clear();
  }, []);
  d.useEffect(() => (r.current = !0, () => {
    r.current = !1, h();
  }), [h]), d.useEffect(() => {
    o.current !== a && (o.current = a, h(), f({}), s({}));
  }, [a, h, s]);
  const p = d.useCallback(
    (C) => {
      const I = /* @__PURE__ */ new Set();
      for (const E of C) {
        if (!E.uri) continue;
        const A = `${E.clipId}\0${E.uri}`;
        I.add(A);
        let q = i.current.get(A);
        q || (q = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(A, q)), E.url && ua.test(E.url) && (q.lastNonEmptyUrl !== void 0 && q.lastNonEmptyUrl !== E.url ? q.autoRetryResolvedUrl === E.url ? (q.autoRetryResolvedUrl = void 0, q.lastNonEmptyUrl = E.url) : (q.timer !== null && (clearTimeout(q.timer), q.timer = null), q.gen += 1, q.attempt = 0, q.inFlight = !1, q.exhausted = !1, q.autoRetryResolvedUrl = void 0, q.lastNonEmptyUrl = E.url) : q.lastNonEmptyUrl === void 0 && (q.lastNonEmptyUrl = E.url));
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
      const { invalidateFn: B, resolveFn: W } = g.current;
      if (!B && !W) {
        k.exhausted = !0, q?.();
        return;
      }
      const P = xo[k.attempt];
      k.attempt += 1;
      const Q = k.gen;
      k.timer = setTimeout(() => {
        if (k.timer = null, !r.current || k.gen !== Q) return;
        const { invalidateFn: M, resolveFn: x } = g.current, $ = M ? M(I, { forceRefresh: !0 }) : x ? x(I) : null;
        if (!$) {
          k.exhausted = !0, q?.();
          return;
        }
        k.inFlight = !0, $.then(
          (w) => {
            if (!r.current || k.gen !== Q) return;
            k.inFlight = !1;
            const J = gl(w);
            if (J.playbackUrl) {
              k.autoRetryResolvedUrl = J.playbackUrl, (!A || !M) && s(
                (R) => R[E] === J.playbackUrl ? R : { ...R, [E]: J.playbackUrl }
              ), f((R) => ({ ...R, [C]: (R[C] ?? 0) + 1 }));
              return;
            }
            if (J.cause === "unauthorized") {
              k.exhausted = !0, q?.();
              return;
            }
            J.cause !== "transcoding" && S(C, I, E, A, q);
          },
          () => {
            !r.current || k.gen !== Q || (k.inFlight = !1, S(C, I, E, A, q));
          }
        );
      }, P);
    },
    [s]
  );
  return {
    reloadNonces: c,
    syncSpecs: p,
    isRetryingOrExhausted: v,
    markSuccess: b,
    resetForManualRetry: N,
    scheduleRetry: S
  };
}
function $i(e, n) {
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
function Ei(e, n) {
  return e ? ge(e.sourceRange.startTime) + Math.min(Math.max(0, ge(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function Tr(e, n, s, a, i, r, o, c, f, g = !1, h) {
  const p = `decoded_${d.useId()}`, v = _i(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", N = v ? o?.[v] : void 0, [S, C] = d.useState(), I = N ?? (S?.uri === v && S?.projectFilePath === f ? S?.url : void 0), [E, A] = d.useState(), q = d.useRef(null), G = Ei(e, n), k = h?.volume ?? 1, B = h?.onAudioStatus, W = h?.retrySignal ?? 0, P = h?.mediaReloadSignal ?? 0, Q = h?.suppressAutoResolve === !0, M = h?.zeroCopy === !0, x = d.useRef({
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
  }, d.useEffect(() => (we.retainConsumer(), () => {
    we.releaseConsumer();
  }), []), d.useEffect(() => {
    if (!v || N || !c || Q) return;
    let $ = !0;
    return c(v).then((w) => {
      if ($) {
        if (!w || !ua.test(w)) {
          C(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
            uri: v,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        C({ uri: v, url: w, projectFilePath: f });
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
  }, [v, N, c, f, Q, b]), d.useEffect(() => {
    if (!I || !ua.test(I)) {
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
      const se = new Image();
      if (se.crossOrigin = "anonymous", M) {
        let H = !1;
        const me = () => {
          H || se.naturalWidth > 0 && se.naturalHeight > 0 && (H = !0, x.current.liveHandleRef && (x.current.liveHandleRef.current = {
            clipId: x.current.clipId,
            url: I,
            kind: "image",
            element: se,
            ready: !0
          }), x.current.onReadyChange?.(!0), x.current.onFrameAvailable?.());
        };
        return x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "image",
          element: se,
          ready: !1
        }), se.onload = me, se.onerror = () => {
          C(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: v, url: I, kind: "image", cause: "decode_failed" });
        }, x.current.onReadyChange?.(!1), se.src = I, se.complete && se.naturalWidth > 0 && me(), () => {
          se.onload = null, se.onerror = null, se.removeAttribute("src"), x.current.liveHandleRef?.current?.element === se && (x.current.liveHandleRef.current = null);
        };
      }
      const de = document.createElement("canvas");
      de.width = i, de.height = r;
      const fe = de.getContext("2d", { willReadFrequently: !0 });
      return fe ? (se.onload = () => {
        const H = se.naturalWidth, me = se.naturalHeight;
        if (!H || !me) return;
        const Ne = Math.min(i / H, r / me);
        g ? fe.clearRect(0, 0, i, r) : (fe.fillStyle = "#000", fe.fillRect(0, 0, i, r)), fe.drawImage(se, (i - H * Ne) / 2, (r - me * Ne) / 2, H * Ne, me * Ne), x.current.onGetImageDataCall?.(), A({ url: I, frame: fe.getImageData(0, 0, i, r) });
      }, se.onerror = () => {
        C(void 0), x.current.onError?.({ uri: v, url: I, kind: "image", cause: "decode_failed" });
      }, se.src = I, () => {
        se.onload = null, se.onerror = null, se.removeAttribute("src");
      }) : void 0;
    }
    const { entry: $ } = we.acquire(p, I, "video", {
      clipId: x.current.clipId,
      role: g ? "overlay" : "primary"
    }), w = $.element;
    if (q.current = w, M) {
      let se = !1;
      const de = (H = !1) => {
        const me = w.readyState >= 2 && !w.seeking;
        x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "video",
          element: w,
          ready: me
        }), me && !se && (se = !0, x.current.onReadyChange?.(!0)), H && me && x.current.onFrameAvailable?.();
      }, fe = () => {
        de(!0), x.current.playing && w.paused && qt(w, x.current);
      };
      return w.onloadedmetadata = () => {
        qt(w, x.current, !0), de(!1);
      }, w.onloadeddata = fe, w.oncanplay = fe, w.onseeked = () => de(!0), w.onerror = () => {
        se = !1, we.evictByUrl(I), C(void 0), x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: v, url: I, kind: "video", cause: "decode_failed" });
      }, qt(w, x.current, !0), de(!1), se || x.current.onReadyChange?.(!1), () => {
        q.current = null, x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), we.release(p), x.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const J = document.createElement("canvas");
    J.width = i, J.height = r;
    const R = J.getContext("2d", { willReadFrequently: !0 });
    if (!R) {
      we.release(p);
      return;
    }
    const K = (se, de, fe) => {
      if (!de || !fe) return;
      const H = Math.min(i / de, r / fe);
      g ? R.clearRect(0, 0, i, r) : (R.fillStyle = "#000", R.fillRect(0, 0, i, r)), R.drawImage(se, (i - de * H) / 2, (r - fe * H) / 2, de * H, fe * H), x.current.onGetImageDataCall?.(), A({ url: I, frame: R.getImageData(0, 0, i, r) });
    };
    let _;
    const X = () => {
      !w.seeking && w.readyState >= 2 && (K(w, w.videoWidth, w.videoHeight), x.current.onFrameAvailable?.());
    }, oe = () => {
      q.current === w && (X(), _ = w.requestVideoFrameCallback(oe));
    }, re = () => {
      x.current.playing && w.paused && qt(w, x.current);
    };
    return w.onloadedmetadata = () => qt(w, x.current, !0), w.onloadeddata = () => {
      X(), re();
    }, w.oncanplay = () => {
      X(), re();
    }, w.onseeked = X, w.onerror = () => {
      we.evictByUrl(I), C(void 0), x.current.onError?.({ uri: v, url: I, kind: "video", cause: "decode_failed" });
    }, w.requestVideoFrameCallback ? _ = w.requestVideoFrameCallback(oe) : w.ontimeupdate = X, qt(w, x.current, !0), w.readyState >= 2 && X(), () => {
      q.current = null, _ !== void 0 && w.cancelVideoFrameCallback(_), we.release(p), x.current.onAudioStatus?.({ status: "idle" });
    };
  }, [p, I, b, i, r, g, M, P]), d.useEffect(() => {
    q.current && (e?.id && Ia(q.current, "video", e.id, g ? "overlay" : "primary"), M && x.current.liveHandleRef?.current?.element === q.current && (x.current.liveHandleRef.current = {
      ...x.current.liveHandleRef.current,
      clipId: e?.id,
      ready: q.current.readyState >= 2
    }), qt(q.current, x.current));
  }, [I, e?.id, G, s, a, k, W, g, M]), M ? void 0 : E?.url === I ? E?.frame : void 0;
}
function xl(e, n, s, a, i, r = !0, o, c, f, g) {
  const h = d.useId(), [p, v] = d.useState({}), b = Ri(
    f,
    a,
    v,
    g ?? i ?? ""
  ), N = d.useRef([]), S = d.useRef(/* @__PURE__ */ new Map()), C = d.useRef({ playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: f });
  C.current = { playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: f }, d.useEffect(() => (we.retainConsumer(), () => {
    we.releaseConsumer();
  }), []);
  const I = r ? e.map((k) => {
    const B = _i(k.clip) ? k.clip.mediaRef.uri : $i(k.clip, s), W = `${i ?? ""}::${B ?? ""}`, P = B ? s?.[B] ?? p[W] : void 0, Q = Ei(k.clip, k.sourceOffset), M = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: B, cacheKey: W, url: P, sourceTime: Q, reloadNonce: M };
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
      const { uri: W, cacheKey: P } = B;
      a(W).then((Q) => {
        !k || !Q || v((M) => M[P] === Q ? M : { ...M, [P]: Q });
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
      const W = S.current.get(B.clip.id);
      W && k.push({
        clipId: B.clip.id,
        url: W.url,
        kind: W.kind,
        element: W.element,
        ready: W.ready
      });
    }
    N.current = k;
  };
  return d.useEffect(() => {
    const k = S.current, B = /* @__PURE__ */ new Set();
    for (const W of I) {
      if (!W.url || !ua.test(W.url)) continue;
      B.add(W.clip.id);
      const P = k.get(W.clip.id);
      if (P && P.url === W.url && P.reloadNonce === W.reloadNonce) {
        P.sync(W.sourceTime, C.current.playing);
        continue;
      }
      P && (P.cleanup(), k.delete(W.clip.id));
      const { url: Q, clip: M, uri: x, cacheKey: $, reloadNonce: w } = W, J = M.mediaRef.kind === "image", R = `overlay_zc_${h}_${M.id}`;
      if (J) {
        const K = new Image();
        K.crossOrigin = "anonymous";
        const _ = {
          ownerId: R,
          url: Q,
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
        }, k.set(M.id, _), K.src = Q, K.complete && K.naturalWidth > 0 && (b.markSuccess(M.id, x), _.ready = !0, C.current.onAnyReady?.());
      } else {
        const { entry: K } = we.acquire(R, Q, "video", {
          clipId: M.id,
          role: "overlay"
        }), _ = K.element;
        let X = { sourceTime: W.sourceTime, playing: C.current.playing, muted: !0 };
        const oe = {
          ownerId: R,
          url: Q,
          reloadNonce: w,
          kind: "video",
          element: _,
          ready: _.readyState >= 2,
          sync: (de, fe) => {
            X = { sourceTime: de, playing: fe, muted: !0 }, qt(_, X);
          },
          cleanup: () => {
            we.release(R);
          }
        }, re = (de = !1) => {
          const fe = _.readyState >= 2 && !_.seeking, H = oe.ready;
          oe.ready = fe, fe && (b.markSuccess(M.id, x), G(), H || C.current.onAnyReady?.(), de && C.current.onFrameAvailable?.()), X.playing && _.paused && qt(_, X);
        }, se = () => re(!0);
        _.onloadedmetadata = () => {
          qt(_, X, !0), re(!1);
        }, _.onloadeddata = se, _.oncanplay = se, _.onseeked = se, _.onerror = () => {
          oe.ready = !1, we.evictByUrl(Q), b.scheduleRetry(M.id, x, $, !!(x && s?.[x]));
        }, k.set(M.id, oe), qt(_, X, !0);
      }
    }
    for (const [W, P] of k.entries())
      B.has(W) || (P.cleanup(), k.delete(W));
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
function yl(e, n, s, a, i, r, o, c, f, g) {
  const h = d.useId(), [p, v] = d.useState({}), b = Ri(
    f,
    r,
    v,
    g ?? o ?? ""
  ), [N, S] = d.useState({}), C = d.useRef(/* @__PURE__ */ new Map()), I = d.useRef({ playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: f });
  I.current = { playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: f }, d.useEffect(() => (we.retainConsumer(), () => {
    we.releaseConsumer();
  }), []);
  const E = e.map((k) => {
    const B = _i(k.clip) ? k.clip.mediaRef.uri : $i(k.clip, i), W = `${o ?? ""}::${B ?? ""}`, P = B ? i?.[B] ?? p[W] : void 0, Q = Ei(k.clip, k.sourceOffset), M = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: B, cacheKey: W, url: P, sourceTime: Q, reloadNonce: M };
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
      const { uri: W, cacheKey: P } = B;
      r(W).then((Q) => {
        !k || !Q || v((M) => M[P] === Q ? M : { ...M, [P]: Q });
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
    for (const W of E) {
      if (!W.url || !ua.test(W.url)) continue;
      B.add(W.clip.id);
      const P = k.get(W.clip.id);
      if (P && P.url === W.url && P.reloadNonce === W.reloadNonce) {
        P.sync(W.sourceTime, I.current.playing);
        continue;
      }
      P && (P.cleanup(), k.delete(W.clip.id));
      const { url: Q, clip: M, uri: x, cacheKey: $, reloadNonce: w } = W, J = M.mediaRef.kind === "image", R = document.createElement("canvas");
      R.width = s, R.height = a;
      const K = R.getContext("2d", { willReadFrequently: !0 });
      if (!K) continue;
      const _ = (X, oe, re) => {
        if (!oe || !re) return;
        const se = Math.min(s / oe, a / re);
        K.clearRect(0, 0, s, a), K.drawImage(X, (s - oe * se) / 2, (a - re * se) / 2, oe * se, re * se), I.current.onGetImageDataCall?.();
        const de = K.getImageData(0, 0, s, a);
        S((fe) => ({ ...fe, [M.id]: de }));
      };
      if (J) {
        const X = new Image();
        X.crossOrigin = "anonymous", X.onload = () => {
          b.markSuccess(M.id, x), _(X, X.naturalWidth, X.naturalHeight);
        }, X.onerror = () => {
          b.scheduleRetry(M.id, x, $, !!(x && i?.[x]));
        }, X.src = Q, k.set(M.id, {
          url: Q,
          reloadNonce: w,
          sync: () => {
          },
          cleanup: () => {
            X.onload = null, X.onerror = null, X.removeAttribute("src");
          }
        });
      } else {
        const X = `overlay_rgba_${h}_${M.id}`, { entry: oe } = we.acquire(X, Q, "video", {
          clipId: M.id,
          role: "overlay"
        }), re = oe.element;
        let se = { sourceTime: W.sourceTime, playing: I.current.playing, muted: !0 }, de;
        const fe = () => {
          !re.seeking && re.readyState >= 2 && (b.markSuccess(M.id, x), _(re, re.videoWidth, re.videoHeight));
        }, H = () => {
          k.has(M.id) && (fe(), de = re.requestVideoFrameCallback(H));
        };
        re.onloadedmetadata = () => qt(re, se, !0), re.onloadeddata = fe, re.oncanplay = fe, re.onseeked = fe, re.onerror = () => {
          we.evictByUrl(Q), b.scheduleRetry(M.id, x, $, !!(x && i?.[x]));
        }, re.requestVideoFrameCallback ? de = re.requestVideoFrameCallback(H) : re.ontimeupdate = fe, qt(re, se, !0), re.readyState >= 2 && fe(), k.set(M.id, {
          url: Q,
          reloadNonce: w,
          sync: (me, Ne) => {
            se = { sourceTime: me, playing: Ne, muted: !0 }, qt(re, se);
          },
          cleanup: () => {
            de !== void 0 && re.cancelVideoFrameCallback(de), we.release(X);
          }
        });
      }
    }
    for (const [W, P] of k.entries())
      B.has(W) || (P.cleanup(), k.delete(W), S((Q) => {
        if (!(W in Q)) return Q;
        const M = { ...Q };
        return delete M[W], M;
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
  const c = d.useId(), [f, g] = d.useState({}), h = Ri(
    r,
    a,
    g,
    o ?? i ?? ""
  ), [p, v] = d.useState({}), b = d.useRef(/* @__PURE__ */ new Map()), N = d.useRef({ clips: [], playing: n }), S = d.useRef(r);
  S.current = r, d.useEffect(() => (we.retainConsumer(), () => {
    we.releaseConsumer();
  }), []);
  const C = e.map((M) => {
    const x = $i(M.clip, s), $ = `${i ?? ""}::${x ?? ""}`, w = x ? s?.[x] ?? f[$] : void 0, J = h.reloadNonces[M.clip.id] ?? 0;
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
      if (!$.url || !ua.test($.url)) continue;
      x.add($.clipId);
      let w = M.get($.clipId);
      if (w && (w.url !== $.url || w.reloadNonce !== $.reloadNonce) && (we.release(w.ownerId), M.delete($.clipId), w = void 0), !w) {
        const J = `audio_${c}_${$.clipId}`, { entry: R } = we.acquire(J, $.url, "audio", {
          clipId: $.clipId
        }), K = R.element, _ = $.clipId, X = (fe) => {
          const H = N.current.clips.find((me) => me.clipId === _);
          H && ri(
            K,
            H.sourceTimeSec,
            H.elementVolume,
            N.current.playing,
            fe,
            (me) => E(_, me)
          );
        }, oe = $.url, re = $.uri, se = $.cacheKey, de = () => {
          h.markSuccess(_, re), N.current.playing && K.paused ? X(!1) : N.current.playing || E(_, { status: "idle" });
        };
        K.onloadedmetadata = () => X(!0), K.onloadeddata = de, K.oncanplay = de, K.onerror = () => {
          we.evictByUrl(oe), E(_, { status: "error", message: "音频加载失败，请检查素材文件" }), h.scheduleRetry(_, re, se, !!(re && s?.[re]), () => {
            E(_, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, X(!0), w = { url: $.url, reloadNonce: $.reloadNonce, ownerId: J, element: K }, M.set($.clipId, w);
      }
    }
    for (const [$, w] of M.entries())
      x.has($) || (we.release(w.ownerId), M.delete($));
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
      x && ri(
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
      we.release(M.ownerId);
    b.current.clear();
  }, []);
  const k = d.useCallback(() => {
    for (const [M, x] of b.current.entries()) {
      const $ = N.current.clips.find((w) => w.clipId === M);
      $ && (h.resetForManualRetry(M, $.uri), $.uri && x.element.error && (we.evictByUrl(x.url), S.current?.($.uri, { forceRefresh: !0 })), ri(
        x.element,
        $.sourceTimeSec,
        $.elementVolume,
        N.current.playing,
        !1,
        (w) => E(M, w)
      ));
    }
  }, [E, h.resetForManualRetry]), B = Object.values(p), W = B.find((M) => M.status === "error");
  if (W) return { ...W, retryAudioPlayback: k };
  const P = B.find((M) => M.status === "blocked");
  return P ? { ...P, retryAudioPlayback: k } : {
    status: n && B.some((M) => M.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function ri(e, n, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, f = Math.min(Math.max(0, n), c);
    Number.isFinite(f) && (!a || i || !e.seeking) && Math.abs(e.currentTime - f) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = f);
  }
  a && e.paused ? yo(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function qt(e, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, f = Math.min(Math.max(0, n), c);
  Number.isFinite(f) && (!s || o || !e.seeking) && Math.abs(e.currentTime - f) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = f), s && e.paused ? yo(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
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
  title: f,
  onResizeStart: g,
  onResize: h,
  onResizeEnd: p,
  onReset: v
}) {
  const [b, N] = d.useState(!1), S = d.useRef(null), C = d.useRef(null), I = d.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: n,
    onResize: h,
    onResizeEnd: p
  });
  I.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: n,
    onResize: h,
    onResizeEnd: p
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
    const W = n === "vertical" ? G.clientX : G.clientY, P = a, Q = (x) => {
      const $ = x;
      if (C.current !== null && typeof $.pointerId == "number" && $.pointerId !== C.current)
        return;
      const w = I.current, J = w.orientation === "vertical" ? $.clientX : $.clientY;
      if (!Number.isFinite(J)) return;
      const R = J - W, K = w.reverseDelta ? -R : R, _ = Math.max(
        w.min,
        Math.min(Math.max(w.min, w.max), Math.round(P + K))
      );
      w.onResize(_);
    }, M = (x) => {
      x.type !== "blur" && C.current !== null && typeof x.pointerId == "number" && x.pointerId !== C.current || E();
    };
    typeof window < "u" && (window.addEventListener("pointermove", Q), window.addEventListener("pointerup", M), window.addEventListener("pointercancel", M), window.addEventListener("blur", M)), S.current = {
      startPos: W,
      startValue: P,
      pointerId: G.pointerId,
      captureElement: k,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", Q), window.removeEventListener("pointerup", M), window.removeEventListener("pointercancel", M), window.removeEventListener("blur", M));
      }
    }, N(!0), g?.();
  }, q = (G) => {
    let k = 0;
    if (n === "vertical" ? G.key === "ArrowRight" ? k = 1 : G.key === "ArrowLeft" && (k = -1) : G.key === "ArrowDown" ? k = 1 : G.key === "ArrowUp" && (k = -1), k === 0) return;
    G.preventDefault();
    const B = (o ? -k : k) * c, W = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + B))
    );
    h(W);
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
      title: f ?? s,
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
  const s = n?.status ?? "not_connected", a = n?.repoFullName, i = a ? a.split("/")[1] || a : void 0, r = n?.branch || "main", o = n?.pendingChangeSummary?.length ?? 0, c = n?.behindCount ?? 0, f = n?.aheadCount ?? 0, g = !!n?.diverged;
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
        label: o > 0 ? `${i} · ${o} 待同步` : g ? e === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : f > 0 ? e === "zh-CN" ? `${i} · ${f} 待上传` : `${i} · ${f} Ahead` : `${i} · 待同步`,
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
  orcaConnection: f,
  orcaHostProbe: g,
  activeBotCount: h,
  pendingProposalCount: p,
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
  onOpenExportModal: W,
  onToggleLocale: P,
  onToggleSystemPopover: Q
}) {
  const [M, x] = d.useState(!1), [$, w] = d.useState(n), J = () => {
    x(!1);
    const oe = $.trim();
    oe && oe !== n ? E(oe) : w(n);
  }, R = Cl(g, f), K = Sl(
    s,
    g,
    f,
    h,
    p,
    v
  ), _ = Il(s, b), X = p + v;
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
              onChange: (oe) => w(oe.target.value),
              onBlur: J,
              onKeyDown: (oe) => {
                oe.key === "Enter" && J(), oe.key === "Escape" && (w(n), x(!1));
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
              onClick: W,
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
              onClick: Q,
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
              onClick: W,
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
              onClick: Q,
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
  onDeleteTimeline: f,
  onImportProjectAsTimeline: g,
  onMultiAspectReframe: h,
  reframingTimeline: p = !1,
  onScoreTimelineSfx: v,
  scoringTimelineSfx: b = !1
}) {
  const N = pi(s), S = fi(s), [C, I] = d.useState(null), [E, A] = d.useState(""), q = d.useRef(!1), G = (P) => {
    c && (q.current = !1, I(P.id), A(P.name));
  }, k = (P) => {
    if (q.current) return;
    q.current = !0;
    const Q = E.trim();
    I(null), Q && Q !== P.name && c && c(P.id, Q);
  }, B = () => {
    q.current || (q.current = !0, I(null));
  }, W = N.length > 1 && !!f;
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
          const Q = P.id === S, M = C === P.id, x = Rl(P), $ = _l(P.settings.width, P.settings.height);
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": Q,
              tabIndex: 0,
              className: `aio-tl-tab ${Q ? "aio-tl-tab-active" : ""}`,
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
                W && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${P.id}`,
                    title: n === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": n === "zh-CN" ? `删除 ${P.name}` : `Delete ${P.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), f?.(P.id);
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
              disabled: p,
              onClick: h,
              children: p ? n === "zh-CN" ? "重构中…" : "Reframing…" : n === "zh-CN" ? "多画幅" : "Multi-Aspect"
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
  ), [f, g] = d.useState(0), h = a ?? o, p = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
    [e, h, n, f, s]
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
        const S = b.actionBubbleZh.startsWith("✓"), C = !p && !S, I = `${b.botId}:${b.targetAnchor}:${r ?? ""}:${b.actionBubbleZh}`;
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
              transition: p ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
              willChange: p ? "auto" : "transform"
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
const El = 8, cs = 0.05, oi = 212;
function _r(e) {
  let n = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (f) => {
    n && e.onMove(f);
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
      } catch (f) {
        e.onCommitError?.(f);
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
  const s = Math.max(1, ca(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + s;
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
function Ai(e, n, s) {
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
  const c = Ai(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: ps(c)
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
        onChange: (f) => o(In(Number(f.target.value), r))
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
  const o = Ai(n, s, a), c = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return d.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${c}%` },
      title: ps(o)
    }
  );
}), Ul = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Ai(n, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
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
  getPlayhead: f,
  selectedClipId: g,
  botPresence: h,
  botActions: p,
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
  onSelectClip: W,
  onScrubPlayhead: P,
  onSplitAtPlayhead: Q,
  onSplitClipAtFrame: M,
  onMoveClip: x,
  onTrimClip: $,
  onRippleDeleteClip: w,
  onCloseTrackGaps: J,
  onSnapCutsToBeats: R,
  onToggleTrackSolo: K,
  onToggleTrackMute: _,
  onToggleTrackLock: X,
  onToggleTrackHidden: oe,
  onIsolateTrackVisibility: re,
  onShowAllHiddenTracks: se,
  onToggleClipEnabled: de,
  onAddVideoTrack: fe,
  onAddAudioTrack: H,
  onInsertMediaClip: me,
  onUpsertSubtitleCue: Ne,
  onUndo: Be,
  onRedo: xe,
  onBeginTimelineTransaction: Le,
  onEndTimelineTransaction: Gt,
  trackDensity: yt,
  onChangeTrackDensity: wn,
  isExpanded: cn = !1,
  onToggleExpand: Mn,
  onSwitchTimeline: ma,
  onCreateTimeline: qn,
  onDuplicateTimeline: Mt,
  onRenameTimeline: Ma,
  onDeleteTimeline: ha,
  onImportProjectAsTimeline: Gn,
  importingTimelineProject: pn = !1,
  onCutDeadAir: fn,
  cuttingDeadAir: jn = !1,
  onMultiAspectReframe: Et,
  reframingTimeline: Tn = !1,
  onScoreTimelineSfx: ln,
  scoringTimelineSfx: _n = !1
}) {
  const [nt, Xt] = d.useState("select"), [Rn, Xn] = d.useState(!0), [He, Jn] = d.useState(1), [Pn, Yn] = d.useState("standard"), Qn = yt ?? Pn, Va = d.useCallback(
    (u) => {
      wn ? wn(u) : Yn(u);
    },
    [wn]
  ), $n = d.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const D = Math.max(Pa, Math.min(za, u)), F = Math.round(D / cs) * cs, O = Math.max(Pa, Math.min(za, F));
    return Number(O.toFixed(2));
  }, []), [zn, ja] = d.useState(!1), [lt, En] = d.useState(null), [Jt, Ze] = d.useState(
    null
  ), [kt, qe] = d.useState(null), [at, Pe] = d.useState(null), [Lt, ea] = d.useState(null), [Ka, ze] = d.useState(
    () => B ?? Date.now()
  ), Ht = d.useRef(null), Ut = d.useRef(null), Ln = d.useRef(null), bn = d.useCallback(
    () => f ? f() : o,
    [f, o]
  ), pa = d.useRef({ zoom: 1, displayTotalFrames: 1 }), dt = d.useRef(null), ut = d.useRef(null), st = d.useRef(null);
  st.current = kt;
  const mt = d.useRef(null);
  mt.current = at;
  const et = d.useRef(
    Al()
  ), Je = d.useRef(null), Hn = d.useRef(null), At = B ?? Ka;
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
    ea(u), dt.current && clearTimeout(dt.current), dt.current = setTimeout(() => {
      ea(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!k) {
      Hn.current = null;
      return;
    }
    k !== Hn.current && (Hn.current = k, Nt(k));
  }, [k, Nt]);
  const ye = i.settings.fps, dn = Ac(i, 15), $e = He < 1 ? Math.max(dn, Math.round(dn / He)) : dn, Ta = d.useMemo(
    () => r.reduce((u, D) => u + D.clips.length, 0),
    [r]
  ), ht = d.useMemo(
    () => r.filter((u) => da(u)).length,
    [r]
  ), jt = Ta === 0, gn = d.useMemo(
    () => Fl(r, a),
    [r, a]
  ), un = d.useMemo(() => Dc(i), [i]), vn = d.useMemo(
    () => un.filter((u) => u.isDownbeat).map((u) => u.frame),
    [un]
  ), ta = d.useMemo(
    () => Vo(i),
    [i]
  ), xn = d.useMemo(
    () => Fc($e, ye, He),
    [$e, ye, He]
  );
  pa.current = { zoom: He, displayTotalFrames: $e };
  const An = d.useCallback(
    (u, D) => {
      const F = u.getBoundingClientRect(), O = Ht.current?.getBoundingClientRect() ?? null, V = u.scrollLeft, ne = u.clientWidth > 0 ? u.clientWidth : F.width, Y = O && O.width > 0 ? Math.max(0, O.left - F.left + V) : oi, he = O && O.width > 0 ? O.width : u.scrollWidth > Y ? u.scrollWidth - Y : ne > Y ? Math.max(
        1,
        (D > 1 ? ne * D : ne) - Y
      ) : 0, Ee = u.scrollWidth > ne ? u.scrollWidth - ne : D > 1 && ne > 0 ? Math.max(0, Math.round(ne * D) - ne) : 0;
      return {
        scrollRect: F,
        rulerRect: O,
        oldScrollLeft: V,
        viewportWidth: ne,
        gutterWidth: Y,
        trackWidth: he,
        maxScrollLeft: Ee
      };
    },
    []
  ), na = d.useCallback(
    (u) => {
      const D = Ut.current;
      if (!D) return;
      const F = pa.current, O = An(D, F.zoom);
      if (O.trackWidth <= 0) return;
      let V;
      if (typeof u == "number" && Number.isFinite(u))
        V = u;
      else {
        const Ee = Math.min(
          100,
          Math.max(0, bn().value / Math.max(1, F.displayTotalFrames) * 100)
        ), ee = O.scrollRect.left + O.gutterWidth - O.oldScrollLeft + Ee / 100 * O.trackWidth, ke = O.scrollRect.left + O.gutterWidth, It = O.scrollRect.left + O.viewportWidth;
        ee >= ke && ee <= It ? V = ee : V = ke + Math.max(0, It - ke) / 2;
      }
      const ne = V - O.scrollRect.left - O.gutterWidth, he = (O.oldScrollLeft + ne) / O.trackWidth * Math.max(1, F.displayTotalFrames);
      Ln.current = {
        anchorFrame: he,
        anchorViewportOffset: ne,
        gutterWidth: O.gutterWidth
      };
    },
    [An, bn]
  ), Yt = d.useCallback(
    (u, D) => {
      Ln.current || na(D), Jn((F) => {
        const O = typeof u == "function" ? u(F) : u;
        return $n(O);
      });
    },
    [na, $n]
  );
  d.useLayoutEffect(() => {
    const u = Ln.current;
    if (!u) return;
    Ln.current = null;
    const D = Ut.current;
    if (!D) return;
    const F = An(D, He);
    if (F.trackWidth <= 0) return;
    const V = u.anchorFrame / Math.max(1, $e) * F.trackWidth - u.anchorViewportOffset, ne = Math.max(
      0,
      Math.min(F.maxScrollLeft, Math.round(V))
    );
    D.scrollLeft = ne;
  }, [He, $e, An]), d.useEffect(() => {
    const u = Ut.current;
    if (!u) return;
    const D = (F) => {
      if (!(F.ctrlKey || F.metaKey)) return;
      F.preventDefault();
      const O = F.deltaY < 0, V = O ? 1.2 : 1 / 1.2;
      Yt((ne) => {
        let Y = $n(ne * V);
        return O && Y <= ne && ne < za ? Y = $n(ne + cs) : !O && Y >= ne && ne > Pa && (Y = $n(ne - cs)), Y;
      }, F.clientX);
    };
    return u.addEventListener("wheel", D, { passive: !1 }), () => {
      u.removeEventListener("wheel", D);
    };
  }, [$n, Yt]);
  const Un = d.useCallback(
    (u) => {
      const D = u && u > 0 ? u : Ht.current?.getBoundingClientRect().width || 960, F = Math.max(1, $e / Math.max(1, ye));
      return Math.max(10, D / F);
    },
    [$e, ye]
  ), pt = d.useCallback(
    (u) => {
      const D = [];
      for (const F of r)
        for (const O of F.clips) {
          if (u && O.id === u) continue;
          const V = O.timelineStart.value, ne = V + ca(O, ye);
          D.push(V, ne);
        }
      return D;
    },
    [r, ye]
  ), Qt = d.useCallback(
    (u, D) => Ko({
      rawFrame: u,
      snappingEnabled: Rn,
      snapTolerancePx: El,
      zoomPxPerSec: Un(D?.laneWidthPx),
      fps: ye,
      playheadFrame: D?.excludePlayhead ? -1 : bn().value,
      clipEdgeFrames: pt(D?.excludeClipId),
      downbeatFrames: vn
    }),
    [
      Rn,
      Un,
      ye,
      bn,
      pt,
      vn
    ]
  ), it = d.useCallback(
    (u) => u ? r.find((D) => D.clips.some((F) => F.id === u)) ?? null : null,
    [r]
  ), tt = d.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const F = gn.get(u.id)?.shortLabel ?? u.name;
      return Nt(
        a === "zh-CN" ? `「${F}」轨道已锁定，请先解锁后再编辑` : `Track "${F}" is locked. Unlock it before editing.`
      ), !0;
    },
    [gn, Nt, a]
  ), Ct = d.useCallback(() => {
    if (!g) return;
    const u = it(g);
    tt(u) || Q(g);
  }, [g, it, tt, Q]), fa = d.useCallback(() => {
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
          D.preventDefault(), Jn(1);
          return;
        }
        if (D.shiftKey && F === "v") {
          D.preventDefault();
          const O = it(g) ?? r.find((V) => V.kind === "video") ?? r[0];
          O && oe?.(O.id);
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
            D.preventDefault(), Xt("select"), En(null);
            return;
          }
          if (F === "b") {
            D.preventDefault(), Xt("blade");
            return;
          }
          if (F === "n") {
            D.preventDefault(), Xn((O) => !O);
            return;
          }
          (D.key === "Delete" || D.key === "Backspace") && g && w && (D.preventDefault(), fa());
        }
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    Ct,
    fa,
    g,
    w,
    r,
    it,
    tt,
    oe,
    de
  ]);
  const Wn = d.useCallback(
    (u, D) => {
      const F = Math.max(1, D.width), O = Math.min(1, Math.max(0, (u - D.left) / F)), V = Math.min(dn, Math.round(O * $e)), ne = Qt(V, {
        excludePlayhead: !0,
        laneWidthPx: F
      });
      Ze(ne.guideFrame), P(In(ne.frame, ye));
    },
    [dn, $e, Qt, P, ye]
  ), _a = (u) => {
    if (u.button !== 0) return;
    const D = Ht.current;
    if (!D) return;
    u.preventDefault(), Je.current?.dispose(), Je.current = null;
    let F = null;
    const O = () => {
      ut.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(ut.current), ut.current = null), F = null;
    }, V = () => {
      ut.current = null, !(F === null || !Ht.current) && (Wn(F, Ht.current.getBoundingClientRect()), F = null);
    }, ne = _r({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: Le,
      onEndTransaction: () => {
        Je.current = null, Gt?.();
      },
      onMove: (Y) => {
        F = Y.clientX, typeof requestAnimationFrame == "function" ? ut.current === null && (ut.current = requestAnimationFrame(V)) : V();
      },
      onCommit: () => {
        const Y = F;
        O(), Y !== null && Ht.current && Wn(Y, Ht.current.getBoundingClientRect()), Ze(null);
      },
      onAbort: () => {
        O(), Ze(null);
      },
      onCommitError: (Y) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", Y);
      }
    });
    Je.current = ne;
    try {
      const Y = D.getBoundingClientRect();
      Wn(u.clientX, Y);
    } catch (Y) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", Y), ne.dispose();
    }
  }, ft = (u, D, F, O) => {
    if (u.button !== 0 || nt === "blade" && D === "move" || (u.stopPropagation(), tt(F))) return;
    Je.current?.dispose(), Je.current = null;
    const ne = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), Y = Math.max(1, ne?.width ?? 960), he = O.timelineStart.value, Ee = Math.max(1, ca(O, ye)), ee = he + Ee, ke = Math.max(0, O.sourceRange.startTime.value), It = Bl(O, ye);
    let Dt = 0, Wt;
    if (F.kind === "video" || F.kind === "subtitle")
      for (const pe of F.clips) {
        if (pe.id === O.id) continue;
        const le = pe.timelineStart.value, Qe = le + ca(pe, ye);
        Qe <= he && Qe > Dt && (Dt = Qe), le >= ee && (Wt === void 0 || le < Wt) && (Wt = le);
      }
    W(O.id);
    const nn = {
      kind: D,
      clipId: O.id,
      sourceTrackId: F.id,
      sourceTrackKind: F.kind,
      startClientX: u.clientX,
      origStartFrame: he,
      origDurationFrames: Ee,
      origSourceInFrame: ke,
      mediaDurationFrames: It,
      minNeighborStartFrame: Dt,
      maxNeighborEndFrame: Wt,
      laneWidthPx: Y,
      currentStartFrame: he,
      currentDurationFrames: Ee,
      targetTrackId: F.id,
      targetTrackKind: F.kind,
      deltaFrames: 0
    };
    qe(nn), st.current = nn;
    const bt = (pe) => {
      const le = st.current;
      if (!le) return;
      const Qe = pe.clientX - le.startClientX, ue = Math.round(Qe / le.laneWidthPx * $e);
      if (le.kind === "move") {
        const Oe = Math.max(0, le.origStartFrame + ue), Ve = Qt(Oe, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        });
        Ze(Ve.guideFrame);
        let Re = le.targetTrackId, gt = le.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Nn = document.elementsFromPoint(
            pe.clientX,
            pe.clientY
          );
          for (const Fn of Nn) {
            const Ft = Fn.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Ft) {
              const Ot = r.find((Bt) => Bt.id === Ft);
              Ot && (Re = Ot.id, gt = Ot.kind);
              break;
            }
          }
        }
        const Xe = {
          ...le,
          currentStartFrame: Ve.frame,
          targetTrackId: Re,
          targetTrackKind: gt,
          deltaFrames: Ve.frame - le.origStartFrame
        };
        st.current = Xe, qe(Xe);
      } else if (le.kind === "trim-in") {
        const Oe = le.origStartFrame + ue, Ve = Qt(Oe, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), Re = nr({
          edge: "in",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: le.origStartFrame + le.origDurationFrames,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: Ve.frame,
          fps: ye,
          minStartFrame: le.minNeighborStartFrame
        });
        Ze(Ve.snapped ? Re.clampedFrame : null);
        const gt = {
          ...le,
          currentStartFrame: Re.nextStartFrame,
          currentDurationFrames: Re.nextEndFrame - Re.nextStartFrame,
          deltaFrames: Re.nextStartFrame - le.origStartFrame
        };
        st.current = gt, qe(gt);
      } else {
        const Oe = le.origStartFrame + le.origDurationFrames, Ve = Oe + ue, Re = Qt(Ve, {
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
        Ze(Re.snapped ? gt.clampedFrame : null);
        const Xe = {
          ...le,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextEndFrame - Oe
        };
        st.current = Xe, qe(Xe);
      }
    }, ot = _r({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: Le,
      onEndTransaction: () => {
        Je.current = null, Gt?.();
      },
      onMove: bt,
      onAbort: () => {
        st.current = null, qe(null), Ze(null);
      },
      onCommit: () => {
        const pe = st.current;
        if (st.current = null, qe(null), Ze(null), !!pe)
          if (pe.kind === "move") {
            const le = r.find(
              (Qe) => Qe.id === pe.targetTrackId
            );
            le && le.kind !== pe.sourceTrackKind ? Nt(
              a === "zh-CN" ? `「${Rr(pe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${pe.sourceTrackKind} clip onto ${le.kind} track`
            ) : le && le.locked ? tt(le) : x && (pe.currentStartFrame !== pe.origStartFrame || pe.targetTrackId !== pe.sourceTrackId) && x(
              pe.clipId,
              pe.targetTrackId,
              In(pe.currentStartFrame, ye)
            );
          } else pe.kind === "trim-in" && $ ? pe.deltaFrames !== 0 && $(
            pe.clipId,
            "in",
            In(pe.deltaFrames, ye)
          ) : pe.kind === "trim-out" && $ && pe.deltaFrames !== 0 && $(
            pe.clipId,
            "out",
            In(pe.deltaFrames, ye)
          );
      },
      onCommitError: (pe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", pe), Nt(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Je.current = ot;
  }, Z = (u, D) => {
    const F = D.timelineStart.value, O = Math.max(1, ca(D, ye)), V = F + O, Y = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let he;
    if (Y && Y.width > 0) {
      const ke = Math.min(
        1,
        Math.max(0, (u.clientX - Y.left) / Y.width)
      );
      he = Math.round(ke * $e);
    } else
      he = Math.round(F + O / 2);
    const Ee = Qt(he, {
      excludeClipId: D.id,
      laneWidthPx: Y?.width
    }), ee = tr(ye);
    return O >= ee * 2 ? Math.min(V - ee, Math.max(F + ee, Ee.frame)) : Math.min(V - 1, Math.max(F + 1, Ee.frame));
  }, St = (u, D, F) => {
    if (nt === "blade") {
      if (u.stopPropagation(), tt(D)) return;
      const O = F.timelineStart.value, V = Math.max(1, ca(F, ye)), ne = O + V, Y = tr(ye), he = lt && lt.clipId === F.id ? lt.frame : Z(u, F);
      if (V < Y * 2 || he - O < Y || ne - he < Y) {
        Nt(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${Y} 帧` : `Cannot split: both resulting segments must be at least ${Y} frames`
        ), En(null);
        return;
      }
      M ? M(F.id, he) : (P(In(he, ye)), Q(F.id)), En(null);
      return;
    }
    W(F.id);
  }, yn = (u, D, F) => {
    if (!me) return;
    const O = u.kind === "audio" ? "audio" : "video", V = D ? r.find((Y) => Y.id === D) : (() => {
      const Y = r.filter((Ee) => Ee.kind === O);
      return Y.find((Ee) => !Ee.locked) ?? Y[0];
    })();
    if (!V) return;
    if (V.kind !== O) {
      Nt(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Rr(V.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (tt(V)) return;
    me(V.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: F ?? bn().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ye * 4)),
      mode: "insert"
    });
    const ne = gn.get(V.id);
    Nt(
      a === "zh-CN" ? `已将素材插入到 ${ne?.shortLabel ?? V.name}` : `Inserted media onto ${ne?.shortLabel ?? V.name}`
    );
  }, Zn = (u, D) => {
    u.preventDefault();
    const F = u.dataTransfer?.getData("application/x-ovs-media");
    if (F)
      try {
        const O = JSON.parse(F), V = u.currentTarget.getBoundingClientRect(), ne = V.width > 0 ? Math.min(1, Math.max(0, (u.clientX - V.left) / V.width)) : 0, Y = Math.round(ne * $e);
        yn(O, D.id, Y);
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
    const F = Math.max(0, bn().value), O = Math.max(12, Math.round(ye * 2)), V = `cue_custom_${Date.now().toString(36).slice(-5)}`, ne = {
      id: V,
      range: er(
        In(F, ye),
        In(O, ye)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    Ne(u.id, D.id, ne), et.current.open();
    const Y = {
      trackId: u.id,
      clipId: D.id,
      cueId: V,
      text: ne.text,
      startFrame: F,
      endFrame: F + O
    };
    mt.current = Y, Pe(Y);
  }, en = h.filter(
    (u) => uo(u, At)
  ), tn = d.useMemo(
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
    const F = tn.has(u), O = N === u, V = Ye.has(u);
    return F && !O && !V ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : O ? {
      choreoState: "active",
      choreoClass: D ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : V ? {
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
  }, Rt = N ? N.startsWith("clip:") || N.startsWith("track:") || N.startsWith("zone:") ? N : `clip:${N}` : en.find((u) => u.targetAnchor.startsWith("clip:"))?.targetAnchor;
  d.useEffect(() => {
    if (E || C || I || kt !== null)
      return;
    const u = Ut.current;
    if (!u || !Rt || !Rt.startsWith("clip:")) return;
    const D = Rt.replace(/"/g, '\\"'), F = u.querySelector(
      `[data-ovs-target="${D}"]`
    );
    if (!F) return;
    const O = u.getBoundingClientRect(), V = F.getBoundingClientRect();
    if (O.width <= 0 || V.width <= 0) return;
    const ne = O.left + oi + 12, Y = O.right - 12;
    if (V.left >= ne && V.right <= Y)
      return;
    const he = Math.max(
      80,
      O.width - oi
    ), Ee = V.left < ne ? V.left - ne - he * 0.2 : V.right - Y + he * 0.2, ee = Math.max(0, u.scrollLeft + Ee);
    if (typeof u.scrollTo == "function") {
      const ke = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      u.scrollTo({
        left: ee,
        behavior: ke ? "auto" : "smooth"
      });
    } else
      u.scrollLeft = ee;
  }, [
    Rt,
    E,
    C,
    I,
    kt
  ]);
  const kn = p.slice(-3).reverse(), Ce = kn.length > 0 ? kn.map((u) => ({
    id: u.id,
    name: wa[u.role].displayNameZh,
    color: wa[u.role].colorHex,
    text: u.summaryZh
  })) : en.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), Ge = (u) => en.find((D) => D.targetAnchor === u) ?? null, ve = (u) => {
    const D = Oc(u.id, 36), F = D.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${F} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: D.map((O, V) => {
          const ne = Math.max(2, O * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: V * 4 + 0.5,
              y: (14 - ne) / 2,
              width: 2.5,
              height: ne,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            V
          );
        })
      }
    );
  }, be = d.useCallback(() => {
    (tn.size > 0 || N !== null || Ye.size > 0 || Object.keys(v ?? {}).length > 0) && A?.();
  }, [
    tn,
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
      "data-track-density": Qn,
      onPointerDownCapture: be,
      onMouseDownCapture: be,
      style: {
        "--aio-track-row-height": `${go[Qn]}px`
      },
      children: [
        /* @__PURE__ */ t.jsx(
          $l,
          {
            locale: a,
            project: i,
            importingProject: pn,
            onSwitchTimeline: ma,
            onCreateTimeline: qn,
            onDuplicateTimeline: Mt,
            onRenameTimeline: Ma,
            onDeleteTimeline: ha,
            onImportProjectAsTimeline: Gn,
            onMultiAspectReframe: Et,
            reframingTimeline: Tn,
            onScoreTimelineSfx: ln,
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
              Lt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Lt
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
                    Xt("select"), En(null);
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
                  onClick: () => Xt("blade"),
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
                onClick: () => Xn((u) => !u),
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
                onClick: fa,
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
                onClick: () => se?.(),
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
                getPlayhead: f,
                totalFrames: dn,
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
                    className: `aio-density-btn ${Qn === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": Qn === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => Va(u.id),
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
                  disabled: He <= Pa,
                  onClick: () => Yt((u) => pr(u, "out")),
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
                  min: Pa,
                  max: za,
                  step: cs,
                  value: He,
                  onChange: (u) => Yt(Number(u.target.value))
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
                  disabled: He >= za,
                  onClick: () => Yt((u) => pr(u, "in")),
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
                  onClick: () => Jn(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${cn ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": cn,
                title: cn ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Mn?.(),
                children: cn ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        zn && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ta.map((u) => {
            const D = $s(u.label), F = (u.durationFrames / Math.max(1, ye)).toFixed(1);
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
                      onClick: () => yn(u),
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
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Ut, children: /* @__PURE__ */ t.jsxs(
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
                      disabled: !fe,
                      onClick: () => fe?.(),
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
                      disabled: !H,
                      onClick: () => H?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Ht,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": dn,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: _a,
                    children: [
                      xn.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      Jt !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Jt / Math.max(1, $e) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        Hl,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: c,
                          getPlayhead: f,
                          displayTotalFrames: $e,
                          rulerRef: Ht
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const D = gn.get(u.id), F = D?.anchor ?? `track:${u.id}`, O = D?.shortLabel ?? u.name, V = Ge(F), ne = da(u), Y = kt !== null && kt.kind === "move" && kt.targetTrackId === u.id && kt.sourceTrackId !== u.id, he = v?.[u.id], Ee = _t(
                  u.id,
                  he !== void 0
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${ne ? "aio-track-hidden" : ""} ${Y ? "aio-track-drop-target" : ""} ${Ee.choreoClass}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-track-hidden": ne ? "true" : "false",
                    "data-ovs-target": F,
                    "data-choreo-state": Ee.choreoState,
                    "data-ovs-choreo-entering": he !== void 0 ? "true" : void 0,
                    style: V || he !== void 0 || Ee.isMaskedPending ? {
                      ...Ee.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...V ? {
                        boxShadow: `inset 0 0 0 1.5px ${V.colorHex}`,
                        background: `${V.colorHex}12`
                      } : {},
                      ...he !== void 0 ? { "--stagger-index": he } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: O }),
                          ne && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-hidden-badge",
                              "data-testid": `track-hidden-badge-${u.id}`,
                              children: a === "zh-CN" ? "已隐藏" : "Hidden"
                            }
                          ),
                          V && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${F}`,
                              style: { background: V.colorHex },
                              children: V.displayNameZh.split(" ")[0]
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
                              className: `mute-btn aio-eye-btn ${ne ? "aio-hidden-active" : ""}`,
                              "data-testid": `track-hidden-${u.id}`,
                              "data-ovs-target": `track-hidden:${u.id}`,
                              "aria-pressed": ne,
                              "aria-label": a === "zh-CN" ? ne ? "显示轨道" : "隐藏轨道" : ne ? "Enable Track" : "Disable Track",
                              title: a === "zh-CN" ? "隐藏轨道 / 显示轨道 (Shift+V · Option+点击独显)" : "Disable / Enable Track (Shift+V · Alt+Click Isolate)",
                              onClick: (ee) => {
                                ee.altKey && re ? re(u.id) : oe?.(u.id);
                              },
                              children: ne ? /* @__PURE__ */ t.jsx("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M2 2L14 14M6.5 6.6A2.2 2.2 0 0 0 9.4 9.5M4.2 4.4C2.7 5.4 1.7 6.8 1.2 8c1 2.4 3.7 4.2 6.8 4.2 1.2 0 2.3-.3 3.3-.8M8 3.8c3.1 0 5.8 1.8 6.8 4.2-.4.9-1 1.8-1.8 2.5", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }) : /* @__PURE__ */ t.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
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
                          onDragOver: (ee) => ee.preventDefault(),
                          onDrop: (ee) => Zn(ee, u),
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
                            un.filter((ee) => ee.isDownbeat).map((ee) => {
                              const ke = Math.min(
                                100,
                                ee.frame / Math.max(1, $e) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ke}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${ee.id}`
                              );
                            }),
                            Jt !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Jt / Math.max(1, $e) * 100)}%`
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
                                getPlayhead: f,
                                displayTotalFrames: $e
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (ee) => ee.subtitleCues.map((ke) => {
                                const It = ke.range.startTime.value, Dt = Math.max(1, ke.range.duration.value), Wt = It / Math.max(1, $e) * 100, nn = Math.max(
                                  8,
                                  Dt / Math.max(1, $e) * 100
                                ), bt = at !== null && at.cueId === ke.id, ot = v?.[ke.id], pe = `clip:${ke.id}`, le = Ge(pe), Qe = _t(
                                  ke.id,
                                  ot !== void 0
                                );
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${ee.enabled ? "" : "aio-clip-disabled"} ${bt ? "aio-subtitle-editing" : ""} ${Qe.choreoClass}`,
                                    "data-testid": `subtitle-cue-${ke.id}`,
                                    "data-clip-enabled": ee.enabled ? "true" : "false",
                                    "data-ovs-target": pe,
                                    "data-choreo-state": Qe.choreoState,
                                    "data-ovs-choreo-entering": ot !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Wt}%`,
                                      width: `${nn}%`,
                                      ...Qe.isMaskedPending ? {
                                        opacity: 0,
                                        transform: "translateY(-10px) scale(0.94)"
                                      } : !ee.enabled || u.muted ? { opacity: 0.45 } : { opacity: 1 },
                                      ...le ? {
                                        borderColor: le.colorHex,
                                        boxShadow: `0 0 0 1.5px ${le.colorHex}`
                                      } : {},
                                      ...ot !== void 0 ? { "--stagger-index": ot } : {}
                                    },
                                    onClick: () => W(ee.id),
                                    onDoubleClick: (ue) => {
                                      if (ue.stopPropagation(), tt(u)) return;
                                      et.current.open();
                                      const Oe = {
                                        trackId: u.id,
                                        clipId: ee.id,
                                        cueId: ke.id,
                                        text: ke.text,
                                        startFrame: It,
                                        endFrame: It + Dt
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
                                          const Oe = ue.relatedTarget, Ve = !!(Oe && ue.currentTarget.contains(Oe));
                                          et.current.handleBlur(
                                            Ve,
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
                                                Pe((Ve) => {
                                                  const Re = Ve ? { ...Ve, text: Oe } : null;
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
                                                Pe((Ve) => {
                                                  const Re = Ve ? { ...Ve, startFrame: Oe } : null;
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
                                                Pe((Ve) => {
                                                  const Re = Ve ? { ...Ve, endFrame: Oe } : null;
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
                            ) : u.clips.map((ee) => {
                              const ke = kt?.clipId === ee.id, It = ke ? kt.currentStartFrame : ee.timelineStart.value, Dt = ke ? kt.currentDurationFrames : Math.max(1, ca(ee, ye)), Wt = It / Math.max(1, $e) * 100, nn = Math.max(
                                4,
                                Dt / Math.max(1, $e) * 100
                              ), bt = ee.id === g, ot = `clip:${ee.id}`, pe = Ge(ot), le = v?.[ee.id], Qe = _t(
                                ee.id,
                                le !== void 0
                              );
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": bt,
                                  "data-testid": `timeline-clip-${ee.id}`,
                                  "data-clip-start-frame": It,
                                  "data-clip-duration-frames": Dt,
                                  "data-clip-enabled": ee.enabled ? "true" : "false",
                                  "data-ovs-target": ot,
                                  "data-choreo-state": Qe.choreoState,
                                  "data-ovs-choreo-entering": le !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Ol(u.kind)} ${ee.enabled ? "" : "aio-clip-disabled"} ${bt ? "clip-selected" : ""} ${ke ? "clip-dragging" : ""} ${Qe.choreoClass}`,
                                  style: {
                                    left: `${Wt}%`,
                                    width: `${nn}%`,
                                    ...Qe.isMaskedPending ? {
                                      opacity: 0,
                                      transform: "translateY(-10px) scale(0.94)"
                                    } : !ee.enabled || (u.kind === "audio" || u.kind === "subtitle") && u.muted ? { opacity: 0.45 } : { opacity: 1 },
                                    ...pe ? {
                                      borderColor: pe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${pe.colorHex}`
                                    } : {},
                                    ...le !== void 0 ? { "--stagger-index": le } : {}
                                  },
                                  onPointerDown: (ue) => ft(ue, "move", u, ee),
                                  onMouseMove: (ue) => {
                                    if (nt !== "blade" || u.locked) return;
                                    const Oe = Z(ue, ee);
                                    En({
                                      trackId: u.id,
                                      clipId: ee.id,
                                      frame: Oe
                                    });
                                  },
                                  onClick: (ue) => St(ue, u, ee),
                                  onKeyDown: (ue) => {
                                    (ue.key === "Enter" || ue.key === " ") && (ue.preventDefault(), W(ee.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${ee.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ue) => ft(ue, "trim-in", u, ee)
                                      }
                                    ),
                                    ee.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${ee.id}`,
                                        title: `入场转场 · ${ee.transitionIn.presetId} (${ee.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          ee.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: ee.name }),
                                      ee.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${ee.id}`,
                                          title: `公式与架构动效 · ${ee.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      ee.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${ee.id}`,
                                          title: `3D 动效 · ${ee.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!ee.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${ee.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      pe && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${ee.id}`,
                                          style: { background: pe.colorHex },
                                          children: pe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && ve(ee),
                                    ee.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${ee.id}`,
                                        title: `出场转场 · ${ee.transitionOut.presetId} (${ee.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          ee.transitionOut.durationSec.toFixed(1),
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
                                        "data-testid": `clip-trim-out-${ee.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ue) => ft(ue, "trim-out", u, ee)
                                      }
                                    )
                                  ]
                                },
                                ee.id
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
  const i = e === "zh-CN", r = n.recommendedCeilingUsd || 0.5, o = Number.isFinite(s) && s > 0 ? s : r, [c, f] = d.useState(() => o.toFixed(2)), [g, h] = d.useState(!1);
  return d.useEffect(() => {
    g || f(o.toFixed(2));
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
                onChange: (p) => {
                  const v = p.target.value;
                  f(v);
                  const b = Number.parseFloat(v);
                  Number.isFinite(b) && b > 0 && a(b);
                },
                onBlur: () => {
                  h(!1);
                  const p = Number.parseFloat(c);
                  if (Number.isFinite(p) && p > 0) {
                    const v = Math.min(1e3, Math.max(0.01, p));
                    a(v), f(v.toFixed(2));
                  } else
                    f(o.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Wl.map((p) => {
            const v = Math.abs(o - p) < 1e-3, b = Math.abs(p - r) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${v ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${p.toFixed(2)}`,
                onClick: () => {
                  h(!1), f(p.toFixed(2)), a(p);
                },
                children: [
                  "$",
                  p.toFixed(2),
                  b ? i ? "（推荐）" : " (Rec)" : ""
                ]
              },
              p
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
  errorMessage: f,
  actionPending: g = !1,
  onSelectOption: h,
  onFreeformReply: p,
  onToggleSplitComparePatch: v,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: N
}) {
  const [S, C] = d.useState(""), [I, E] = d.useState({}), [A, q] = d.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), G = d.useRef(!0), k = d.useRef(!1), [B, W] = d.useState(!1);
  d.useEffect(() => (G.current = !0, () => {
    G.current = !1;
  }), []);
  const P = Vl[n.triggerKind], Q = i ?? qo, M = [...n.options].sort((_, X) => _.recommended && !X.recommended ? -1 : !_.recommended && X.recommended ? 1 : 0), x = s ? Math.round(
    s.steps.reduce((_, X) => {
      const oe = I[X.stepId], re = oe?.enabledByUser ?? X.enabledByUser, se = !!oe?.downgradeToLocal;
      return !re || se || X.routeTier !== "external_paid_hero" ? _ : _ + X.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (_) => {
    _.preventDefault();
    const X = S.trim();
    X && (p(n, X), C(""));
  }, w = a?.candidates[0] ?? null, J = $s(n.pausedNodeId), R = new Set(o), K = (r ?? []).filter(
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
                const X = I[_.stepId], oe = X?.enabledByUser ?? _.enabledByUser, re = !!X?.downgradeToLocal, se = Kl(_, re);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${oe ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${_.stepId}`,
                    "data-route-tier": re ? "local_zero_cost" : _.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: oe,
                            onChange: (de) => E((fe) => ({
                              ...fe,
                              [_.stepId]: {
                                ...fe[_.stepId],
                                enabledByUser: de.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: _.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${se.cls}`, children: se.label }),
                        _.routeTier === "external_paid_hero" && !re && /* @__PURE__ */ t.jsx(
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
                      _.origin === "hybrid_merged" ? "融合最优" : _.authorBotIds.map((oe) => $s(oe)).join(" + "),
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
                        checked: Q.mode === "authorized_bot_auto",
                        onChange: (_) => b(_.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      Q.mode === "authorized_bot_auto" ? `开启 · >=${Q.minOutcomeScore}分且领先+${Q.minLeadMargin}` : "关闭 · 人工审批默认",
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
        f && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: f
          }
        ),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: M.map((_) => {
          const X = n.providerBudgetRequest, re = !!X && _.actionType === "approve_plan" ? X?.pricingUnknown ? `允许并预留 $${A.toFixed(2)} 上限${_.recommended ? "（推荐）" : ""}` : Math.abs(A - (X?.recommendedCeilingUsd ?? 0)) < 1e-3 ? _.labelZh : `确认生成（上限 $${A.toFixed(2)}）${_.recommended ? "（推荐）" : ""}` : _.labelZh;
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
                const se = n.providerBudgetRequest && _.actionType === "approve_plan" ? {
                  ..._,
                  payload: {
                    ..._.payload,
                    maxBudgetCeilingUsd: A
                  }
                } : _;
                k.current = !0;
                const de = h(
                  n,
                  se,
                  I
                );
                de && typeof de.then == "function" ? (W(!0), de.finally(() => {
                  k.current = !1, G.current && W(!1);
                }).catch(() => {
                })) : k.current = !1;
              },
              children: re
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
const ci = {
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
  const [r, o] = d.useState([]), [c, f] = d.useState(""), [g, h] = d.useState(!1), p = n.snapshotId ?? n.itemId ?? n.gateId ?? n.approvalId ?? n.sessionId ?? "native", v = s || g;
  if (n.status === "resolved") {
    const S = Gl(n.resolvedAtIso), C = n.selectedSummary || "已确认";
    return /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${p}`,
        "data-needme-source": n.source,
        children: [
          /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: ci[n.source] }),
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
              "data-testid": `native-needs-me-lock-${p}`,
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
      "data-testid": `native-needs-me-card-${p}`,
      "data-needme-source": n.source,
      "aria-label": ci[n.source],
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: ci[n.source] }),
          (n.botName || n.botId || n.itemId) && /* @__PURE__ */ t.jsxs("span", { className: "needs-me-paused-pill", children: [
            [n.botName ?? n.botId, n.itemId ? `#${n.itemId}` : ""].filter(Boolean).join(" · "),
            n.version !== void 0 ? ` v${n.version}` : ""
          ] })
        ] }),
        n.title && /* @__PURE__ */ t.jsx("div", { className: "needs-me-native-title", children: n.title }),
        n.context && /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", "data-testid": `native-needs-me-context-${p}`, children: n.context }),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": `native-needs-me-question-${p}`, children: n.question }),
        a && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `native-needs-me-error-${p}`,
            children: a
          }
        ),
        N.length > 0 && n.multiSelect ? /* @__PURE__ */ t.jsxs("div", { className: "needs-me-multi-options", "data-testid": `native-needs-me-multi-${p}`, children: [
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
              "data-testid": `native-needs-me-multi-submit-${p}`,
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
              C && (f(""), b(C));
            },
            children: [
              /* @__PURE__ */ t.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-chat-input",
                  "data-testid": `native-needs-me-freeform-${p}`,
                  placeholder: e === "zh-CN" ? "输入自定义确认意见…" : "Enter custom decision…",
                  value: c,
                  disabled: v,
                  onChange: (S) => f(S.target.value)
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
function Di(e) {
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
function Wa(e, n = 0, s) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), i = new Int32Array(e.length), r = [];
  for (let p = 0; p < e.length; p++)
    e[p] === "\\" && /[\\`*_[\]()]/.test(e[p + 1] ?? "") ? a[++p] = 1 : e[p] === "(" ? r.push(p) : e[p] === ")" && r.length && (i[r.pop()] = p);
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), f = new Int32Array(e.length + 1);
  for (let p = e.length - 1; p >= 0; p--)
    o[p] = e[p] === "`" ? p : o[p + 1], c[p] = !a[p] && e[p] === "*" ? p : c[p + 1], f[p] = !a[p] && e[p] === "]" ? p : f[p + 1];
  const g = [];
  let h = 0;
  for (let p = 0; p < e.length; p++) {
    let v, b;
    if (a[p + 1])
      b = p + 1, v = e[b];
    else if (e[p] === "`" && o[p + 1] > p + 1)
      b = o[p + 1], v = /* @__PURE__ */ t.jsx("code", { children: e.slice(p + 1, b) }, p);
    else if (e[p] === "!" && e[p + 1] === "[") {
      const N = f[p + 2];
      if (N <= p + 1 || e[N + 1] !== "(" || (b = i[N + 1], b <= N + 2)) continue;
      const S = e.slice(p + 2, N).trim();
      let C = e.slice(N + 2, b).trim();
      if (C.startsWith("<") && C.includes(">"))
        C = C.slice(1, C.indexOf(">")).trim();
      else {
        const E = /\s+["']/.exec(C);
        E && (C = C.slice(0, E.index).trim());
      }
      const I = Di(C);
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
          p
        );
      else {
        const E = s?.resolveLocalImage?.(C, S);
        v = E !== void 0 ? /* @__PURE__ */ t.jsx(d.Fragment, { children: E }, p) : /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-md-blocked-img", children: S || "未授权媒体" }, p);
      }
    } else if (e[p] === "[") {
      const N = f[p + 1];
      if (N <= p + 1 || e[N + 1] !== "(" || (b = i[N + 1], b <= N + 2)) continue;
      const S = Xl(e.slice(N + 2, b)), C = Wa(e.slice(p + 1, N), n + 1, s);
      v = S ? /* @__PURE__ */ t.jsx("a", { href: S, target: "_blank", rel: "noopener noreferrer", children: C }, p) : /* @__PURE__ */ t.jsx(d.Fragment, { children: C }, p);
    } else if (e[p] === "*") {
      const N = e[p + 1] === "*", S = p + (N ? 2 : 1), C = c[S] ?? 0;
      if (C <= S || N && e[C + 1] !== "*") continue;
      const I = Wa(e.slice(S, C), n + 1, s);
      b = C + (N ? 1 : 0), v = N ? /* @__PURE__ */ t.jsx("strong", { children: I }, p) : /* @__PURE__ */ t.jsx("em", { children: I }, p);
    } else continue;
    g.push(e.slice(h, p), v), h = b + 1, p = b;
  }
  return g.push(e.slice(h)), g;
}
const ko = /^\s*```/, No = /^\s*(#{1,6})\s+(.+)$/, Si = /^\s*([-*]|(\d+)\.)\s+(.+)$/, ds = /^\s*>\s?/, Er = (e) => ko.test(e) || No.test(e) || Si.test(e) || ds.test(e);
function Ii(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function Jl(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = Ii(e), a = Ii(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Ar = (e, n) => Wa(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, n);
function Dr(e, n) {
  return e.map((s, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Wa(s, 0, n)
  ] }, a));
}
function wi({
  text: e,
  onImageClick: n,
  resolveLocalImage: s,
  className: a
}) {
  const i = n || s ? { onImageClick: n, resolveLocalImage: s } : void 0, r = e.split(/\r\n?|\n/), o = [];
  let c = 0;
  for (; c < r.length; ) {
    const f = c, g = r[c++];
    if (!g.trim()) continue;
    const h = g.match(No), p = g.match(Si), v = Jl(g, r[c]);
    if (ko.test(g)) {
      const b = [];
      for (; c < r.length && !/^\s*```\s*$/.test(r[c]); ) b.push(r[c++]);
      c < r.length && c++, o.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: b.join(`
`) }) }, f));
    } else if (h) {
      const b = h[1].length === 1 ? "h1" : h[1].length === 2 ? "h2" : "h3";
      o.push(/* @__PURE__ */ t.jsx(b, { children: Wa(h[2], 0, i) }, f));
    } else if (p) {
      const b = p[2] !== void 0, N = [p[3]];
      for (; ; ) {
        const C = r[c]?.match(Si);
        if (!C || b !== (C[2] !== void 0)) break;
        N.push(C[3]), c++;
      }
      const S = b ? "ol" : "ul";
      o.push(/* @__PURE__ */ t.jsx(S, { start: b ? Number(p[2]) : void 0, children: N.map((C, I) => /* @__PURE__ */ t.jsx("li", { children: Wa(C, 0, i) }, I)) }, f));
    } else if (ds.test(g)) {
      const b = [g.replace(ds, "")];
      for (; c < r.length && ds.test(r[c]); ) b.push(r[c++].replace(ds, ""));
      o.push(/* @__PURE__ */ t.jsx("blockquote", { children: Dr(b, i) }, f));
    } else if (v) {
      c++;
      const b = [];
      for (; c < r.length && r[c].trim() && !Er(r[c]); )
        b.push(Ii(r[c++]));
      o.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((N, S) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[S] }, children: Ar(N, i) }, S)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: b.map((N, S) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((C, I) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[I] }, children: Ar(N[I] ?? "", i) }, I)) }, S)) })
      ] }) }, f));
    } else {
      const b = [g];
      for (; c < r.length && r[c].trim() && !Er(r[c]); ) b.push(r[c++]);
      o.push(/* @__PURE__ */ t.jsx("p", { children: Dr(b, i) }, f));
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
  const { report: o } = e, [c, f] = d.useState(!1), [g, h] = d.useState(!1), [p, v] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [b, N] = d.useState(!1), [S, C] = d.useState(null), I = p ?? e.contactSheetPreviewDataUrl, E = async () => {
    const k = !c;
    if (f(k), C(null), k && !I && s && (e.videoPath || e.contactSheetPngPath)) {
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
          const B = Xo[k], W = o.dimensions[k];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${W.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: B.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  W.earnedPoints,
                  "/",
                  W.maxPoints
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
  activeInspectSessionTitle: f,
  onSelectAll: g,
  onSelectBot: h,
  onOpenBotSessions: p,
  onSelectInspectSession: v,
  onQuickMentionBot: b
}) {
  const [N, S] = d.useState(!1), C = i ? e.find((A) => A.botId === i) ?? null : null, I = c ? r.find((A) => A.sessionId === c) ?? null : null, E = c ? I?.title || f || c : "当前项目合并流";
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
                  S(A), A && p?.(C.botId);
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
const td = /(https?:\/\/)[^/@\s]+@/gi, nd = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, li = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, ad = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function Ua(e) {
  if (!e) return;
  let n = e.replace(td, "$1[redacted]@").replace(nd, "[redacted]");
  li.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = li.exec(n)) !== null; ) {
    const r = s.index;
    let o = r + s[0].length;
    if (o < n.length) {
      const c = n[o];
      if (c === '"' || c === "'")
        for (o += 1; o < n.length; ) {
          const f = n[o];
          if (f === "\r" || f === `
`) break;
          if (f === "\\") {
            o += o + 1 < n.length && n[o + 1] !== "\r" && n[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, f === c) break;
        }
      else
        for (; o < n.length && !/[\s,;}\]"']/.test(n[o]); ) o += 1;
    }
    a.push({ start: r, end: o }), li.lastIndex = o;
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
function Ba(e) {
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
    const r = id(i.durationMs), o = Ua(i.argsPreview), c = Ua(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), f = (o && o !== "[path]" ? o : c) || o, g = Ua(i.outputPreview);
    return /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ t.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ t.jsx(wi, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ t.jsxs("span", { children: [
          Ua(i.label) ?? i.label,
          " ",
          i.toolName && i.toolName !== i.label && /* @__PURE__ */ t.jsx("code", { children: i.toolName }),
          r && /* @__PURE__ */ t.jsxs("small", { className: "ovs-tool-call-duration", children: [
            " · ",
            r
          ] })
        ] }),
        f && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-args", "data-testid": `tool-step-args-${i.stepId}`, children: f }),
        g && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-output", "data-testid": `tool-step-output-${i.stepId}`, children: g })
      ] })
    ] }, i.stepId);
  }) });
}
function La(e) {
  const n = e.trim().replace(/\/+/g, "/");
  return n.startsWith("/private/tmp/") || n.startsWith("/private/var/") ? n.slice(8) : n;
}
function di(e) {
  return e.trim().replace(/^(?:\.\/)+/, "").replace(/\/+/g, "/");
}
function od(e) {
  if (!e) return null;
  const n = La(e), s = n.lastIndexOf("/");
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
  const i = La(e), r = n.find(
    (o) => La(o.sourceUriOrPath) === i
  );
  if (r) return r;
  if (!e.startsWith("/") && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)) {
    const o = di(e);
    if (!o || o.split("/").includes("..")) return;
    if (s) {
      const c = La(`${s}/${o}`);
      return n.find(
        (f) => La(f.sourceUriOrPath) === c || di(f.sourceUriOrPath) === o
      );
    }
    return n.find(
      (c) => di(c.sourceUriOrPath) === o || c.sourceUriOrPath.startsWith("/") && La(c.sourceUriOrPath).endsWith(`/${o}`)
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
function ls(e, n, s) {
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
        const f = c.caption && c.caption.trim() && c.caption.trim() !== c.displayName.trim() ? c.caption.trim() : null;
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
                      f && /* @__PURE__ */ t.jsx("small", { children: f }),
                      /* @__PURE__ */ t.jsx("small", { children: "预览资源已移动或清理" })
                    ] })
                  ]
                }
              )
            },
            c.mediaId
          );
        const h = c.authorized && c.playbackUrl ? Di(c.playbackUrl) : void 0;
        return !c.authorized || !h ? /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-unauth",
            "data-testid": `intermediate-media-unauth-${c.mediaId}`,
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-meta", children: [
                /* @__PURE__ */ t.jsx("strong", { children: c.displayName }),
                f && /* @__PURE__ */ t.jsx("small", { children: f }),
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
], ui = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, pd = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function fd(e) {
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
  guardrailMessage: f,
  permissionMode: g = "ask_before_generating",
  budgetGuard: h = tc,
  costLedger: p = [],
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
  orcaConnected: W = !1,
  discoveredBots: P,
  defaultResponderBotId: Q = "director-bot",
  roomMessages: M = [],
  harnessManifest: x,
  continueInOrcaNote: $ = null,
  orcaDispatchFeedback: w,
  projectName: J = "未命名工程",
  environments: R = [],
  activeEnvironmentId: K = "local",
  onSelectEnvironment: _,
  installedEngines: X = [],
  loadingEngines: oe = !1,
  engineModels: re = [],
  loadingModels: se = !1,
  selectedAgentId: de = null,
  selectedModelId: fe = null,
  selectedEffort: H = null,
  onSelectEngine: me,
  onSelectModel: Ne,
  onSelectEffort: Be,
  memberSessions: xe = [],
  memberSessionsByBot: Le,
  inspectedSessionBotId: Gt = null,
  activeSessionId: yt = null,
  loadingSessions: wn = !1,
  onOpenSessionsPopover: cn,
  onSelectSessionMember: Mn,
  onLoadMemberSessions: ma,
  onReadMemberSessionHistory: qn,
  onSelectSession: Mt,
  onCreateNewSession: Ma,
  onRenameSession: ha,
  mentionOnlyMode: Gn = !1,
  onToggleMentionOnlyMode: pn,
  onSteerNowMessage: fn,
  onResolveRuntimeApproval: jn,
  onRecoverFailedMessage: Et,
  onOpenRoleSoulEditor: Tn,
  queuedFollowUps: ln = [],
  nativeFollowUp: _n = !1,
  canRetryOrcaReply: nt,
  onRetryOrcaReply: Xt,
  canUndoChatActions: Rn,
  onUndoChatActions: Xn,
  onAdoptChatActions: He,
  onConfirmChatMedia: Jn,
  onConfirmAllChatMedia: Pn,
  teamLiveStatus: Yn = [],
  initialTeamMenuOpen: Qn = !1,
  initialMoreMenuOpen: Va = !1,
  initialMembersPopoverOpen: $n = !1,
  onSetDefaultResponderBotId: zn,
  onOpenManageBotsDrawer: ja,
  onOpenImportOrcaGroupWizard: lt,
  onOpenCreateTeamTemplateWizard: En,
  onRetryOrcaDispatch: Jt,
  onPickAttachments: Ze,
  onDropAttachments: kt,
  onSendRoomMessage: qe,
  onInterruptTurn: at,
  onQueueFollowUp: Pe,
  onRunFourBotDemo: Lt,
  onSendInstruction: ea,
  onAcceptPatch: Ka,
  onRetryPatch: ze,
  onRejectPatch: Ht,
  onToggleComparePatch: Ut,
  onPromoteTakeProposal: Ln,
  onChangePermissionMode: bn,
  onUpdateBudgetCap: pa,
  onSelectNeedsMeOption: dt,
  onFreeformNeedsMeReply: ut,
  onToggleSplitCompareCandidate: st,
  onToggleAutoApprovePolicy: mt,
  onRollbackConflictAudit: et,
  shotRoutingPreview: Je = null,
  onOpenModelSettings: Hn,
  virtualGroupRelayStatus: At = null,
  onStopTeamCollaboration: Nt,
  defaultAestheticScopeTag: ye,
  onLoadContactSheetPreview: dn,
  onSubmitTasteCorrection: $e,
  onDirectExportFromAesthetic: Ta,
  onLocalizedClipRedo: ht,
  hostAdapter: jt,
  onProviderNeedsMeCard: gn,
  onApproveUniversalProviderBudget: un,
  onRejectUniversalProviderBudget: vn,
  onUpsertNeedsMeCard: ta,
  onDismissNeedsMeCard: xn,
  disableProviderNeedsMeSubscription: An = !1,
  pendingNeedsMeDecisionIds: na,
  onResumeApprovedProviderTurn: Yt,
  nativeNeedMeSnapshots: Un = [],
  nativeNeedMeErrors: pt,
  onResolveNativeNeedMe: Qt,
  onAuthorizeIntermediateMedia: it,
  onAddIntermediateMediaToTimeline: tt,
  projectFilePath: Ct = null,
  unavailableIntermediateMediaKeys: fa,
  onResolveIntermediateMedia: rt,
  onRefreshBrokenMedia: Wn
}) {
  const _a = d.useRef(0);
  d.useEffect(() => {
    _a.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = _a.current);
  });
  const [ft, Z] = d.useState(""), [St, yn] = d.useState(Qn), [Zn, Tt] = d.useState(Va), [Dn, Ue] = d.useState(
    $n
  ), [en, tn] = d.useState(q), [Ye, _t] = d.useState(!1), [Rt, kn] = d.useState(!1), [Ce, Ge] = d.useState(!1), [ve, be] = d.useState(!1), [u, D] = d.useState(null), [F, O] = d.useState({}), [V, ne] = d.useState(null), Y = d.useRef(0), he = d.useRef(Ct);
  he.current = Ct;
  const Ee = d.useRef(Ct), [ee, ke] = d.useState(() => /* @__PURE__ */ new Set()), It = d.useRef(/* @__PURE__ */ new Set()), Dt = d.useRef(/* @__PURE__ */ new Map());
  d.useEffect(() => {
    Ee.current !== Ct && (Ee.current = Ct, Y.current += 1, ne(null), O({}), ke((l) => l.size === 0 ? l : /* @__PURE__ */ new Set()), It.current.clear(), Dt.current.clear());
  }, [Ct]);
  const Wt = d.useMemo(() => od(Ct), [Ct]), [nn, bt] = d.useState({}), [ot, pe] = d.useState([]), [le, Qe] = d.useState(null), [ue, Oe] = d.useState(!1), [Ve, Re] = d.useState(!1), [gt, Xe] = d.useState(!1), [Nn, Fn] = d.useState(null), [an, Ft] = d.useState(), [Ot, Bt] = d.useState(-1), [Cn, sn] = d.useState([]), Pt = d.useRef(), [ba, aa] = d.useState({}), [ga, qa] = d.useState({}), [vt, On] = d.useState(null);
  d.useEffect(() => {
    if (!vt) return;
    const l = (y) => {
      y.key === "Escape" && On(null);
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [vt]);
  const [fs, Ra] = d.useState([]), [Ds, mn] = d.useState(null), [Ga, Fs] = d.useState({}), zt = d.useRef(/* @__PURE__ */ new Set()), [$a, sa] = d.useState(() => /* @__PURE__ */ new Set()), Xa = d.useRef(ta);
  Xa.current = ta;
  const Ja = An ? void 0 : jt?.onProviderNeedsMeCard ?? gn;
  d.useEffect(() => {
    if (!Ja) return;
    const l = Ja((y) => {
      if (Xa.current) {
        Xa.current(y);
        return;
      }
      Ra((L) => {
        const te = L.findIndex((j) => j.decisionId === y.decisionId);
        return te >= 0 ? L.map((j, U) => U === te ? y : j) : [...L, y];
      });
    });
    return () => {
      l?.();
    };
  }, [Ja]);
  const Sn = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const y of S)
      l.set(y.decisionId, y);
    for (const y of fs)
      l.has(y.decisionId) || l.set(y.decisionId, y);
    return Array.from(l.values());
  }, [S, fs]), Os = async (l, y, L) => {
    if (zt.current.has(l.decisionId))
      return;
    if (mn(null), dt) {
      zt.current.add(l.decisionId), sa(new Set(zt.current));
      try {
        await dt(l, y, L);
      } finally {
        zt.current.delete(l.decisionId), sa(new Set(zt.current));
      }
      return;
    }
    if (!l.providerBudgetRequest) return;
    const te = l.providerBudgetRequest;
    if (y.actionType === "cancel") {
      const j = jt?.rejectUniversalProviderBudget ?? vn;
      zt.current.add(l.decisionId), sa(new Set(zt.current));
      try {
        j && await Promise.resolve(j({ decisionId: l.decisionId })).catch(
          () => {
          }
        );
      } finally {
        zt.current.delete(l.decisionId), sa(new Set(zt.current)), Ra(
          (U) => U.filter((De) => De.decisionId !== l.decisionId)
        ), xn?.(l.decisionId);
      }
      return;
    }
    if (y.actionType === "approve_plan" || y.actionType === "raise_cap") {
      const j = jt?.approveUniversalProviderBudget ?? un;
      if (!j) {
        mn(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const U = y.payload?.maxBudgetCeilingUsd, De = typeof U == "number" && Number.isFinite(U) && U > 0 ? U : te.recommendedCeilingUsd;
      zt.current.add(l.decisionId), sa(new Set(zt.current));
      try {
        const Se = await j({
          projectId: te.projectId,
          providerId: te.providerId,
          modelId: te.modelId,
          inputSha256: te.inputSha256,
          maxBudgetCeilingUsd: De,
          decisionId: l.decisionId
        });
        if (!Se.ok) {
          mn(Se.messageZh);
          return;
        }
        Ra((je) => je.filter((Te) => Te.decisionId !== l.decisionId)), xn?.(l.decisionId), Yt?.({
          card: l,
          approvalToken: Se.approvalToken,
          maxBudgetCeilingUsd: Se.maxBudgetCeilingUsd
        }), qe?.({
          content: `已批准 ${te.modelId} 单次预算上限 $${Se.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${Se.approvalToken} 继续执行。`
        });
      } catch (Se) {
        mn(
          Se instanceof Error ? Se.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        zt.current.delete(l.decisionId), sa(new Set(zt.current));
      }
    }
  }, bs = d.useRef(null), va = d.useRef(null), Bs = d.useRef(null), Ea = d.useRef(null), xa = d.useRef(!0), gs = d.useRef(0), Zt = d.useRef(null), Ya = d.useRef(null), vs = Jo(p);
  d.useEffect(() => {
    const l = Ea.current;
    l && xa.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [M]), d.useEffect(() => {
    const l = Ea.current;
    if (!l || typeof ResizeObserver > "u") return;
    const y = new ResizeObserver(() => {
      xa.current && (l.scrollTop = l.scrollHeight);
    });
    return y.observe(l), () => y.disconnect();
  }, []);
  const m = P?.filter((l) => l.origin === "orca_real_bot") ?? [], T = k === "orca_linked_group" ? m.filter(ar) : [], z = T.length > 0 ? T : Yo(Q), ae = an?.query ?? "", ce = T.filter(({ displayName: l }) => l.toLowerCase().includes(ae)), Ae = /* @__PURE__ */ new Set([...Cn, ...[...M].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), _e = [
    ...Qo.some((l) => l.includes(ae)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Ae).flatMap((l) => ce.filter(({ botId: y }) => y === l))
  ], We = ce.filter(({ botId: l }) => !Ae.has(l)), $t = [..._e, ...We], Vt = !!(an && $t.length);
  d.useEffect(() => {
    if (Pt.current === void 0 || !Zt.current) return;
    const l = Pt.current;
    Pt.current = void 0, Zt.current.focus(), Zt.current.setSelectionRange(l, l);
  }, [ft]);
  const hn = T.filter((l) => !l.paused).length, Vn = T.length > 0 ? "orca_linked_group" : "local_builtin_studio", xs = Vn === "local_builtin_studio" && m.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    m.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: lt, children: "导入已有团队" })
  ] }), ia = z.find((l) => l.botId === Q) ?? z[0] ?? null, Qa = x ?? ec({
    roomMode: Vn,
    orcaConnected: W,
    linkedBotCount: hn
  }), Aa = [...M].reverse().find(
    (l) => !l.readOnlySideChat && l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), ya = () => {
    yn(!1), Tt(!1), Ue(!1);
  }, wt = () => {
    Ft(void 0), Re(!1), Xe(!1), tn(!1), _t(!1), kn(!1), Ge(!1), be(!1);
  }, Bi = St || Zn || Dn || Vt || Ve || gt || en || Ye || Rt || Ce || ve;
  d.useEffect(() => {
    if (!Bi) return;
    const l = (L) => {
      L.key === "Escape" && (ya(), wt());
    }, y = (L) => {
      const te = L.target;
      if (te instanceof Node) {
        if (!bs.current?.contains(te)) {
          ya(), wt();
          return;
        }
        va.current?.contains(te) || ya(), Bs.current?.contains(te) || wt();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", y), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", y);
    };
  }, [Bi]);
  const To = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Ps = (l, y) => {
    const L = l.slice(0, y), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(L), j = te?.[1]?.toLowerCase();
    if (j === void 0 || j.includes(" ") && !T.some(({ displayName: Se }) => Se.toLowerCase().startsWith(j))) {
      Ft(void 0);
      return;
    }
    const U = y - (te?.[1]?.length ?? 0) - 1, De = l[U - 1];
    if (De && /[._%+@-]/.test(De)) {
      Ft(void 0);
      return;
    }
    an?.start === U && an.end === y && an.query === j || (Ft({ start: U, end: y, query: j }), Bt(-1), Xe(!1), tn(!1));
  }, _o = (l, y) => {
    Z(l), l.startsWith("/") ? (Re(!0), Ft(void 0), Xe(!1), tn(!1)) : (Re(!1), Ps(l, y));
  }, zs = async (l) => {
    Qe(null);
    try {
      const y = await l();
      pe((L) => [...new Map(
        [...L, ...y].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (y) {
      Qe(y instanceof Error ? y.message : String(y));
    }
  }, Pi = (l) => zs(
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
    y.length && (kt ? zs(() => kt(y)) : Pi(y));
  }, ys = (l = "idle") => {
    const y = ft.trim();
    if (!(!y && ot.length === 0)) {
      if (l === "steer_now" && fn) {
        fn({
          content: y,
          ...ot.length > 0 ? { attachments: ot } : {},
          ...Nn ? { selectedSkillId: Nn } : {}
        }), Z(""), pe([]), Fn(null), wt(), Zt.current && (Zt.current.style.height = "auto");
        return;
      }
      if (l === "queue" && !_n && Pe) {
        Pe(y), Z(""), Fn(null), Zt.current && (Zt.current.style.height = "auto");
        return;
      }
      qe ? qe({
        content: y,
        ...ot.length > 0 ? { attachments: ot } : {},
        ...Nn ? { selectedSkillId: Nn } : {}
      }) : ea(y), Z(""), pe([]), Fn(null), wt(), Zt.current && (Zt.current.style.height = "auto");
    }
  }, $o = (l) => {
    l.preventDefault(), ys(Aa ? "queue" : "idle");
  }, Eo = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (Vt) {
        if (l.key === "Escape") {
          l.preventDefault(), Ft(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const y = $t.length, L = Ot < 0 ? l.key === "ArrowDown" ? 0 : y - 1 : (Ot + (l.key === "ArrowDown" ? 1 : -1) + y) % y;
          Bt(L), document.getElementById(`mention-option-${$t[L]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const y = $t[Math.max(Ot, 0)];
          y && zi(y);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), ys(Aa ? "queue" : "idle"));
    }
  }, zi = (l) => {
    if (!an) return;
    const y = `@${l.displayName} `, L = ft.slice(an.end).replace(/^ +/, "");
    Pt.current = an.start + y.length, Z(ft.slice(0, an.start) + y + L), l.botId !== "everyone" && sn((te) => [l.botId, ...te.filter((j) => j !== l.botId)]), Ft(void 0);
  }, Ao = (l) => {
    aa((y) => ({
      ...y,
      [l]: !y[l]
    }));
  }, ra = ia ? ia.displayName : "分镜导演", Ls = X.find((l) => l.agentId === de) ?? X.find((l) => l.isDefault) ?? X[0] ?? null, ka = re.find((l) => l.modelId === fe) ?? re.find((l) => l.isDefault) ?? re[0] ?? null, Do = R.find((l) => l.id === K) ?? R[0] ?? { label: "本机" }, ks = xe.find((l) => l.sessionId === yt) ?? null, Ns = W && X.length > 0, Li = Ns ? [
    Ls?.displayName ?? Ls?.agentId,
    ka?.label ?? ka?.modelId,
    ka && ka.effortsKnown !== !1 && ka.efforts.length > 0 ? H ?? ka.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Cs = new Map(Yn.map((l) => [l.botId, l])), Fo = Yn.filter(({ state: l }) => l === "working").length, Oo = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const y of M)
      y.senderType === "bot" && l.set(y.senderId, (l.get(y.senderId) ?? 0) + 1);
    return l;
  }, [M]), Ss = d.useMemo(
    () => new Map(z.map((l) => [l.botId, l.displayName])),
    [z]
  ), Hi = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const y of xe)
      y.title && l.set(y.sessionId, y.title);
    if (Le)
      for (const y of Object.values(Le))
        for (const L of y)
          L.title && l.set(L.sessionId, L.title);
    return l;
  }, [xe, Le]), Hs = u ? F[u] ?? null : null, Bo = u ? Le?.[u] ?? (Gt === u ? xe : []) : [], Ui = () => {
    Y.current += 1, D(null), ne(null);
  }, Wi = (l) => {
    Y.current += 1, D(l), Mn?.(l), ma?.(l);
    const y = F[l] ?? null;
    y ? (V?.botId !== l || V?.sessionId !== y) && Ws(l, y) : ne(null);
  }, es = (l, y, L = he.current) => {
    const te = ls(L, l, y);
    ke((j) => {
      if (j.has(te)) return j;
      const U = new Set(j);
      return U.add(te), U;
    });
  }, Zi = (l, y, L = he.current) => {
    const te = ls(L, l, y);
    ke((j) => {
      if (!j.has(te)) return j;
      const U = new Set(j);
      return U.delete(te), U;
    });
  }, Vi = (l, y) => !!(fa?.has(`${l}\0${y.sourceUriOrPath}`) || ee.has(ls(Ct, l, y))), Us = (l, y, L = he.current) => {
    Zi(l, y, L);
    const te = /* @__PURE__ */ new Map([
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
    ne((j) => j && {
      ...j,
      messages: j.messages.map(
        (U) => U.messageId === l ? Pr([U], te)[0] : U
      )
    });
  }, Ws = async (l, y) => {
    const L = ++Y.current, te = he.current;
    if (O((U) => ({ ...U, [l]: y })), !y) {
      ne(null);
      return;
    }
    if (!qn) {
      ne(null);
      return;
    }
    const j = Le?.[l]?.find((U) => U.sessionId === y)?.title ?? Hi.get(y);
    ne({
      botId: l,
      sessionId: y,
      sessionTitle: j,
      loading: !0,
      messages: []
    });
    try {
      const U = await qn({
        memberId: l,
        sessionId: y,
        limit: 60
      });
      if (Y.current !== L || he.current !== te)
        return;
      if (!U.ok) {
        ne({
          botId: l,
          sessionId: y,
          sessionTitle: j,
          loading: !1,
          error: U.error ?? "读取会话记录失败。",
          messages: []
        });
        return;
      }
      const De = Ss.get(l), Se = U.messages.map(
        (je) => je.senderType === "bot" && je.senderId === l && De ? { ...je, senderName: De } : je
      );
      if (ne({
        botId: l,
        sessionId: y,
        sessionTitle: U.sessionTitle ?? j,
        loading: !1,
        messages: Se
      }), rt) {
        const je = /* @__PURE__ */ new Map();
        for (const Te of Se) {
          const ct = [
            ...Te.turnTrace?.intermediateMedia ?? [],
            ...Te.turnTrace?.activitySteps?.flatMap((Ke) => Ke.mediaItems ?? []) ?? []
          ];
          for (const Ke of ct)
            Ke.sourceUriOrPath.startsWith(("https:"+"//")) || Ke.sourceUriOrPath.startsWith(("http:"+"//")) || Ke.authorized && Ke.playbackUrl?.startsWith(("https:"+"//")) || je.has(Ke.sourceUriOrPath) || je.set(Ke.sourceUriOrPath, Ke);
        }
        if (je.size > 0) {
          const Te = [...je.entries()], ct = await Promise.all(
            Te.map(async ([xt, rn]) => {
              try {
                const Kn = await rt({
                  mediaPathOrUri: xt,
                  displayName: rn.displayName,
                  caption: rn.caption,
                  kind: rn.kind,
                  projectFilePath: te ?? void 0
                });
                return [xt, Kn];
              } catch {
                return [
                  xt,
                  {
                    ok: !1,
                    authorized: !1,
                    sourceUriOrPath: xt,
                    displayName: rn.displayName,
                    kind: rn.kind
                  }
                ];
              }
            })
          );
          if (Y.current !== L || he.current !== te)
            return;
          const Ke = new Map(ct);
          ke((xt) => {
            const rn = new Set(xt);
            let Kn = !1;
            for (const is of Se) {
              const Vs = [
                ...is.turnTrace?.intermediateMedia ?? [],
                ...is.turnTrace?.activitySteps?.flatMap((Na) => Na.mediaItems ?? []) ?? []
              ];
              for (const Na of Vs) {
                const Fa = Ke.get(Na.sourceUriOrPath);
                if (!Fa) continue;
                const Oa = ls(te, is.messageId, Na);
                Fa.ok ? rn.delete(Oa) && (Kn = !0) : rn.has(Oa) || (rn.add(Oa), Kn = !0);
              }
            }
            return Kn ? rn : xt;
          }), ne((xt) => !xt || xt.botId !== l || xt.sessionId !== y || Y.current !== L || he.current !== te ? xt : {
            ...xt,
            messages: Pr(xt.messages, Ke)
          });
        }
      }
    } catch (U) {
      if (Y.current !== L || he.current !== te)
        return;
      ne({
        botId: l,
        sessionId: y,
        sessionTitle: j,
        loading: !1,
        error: U instanceof Error ? U.message : "读取会话记录失败。",
        messages: []
      });
    }
  }, Ki = async (l, y) => {
    if (!it) return;
    const L = Y.current, te = he.current, j = await it(l, y);
    if (!(Y.current !== L || he.current !== te)) {
      if (j && typeof j == "object" && "ok" in j) {
        j.ok && j.authorized && j.playbackUrl ? Us(
          l,
          {
            ...y,
            authorized: !0,
            playbackUrl: j.playbackUrl,
            mimeType: j.mimeType ?? y.mimeType,
            sizeBytes: j.sizeBytes ?? y.sizeBytes
          },
          te
        ) : j.ok || es(l, y, te);
        return;
      }
      if (Da && rt) {
        const U = await rt({
          mediaPathOrUri: y.sourceUriOrPath,
          displayName: y.displayName,
          caption: y.caption,
          kind: y.kind,
          projectFilePath: te ?? void 0
        }).catch(() => null);
        if (Y.current !== L || he.current !== te)
          return;
        U?.ok && U.authorized && U.playbackUrl ? Us(
          l,
          {
            ...y,
            authorized: !0,
            playbackUrl: U.playbackUrl,
            mimeType: U.mimeType ?? y.mimeType,
            sizeBytes: U.sizeBytes ?? y.sizeBytes
          },
          te
        ) : U && !U.ok && es(l, y, te);
      }
    }
  }, Po = async (l, y, L) => {
    const te = Y.current, j = he.current, U = ls(j, l, y), De = `${U}\0${L}`, Se = Dt.current.get(U) ?? 0;
    if (It.current.has(De) || Se >= 1) {
      es(l, y, j);
      return;
    }
    It.current.add(De), Dt.current.set(U, Se + 1);
    const je = Wn ?? (rt ? async (Te, ct) => await rt({
      mediaPathOrUri: ct.sourceUriOrPath,
      displayName: ct.displayName,
      caption: ct.caption,
      kind: ct.kind,
      projectFilePath: j ?? void 0
    }) : void 0);
    if (!je) {
      es(l, y, j);
      return;
    }
    try {
      const Te = await je(l, y);
      if (Y.current !== te || he.current !== j)
        return;
      if (Te && Te.ok && Te.authorized && Te.playbackUrl && Te.playbackUrl !== L) {
        Zi(l, y, j), Da && Us(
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
      if (Y.current !== te || he.current !== j)
        return;
    }
    es(l, y, j);
  }, zo = (l) => {
    const y = `@${l.displayName} `;
    Z((L) => L.trimStart().startsWith(`@${l.displayName}`) ? L : `${y}${L}`), sn((L) => [l.botId, ...L.filter((te) => te !== l.botId)]), Zt.current?.focus();
  }, Da = !!(u && Hs && V && V.botId === u && V.sessionId === Hs), Is = d.useMemo(() => u ? Da && V ? V.messages : M.filter(
    (l) => l.senderType === "bot" && l.senderId === u
  ) : M, [u, M, Da, V]), ts = Qa.mcpServers[0], Zs = G?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ns = Vn === "orca_linked_group" ? `${hn} 位真实 Bot 已连接 · ${Fo} 位工作中 · 默认负责人：${ra}` : `本地协作模式 · 默认负责人：${ra}（连接 Orca 后可切换真实团队）`, Lo = new Set(A), as = [...E].reverse().find((l) => !Lo.has(l.auditId)), Ho = i.length > 0 || r.length > 0, qi = u !== null || M.length > 0 || Sn.length > 0 || !!(Je && Je.length > 0) || !!(as && et), ws = h.projectCostCapUsd <= 0 || h.runCostCapUsd <= 0, ss = ws ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${vs.toFixed(2)}/$${bd(
    h.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: bs,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Vn,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: va,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${hn > 0 && W ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": hn > 0 && W ? "green" : "muted",
                    title: B ? `${B} · ${ns}` : ns,
                    "aria-label": B ? `${B} · ${ns}` : ns
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": B ? !0 : void 0, title: B ?? Zs, children: B ? `Orca Group · ${B}` : Zs }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Dn,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${ra}）`,
                    onClick: () => {
                      const l = !Dn;
                      ya(), Ue(l);
                    },
                    children: [
                      Vn === "local_builtin_studio" ? "内置预览 · " : "",
                      z.length,
                      " 人"
                    ]
                  }
                ),
                Sn.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      Sn.length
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
                      ya(), yn(l);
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
                      ya(), Tt(l);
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
                        ra,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: Vn === "orca_linked_group" ? `${hn} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    z.map((l) => {
                      const y = l.botId === ia?.botId, L = W && l.origin === "orca_real_bot" && ar(l) && !l.paused, te = Cs.get(l.botId), j = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : L ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${y ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(y),
                          "data-online-dot": L ? "green" : "muted",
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
                                l.paused ? "暂停" : te ? ui[te.state] : L ? "在线" : "待命"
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
                          yn(!1), lt?.();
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
                          yn(!1), En?.();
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
                          yn(!1), ja?.();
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
                          yn(!1), Tn(ia?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    ts && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ts.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: ts.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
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
                          Tt(!1), Lt("brand-15s-flagship");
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
                          Tt(!1), Lt("tech-unboxing-15s");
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
                          Tt(!1), Lt("mood-color-demo");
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
                          Tt(!1), wt(), tn((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          ss,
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
        Yn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: z.map(({ botId: l, displayName: y }) => {
          const L = Cs.get(l), te = L ? `${y} · ${ui[L.state]}` : "", j = u === l;
          return L && /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `ovs-team-live-item ${j ? "ovs-team-live-item-active" : ""}`,
              "data-testid": `team-live-pill-${l}`,
              "data-state": L.state,
              "data-active-chat-id": L.activeChatId,
              "aria-pressed": j,
              title: `${te}${L.activeSummary ? ` — ${L.activeSummary}` : ""}`,
              onClick: () => {
                j ? Ui() : Wi(l);
              },
              children: [
                /* @__PURE__ */ t.jsxs("span", { className: "ovs-team-live-head", title: te, children: [
                  /* @__PURE__ */ t.jsx("strong", { className: "ovs-team-live-label", children: y }),
                  " ",
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-team-live-status", children: `· ${ui[L.state]}` })
                ] }),
                L.activeSummary && /* @__PURE__ */ t.jsx("small", { className: "ovs-team-live-summary", children: L.activeSummary })
              ]
            },
            l
          );
        }) }),
        z.length > 0 && (Vn === "orca_linked_group" || M.length > 0 || Yn.length > 0) && /* @__PURE__ */ t.jsx(
          ed,
          {
            visibleMembers: z,
            totalMessageCount: M.length,
            botMessageCountById: Oo,
            liveByBot: Cs,
            selectedBotId: u,
            sessionsForSelectedBot: Bo,
            loadingSessions: wn,
            activeInspectSessionId: Hs,
            activeInspectSessionTitle: V?.sessionTitle,
            onSelectAll: Ui,
            onSelectBot: Wi,
            onOpenBotSessions: (l) => {
              Mn?.(l), ma?.(l);
            },
            onSelectInspectSession: (l, y) => {
              Ws(l, y);
            },
            onQuickMentionBot: zo
          }
        ),
        xs,
        At && !At.cancelled && (At.activeRelays.length > 0 || At.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                n === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, At.hopCount)}/${At.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, At.hopCount)}/${At.maxHops})`,
                At.queuedTargets.length > 0 && (n === "zh-CN" ? ` · 排队 ${At.queuedTargets.length} 项` : ` · ${At.queuedTargets.length} queued`)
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
            ref: Ea,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? xa.current = !0 : l.scrollTop < gs.current && (xa.current = !1), gs.current = l.scrollTop;
            },
            onClick: ya,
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
              f && !Sn.some(
                (l) => !!l.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: f
                }
              ),
              !qi && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                xs,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: hd.map((l) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      qe ? qe({ content: l }) : ea(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              Da && V?.loading && /* @__PURE__ */ t.jsx("div", { className: "aio-hub-banner aio-hub-banner-info", "data-testid": "inspected-session-loading", children: "正在读取该会话历史记录…" }),
              Da && V?.error && /* @__PURE__ */ t.jsx("div", { className: "aio-guardrail-alert", role: "alert", "data-testid": "inspected-session-error", children: V.error }),
              u && !V?.loading && !V?.error && Is.length === 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-single-bot-empty-hint", "data-testid": "single-bot-empty-hint", children: [
                "暂无「",
                Ss.get(u) ?? u,
                "」在当前筛选范围的对话记录；可切换上方「当前会话」查看其历史/协作会话，或点击「发消息给 ",
                Ss.get(u) ?? u,
                "」。"
              ] }),
              (() => {
                const l = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map();
                for (const j of Is)
                  j.senderType === "bot" && y.set(j.senderId, j.messageId);
                const L = /* @__PURE__ */ new Map();
                for (const j of Is) {
                  const U = j.turnTrace, De = U?.activitySteps?.length ? U.activitySteps : U ? Fr(U) : [], Se = /* @__PURE__ */ new Map();
                  for (const je of De)
                    if (je.kind === "need_me" && je.needMeSnapshot) {
                      const Te = Ba(je.needMeSnapshot);
                      Se.set(Te, je.needMeSnapshot), l.add(Te);
                    }
                  for (const je of U?.needMeSnapshots ?? []) {
                    const Te = Ba(je);
                    Se.set(Te, je), l.add(Te);
                  }
                  if (j.senderType === "bot" && y.get(j.senderId) === j.messageId) {
                    for (const je of Un)
                      if (je.botId && je.botId === j.senderId) {
                        const Te = Ba(je);
                        !l.has(Te) && !Se.has(Te) && (Se.set(Te, je), l.add(Te));
                      }
                  }
                  Se.size > 0 && L.set(j.messageId, [...Se.values()]);
                }
                const te = [];
                for (const j of Un) {
                  const U = Ba(j);
                  l.has(U) || (l.add(U), te.push(j));
                }
                return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                  Is.map((j) => {
                    const U = j.turnTrace, De = U?.actionExecution, Se = w?.[j.messageId], je = !!ba[j.messageId], Te = !!ga[j.messageId], ct = U?.state === "working", Ke = U?.activitySteps?.length ? U.activitySteps : U ? Fr(U) : [], xt = [...Ke].reverse().find((ie) => ie.kind === "tool" && ie.state === "running"), rn = [...Ke].reverse().find((ie) => ie.kind === "assistant_note"), Kn = ct && U.agentStatusDetail === "waiting_approval", is = ct ? void 0 : Co(U?.startedAtMs, U?.completedAtMs), Vs = Kn ? "等待确认中" : xt ? `正在执行：${xt.label}` : "思考中", Na = j.orcaChatId ?? U?.orcaChatId, Fa = j.readOnlySideChat && j.senderType === "bot" ? U?.orcaChatTitle ?? (Na ? Hi.get(Na) : void 0) ?? Cs.get(j.senderId)?.activeSummary ?? "侧聊协同" : void 0, Oa = !ct || j.content !== rn?.label && j.content !== rn?.detail && !(U.orcaChatId && Ke.length && j.content.startsWith("已发送给「")), Ms = Ke.filter(
                      (ie) => ie.kind === "assistant_note" && (ct || !Oa || ie.label.trim() !== j.content.trim())
                    ), Uo = !ct && Ms.length > 0 && (Ms.length > 1 || Ms.some(
                      (ie) => ie.state === "info" || !!ie.timestampIso || !!ie.mediaItems?.length || /[#*\n`![|]/.test(ie.label)
                    )), rs = Ke.filter((ie) => ie.kind === "thinking"), Gi = dd(U, Ke), Xi = (ie, Fe) => {
                      const Ie = cd(ie, Gi, Wt);
                      if (!Ie) return;
                      const Kt = Fe || Ie.displayName, Yi = ld(Ie.kind);
                      if (Vi(j.messageId, Ie))
                        return /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-unavailable",
                            "data-testid": "chat-md-resolved-media-chip",
                            "data-media-status": "unavailable",
                            title: Ie.sourceUriOrPath,
                            children: [
                              Yi,
                              " ",
                              Kt,
                              " · 资源已移动或清理"
                            ]
                          }
                        );
                      const Qi = Ie.authorized && Ie.playbackUrl ? Di(Ie.playbackUrl) : void 0;
                      return Qi ? /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-authorized",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "authorized",
                          title: Fe || Ie.caption || Ie.displayName,
                          onClick: () => On({
                            src: Qi,
                            alt: Fe || Ie.caption || Ie.displayName,
                            media: Ie
                          }),
                          children: [
                            Yi,
                            " ",
                            Kt
                          ]
                        }
                      ) : /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-pending",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "pending",
                          title: Ie.sourceUriOrPath,
                          onClick: () => void Ki(j.messageId, Ie),
                          children: [
                            "🔒 ",
                            Kt,
                            " · 待授权预览"
                          ]
                        }
                      );
                    }, Ji = L.get(j.messageId) ?? [];
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${j.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${j.messageId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ t.jsx("strong", { children: j.senderName }),
                            Fa && /* @__PURE__ */ t.jsxs(
                              "span",
                              {
                                className: "ovs-peer-session-badge",
                                "data-testid": `peer-session-badge-${j.messageId}`,
                                title: Fa,
                                children: [
                                  "协作会话 · ",
                                  Fa
                                ]
                              }
                            ),
                            U && /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${U.state}`,
                                "data-testid": `turn-state-pill-${j.messageId}`,
                                children: pd[U.state]
                              }
                            )
                          ] }),
                          ct && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${j.messageId}`, title: U.thinkingSummary, children: [
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Vs,
                              Ke.length > 0 && ` · ${Ke.length} 步`,
                              U?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(sd, { startedAtMs: U.startedAtMs })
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
                          Ke.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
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
                                  /* @__PURE__ */ t.jsx("span", { children: md(Ke, is) })
                                ]
                              }
                            ),
                            (ct || je) && /* @__PURE__ */ t.jsx(rd, { messageId: j.messageId, steps: Ke, live: ct })
                          ] }),
                          Uo && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${j.messageId}`,
                              children: Ms.map((ie, Fe) => /* @__PURE__ */ t.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${j.messageId}-${Fe}`,
                                  children: /* @__PURE__ */ t.jsx(
                                    wi,
                                    {
                                      text: ie.label,
                                      onImageClick: (Ie, Kt) => On({ src: Ie, alt: Kt }),
                                      resolveLocalImage: Xi
                                    }
                                  )
                                },
                                ie.stepId
                              ))
                            }
                          ),
                          Ji.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${j.messageId}`,
                              children: Ji.map((ie) => {
                                const Fe = Ba(ie);
                                return /* @__PURE__ */ t.jsx(
                                  $r,
                                  {
                                    locale: n,
                                    snapshot: ie,
                                    errorMessage: pt?.[Fe] ?? null,
                                    onResolve: Qt
                                  },
                                  Fe
                                );
                              })
                            }
                          ),
                          Oa && (j.senderType === "bot" && (U?.state === "done" || !U) ? uc(j.content).map((ie, Fe) => {
                            if (ie.kind === "treatment") {
                              const Ie = (Kt) => {
                                qe ? qe({ content: Kt }) : ea(Kt);
                              };
                              return /* @__PURE__ */ t.jsx(
                                Ql,
                                {
                                  data: ie.data,
                                  onStartShoot: (Kt) => Ie(`按视觉方案「${Kt.title}」立即按此开拍执行`),
                                  onSwitchLook: (Kt) => Ie(`保留「${Kt.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${j.messageId}_t_${Fe}`
                              );
                            }
                            return ie.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                              Yl,
                              {
                                data: ie.data,
                                defaultScopeTag: ye,
                                onLoadContactSheetPreview: dn,
                                onSubmitTasteCorrection: $e,
                                onDirectExport: Ta,
                                onLocalizedClipRedo: ht
                              },
                              `${j.messageId}_r_${Fe}`
                            ) : /* @__PURE__ */ t.jsx(
                              wi,
                              {
                                text: ie.text,
                                onImageClick: (Ie, Kt) => On({ src: Ie, alt: Kt }),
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
                              onOpenLightbox: (ie, Fe, Ie) => On({ src: ie, alt: Fe, media: Ie }),
                              onAuthorizeMedia: it ? Ki : void 0,
                              onAddToTimeline: tt,
                              onMediaError: (ie, Fe, Ie) => void Po(ie, Fe, Ie)
                            }
                          ),
                          De && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ t.jsx("span", { children: De.summaryZh }),
                            De.status === "applied" && Rn?.(De.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Xn?.(j.messageId), children: "撤销" }),
                            De.pendingActions?.some((ie) => ie.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => He?.(j.messageId), children: "采纳到时间轴" }),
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
                                    checked: !!Ga[j.messageId],
                                    onChange: (ie) => {
                                      const Fe = ie.currentTarget.checked;
                                      Fs((Ie) => ({ ...Ie, [j.messageId]: Fe }));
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
                                  onClick: () => Pn?.(j.messageId, !!Ga[j.messageId]),
                                  children: `全部上轨（共 ${De.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            De.pendingMediaAuthorizations?.map((ie) => /* @__PURE__ */ t.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (Fe) => {
                                  Fe.preventDefault(), Jn?.(j.messageId, ie.requestId, new FormData(Fe.currentTarget).has("directory"));
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: ie.title ?? ie.fileName }),
                                  /* @__PURE__ */ t.jsx("small", { title: ie.filePath, children: ie.filePath }),
                                  /* @__PURE__ */ t.jsxs("small", { children: [
                                    { video: "视频", audio: "音频", image: "图片" }[ie.mediaKind],
                                    " · ",
                                    ie.sizeBytes.toLocaleString(),
                                    " B · ",
                                    ie.targetTrack ?? (ie.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                    " · ",
                                    ie.startFrame !== void 0 ? `${ie.startFrame} 帧` : ie.startSec !== void 0 ? `${ie.startSec} 秒` : "轨道末尾"
                                  ] }),
                                  /* @__PURE__ */ t.jsxs("label", { children: [
                                    /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                    " 同时授权所在输出目录"
                                  ] }),
                                  /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Jn, children: "确认授权并导入时间轴" })
                                ]
                              },
                              ie.requestId
                            )),
                            De.pendingActions?.map((ie, Fe) => ie.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              ie.prompt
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
                          (j.orcaChatId ?? U?.orcaChatId) && (Kn || U?.state === "blocked" && nt?.(j.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            Kn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${j.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: nn[j.messageId] ?? "",
                                    onChange: (ie) => {
                                      const Fe = ie.target.value;
                                      bt((Ie) => ({ ...Ie, [j.messageId]: Fe }));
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
                                      const ie = j.orcaChatId ?? U?.orcaChatId ?? "", Fe = (nn[j.messageId] ?? "").trim() || "同意继续";
                                      jn && ie ? jn({
                                        kind: "chat_waiting_reply",
                                        environmentId: U?.orcaChatEnvironment ?? K,
                                        sessionId: ie,
                                        replyText: Fe
                                      }) : qe && qe({ content: Fe }), bt((Ie) => ({ ...Ie, [j.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            U?.state === "blocked" && nt?.(j.messageId) && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => Xt?.(j.messageId),
                                children: "重试获取回复"
                              }
                            )
                          ] }),
                          Se && /* @__PURE__ */ t.jsxs("div", { role: "error" in Se ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                            "error" in Se ? `未能投递至执行引擎：${Se.error}` : `已投递 · 回执：${Se.messageId}`,
                            "error" in Se && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                              /* @__PURE__ */ t.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "recovery-retry-btn",
                                  onClick: () => {
                                    Et ? Et(j, { kind: "retry", labelZh: "一键重试投递" }) : Jt?.(j);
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
                                    Et ? Et(j, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Jt?.(j);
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
                                    Et ? Et(j, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (wt(), Ge(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          j.attachments && j.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: j.attachments.map((ie) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            ie.displayName
                          ] }, ie.attachmentId)) }),
                          (U?.thinkingSummary || rs.length > 0) && !ct && /* @__PURE__ */ t.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${j.messageId}`,
                                "aria-expanded": Te,
                                onClick: () => qa((ie) => ({
                                  ...ie,
                                  [j.messageId]: !ie[j.messageId]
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
                                        rs.length > 0 ? `（${rs.length} 段）` : ""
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
                                children: rs.length > 0 ? rs.map((ie) => /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Ua(ie.label) ?? ie.label }, ie.stepId)) : /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Ua(U?.thinkingSummary) ?? U?.thinkingSummary })
                              }
                            )
                          ] }),
                          U?.artifactLinks && U.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${j.messageId}`,
                              children: U.artifactLinks.map((ie) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                                ie.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                ie.labelZh
                              ] }, ie.artifactId))
                            }
                          ),
                          U && !U.orcaChatId && (U.state === "working" || U.state === "thinking" || U.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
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
                  te.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: te.map((j) => {
                    const U = Ba(j);
                    return /* @__PURE__ */ t.jsx(
                      $r,
                      {
                        locale: n,
                        snapshot: j,
                        errorMessage: pt?.[U] ?? null,
                        onResolve: Qt
                      },
                      U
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
                      const L = l.chosenChannel === "local_motion_graphic_ae";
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
                                className: L ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: L ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((te) => $s(te)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              Sn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: Sn.map((l) => {
                const y = l.conflictId ? C.find(
                  (te) => te.conflictId === l.conflictId
                ) ?? null : null, L = (l.planId && N?.planId === l.planId, N);
                return /* @__PURE__ */ t.jsx(
                  ql,
                  {
                    locale: n,
                    card: l,
                    activePlan: L,
                    conflictSession: y,
                    autoApprovePolicy: I,
                    conflictAuditLog: E,
                    rolledBackAuditIds: A,
                    activeCompareCandidateId: c,
                    errorMessage: l.providerBudgetRequest ? Ds ?? f : null,
                    actionPending: !!(na?.has(l.decisionId) || $a.has(l.decisionId)),
                    onSelectOption: (te, j, U) => Os(te, j, U),
                    onFreeformReply: (te, j) => ut?.(te, j),
                    onToggleSplitComparePatch: st,
                    onToggleAutoApprovePolicy: mt,
                    onRollbackConflictAudit: et
                  },
                  l.decisionId
                );
              }) }),
              as && et && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      as.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      as.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => et(as.auditId),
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
                    const y = fd(l.authorBotId), L = o === l.patchId;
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
                                onClick: () => Ka(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${L ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => Ut(l.patchId),
                                children: L ? "退出对比" : "分屏对比"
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
                                onClick: () => Ht(l.patchId),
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
            ref: Bs,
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
                  open: en,
                  locale: n,
                  permissionMode: g,
                  budgetGuard: h,
                  projectSpentUsd: vs,
                  costLedger: p,
                  vaultRecords: v,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: bn,
                  onUpdateBudgetCap: pa,
                  onOpenModelSettings: Hn
                }
              ),
              /* @__PURE__ */ t.jsx(
                hc,
                {
                  open: Ye,
                  locale: n,
                  onPickAttachment: () => {
                    wt(), Ze ? zs(Ze) : Ya.current?.click();
                  },
                  onTriggerMention: () => {
                    const l = Zt.current;
                    if (wt(), !l) return;
                    l.focus();
                    const { selectionStart: y, selectionEnd: L } = l, te = ft.slice(0, y), j = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), U = j + ft.slice(L);
                    Pt.current = j.length, Z(U), Ps(U, j.length);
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
                pc,
                {
                  open: Rt,
                  locale: n,
                  members: z,
                  defaultResponderBotId: ia?.botId ?? null,
                  mentionOnly: Gn,
                  onSelectResponder: (l) => {
                    pn?.(!1), zn?.(l), kn(!1);
                  },
                  onSelectMentionOnly: () => {
                    pn?.(!0), kn(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                fc,
                {
                  open: Ce,
                  locale: n,
                  orcaConnected: W,
                  loadingEngines: oe,
                  loadingModels: se,
                  engines: X,
                  models: re,
                  selectedAgentId: Ls?.agentId ?? null,
                  selectedModelId: ka?.modelId ?? null,
                  selectedEffort: H,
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
                  memberName: Ss.get(Gt ?? ia?.botId ?? "") ?? ra,
                  members: z,
                  selectedMemberId: Gt ?? ia?.botId ?? null,
                  onSelectMember: (l) => {
                    Mn?.(l), ma?.(l);
                  },
                  environments: R,
                  activeEnvironmentId: K,
                  sessions: Gt && Le ? Le[Gt] ?? [] : xe,
                  activeSessionId: yt,
                  loading: wn,
                  onClose: () => be(!1),
                  onSelectEnvironment: _,
                  onSelectSession: (l) => {
                    Mt?.(l), be(!1);
                  },
                  onInspectSession: qn ? (l) => {
                    const y = Gt ?? ia?.botId ?? null;
                    be(!1), y && (D(y), Ws(y, l));
                  } : void 0,
                  onCreateNewSession: () => {
                    Ma?.(), be(!1);
                  },
                  onRenameSession: (l, y) => ha?.(l, y)
                }
              ),
              !Ze && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: Ya,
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
              Vt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", _e], ["BOTS", We]].map(([l, y]) => y.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: l }),
                    y.map((L, te) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${L.botId}`,
                        "data-testid": `mention-option-${L.botId}`,
                        "aria-selected": $t[Math.max(Ot, 0)]?.botId === L.botId,
                        onMouseDown: (j) => j.preventDefault(),
                        onClick: () => zi(L),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${te % 3}`, children: L.botId === "everyone" ? "👥" : L.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: L.displayName }),
                          L.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      L.botId
                    ))
                  ] }, l))
                }
              ),
              Ve && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Qa.slashCommands.map((l) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        Z(`${l.command} `), Re(!1);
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
                const l = Qa.installedSkills.filter(
                  (L) => L.category !== "director" && !sr(L.skillId)
                ), y = Qa.installedSkills.filter(
                  (L) => L.category === "director" || sr(L.skillId)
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
                            l.map((L) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${L.skillId}`,
                                onClick: () => {
                                  Z(L.triggerPromptZh), Fn(null), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: L.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: L.descriptionZh })
                                ]
                              },
                              L.skillId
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
                            y.map((L) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${L.skillId}`,
                                onClick: () => {
                                  Z(L.triggerPromptZh), Fn(L.skillId), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: L.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: L.descriptionZh })
                                ]
                              },
                              L.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                Nn && (() => {
                  const l = Qa.installedSkills.find(
                    (y) => y.skillId === Nn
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
                              l?.labelZh ?? Nn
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
                              onClick: () => pe(
                                (y) => y.filter(
                                  (L) => L.attachmentId !== l.attachmentId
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
                ln.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      ln.length,
                      "）：",
                      ln[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: Zt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${ra}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ft,
                    "aria-autocomplete": "list",
                    "aria-controls": Vt ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Vt && Ot >= 0 ? `mention-option-${$t[Ot]?.botId}` : void 0,
                    onChange: (l) => {
                      _o(l.target.value, l.target.selectionStart), To(l.target);
                    },
                    onSelect: (l) => {
                      const y = l.currentTarget;
                      y.selectionStart === y.selectionEnd && !y.value.startsWith("/") ? Ps(y.value, y.selectionStart) : Ft(void 0);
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
                              wt(), kn(l);
                            },
                            children: n === "zh-CN" ? `回复：${Gn ? "仅 @" : ra} ▾` : `Replies: ${Gn ? "Mentions" : ra} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${ws ? "ovs-composer-budget-local" : ""} ${en ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": ws ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${ss}` : `Guardrail & budget: ${ss}`,
                            "aria-expanded": en,
                            title: ws ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${h.runCostCapUsd.toFixed(2)} · 工程 ${ss}）`,
                            onClick: () => {
                              const l = !en;
                              wt(), tn(l);
                            },
                            children: [
                              "🛡 ",
                              ss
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
                            disabled: !Ns,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ce,
                            title: Li,
                            onClick: () => {
                              if (!Ns) return;
                              const l = !Ce;
                              wt(), Ge(l);
                            },
                            children: [
                              Li,
                              Ns ? " ▾" : ""
                            ]
                          }
                        ),
                        Aa ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Aa.turnTrace?.workerLinks?.length || !Aa.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => at?.(Aa.messageId),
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
                              onClick: () => ys("queue"),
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
                              onClick: () => ys("steer_now"),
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
                          wt(), l && cn?.(), be(l);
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
                          wt(), l && cn?.(), be(l);
                        },
                        children: [
                          "👥 ",
                          B || J || Zs,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: ks ? ks.title : ns,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ts?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ks ? ks.title : ts?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
}), So = [400, 1200, 2500], _s = So.length;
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
const Fi = 0.25, Oi = 4, mi = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], zr = [0.5, 1, 1.5, 2, 3], xd = 960, yd = 540, Io = 480, wo = 270, Lr = Io, Hr = wo, Mo = 4;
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
    if (!(r.kind !== "video" && r.kind !== "audio" || !la(r)))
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
  const c = Math.min(s / r, a / o), f = r * c, g = o * c, h = (s - f) / 2, p = (a - g) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, h, p, f, g), !0;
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
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ps(e && n ? i : s) });
}
function Ur(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(Fi, Math.min(Oi, e));
  return Math.round(n * 100) / 100;
}
function Wr(e, n) {
  if (n === "in")
    return mi.find((a) => a > e + 1e-4) ?? Oi;
  for (let s = mi.length - 1; s >= 0; s -= 1) {
    const a = mi[s];
    if (a < e - 1e-4)
      return a;
  }
  return Fi;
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
  const s = Rs(e.rate), a = Rs(n);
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
    (c) => c.kind === "video" && la(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !i || c.solo), o = [];
  for (const c of r) {
    const f = c.clips.find((g) => {
      if (!g.enabled || jd(g)) return !1;
      const h = s - ge(g.timelineStart);
      return h >= 0 && h < ge(g.sourceRange.duration);
    });
    f && o.push({
      track: c,
      clip: f,
      sourceOffset: s - ge(f.timelineStart)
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
      const f = o[c + 3] ?? 0;
      if (f === 0) continue;
      if (f === 255) {
        i[c] = o[c], i[c + 1] = o[c + 1], i[c + 2] = o[c + 2], i[c + 3] = 255;
        continue;
      }
      const g = f / 255, h = (i[c + 3] ?? 0) / 255, p = g + h * (1 - g);
      p <= 0 || (i[c] = Math.round((o[c] * g + i[c] * h * (1 - g)) / p), i[c + 1] = Math.round((o[c + 1] * g + i[c + 1] * h * (1 - g)) / p), i[c + 2] = Math.round((o[c + 2] * g + i[c + 2] * h * (1 - g)) / p), i[c + 3] = Math.round(p * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function jo(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Kr(e, n) {
  const s = Math.max(0, ge(n)), a = e.filter(
    (c) => c.kind === "audio" && la(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !c.muted && (!i || c.solo)), o = [];
  for (const c of r) {
    const f = typeof c.volumeDb == "number" ? c.volumeDb : typeof c.metadata?.volumeDb == "number" ? c.metadata.volumeDb : void 0, g = jo(f), h = Math.max(0, Math.min(1, g));
    for (const p of c.clips) {
      if (!p.enabled || p.mediaRef.kind === "missing") continue;
      const v = ge(p.timelineStart), b = ge(p.sourceRange.duration), N = s - v;
      if (N < 0 || N >= b) continue;
      const S = ge(p.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, N));
      o.push({
        track: c,
        clip: p,
        sourceTimeSec: S,
        gain: g,
        elementVolume: h
      });
    }
  }
  return o;
}
function Za(e) {
  const n = e.tracks.filter(
    (a) => a.kind === "video" && la(a)
  );
  return n.some((a) => a.solo) ? n.filter((a) => a.solo) : n;
}
function qr(e, n, s) {
  const a = Math.max(0, ge(s));
  let i = null;
  for (const b of Za(e)) {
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
  const f = e.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), g = f ? [...f.clips].sort(
    (b, N) => ge(b.timelineStart) - ge(N.timelineStart)
  ) : [], h = g.findIndex((b) => b.id === i.id), p = h > 0 ? g[h - 1] ?? null : null, v = h >= 0 && h < g.length - 1 ? g[h + 1] ?? null : null;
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
          fromSeed: p?.id,
          toSeed: i.id,
          fadeFromBlack: p === null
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
  for (const g of Za(e)) {
    for (const h of g.clips) {
      if (!h.enabled) continue;
      const p = ge(h.timelineStart), v = Math.max(0.04, ge(h.sourceRange.duration)), b = p + v;
      if (i >= p - 1e-4 && i <= b + 1e-4) {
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
    const g = ge(r.timelineStart), h = Math.max(0, i - g), p = Math.min(o.params.durationSec, h);
    return {
      ...o,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: p
    };
  }
  if (a)
    return null;
  const c = Gr(n);
  if (!n || !c)
    return null;
  const f = Math.min(
    c.params.durationSec,
    Math.max(0.35, c.params.durationSec * 0.35)
  );
  return {
    ...c,
    clipId: n.id,
    mode: "audition",
    localTimeSec: f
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
  for (const o of Za(e))
    for (const c of o.clips) {
      if (!c.enabled || !c.mathExplainer) continue;
      const f = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= f - 1e-4 && i <= f + g + 1e-4) {
        const h = rr(c.mathExplainer.templateId);
        return {
          clipId: c.id,
          scene: c.mathExplainer,
          titleZh: h.title,
          titleEn: h.titleEn,
          mode: a ? "playback" : "scrub",
          localTimeSec: Math.min(
            c.mathExplainer.durationSec,
            Math.max(0, i - f)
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
  for (const o of Za(e))
    for (const c of o.clips) {
      if (!c.enabled || !c.motion3D) continue;
      const f = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= f - 1e-4 && i <= f + g + 1e-4) {
        const h = lr(c.motion3D.presetId);
        return {
          clipId: c.id,
          scene: c.motion3D,
          titleZh: h.title,
          titleEn: h.titleEn,
          mode: a ? "playback" : "scrub",
          localTimeSec: Math.min(c.motion3D.durationSec, Math.max(0, i - f))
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
  for (const o of Za(e))
    for (const c of o.clips) {
      if (!c.enabled) continue;
      const f = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= f - 1e-4 && i <= f + g + 1e-4) {
        const h = Jr(c);
        if (h)
          return {
            clipId: c.id,
            ...h,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(h.params.durationSec, Math.max(0, i - f))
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
  resolveMediaPlaybackUrl: f,
  resolveMediaPlaybackUrlDetail: g,
  onInvalidatePlaybackUrl: h,
  previewProxyStatusByUri: p,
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
  isExpanded: W = !1,
  onToggleExpand: P,
  onImportMedia: Q,
  onOpenProject: M,
  onGenerateFirstShot: x,
  onTogglePlay: $,
  onUndo: w,
  onRedo: J,
  onToggleCursorsHidden: R,
  onToggleSplitCompare: K,
  onChangeSplitPosition: _,
  onOpenEditingRoom: X,
  viralityReport: oe = null,
  viralityOverlayOpen: re,
  onToggleViralityOverlay: se
}) {
  const de = Za(a), fe = new Set(de.map((m) => m.id)), H = i?.enabled && !a.tracks.some(
    (m) => (!la(m) || m.kind === "video" && !fe.has(m.id)) && m.clips.some((T) => T.id === i.id)
  ) ? i : null, [me, Ne] = d.useState("16:9"), [Be, xe] = d.useState(!1), [Le, Gt] = d.useState("fit"), [yt, wn] = d.useState(1), [cn, Mn] = d.useState({
    x: 0,
    y: 0
  }), [ma, qn] = d.useState(!1), [Mt, Ma] = d.useState({ width: 0, height: 0 }), ha = d.useRef(null), Gn = d.useRef(null), pn = d.useRef(null), fn = d.useRef(null), jn = d.useRef(null), Et = d.useRef(null), Tn = d.useRef(null), ln = d.useRef(null), _n = d.useRef(null), nt = d.useRef(null), Xt = d.useRef(null), [Rn, Xn] = d.useState(!1), [He, Jn] = d.useState(!1), [Pn, Yn] = d.useState({ status: "idle" }), [Qn, Va] = d.useState(0), [$n, zn] = d.useState(0), [ja, lt] = d.useState({}), [En, Jt] = d.useState({}), [Ze, kt] = d.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), qe = d.useRef(null), at = d.useRef(0), Pe = d.useMemo(() => {
    const m = Object.entries(ja);
    if (m.length === 0) return c;
    const T = { ...c ?? {} };
    for (const [z, ae] of m) {
      const ce = c?.[z];
      ce && ce !== ae.baseUrl || (ae.url ? T[z] = ae.url : delete T[z]);
    }
    return T;
  }, [c, ja]), Lt = d.useRef({
    key: "",
    time: N
  }), ea = d.useCallback((m) => () => {
  }, []), Ka = d.useCallback(() => {
    const m = C ? C() : N;
    if (!I) {
      const We = `paused:${m.value}:${m.rate}`;
      return Lt.current.key !== We && (Lt.current = { key: We, time: m }), Lt.current.time;
    }
    const T = Math.max(0, ge(m)), z = Vr(a, m).map((We) => `${We.track.id}:${We.clip.id}`).join(","), ae = Kr(a.tracks, m).map((We) => `${We.track.id}:${We.clip.id}`).join(","), ce = Zr(a.tracks, m, a.settings.fps).map((We) => We.id).join(","), Ae = qr(a, H, m), Me = !!(Xr(a, H, m, !0) || Qr(a, H, m, !0) || Yr(a, H, m, !0) || eo(a, H, m, !0)), _e = Ae || Me ? `dyn:${m.value}:${m.rate}` : `play:${z}|${ae}|${ce}|${Math.floor(T)}`;
    return Lt.current.key !== _e && (Lt.current = { key: _e, time: m }), Lt.current.time;
  }, [C, N, I, a, H]), ze = d.useSyncExternalStore(
    S ?? ea,
    Ka,
    () => N
  ), Ht = d.useRef(ze);
  Ht.current = C ? C() : N;
  const Ut = d.useRef(null), [Ln, bn] = d.useState(!1), [pa, dt] = d.useState(null), ut = d.useRef(!1), st = d.useRef(null), mt = d.useRef(void 0), et = `${a.id}\0${v ?? ""}\0${a.activeTimelineId ?? ""}`, Je = d.useRef(et), [Hn, At] = d.useState(0), Nt = d.useRef(I);
  Nt.current = I;
  const ye = d.useRef(() => {
  }), dn = d.useRef(() => {
  }), $e = d.useRef(!0), Ta = d.useRef(!0);
  Je.current !== et && (Je.current = et, ut.current = !1, Ut.current = null, st.current = null, mt.current = void 0, Lt.current = { key: "", time: N });
  const ht = d.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  d.useEffect(() => {
    const m = ha.current;
    if (!m) return;
    (() => {
      const ae = m.getBoundingClientRect();
      if (ae.width > 0 && ae.height > 0) {
        const ce = Math.floor(ae.width), Ae = Math.floor(ae.height);
        Ma(
          (Me) => Me.width === ce && Me.height === Ae ? Me : { width: ce, height: Ae }
        );
      }
    })();
    let z = null;
    return typeof ResizeObserver < "u" && (z = new ResizeObserver((ae) => {
      const ce = ae[0];
      if (!ce) return;
      const Ae = Math.floor(ce.contentRect.width), Me = Math.floor(ce.contentRect.height);
      Ae > 0 && Me > 0 && Ma(
        (_e) => _e.width === Ae && _e.height === Me ? _e : { width: Ae, height: Me }
      );
    }), z.observe(m)), () => {
      z?.disconnect();
    };
  }, []);
  const jt = d.useMemo(() => {
    if (Mt.width <= 0 || Mt.height <= 0) return null;
    const m = wd(me), T = Math.max(1, Mt.width - 4), z = Math.max(1, Mt.height - 4), ae = Math.max(1, Math.floor(Math.min(T, z * m))), ce = Math.max(1, Math.floor(ae / m));
    return { width: ae, height: ce };
  }, [Mt.width, Mt.height, me]), gn = Le === "fit" ? 1 : yt, un = Le === "custom" && yt > 1, vn = d.useMemo(() => {
    if (!un) return { maxX: 0, maxY: 0 };
    const m = jt?.width ?? Lr, T = jt?.height ?? Hr, z = Mt.width > 0 ? Mt.width : m, ae = Mt.height > 0 ? Mt.height : T;
    return {
      maxX: Math.max(0, Math.round((m * yt - z) / 2)),
      maxY: Math.max(0, Math.round((T * yt - ae) / 2))
    };
  }, [un, jt, Mt.width, Mt.height, yt]), ta = d.useCallback(
    (m, T) => ({
      x: Math.max(-vn.maxX, Math.min(vn.maxX, Math.round(m))),
      y: Math.max(-vn.maxY, Math.min(vn.maxY, Math.round(T)))
    }),
    [vn.maxX, vn.maxY]
  ), xn = d.useMemo(
    () => un ? ta(cn.x, cn.y) : { x: 0, y: 0 },
    [un, ta, cn.x, cn.y]
  ), An = d.useCallback(() => {
    Gt("fit"), wn(1), Mn({ x: 0, y: 0 });
  }, []), na = d.useCallback((m) => {
    const T = Ur(m);
    Gt("custom"), wn(T), T <= 1 && Mn({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const m = ha.current;
    if (!m) return;
    const T = (z) => {
      if (!(z.ctrlKey || z.metaKey)) return;
      z.preventDefault();
      const ae = z.deltaY < 0 ? 1.2 : 1 / 1.2;
      Gt("custom"), wn((ce) => {
        const Ae = Ur(ce * ae);
        return Ae <= 1 && Mn({ x: 0, y: 0 }), Ae;
      });
    };
    return m.addEventListener("wheel", T, { passive: !1 }), () => {
      m.removeEventListener("wheel", T);
    };
  }, []), d.useEffect(() => () => {
    _n.current?.(), _n.current = null;
  }, []);
  const Yt = d.useMemo(() => Es(b), [b]), Un = d.useMemo(
    () => Zr(
      a.tracks,
      ze,
      a.settings.fps
    ),
    [a.tracks, ze, a.settings.fps]
  ), pt = d.useMemo(
    () => qr(a, H, ze),
    [a, H, ze]
  ), Qt = Math.max(2, Un.reduce((m, T) => m + T.text.split(/\r?\n/).length, 0)), it = ge(ze), tt = (m) => m ? a.tracks.filter(la).flatMap((T) => T.clips).find((T) => T.id === m && T.enabled) : void 0, Ct = d.useMemo(
    () => Vr(a, ze),
    [a, ze]
  ), fa = Ct[0]?.clip, rt = d.useMemo(
    () => r && !I ? [] : Ct.slice(1),
    [r, I, Ct]
  ), Wn = d.useMemo(
    () => r && !I ? [] : Kr(a.tracks, ze),
    [r, I, a.tracks, ze]
  ), _a = d.useMemo(
    () => He ? Wn.map((m) => ({ ...m, elementVolume: 0 })) : Wn,
    [Wn, He]
  ), ft = kl(
    _a,
    I,
    Pe,
    f,
    v,
    h,
    et
  ), Z = r && !I ? H : fa, St = d.useMemo(
    () => Z ? a.tracks.find((m) => m.clips.some((T) => T.id === Z.id)) : void 0,
    [a.tracks, Z]
  ), yn = d.useMemo(
    () => a.tracks.some((m) => m.kind === "audio" && la(m) && m.solo),
    [a.tracks]
  ), Zn = St ? typeof St.volumeDb == "number" ? St.volumeDb : typeof St.metadata?.volumeDb == "number" ? St.metadata.volumeDb : void 0 : void 0, Tt = Math.max(0, Math.min(1, jo(Zn))), Dn = He || !St || St.muted || !la(St) || yn && !St.solo || Tt <= 0, Ue = !!Z, en = !!(Z && !sc(Z) && rt.length === 0), tn = pt?.blendOptions, Ye = Z && (Z.id === tn?.fromSeed || Z.id === tn?.toSeed) ? tn : void 0, _t = Ye ? tt(Z?.id === Ye.fromSeed ? Ye.toSeed : Ye.fromSeed) : void 0, Rt = d.useMemo(
    () => a.nodeGraphs.find((m) => m.id === Z?.nodeGraphId) ?? o,
    [a.nodeGraphs, Z?.nodeGraphId, o]
  ), kn = Z?.metadata?.storyboard === !0, Ce = !!(!G && !Ye && Nd(Rt, Yt) && (!Z || !kn && Z.mediaRef.kind !== "missing")), Ge = !G;
  $e.current = Ce, Ta.current = Ge;
  const ve = Ce ? xd : Io, be = Ce ? yd : wo, u = Z?.mediaRef.uri, D = u ? Pe?.[u] : void 0, F = d.useRef(Ze);
  F.current = Ze;
  const O = d.useCallback(() => {
    qe.current !== null && (clearTimeout(qe.current), qe.current = null), at.current += 1;
  }, []);
  d.useEffect(() => () => {
    O();
  }, [O]), d.useEffect(() => {
    O(), ut.current = !1, Ut.current = null, bn(!1), dt(null), lt({}), Jt({}), kt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const m of [
      pn.current,
      fn.current,
      jn.current,
      Et.current
    ]) {
      const T = m?.getContext("2d");
      m && T && T.clearRect(0, 0, m.width, m.height);
    }
    we.syncLookaheadPins([]);
  }, [et, O]);
  const V = d.useCallback(
    (m) => {
      F.current = m, kt(m);
    },
    []
  ), ne = d.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), Y = d.useRef(null);
  d.useEffect(() => {
    O(), Y.current = null, dt(null), V({ clipId: Z?.id ?? "", uri: u ?? "", phase: "idle", attempt: 0 }), ne.current = {
      clipId: Z?.id ?? "",
      uri: u ?? "",
      url: u ? c?.[u] : void 0
    };
  }, [Z?.id, u, O, V]), d.useEffect(() => {
    const m = Z?.id ?? "", T = u ?? "", z = T ? c?.[T] : void 0, ae = ne.current;
    if (ae.clipId !== m || ae.uri !== T) {
      ne.current = { clipId: m, uri: T, url: z };
      return;
    }
    if (z && z !== ae.url) {
      ne.current = { clipId: m, uri: T, url: z }, T && (Jt((Me) => {
        if (!Me[T]) return Me;
        const _e = { ...Me };
        return delete _e[T], _e;
      }), lt((Me) => {
        if (!(T in Me)) return Me;
        const _e = { ...Me };
        return delete _e[T], _e;
      }));
      const ce = Y.current;
      if (!!(ce && ce.clipId === m && ce.uri === T && ce.gen === at.current && (ce.resolvedUrl === void 0 || ce.resolvedUrl === z))) {
        ce?.resolvedUrl === z && (Y.current = null);
        return;
      }
      O(), Y.current = null, dt(null), V({ clipId: m, uri: T, phase: "idle", attempt: 0 });
    }
  }, [Z?.id, u, c, O, V]), mt.current !== Z?.id && (mt.current && Z?.id && Z.mediaRef.kind !== "missing" && !kn ? st.current = {
    clipId: Z.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : st.current = null, mt.current = Z?.id), (!Z || Z.mediaRef.kind === "missing" || pa === Z.id) && (ut.current = !1);
  const he = d.useCallback(
    async (m, T = !0) => {
      if (h)
        return await h(m, { forceRefresh: T });
      if (g)
        return await g(m, { forceRefresh: T });
      if (f)
        try {
          const z = await f(m);
          return z ? { uri: m, playbackUrl: z } : { uri: m, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (z) {
          const ae = (z instanceof Error ? z.message : String(z ?? "")).toUpperCase(), ce = ae.includes("UNAUTHORIZED") || ae.includes("SANDBOX_VIOLATION") || ae.includes("INVALID_FILE_PATH") ? "unauthorized" : ae.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: m, playbackUrl: null, cause: ce, message: z instanceof Error ? z.message : String(z) };
        }
      return { uri: m, playbackUrl: null, cause: "unknown" };
    },
    [h, g, f]
  ), Ee = d.useCallback(
    (m, T, z, ae = "decode_failed") => {
      if (z >= _s) {
        Y.current = null, V({
          clipId: m.id,
          uri: T,
          phase: "failed",
          attempt: _s,
          cause: ae
        });
        return;
      }
      O();
      const ce = at.current, Ae = z + 1;
      V({
        clipId: m.id,
        uri: T,
        phase: "retrying",
        attempt: Ae,
        cause: ae
      });
      const Me = So[z];
      qe.current = setTimeout(() => {
        qe.current = null, at.current === ce && (Y.current = { clipId: m.id, uri: T, gen: ce }, he(T, !0).then((_e) => {
          if (at.current === ce) {
            if (_e.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(_e.playbackUrl)) {
              Y.current?.gen === ce && (Y.current.resolvedUrl = _e.playbackUrl), h || lt((We) => ({
                ...We,
                [T]: { url: _e.playbackUrl, baseUrl: c?.[T] }
              })), dt(null), zn((We) => We + 1);
              return;
            }
            if (Y.current = null, _e.cause === "transcoding") {
              Jt((We) => ({ ...We, [T]: !0 })), V({
                clipId: m.id,
                uri: T,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (_e.cause === "unauthorized") {
              V({
                clipId: m.id,
                uri: T,
                phase: "failed",
                attempt: Ae,
                cause: "unauthorized"
              });
              return;
            }
            Ee(m, T, Ae, _e.cause ?? ae);
          }
        }));
      }, Me);
    },
    [O, he, h, c, V]
  ), ee = d.useCallback(
    (m) => {
      bn(m), m && (O(), Y.current = null, dt(null), V({ clipId: Z?.id ?? "", uri: u ?? "", phase: "idle", attempt: 0 }), u && Jt((T) => {
        if (!T[u]) return T;
        const z = { ...T };
        return delete z[u], z;
      }));
    },
    [O, Z?.id, u, V]
  ), ke = d.useCallback(() => {
    Nt.current || (($e.current || Ta.current) && ye.current(), $e.current || dn.current());
  }, []), It = d.useCallback(
    (m) => {
      if (!Z?.id) return;
      const T = m?.uri ?? Z.mediaRef.uri, z = m?.url ?? D;
      if (z && we.evictByUrl(z), dt(Z.id), Z.mediaRef.kind === "missing") return;
      if (!!!(h || g || f)) {
        V({ clipId: Z.id, uri: T, phase: "idle", attempt: 0 });
        return;
      }
      if (!h && T && lt((Me) => ({
        ...Me,
        [T]: { url: null, baseUrl: c?.[T] }
      })), m?.cause === "unauthorized") {
        O(), Y.current = null, V({
          clipId: Z.id,
          uri: T,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const ce = F.current;
      if (ce.clipId === Z.id && ce.uri === T && ce.phase === "retrying" && qe.current !== null)
        return;
      Y.current = null;
      const Ae = ce.clipId === Z.id && ce.uri === T ? ce.attempt : 0;
      Ee(Z, T, Ae, m?.cause ?? "decode_failed");
    },
    [
      Z,
      D,
      h,
      g,
      f,
      c,
      O,
      Ee,
      V
    ]
  ), Dt = d.useCallback(() => {
    if (!Z || Z.mediaRef.kind === "missing") return;
    const m = Z.mediaRef.uri;
    O(), Y.current = null;
    const T = at.current;
    D && we.evictByUrl(D), dt(null), V({ clipId: Z.id, uri: m, phase: "retrying", attempt: 0 }), h || lt((z) => ({
      ...z,
      [m]: { url: null, baseUrl: c?.[m] }
    })), he(m, !0).then((z) => {
      at.current === T && (z.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(z.playbackUrl) ? (h || lt((ae) => ({
        ...ae,
        [m]: { url: z.playbackUrl, baseUrl: c?.[m] }
      })), dt(null), V({ clipId: Z.id, uri: m, phase: "idle", attempt: 0 }), zn((ae) => ae + 1)) : z.cause === "transcoding" ? (Jt((ae) => ({ ...ae, [m]: !0 })), V({ clipId: Z.id, uri: m, phase: "idle", attempt: 0 })) : (dt(Z.id), V({
        clipId: Z.id,
        uri: m,
        phase: "failed",
        attempt: _s,
        cause: z.cause ?? "missing_file"
      })));
    });
  }, [
    Z,
    D,
    O,
    h,
    c,
    he,
    V
  ]), Wt = d.useCallback(() => {
    ht.current.getImageDataCallCount += 1;
  }, []), nn = Tr(
    Z,
    Z ? it - ge(Z.timelineStart) : 0,
    I,
    Dn,
    ve,
    be,
    Pe,
    f,
    v,
    en,
    {
      volume: Tt,
      onAudioStatus: Yn,
      retrySignal: Qn,
      mediaReloadSignal: $n,
      suppressAutoResolve: !!(Z?.id && Ze.clipId === Z.id && Ze.phase !== "idle"),
      zeroCopy: Ce,
      liveHandleRef: Ut,
      onReadyChange: ee,
      onFrameAvailable: ke,
      onError: It,
      onGetImageDataCall: Wt
    }
  ), bt = ft.status === "error" ? ft : Pn.status === "error" ? Pn : ft.status === "blocked" ? ft : Pn.status === "blocked" ? Pn : { status: "idle" }, ot = d.useCallback(() => {
    ft.retryAudioPlayback(), Va((m) => m + 1);
  }, [ft.retryAudioPlayback]), pe = d.useCallback(() => {
    At((m) => m + 1);
  }, []), le = xl(
    Ge ? rt : [],
    I,
    Pe,
    f,
    v,
    Ge,
    pe,
    ke,
    h,
    et
  ), Qe = yl(
    Ge ? [] : rt,
    I,
    ve,
    be,
    Pe,
    f,
    v,
    Wt,
    h,
    et
  ), ue = pt?.transition.durationSec ?? 0, Oe = _t ? ge(_t.sourceRange.duration) : 0, Ve = (_t?.id === Ye?.fromSeed ? Oe - ue : 0) + ue * (Ye?.progress ?? 0), Re = Tr(
    _t?.id !== Z?.id ? _t : null,
    Ve,
    !1,
    !0,
    ve,
    be,
    Pe,
    f,
    v,
    !1,
    {
      onGetImageDataCall: Wt
    }
  ), gt = d.useMemo(() => ({
    ...Z && !Ce ? { [Z.id]: nn ?? bi(Z, ve, be) } : {},
    ..._t && !Ce ? { [_t.id]: Re ?? bi(_t, ve, be) } : {}
  }), [Z, nn, _t, Re, Ce, ve, be]), Xe = Ce ? !!(Z && pa !== Z.id && (Ln || ut.current)) : !!(so(Z?.id, gt, Ye) || kn), Nn = Ce ? Xe ? "true" : void 0 : nn ? "true" : void 0;
  d.useEffect(() => {
    const m = Ce && !!Ut.current?.ready;
    I && Ue && !Xe && !m && Z?.mediaRef.kind !== "missing" && (ht.current.notReadyFlashCount += 1);
  }, [I, Ue, Xe, Ce, Z?.mediaRef.kind]);
  const Fn = !!(u && (p?.[u] === "pending" || En[u]) && !Xe), an = !!(Z && Ze.clipId === Z.id && Ze.phase === "retrying"), Ft = d.useMemo(() => {
    if (!Z || Z.mediaRef.kind === "missing" || Ze.clipId !== Z.id || Ze.phase !== "failed") return null;
    const m = Ze.cause ?? "decode_failed", T = gd(m), z = vd(Z.mediaRef.uri);
    return {
      clipId: Z.id,
      clipName: Z.name,
      fileName: z,
      uri: Z.mediaRef.uri,
      cause: m,
      causeLabelZh: T,
      messageZh: `素材「${Z.name}」(${z}) 加载失败：${T}`
    };
  }, [Z, Ze]);
  d.useEffect(() => {
    const m = /* @__PURE__ */ new Set();
    if (Pe) {
      const T = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((z) => z.tracks)
      ];
      for (const z of T)
        for (const ae of z.clips) {
          const ce = Pe[ae.mediaRef.uri];
          ce && m.add(ce);
          for (const Ae of ae.takes) {
            const Me = Pe[Ae.mediaRef.uri];
            Me && m.add(Me);
          }
        }
    }
    we.pruneUnusedUrls(m);
  }, [a.tracks, a.timelines, Pe]);
  const Ot = d.useCallback(
    (m) => {
      if (!Pe) return;
      const T = Cd(a.tracks, m, Mo), z = [];
      for (const ae of T) {
        const ce = Pe[ae.uri];
        !ce || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(ce) || z.push({
          pinId: ae.pinId,
          url: ce,
          kind: ae.kind,
          seekTimeSec: ae.sourceStartSec
        });
      }
      we.syncLookaheadPins(z);
    },
    [a.tracks, Pe]
  );
  d.useEffect(() => {
    Ot(it);
  }, [Ot, it]);
  const Bt = d.useMemo(
    () => Xr(
      a,
      H,
      ze,
      I
    ),
    [a, H, ze, I]
  ), Cn = d.useMemo(
    () => Qr(a, H, ze, I),
    [a, H, ze, I]
  ), sn = d.useMemo(
    () => Yr(
      a,
      H,
      ze,
      I
    ),
    [a, H, ze, I]
  ), Pt = d.useMemo(
    () => eo(
      a,
      H,
      ze,
      I
    ),
    [a, H, ze, I]
  ), ba = d.useMemo(() => {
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
        graph: T.nodeGraphs.find((ae) => ae.id === o.id) ?? T.nodeGraphs[0] ?? o,
        luts: Es(T.luts),
        label: m.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Yt,
        label: m.summaryZh ?? "Bot 新方案"
      };
    }
  }, [G, o, B, a, Yt]);
  d.useEffect(() => {
    if (Ce) {
      Xn(!1), Tn.current?.dispose(), ln.current?.dispose(), Tn.current = null, ln.current = null;
      return;
    }
    let m = !1;
    Xn(!1);
    const T = ur(), z = ur();
    return Tn.current = T, ln.current = z, Promise.all([
      T.initialize(pn.current),
      z.initialize(Et.current)
    ]).then(() => {
      m || Xn(!0);
    }), () => {
      m = !0, T.dispose(), z.dispose(), Tn.current = null, ln.current = null;
    };
  }, [Ce]);
  const aa = d.useCallback(() => {
    if (typeof window > "u") return;
    const m = we.getStats(), T = {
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
  }, [ve, be, Ce]), ga = d.useCallback(() => {
    if (Ce && Z) {
      const m = pn.current, T = Ut.current;
      if (m && T && T.ready && (T.kind === "image" || T.element.readyState >= 2 && !T.element.seeking)) {
        const ae = m.getContext("2d");
        if (ae && Sd(ae, T.element, ve, be, en) && (ut.current = !0, ht.current.zeroCopyDrawCount += 1, st.current && st.current.clipId === Z.id)) {
          const ce = typeof performance < "u" ? performance.now() : Date.now();
          ht.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, ce - st.current.startMs).toFixed(2))
          ), st.current = null;
        }
      }
    } else if (!Z) {
      ut.current = !1;
      const m = pn.current, T = m?.getContext("2d");
      m && T && T.clearRect(0, 0, m.width, m.height);
      const z = Ut.current;
      if (z?.kind === "video")
        try {
          z.element.pause();
        } catch {
        }
    }
    if (Ge) {
      const m = fn.current;
      if (m) {
        const T = m.getContext("2d");
        if (T) {
          T.clearRect(0, 0, ve, be);
          const z = le.current;
          if (z.length > 0) {
            let ae = !1;
            for (const ce of z) {
              if (!(ce.ready && (ce.kind === "image" || ce.element.readyState >= 2 && !ce.element.seeking))) continue;
              const Me = ce.kind === "video" ? ce.element.videoWidth : ce.element.naturalWidth, _e = ce.kind === "video" ? ce.element.videoHeight : ce.element.naturalHeight;
              if (!Me || !_e) continue;
              const We = Math.min(ve / Me, be / _e), $t = Me * We, Vt = _e * We;
              T.drawImage(
                ce.element,
                (ve - $t) / 2,
                (be - Vt) / 2,
                $t,
                Vt
              ), ae = !0;
            }
            ae && (ht.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    aa();
  }, [
    Ce,
    Ge,
    Z,
    ve,
    be,
    en,
    aa
  ]);
  ye.current = ga, d.useEffect(() => {
    if (!Ue) {
      ut.current = !1;
      for (const m of [
        pn.current,
        fn.current,
        jn.current,
        Et.current
      ]) {
        const T = m?.getContext("2d");
        m && T && T.clearRect(0, 0, m.width, m.height);
      }
    }
  }, [Ue]), d.useEffect(() => {
    if (!Ce && !Ge) {
      aa();
      return;
    }
    ga();
  }, [
    Ce,
    Ge,
    Ln,
    Hn,
    rt,
    Z?.id,
    ze,
    ga,
    aa
  ]), d.useEffect(() => {
    if (!I || !Ce && !Ge) return;
    let m = !1, T = 0, z = 0;
    const ae = (ce) => {
      m || (ga(), ce - z >= 250 && (z = ce, Ot(ge(Ht.current))), T = requestAnimationFrame(ae));
    };
    return T = requestAnimationFrame(ae), () => {
      m = !0, cancelAnimationFrame(T);
    };
  }, [I, Ce, Ge, ga, Ot]);
  const qa = d.useCallback(() => {
    Ce || !Rn || !Rt || !Xe || !dr(Rt)?.ok || (mr({
      graph: Rt,
      luts: Yt,
      activeClip: Z ?? null,
      width: ve,
      height: be,
      renderer: Tn.current ?? void 0,
      transitionBlend: Ye,
      decodedFrames: gt
    }), ht.current.rgbaFallbackDrawCount += 1, G && ba && Et.current && (ln.current?.attachFallbackCanvas(Et.current), dr(ba.graph)?.ok && mr({
      graph: ba.graph,
      luts: ba.luts,
      activeClip: Z ?? null,
      width: ve,
      height: be,
      renderer: ln.current ?? void 0,
      transitionBlend: Ye,
      decodedFrames: gt
    })), aa());
  }, [
    Ce,
    Rn,
    Xe,
    Rt,
    Yt,
    Z,
    gt,
    ze,
    ve,
    be,
    G,
    ba,
    Ye,
    aa
  ]);
  dn.current = qa, d.useEffect(() => {
    qa();
  }, [qa]), d.useEffect(() => {
    if (Ge) return;
    const m = fn.current;
    if (!m) return;
    const T = m.getContext("2d");
    if (!T) return;
    if (rt.length === 0) {
      T.clearRect(0, 0, ve, be);
      return;
    }
    const z = rt.map((Ae) => Qe[Ae.clip.id]), ae = Td(ve, be, z);
    if (T.clearRect(0, 0, ve, be), !ae) return;
    const ce = typeof T.createImageData == "function" ? T.createImageData(ve, be) : new ImageData(ve, be);
    ce.data.set(ae.data), T.putImageData(ce, 0, 0);
  }, [Ge, rt, Qe, ve, be]), d.useEffect(() => {
    const m = jn.current;
    if (!m) return;
    const T = m.getContext("2d");
    if (!T) return;
    if (sn) {
      const ae = Cc({
        scene: sn.scene,
        timeSec: sn.localTimeSec,
        width: ve,
        height: be
      });
      js(T, ae);
      return;
    }
    if (Cn) {
      const ae = Sc({
        scene: Cn.scene,
        timeSec: Cn.localTimeSec,
        width: ve,
        height: be
      });
      js(T, ae);
      return;
    }
    if (Pt) {
      const ae = Ic({
        templateId: Pt.templateId,
        timeSec: Pt.localTimeSec,
        params: Pt.params,
        width: ve,
        height: be
      });
      js(T, ae);
      return;
    }
    if (!Bt) {
      T.clearRect(0, 0, ve, be);
      return;
    }
    const z = wc({
      templateId: Bt.templateId,
      timeSec: Bt.localTimeSec,
      params: Bt.params,
      width: ve,
      height: be
    });
    js(T, z);
  }, [sn, Cn, Pt, Bt, ve, be]);
  const vt = (m) => {
    const T = Gn.current;
    if (!T) return;
    const z = T.getBoundingClientRect();
    if (z.width <= 0) return;
    const ae = Math.round(
      Math.max(0, Math.min(100, (m - z.left) / z.width * 100))
    );
    _(ae);
  }, On = (m) => {
    if (m.stopPropagation(), m.preventDefault(), Xt.current = m.pointerId, xe(!0), typeof m.currentTarget.setPointerCapture == "function")
      try {
        m.currentTarget.setPointerCapture(m.pointerId);
      } catch {
      }
    vt(m.clientX);
  }, fs = (m) => {
    Be && (Xt.current !== null && typeof m.pointerId == "number" && m.pointerId !== Xt.current || (m.stopPropagation(), vt(m.clientX)));
  }, Ra = (m) => {
    if (Be && !(Xt.current !== null && typeof m.pointerId == "number" && m.pointerId !== Xt.current) && (m.stopPropagation(), Xt.current = null, xe(!1), typeof m.currentTarget.releasePointerCapture == "function"))
      try {
        m.currentTarget.releasePointerCapture(m.pointerId);
      } catch {
      }
  }, Ds = (m) => {
    if (!un || typeof m.button == "number" && m.button !== 0 || m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]'))
      return;
    m.preventDefault(), _n.current?.(), _n.current = null;
    const T = m.currentTarget, z = m.pointerId;
    if (nt.current = z, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(z);
      } catch {
      }
    const ae = m.clientX, ce = m.clientY, Ae = xn.x, Me = xn.y, _e = (Vt) => {
      const hn = Vt;
      if (nt.current !== null && typeof hn.pointerId == "number" && hn.pointerId !== nt.current || !Number.isFinite(hn.clientX) || !Number.isFinite(hn.clientY))
        return;
      const Vn = hn.clientX - ae, xs = hn.clientY - ce;
      Mn(ta(Ae + Vn, Me + xs));
    }, We = () => {
      if (nt.current = null, typeof window < "u" && (window.removeEventListener("pointermove", _e), window.removeEventListener("pointerup", $t), window.removeEventListener("pointercancel", $t), window.removeEventListener("blur", $t)), typeof T.releasePointerCapture == "function")
        try {
          T.releasePointerCapture(z);
        } catch {
        }
    }, $t = (Vt) => {
      Vt.type !== "blur" && nt.current !== null && typeof Vt.pointerId == "number" && Vt.pointerId !== nt.current || (_n.current = null, We(), qn(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", _e), window.addEventListener("pointerup", $t), window.addEventListener("pointercancel", $t), window.addEventListener("blur", $t)), _n.current = We, qn(!0);
  }, mn = Math.max(0, Math.min(100, k)), Ga = io(a).length, Fs = Le === "custom" && zr.some((m) => Math.abs(m - yt) < 1e-4), zt = Le === "fit" ? "fit" : String(yt), [$a, sa] = d.useState(!1), [Xa, Ja] = d.useState(!1), Sn = re ?? Xa, Os = I === !0 && !$a && !Sn, bs = () => {
    se ? se() : Ja((m) => !m);
  }, va = a.tracks.filter((m) => m.kind === "video"), Ea = va.some((m) => m.clips.length > 0) && va.every((m) => da(m)), xa = (m) => {
    const T = ge(m.timelineStart), z = ge(m.sourceRange.duration);
    return it >= T && it < T + z;
  }, gs = va.some(
    (m) => da(m) && m.clips.some(xa)
  ), Zt = va.some(
    (m) => !da(m) && m.clips.some((T) => !T.enabled && xa(T))
  ), Ya = !Ue && (Ea || gs || Zt), vs = {
    ...jt ? {
      width: `${jt.width}px`,
      height: `${jt.height}px`
    } : {},
    ...Le === "custom" ? {
      transform: `translate3d(${xn.x}px, ${xn.y}px, 0) scale(${gn})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: H?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: Le === "custom" && yt <= Fi,
                  onClick: () => na(Wr(gn, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": n === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: zt,
                  onChange: (m) => {
                    const T = m.target.value;
                    T === "fit" ? An() : na(Number(T));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    Le === "custom" && !Fs && /* @__PURE__ */ t.jsxs("option", { value: String(yt), children: [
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
                  disabled: Le === "custom" && yt >= Oi,
                  onClick: () => na(Wr(gn, "in")),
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
                className: `btn btn-secondary btn-compact ${W ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": W,
                title: W ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => P?.(),
                children: W ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Ga && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => Q?.(),
            children: [
              "含未绑定占位分镜 (",
              Ga,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              ref: ha,
              className: `aio-viewport-stage-box ${un ? "aio-viewport-pannable" : ""} ${ma ? "aio-viewport-panning" : ""} ${Os ? "aio-viewport-stage-playing-clean" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-layer-mask-pill aio-virality-pill ${Sn ? "aio-layer-mask-pill-active" : ""}`,
                    "data-testid": "preview-virality-overlay-toggle",
                    "aria-pressed": Sn,
                    style: { position: "absolute", top: 10, right: 10, zIndex: 7 },
                    onPointerDown: (m) => m.stopPropagation(),
                    onDoubleClick: (m) => m.stopPropagation(),
                    onClick: (m) => {
                      m.stopPropagation(), bs();
                    },
                    children: n === "zh-CN" ? "热力/安全区" : "Heatmap/Safe"
                  }
                ),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Gn,
                    className: `aio-viewport-frame aio-aspect-${me.replace(":", "-")}`,
                    "data-testid": "preview-viewport-frame",
                    "data-all-video-hidden": Ea ? "true" : "false",
                    "data-preview-zoom-mode": Le,
                    "data-preview-zoom-scale": gn.toFixed(2),
                    "data-preview-pan-x": String(xn.x),
                    "data-preview-pan-y": String(xn.y),
                    style: vs,
                    onDragOver: (m) => {
                      !Ue && Q && m.dataTransfer.types.includes("Files") && m.preventDefault();
                    },
                    onDrop: (m) => {
                      !Ue && Q && m.dataTransfer.files.length && (m.preventDefault(), Q(Array.from(m.dataTransfer.files)));
                    },
                    onPointerDown: Ds,
                    onDoubleClick: (m) => {
                      m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]') || An();
                    },
                    children: [
                      !Ue && !Ya && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                        /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary",
                              "data-testid": "blank-import-media",
                              disabled: !Q,
                              onClick: () => Q?.(),
                              children: "+ 导入本地素材"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: x, children: "AI 生成首镜" }),
                          M && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: M, children: "打开工程" })
                        ] }),
                        /* @__PURE__ */ t.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                      ] }),
                      Ue && !Xe && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: Z?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : Fn ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                        "素材未就绪或待解码 · ",
                        /* @__PURE__ */ t.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                      ] }) : an ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: pn,
                          width: ve,
                          height: be,
                          className: "aio-preview-canvas",
                          "data-testid": "compositor-preview-canvas",
                          "data-storyboard": Z?.metadata?.storyboard === !0 ? Z.name : void 0,
                          "data-decoded-media": Nn,
                          "data-active-transition-preset": pt?.transition.presetId ?? "",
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
                          "data-motion-template": Bt?.templateId ?? "",
                          "data-motion-window-mode": Bt?.mode ?? "",
                          hidden: !Ue,
                          "aria-hidden": "true"
                        }
                      ),
                      Ue && pt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill",
                          "data-testid": "preview-live-transition-badge",
                          children: n === "zh-CN" ? `转场 · ${pt.displayNameZh} ${Math.round(pt.progress * 100)}%` : `Transition · ${pt.displayNameEn} ${Math.round(pt.progress * 100)}%`
                        }
                      ),
                      Ue && !pt && sn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-math-explainer-badge",
                          children: n === "zh-CN" ? `公式动效 · ${sn.titleZh}` : `Math Motion · ${sn.titleEn}`
                        }
                      ),
                      Ue && !pt && !sn && Cn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-3d-badge",
                          children: n === "zh-CN" ? `3D · ${Cn.titleZh}` : `3D · ${Cn.titleEn}`
                        }
                      ),
                      Ue && !pt && !sn && !Cn && Pt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-programmatic-badge",
                          children: n === "zh-CN" ? `编程动效 · ${Pt.titleZh}` : `Motion Canvas · ${Pt.titleEn}`
                        }
                      ),
                      Ue && !pt && !sn && !Cn && !Pt && Bt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-motion-badge",
                          children: n === "zh-CN" ? `动效 · ${Bt.nameZh}` : `Motion · ${Bt.nameEn}`
                        }
                      ),
                      (Ue || Ya) && Un.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-subtitle-overlay",
                          "data-testid": "preview-subtitle-overlay",
                          "aria-live": "polite",
                          children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Qt > 2 ? {
                            WebkitLineClamp: Qt,
                            fontSize: `${10.5 / Qt}cqh`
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
                                  m.stopPropagation(), sa((T) => !T);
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
                      Sn && /* @__PURE__ */ t.jsxs(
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
                                  background: oe?.attentionHeatmap?.peakHotspots?.length ? `radial-gradient(circle at ${Math.round(oe.attentionHeatmap.peakHotspots[0].xNorm * 100)}% ${Math.round(oe.attentionHeatmap.peakHotspots[0].yNorm * 100)}%, rgba(239, 68, 68, 0.30), rgba(245, 158, 11, 0.18) 32%, rgba(56, 189, 248, 0.10) 64%, transparent 86%)` : "radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.24), rgba(56, 189, 248, 0.12) 45%, transparent 78%)"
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
                                children: oe?.dualBrainGate ? `${oe.dualBrainGate.releaseVerdict} · Hook ${oe.hookScore ?? 0}` : n === "zh-CN" ? "底部文案/安全区" : "Safe-Zone Bottom"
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
                                style: { clipPath: `inset(0 0 0 ${mn}%)` },
                                children: /* @__PURE__ */ t.jsx(
                                  "canvas",
                                  {
                                    ref: Et,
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
                                "aria-valuenow": mn,
                                tabIndex: 0,
                                style: { left: `${mn}%` },
                                onMouseDown: (m) => m.stopPropagation(),
                                onDoubleClick: (m) => m.stopPropagation(),
                                onPointerDown: On,
                                onPointerMove: fs,
                                onPointerUp: Ra,
                                onPointerCancel: Ra,
                                onKeyDown: (m) => {
                                  m.key === "ArrowLeft" ? (m.preventDefault(), _(Math.max(0, mn - 5))) : m.key === "ArrowRight" && (m.preventDefault(), _(Math.min(100, mn + 5)));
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
                value: mn,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (m) => _(Number(m.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              mn,
              "%）"
            ] })
          ] })
        ] }),
        an && !Ft && /* @__PURE__ */ t.jsx(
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
              Math.max(1, Ze.attempt),
              "/",
              _s,
              " 次）"
            ] })
          }
        ),
        Ft && /* @__PURE__ */ t.jsxs(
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
              /* @__PURE__ */ t.jsx("span", { children: Ft.messageZh }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: Dt,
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
                onClick: () => Jn((m) => !m),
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
function Xd({ project: e, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: c, openSettings: f, focusPrompt: g }) {
  const [h, p] = d.useState(!1), [v, b] = d.useState([]), [N, S] = d.useState(""), C = d.useRef(null);
  d.useEffect(() => {
    g && C.current?.focus();
  }, [g]);
  const [I, E] = d.useState(5), [A, q] = d.useState("480p"), [G, k] = d.useState("16:9"), [B, W] = d.useState(!1), [P, Q] = d.useState({}), [M, x] = d.useState(), [$, w] = d.useState(!1), [J, R] = d.useState(), K = e.modelPoolConfig ?? cc, _ = d.useMemo(() => lc(K.customFalEndpoints).filter((H) => H.modality === "video" && K.enabledModelIds.includes(H.modelId)), [K]), X = n?.id ?? "new-shot", oe = d.useMemo(() => {
    const H = v.filter((Ne) => _.some((Be) => Be.modelId === Ne)), me = (Ne) => P[Ne]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: X,
      prompt: N.trim(),
      endpointIds: (H.length ? H : _.slice(0, 1).map((Ne) => Ne.modelId)).slice(0, h ? 3 : 1),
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
    if (!s || !a || !i || !oe.prompt || !oe.endpointIds.length || !oe.durationSec || oe.durationSec < 2 || oe.durationSec > 45) return;
    let H = !0;
    const me = setTimeout(() => {
      i(oe).then((Ne) => {
        H && x({ request: oe, quote: Ne });
      }).catch(() => {
        H && x({ request: oe, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      H = !1, clearTimeout(me);
    };
  }, [s, a, i, oe, e.costLedger, e.budgetGuard]);
  const re = M?.request === oe ? M.quote : void 0, se = re?.ok ? re.reservedCostUsd : re?.estimatedCostUsd, de = e.tracks.filter((H) => H.kind === "take-candidates").flatMap((H) => H.clips.flatMap((me) => me.takes.filter((Ne) => Ne.mediaRef.metadata?.gatewayProviderId === "fal").map((Ne) => ({ carrier: me, take: Ne })))), fe = async () => {
    if (!($ || !re?.ok)) {
      w(!0), R(void 0);
      try {
        R(await r({ ...oe, confirmedMaxCostUsd: re.reservedCostUsd }));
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
      /* @__PURE__ */ t.jsx("textarea", { ref: C, value: N, maxLength: 4e3, disabled: $, onChange: (H) => S(H.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: $, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: h, onChange: (H) => p(H.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: h,
            value: h ? [...oe.endpointIds] : oe.endpointIds[0] ?? "",
            onChange: (H) => b(Array.from(H.target.selectedOptions, (me) => me.value).slice(0, 3)),
            children: [
              !_.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              _.map((H) => /* @__PURE__ */ t.jsx("option", { value: H.modelId, children: H.displayName }, H.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (H) => E(Number(H.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: A, onChange: (H) => q(or.parse(H.target.value)), children: or.options.map((H) => /* @__PURE__ */ t.jsx("option", { children: H }, H)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: G, onChange: (H) => k(cr.parse(H.target.value)), children: cr.options.map((H) => /* @__PURE__ */ t.jsx("option", { children: H }, H)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: B, onChange: (H) => W(H.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        _d.map(([H, me]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          me,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: P[H] ?? "",
              placeholder: H.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (Ne) => Q({ ...P, [H]: Ne.target.value })
            }
          )
        ] }, H))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        se !== void 0 && `预占 $${se.toFixed(2)} · `,
        re?.ok ? "预算充足" : re?.messageZh ?? "填写生成参数后显示预算与费用。",
        re?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void fe(), disabled: !re?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    ($ || J) && /* @__PURE__ */ t.jsx("p", { role: "status", children: $ ? "正在生成并下载候选镜头…" : J?.messageZh }),
    J?.lanes?.filter((H) => !H.ok).map((H) => /* @__PURE__ */ t.jsxs("small", { children: [
      H.endpointId,
      "：",
      H.errorMessage ?? "生成失败"
    ] }, H.endpointId)),
    de.map(({ carrier: H, take: me }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: me.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(H.id, me.id), children: "预览" }),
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
  Xs as b,
  Rl as c,
  Ld as d,
  Rc as e,
  _l as f,
  Es as g,
  Pd as h,
  hr as i,
  ti as j,
  Ud as k,
  we as l,
  zd as m,
  uo as n,
  qd as o,
  Dd as p,
  Wd as q,
  mr as r,
  Kd as s,
  Ac as t,
  Fd as u,
  Ni as v,
  Yl as w,
  qr as x,
  Gr as y
};
