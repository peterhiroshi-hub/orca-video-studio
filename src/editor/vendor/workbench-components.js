/* Bundled offline from IcestoneTech/video-studio-core@3181c2fd6df22a1ea0cf92929156ab5f5e793ac1 (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { U as vs, y as ge, x as pi, X as Gs, Y as oo, o as Yo, u as Qo, createRationalTime as Cn, z as co, v as As, getProjectTimelines as bi, getActiveTimelineId as gi, isTrackHidden as Ia, Z as wa, _ as ec, $ as tc, createTimeRange as rr, a0 as Ds, a1 as or, a2 as cr, a3 as nc, AESTHETIC_DIMENSION_KEYS as ac, AESTHETIC_DIMENSION_SPECS as sc, a4 as ic, a5 as lr, a6 as rc, BROADCAST_MENTION_ALIASES as oc, a7 as cc, a8 as lc, a9 as dc, isBuiltinDirectorSkillId as dr, aa as uc, trackParticipates as la, ab as mc, ac as hc, B as ur, getMathExplainerTemplate as mr, e as fc, d as pc, ad as bc, ae as gc, H as hr, i as fr } from "./core-schema.js";
import { A as vc, s as xc, C as yc, a as kc, b as Nc, c as Cc, M as Sc } from "./workbench-modals.js";
import { c as Ic, a as wc, e as lo, N as Mc, r as Xs, C as jc, b as Js, W as Tc, p as _c, d as Rc, f as Rs, g as $c, h as Ec, i as Ac, j as pr, k as Dc, l as Fc, m as Oc, n as Bc } from "./ovs-engines.js";
const Pc = Ic();
function Fs(e) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...Pc])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function br(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: lo(e) };
  } catch (n) {
    return n instanceof Mc ? {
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
function gr() {
  return new Tc();
}
function Ud(e) {
  return _c(e);
}
function uo(e, n, s) {
  const a = e ? n?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? n?.[s.fromSeed] : a, r = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function vi(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = wc(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(n, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const c = n * 0.075, p = n - 2 * c, g = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(c, 0, p, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${g * 0.036}px monospace`, r.fillText(`STORYBOARD · ${vs(e.timelineStart)} · ${ge(e.sourceRange.duration).toFixed(2)}s`, c, s * 0.14, p), r.fillStyle = "#f1ede7", r.font = `600 ${g * 0.08}px system-ui`;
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
function vr(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = uo(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : vi(e.activeClip, n, s);
  if (r) {
    const p = { graph: e.graph, sourceFrame: r, luts: Fs(e.luts) };
    return e.renderer?.renderFrame(p) ?? Xs(p, e.capability);
  }
  if (!i)
    return {
      frame: Js(n, s, [10, 14, 24, 255]),
      plan: lo(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? jc,
      renderTimeMs: 0
    };
  const { source: o } = i, c = Fs(e.luts);
  if (a) {
    const p = i.from && !a.fadeFromBlack ? i.from : Js(n, s, [10, 14, 24, 255]), g = i.to && !a.fadeToBlack ? i.to : Js(n, s, [10, 14, 24, 255]), h = e.graph.nodes.find((v) => v.kind === "output"), f = h ? e.graph.edges.find((v) => v.toNodeId === h.id) : void 0;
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
      }) : Xs(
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
  }) : Xs(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: c
    },
    e.capability
  );
}
function mo(e) {
  return pi(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Wd(e, n) {
  const [s, a] = d.useState();
  d.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let g = !0;
    const h = pi(e.tracks).all, f = /* @__PURE__ */ new Set();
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
  const { video: i, audio: r, all: o } = pi(e.tracks), c = oo(e.tracks, e.settings.fps).length > 0, p = n && s?.project === e ? o.filter((g) => s.ids.has(g.id)) : mo(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !i.length && !r.length && !c,
    missing: p,
    draftLabel: p.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Zd = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ti = null;
function _i(e, n = {}) {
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
function zc(e, n, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (f) => f.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (f, v) => f + v.clips.length,
    0
  ), c = e.tracks.reduce((f, v) => f + v.clips.length, 0);
  if (n === "otio") {
    const f = xr(e, "otio", s);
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
    const f = xr(e, "fcpxml", s);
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
  const p = _i(e, s.localRender), g = s.alphaMode ?? "none", h = s.outputDir ?? ".work/renders";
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
function Ys(e, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Ti;
  if (!a)
    return zc(e, n, s);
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
async function Vd(e, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Ys(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Ti, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : _i(e, s.localRender), r = s.outputDir ?? ".work/renders", c = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Ys(e, n, {
      ...s,
      overlayAssets: c
    });
  }
  return Ys(e, n, s);
}
function xr(e, n, s = {}) {
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Gs.parse({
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
    return Gs.parse({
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
  const r = s.provider !== void 0 ? s.provider : Ti, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : _i(e, s.localRender);
  return Gs.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const Ha = 0.25, Ua = 8, Qs = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Lc(e, n) {
  const s = As(e), a = As(n);
  return s.num === a.num && s.den === a.den;
}
function xi(e, n) {
  return Lc(e.rate, n) ? { value: e.value, rate: n } : co(e, n, "nearest");
}
function qd(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const s = n.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function ca(e, n) {
  return xi(e.sourceRange.duration, n).value;
}
function Hc(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const c = o.timelineStart.value + ca(o, s);
      c > i && (i = c);
    }
  return Math.max(a, i);
}
function yr(e, n) {
  if (n === "in")
    return Qs.find((a) => a > e + 1e-6) ?? Ua;
  for (let s = Qs.length - 1; s >= 0; s--) {
    const a = Qs[s];
    if (a < e - 1e-6)
      return a;
  }
  return Ha;
}
function Uc(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = xi(i.time, n);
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
        const r = xi(i.sourceRange.duration, n);
        for (const o of i.beatMarkers) {
          if (o.time.value < 0 || Yo(o.time, r) > 0) continue;
          const c = Qo(i.timelineStart, o.time, n);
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
function Wc(e, n, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, c = Math.max(1, Math.round(r * o)), p = [4, 5, 3, 2].find(
    (v) => c >= v && c % v === 0
  ), g = p ?? (c >= 4 ? 4 : Math.max(1, c)), h = [];
  let f = -1;
  for (let v = 0; v <= a; v += c) {
    v !== f && (h.push({
      frame: v,
      pct: Math.min(100, v / i * 100),
      label: vs(Cn(v, n)),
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
function Zc(e, n = 48) {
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
const Vc = 550, qc = 320, ei = 1800, kr = 8e3, yi = 40, ti = 864e5, $s = 9e4, Nr = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], Za = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], ni = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Ri(e) {
  let n = 2166136261;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Kc(e) {
  const n = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(n), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(n, s);
  if (a) return n;
  if (i) return s;
}
function ho(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function fo(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function ai(e, n) {
  if (fo(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : Nr[Ri(e) % Nr.length];
}
function si(e) {
  return fo(e) ? wa[e].colorHex : Za[Ri(e) % Za.length];
}
const Cr = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function po(e) {
  let n = e.trim().toLowerCase();
  for (; Cr.test(n); )
    n = n.replace(Cr, "");
  return n;
}
const ki = /\b(clip:[A-Za-z0-9._:-]+|track-hidden:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Gc = {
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
}, Xc = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Jc = /* @__PURE__ */ new Set([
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
]), Ni = [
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
], Yc = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Qc = /(https?:\/\/)[^/@\s]+@/gi, el = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, ii = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function tl(e) {
  ii.lastIndex = 0;
  let n;
  const s = [];
  for (; (n = ii.exec(e)) !== null; ) {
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
    s.push({ start: r, end: o }), ii.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function Ci(e) {
  return tl(
    e.replace(Qc, "$1[redacted]@").replace(Yc, "[redacted]")
  ).replace(el, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function bo(e, n, s = 0) {
  for (const a of Ni) {
    const i = e[a];
    if (typeof i == "string") {
      const r = Ci(i);
      r && (n[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (n[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && bo(
        i,
        n,
        s + 1
      );
    }
}
function Si(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (bo(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const p of Ni) {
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
        return Si(i);
    } catch {
    }
  const s = {}, a = ki.exec(n);
  a && (s.targetAnchor = a[1]);
  for (const i of Ni) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(n);
    if (o && o[2]) {
      const c = Ci(o[2]);
      c && (s[i] = c);
    }
  }
  return Object.keys(s).length > 0 ? Si(s) : n.startsWith("{") || n.startsWith("[") ? "" : Ci(n).slice(0, 200);
}
function nl(e) {
  if (!e) return null;
  const n = ki.exec(e);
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
  if (r && ki.test(r))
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
function Sr(e, n) {
  if (!e) return null;
  const s = po(e);
  if (!s || Jc.has(s))
    return null;
  const a = nl(n), i = Gc[s];
  if (i)
    return a ?? i;
  if (!Xc.has(s))
    return null;
  if (a) return a;
  const r = (n ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function Fn(e, n = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function Ir(e, n, s) {
  const a = s ? po(s) : void 0, i = {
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
    return Fn(o, 16);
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
function al(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((r, o) => ho(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of n)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = Ri(r.botId) % Za.length;
    let c = r.colorHex;
    for (let p = 0; p < Za.length; p++) {
      const g = Za[(o + p) % Za.length];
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
function sl(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function il(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${sl(s.botId)}`
  });
}
function ps(e) {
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
      (r, o) => ho(e[r].botId, e[o].botId)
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
      const c = ni[o % ni.length], p = Math.floor(o / ni.length), g = Math.min(0.92, Math.max(0.08, c.x + p * 0.04)), h = Math.min(0.88, Math.max(0.12, c.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(g.toFixed(2)), y: Number(h.toFixed(2)) }
      };
    });
  }
  return il(al(s));
}
const rl = {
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
function bs(e, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function ol(e, n, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return bs(360 + n * 110 + r * 80, 555 + o * 24, s, a);
  if (e.startsWith("track-hidden:"))
    return bs(132, 540 + n * 32, s, a);
  const c = rl[e] ?? { x: 480 + n * 90, y: 260 };
  return bs(c.x + (r - 0.5) * 90, c.y + (o - 0.5) * 40, s, a);
}
function cl(e, n, s, a, i) {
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
        return bs(f, v, a, i);
      }
    }
  }
  return ol(
    n.targetAnchor,
    s,
    a,
    i,
    n.relativeOffset
  );
}
function go(e, n) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - s <= a;
}
function ll(e, n, s) {
  const a = ps(
    e.filter((h) => go(h, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, c = Math.max(24, r - 320), p = Math.max(24, o - 88), g = [];
  for (let h = 0; h < a.length; h++) {
    const f = a[h];
    let { x: v, y: b } = cl(n, f, h, r, o);
    for (let N = 0; N < 6 && g.some(
      (I) => Math.abs(I.point.x - v) < 156 && Math.abs(I.point.y - b) < 42
    ); N++) {
      const C = v + 164;
      C <= c ? v = C : (v = Math.max(12, v - 164), b = Math.min(p, Math.max(12, b + (N % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: f, point: bs(v, b, r, o) });
  }
  return g;
}
function Kd(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return ps(s);
  if (s.length === 0) return ps(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return ps(Array.from(i.values()));
}
function wr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    n[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${n[a.kind]}`);
  }
  return s;
}
const dl = [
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
], ul = [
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
function Mr(e, n, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(n?.[a]))
      return !0;
  return !1;
}
function Gd(e, n) {
  const s = [], a = {};
  let i = 0;
  const r = bi(e), o = bi(n), c = new Map(r.map((y) => [y.id, y])), p = new Map(o.map((y) => [y.id, y])), g = gi(e), h = gi(n), f = g !== h;
  let v = !1;
  for (const y of o) {
    const $ = c.get(y.id);
    $ ? $.name !== y.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Fn(y.name, 8)}`
    }) : (y.id === h && (v = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${Fn(y.name, 8)}`
    }));
  }
  for (const y of r)
    p.has(y.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Fn(y.name, 8)}`
    });
  if (f && !v) {
    const y = p.get(h);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Fn(y?.name ?? h, 8)}`
    });
  }
  const b = f ? c.get(h) : void 0, N = f ? b?.tracks ?? [] : e.tracks, S = e.nodeGraphs, C = new Map(
    N.map((y) => [y.id, y])
  ), I = /* @__PURE__ */ new Map();
  for (const y of N)
    for (const $ of y.clips)
      I.set($.id, $);
  const E = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Set();
  for (const y of n.tracks)
    for (const $ of y.clips) {
      E.set($.id, $);
      for (const w of $.subtitleCues)
        A.add(w.id);
    }
  const K = wr(n.tracks), G = wr(N), k = new Map(
    S.map((y) => [y.id, y])
  ), z = new Map(
    n.nodeGraphs.map((y) => [y.id, y])
  );
  for (const y of n.tracks) {
    const $ = C.get(y.id), w = K.get(y.id) ?? "V1", Y = `track:${w}`;
    !$ && y.clips.length === 0 ? (a[y.id] = i++, s.push({
      targetId: y.id,
      maskTargetId: y.id,
      targetAnchor: Y,
      role: y.kind === "audio" ? "audio-beat-bot" : y.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${w}`
    })) : $ && Ia(y) !== Ia($) && s.push({
      targetId: `track-hidden:${y.id}`,
      targetAnchor: `track-hidden:${y.id}`,
      role: y.kind === "audio" ? "audio-beat-bot" : y.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "modify",
      actionBubbleZh: Ia(y) ? `隐藏轨道 ${w}` : `显示轨道 ${w}`
    });
    for (const R of y.clips) {
      const q = I.get(R.id);
      if (y.kind === "subtitle") {
        const Pe = new Map(
          (q?.subtitleCues ?? []).map((xe) => [xe.id, xe])
        );
        for (const xe of R.subtitleCues) {
          const He = Pe.get(xe.id);
          !q || !He ? (a[xe.id] = i++, s.push({
            targetId: xe.id,
            maskTargetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (xe.text !== He.text || JSON.stringify(xe.range) !== JSON.stringify(He.range)) && s.push({
            targetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "modify",
            actionBubbleZh: "更新字幕"
          });
        }
        if (q)
          for (const xe of q.subtitleCues)
            A.has(xe.id) || s.push({
              targetId: `deleted:${xe.id}`,
              targetAnchor: Y,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Fn(xe.text, 8)}`
            });
        continue;
      }
      if (!q) {
        a[R.id] = i++;
        const Pe = Fn(R.name, 10);
        y.kind === "audio" ? s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Pe}`
        }) : y.kind === "take-candidates" ? s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Pe}`
        }) : s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Pe}`
        });
        continue;
      }
      const _ = Fn(R.name, 10), X = JSON.stringify(R.mediaRef) !== JSON.stringify(q.mediaRef) || R.activeTakeId !== q.activeTakeId || JSON.stringify(R.takes) !== JSON.stringify(q.takes), oe = JSON.stringify(R.transitionIn) !== JSON.stringify(q.transitionIn) || JSON.stringify(R.transitionOut) !== JSON.stringify(q.transitionOut), re = JSON.stringify(R.motion3D) !== JSON.stringify(q.motion3D) || JSON.stringify(R.metadata?.commercialMotion) !== JSON.stringify(q.metadata?.commercialMotion) || JSON.stringify(R.metadata?.programmaticMotion) !== JSON.stringify(q.metadata?.programmaticMotion), se = Mr(
        q.metadata,
        R.metadata,
        dl
      ) || JSON.stringify(R.beatMarkers) !== JSON.stringify(q.beatMarkers), de = (Pe) => Pe ? Pe.nodes.filter(
        (xe) => xe.kind !== "color_grade" && xe.kind !== "lut_3d"
      ) : null, pe = R.nodeGraphId !== q.nodeGraphId || JSON.stringify(
        q.nodeGraphId ? de(k.get(q.nodeGraphId)) : null
      ) !== JSON.stringify(
        R.nodeGraphId ? de(z.get(R.nodeGraphId)) : null
      ), U = JSON.stringify(R.postprocessing) !== JSON.stringify(q.postprocessing) || JSON.stringify(R.mathExplainer) !== JSON.stringify(q.mathExplainer) || Mr(
        q.metadata,
        R.metadata,
        ul
      ) || pe, me = R.name !== q.name, Ce = JSON.stringify(R.timelineStart) !== JSON.stringify(q.timelineStart) || JSON.stringify(R.sourceRange) !== JSON.stringify(q.sourceRange) || R.enabled !== q.enabled || JSON.stringify(R.markers) !== JSON.stringify(q.markers);
      if (X || oe || re || se || U || me || Ce) {
        let Pe = y.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `调整 ${_}`;
        X ? (Pe = y.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `替换镜头 ${_}`) : oe ? (Pe = "edit-export-bot", xe = "添加转场动效") : re ? (Pe = "edit-export-bot", xe = "应用动效参数") : se ? (Pe = "audio-beat-bot", xe = `调整音频 ${_}`) : U ? (Pe = "visual-grade-bot", xe = `调整效果 ${_}`) : me && (Pe = "director-bot", xe = `重命名 ${_}`), s.push({
          targetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: Pe,
          kind: "modify",
          actionBubbleZh: xe
        });
      }
    }
  }
  for (const y of N) {
    if (y.kind === "subtitle") continue;
    const $ = K.get(y.id) ?? G.get(y.id) ?? "V1";
    for (const w of y.clips)
      E.has(w.id) || s.push({
        targetId: `deleted:${w.id}`,
        targetAnchor: `track:${$}`,
        role: y.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Fn(w.name, 10)}`
      });
  }
  const W = /* @__PURE__ */ new Map();
  for (const y of S)
    for (const $ of y.nodes)
      ($.kind === "color_grade" || $.kind === "lut_3d") && W.set(`${y.id}:${$.id}`, $.params);
  let L = !1, ee = JSON.stringify(e.luts) !== JSON.stringify(n.luts), M = ee ? "应用 LUT 调色" : "更新调色";
  for (const y of n.nodeGraphs)
    for (const $ of y.nodes) {
      if ($.kind !== "color_grade" && $.kind !== "lut_3d") continue;
      const w = W.get(`${y.id}:${$.id}`);
      if (JSON.stringify(w) !== JSON.stringify($.params)) {
        if (L = !0, $.kind === "lut_3d")
          ee = !0, M = "应用 LUT 调色";
        else if ($.kind === "color_grade") {
          const Y = Number($.params.temperature ?? 0), R = Number(w?.temperature ?? 0);
          Y > R ? M = "应用暖色调" : Y < R ? M = "应用冷色调" : ee || (M = "调整调色参数");
        }
      }
    }
  return (L || ee) && s.push({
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
function us(e, n, s, a) {
  const i = a?.find((p) => p.botId === e)?.displayName, r = s?.trim(), c = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return c && c !== e ? c : wa[n].displayNameZh;
}
function jr(e) {
  const n = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return n ? `✓ 已落轨 ${Fn(n, 12)}` : "✓ 已落轨";
}
function Tr(e, n = yi) {
  if (e.length <= n) return e;
  const s = n - 1, a = e.slice(0, s), i = e.slice(s), r = i[i.length - 1], o = [];
  for (const c of i)
    c.maskTargetIds ? o.push(...c.maskTargetIds) : c.maskTargetId && o.push(c.maskTargetId);
  return a.push({
    ...r,
    ...o.length > 0 ? { maskTargetIds: o } : {}
  }), a;
}
class Xd {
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
    const i = Si(
      n.argsPreview ?? n.detail
    ), r = i || n.label, o = Sr(n.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const c = this.discoveredBots.find((f) => f.botId === a), p = c ? `${c.role ?? ""} ${c.displayName}` : void 0, g = ai(a, p), h = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: n.displayName,
      role: g,
      targetAnchor: o,
      actionBubbleZh: Ir(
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
      if (b.length > yi) {
        const S = b.slice(0, h.stepIndex + 1), C = Tr(
          b.slice(h.stepIndex + 1),
          Math.max(1, yi - S.length)
        );
        h.steps = [...S, ...C];
      } else
        h.steps = b;
      f && v < h.steps.length && (h.phase = "stepping", h.dwellStartedAtMs = void 0, h.stepIndex = v, this.activateCurrentStep(h), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Tr([...r]), c = { ...n.enteringTargets }, p = /* @__PURE__ */ new Set();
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
          actorDisplayName: us(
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
          actorDisplayName: c.displayName ?? us(c.botId, o.role, void 0, r)
        };
      const p = r.find(
        (g) => g.origin === "orca_real_bot" && ai(g.botId, `${g.role ?? ""} ${g.displayName}`) === o.role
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
      const g = Math.max(120, kr - i);
      return Math.min(ei, g);
    }
    const r = Math.max(1, a - n.stepIndex), o = Math.max(
      r * 40,
      kr - ei - i
    ), c = Math.floor(o / r), p = a > 8 ? qc : Vc;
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
      const h = c.turnTrace?.activitySteps ?? [], f = c.turnTrace?.toolCalls ?? [], v = [...h].reverse().find((z) => z.kind === "tool" && z.state === "running"), b = [...f].reverse().find((z) => z.status === "running");
      if (!v && !b) continue;
      const N = v?.toolName ?? b?.toolName, S = v?.detail ?? b?.argsPreview ?? v?.label ?? b?.outputSummary, C = Sr(N, S);
      if (!C) continue;
      const I = Kc(c);
      if (I === void 0) continue;
      const E = Math.min(I, n);
      if (!p && n - E > $s) continue;
      const A = i.get(o), K = A ? `${A.role ?? ""} ${A.displayName}` : void 0, G = ai(o, K), k = p?.state === "working";
      r.set(o, {
        botId: o,
        role: G,
        displayNameZh: us(
          o,
          G,
          c.senderName,
          this.discoveredBots
        ),
        colorHex: si(o),
        status: "working",
        targetAnchor: C,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ir(
          v?.label ?? S,
          G,
          N
        ),
        updatedAtIso: k ? new Date(n).toISOString() : new Date(E).toISOString(),
        ttlMs: k ? ti : $s
      });
    }
    for (const [o, c] of this.liveToolEvents.entries()) {
      const p = a.get(o);
      p && p.state !== "working" || n - c.timestampMs > $s || r.set(o, {
        botId: o,
        role: c.role,
        displayNameZh: us(
          o,
          c.role,
          c.displayName,
          this.discoveredBots
        ),
        colorHex: si(o),
        status: "working",
        targetAnchor: c.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: c.actionBubbleZh,
        updatedAtIso: new Date(Math.min(c.timestampMs, n)).toISOString(),
        ttlMs: p?.state === "working" ? ti : $s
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
      const N = us(
        v,
        b.role,
        b.actorDisplayName ?? (v === o ? s.actor?.displayName : void 0),
        c
      ), S = v === h, C = i && S || i ? jr(b.actionBubbleZh) : b.actionBubbleZh;
      f.push({
        botId: v,
        role: b.role,
        displayNameZh: N,
        colorHex: si(v),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: S && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: C,
        updatedAtIso: r,
        ttlMs: i ? ei : ti
      });
    }
    return f;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const v of a) r.set(v.botId, v);
    for (const v of i) r.set(v.botId, v);
    const o = ps(Array.from(r.values())), c = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, p = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], g = this.activeChoreo ? this.activeChoreo.activeTargetId : null, h = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], f = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(c) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(p) || this.cachedActiveTargetId !== g || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(h);
    this.cachedPresence = o, this.cachedEnteringTargets = c, this.cachedPendingTargetIds = p, this.cachedActiveTargetId = g, this.cachedRevealedTargetIds = h, s && f && this.onChange();
  }
}
const vo = "ovs.workbench.layout.v1", xo = 356, Na = 304, ml = 580, yo = 312, Ca = 240, hl = 540, ko = 260, ri = 168, fl = 52, gs = 8, No = 42, pl = 360, bl = 260, gl = 300, Co = {
  compact: 38,
  standard: 52,
  wide: 74
};
function sn(e, n, s) {
  const a = Math.max(n, s), i = Math.round(e);
  return Math.max(n, Math.min(a, i));
}
function So(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function vl(e, n, s) {
  const a = (n ? gs : 0) + (s ? gs : 0), o = (n ? Na : 0) + (s ? Ca : No) + a, c = Math.min(
    pl,
    Math.max(bl, e - o)
  );
  return e < 480 ? Math.min(c, Math.max(180, Math.floor(e * 0.45))) : c;
}
function oi(e, n, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, o = a?.leftHubActive ?? !0, c = a?.rightDrawerOpen ?? !0, p = (o ? gs : 0) + (c ? gs : 0), g = vl(
    i,
    o,
    c
  ), h = Math.max(
    180,
    Math.min(ml, Math.floor(i * 0.45))
  ), f = Math.max(
    180,
    Math.min(hl, Math.floor(i * 0.4))
  );
  let v, b, N, S, C, I;
  if (o && c) {
    const W = Math.max(
      0,
      Math.floor(i - p - g)
    ), L = Math.min(Na, h), ee = Math.min(Ca, f);
    v = sn(s.leftHubWidth, L, h), b = sn(
      s.rightDrawerWidth,
      ee,
      f
    );
    let M = v + b - W;
    if (M > 0) {
      const w = Math.max(0, b - ee), Y = Math.min(M, w);
      b -= Y, M -= Y;
    }
    if (M > 0) {
      const w = Math.max(0, v - L), Y = Math.min(M, w);
      v -= Y, M -= Y;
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
    const y = Math.max(
      0,
      Math.floor(i - b - p - g)
    ), $ = Math.max(
      0,
      Math.floor(i - v - p - g)
    );
    S = Math.max(v, Math.min(h, y)), N = Math.min(Na, S), I = Math.max(b, Math.min(f, $)), C = Math.min(Ca, I);
  } else if (o) {
    const W = Math.max(
      0,
      Math.floor(
        i - No - p - g
      )
    );
    S = Math.max(
      Math.min(Na, W),
      Math.min(h, W)
    ), N = Math.min(Na, S), v = sn(s.leftHubWidth, N, S), I = f, C = Math.min(Ca, I), b = sn(s.rightDrawerWidth, C, I);
  } else if (c) {
    const W = Math.max(
      0,
      Math.floor(i - p - g)
    );
    I = Math.max(
      Math.min(Ca, W),
      Math.min(f, W)
    ), C = Math.min(Ca, I), b = sn(s.rightDrawerWidth, C, I), S = h, N = Math.min(Na, S), v = sn(s.leftHubWidth, N, S);
  } else
    S = h, N = Math.min(Na, S), v = sn(s.leftHubWidth, N, S), I = f, C = Math.min(Ca, I), b = sn(s.rightDrawerWidth, C, I);
  const E = fl + gs, A = Math.max(
    0,
    Math.floor(r - E - ri)
  ), K = Math.min(
    gl,
    A
  ), G = Math.max(
    ri,
    Math.floor(r - E - K)
  ), k = Math.min(ri, G), z = sn(
    s.timelineHeight,
    k,
    G
  );
  return {
    leftHubWidth: v,
    rightDrawerWidth: b,
    timelineHeight: z,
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
function xl() {
  const e = {
    leftHubWidth: xo,
    rightDrawerWidth: yo,
    timelineHeight: ko,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(vo);
    if (!n) return e;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, c = So(a.trackDensity) ? a.trackDensity : e.trackDensity;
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
function yl(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        vo,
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
function _r() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Jd(e, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [i, r] = d.useState(
    () => xl()
  ), [o, c] = d.useState(() => _r()), [p, g] = d.useState("none"), [h, f] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const Y = () => {
      const _ = e.current?.getBoundingClientRect(), X = _r(), oe = _ && Number.isFinite(_.width) && _.width > 0 ? Math.round(_.width) : X.width, re = _ && Number.isFinite(_.height) && _.height > 0 ? Math.round(_.height) : X.height;
      c(
        (se) => se.width === oe && se.height === re ? se : { width: oe, height: re }
      );
    };
    Y(), window.addEventListener("resize", Y);
    let R = null;
    return typeof ResizeObserver < "u" && e.current && (R = new ResizeObserver((q) => {
      const _ = q[0];
      if (!_) return;
      const { width: X, height: oe } = _.contentRect;
      if (X > 0 && oe > 0) {
        const re = Math.round(X), se = Math.round(oe);
        c(
          (de) => de.width === re && de.height === se ? de : { width: re, height: se }
        );
      }
    }), R.observe(e.current)), () => {
      window.removeEventListener("resize", Y), R?.disconnect();
    };
  }, [e]);
  const v = d.useMemo(
    () => oi(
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: S, timelineHeight: C } = v, I = i.trackDensity, E = Co[I], A = d.useCallback(
    (Y) => {
      r((R) => {
        const q = Y(R);
        return yl(q), q;
      });
    },
    []
  ), K = d.useCallback(
    (Y) => {
      Number.isFinite(Y) && A((R) => {
        const q = oi(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), _ = sn(
          Y,
          q.bounds.leftMin,
          q.bounds.leftMax
        ), X = s && a && R.rightDrawerWidth > q.rightDrawerWidth ? q.rightDrawerWidth : R.rightDrawerWidth;
        return R.leftHubWidth === _ && R.rightDrawerWidth === X ? R : { ...R, leftHubWidth: _, rightDrawerWidth: X };
      });
    },
    [o.width, o.height, s, a, A]
  ), G = d.useCallback(() => {
    K(xo);
  }, [K]), k = d.useCallback(
    (Y) => {
      Number.isFinite(Y) && A((R) => {
        const q = oi(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), _ = sn(
          Y,
          q.bounds.rightMin,
          q.bounds.rightMax
        ), X = s && a && R.leftHubWidth > q.leftHubWidth ? q.leftHubWidth : R.leftHubWidth;
        return R.rightDrawerWidth === _ && R.leftHubWidth === X ? R : { ...R, leftHubWidth: X, rightDrawerWidth: _ };
      });
    },
    [o.width, o.height, s, a, A]
  ), z = d.useCallback(() => {
    k(yo);
  }, [k]), W = d.useCallback(
    (Y) => {
      if (!Number.isFinite(Y)) return;
      const R = sn(
        Y,
        b.timelineMin,
        b.timelineMax
      );
      A(
        (q) => q.timelineHeight === R ? q : { ...q, timelineHeight: R }
      );
    },
    [b.timelineMin, b.timelineMax, A]
  ), L = d.useCallback(() => {
    const Y = sn(
      ko,
      b.timelineMin,
      b.timelineMax
    );
    A((R) => ({ ...R, timelineHeight: Y }));
  }, [b.timelineMin, b.timelineMax, A]), ee = d.useCallback(
    (Y) => {
      So(Y) && A(
        (R) => R.trackDensity === Y ? R : { ...R, trackDensity: Y }
      );
    },
    [A]
  ), M = d.useCallback(() => {
    g((Y) => Y === "preview" ? "none" : "preview");
  }, []), y = d.useCallback(() => {
    g((Y) => Y === "timeline" ? "none" : "timeline");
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
    setLeftHubWidth: K,
    resetLeftHubWidth: G,
    setRightDrawerWidth: k,
    resetRightDrawerWidth: z,
    setTimelineHeight: W,
    resetTimelineHeight: L,
    setTrackDensity: ee,
    toggleExpandPreview: M,
    toggleExpandTimeline: y,
    restoreExpandedZone: $,
    setIsResizing: f
  };
}
const Rr = 8, $r = 10, Os = "data-ovs-preview-media-host";
function kl() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Os}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Os, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function Sa(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = kl();
  i && e.parentElement !== i && i.appendChild(e);
}
function Nl(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(Os) === "true" && n.childElementCount === 0 && n.remove());
}
function Ii(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function oa(e) {
  Ii(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  Nl(e);
}
function Er(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class Cl {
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
    const r = this.entries.find((f) => f.ownerId === n);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((f) => f.id !== r.id), oa(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, Sa(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(n);
    const o = this.entries.filter((f) => f.ownerId === null && f.kind === a && f.url === s).sort((f, v) => v.lastUsedSeq - f.lastUsedSeq);
    for (const f of o)
      f.element.error !== null && (this.entries = this.entries.filter((v) => v.id !== f.id), oa(f.element));
    const c = this.entries.filter((f) => f.ownerId === null && f.kind === a && f.url === s).sort((f, v) => v.lastUsedSeq - f.lastUsedSeq)[0];
    if (c)
      return this.poolHits += 1, c.ownerId = n, c.lastUsedSeq = ++this.seqCounter, Ii(c.element), c.element.playbackRate = 1, Sa(c.element, a, i?.clipId, i?.role), { entry: c, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const p = a === "video" ? Rr : $r;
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
      Ii(s.element);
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
        this.entries = this.entries.filter((h) => h.id !== r.id), oa(r.element);
      else {
        if (r.pinnedBy.add(n), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const h = Er(r.element, i);
          Math.abs(r.element.currentTime - h) > 0.05 && (r.element.currentTime = h);
        }
        return;
      }
    const o = a === "video" ? Rr : $r;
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
        const h = Er(c, i);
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
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${Os}="true"]`).forEach((n) => n.remove());
  }
}
const Me = new Cl();
function $i(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const da = /^ovs-media:\/\/local\/[a-f0-9]+$/, Io = [400, 1200, 2500], Sl = Io.length;
function Il(e) {
  if (typeof e == "string")
    return da.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const n = e, s = typeof n.playbackUrl == "string" && da.test(n.playbackUrl) ? n.playbackUrl : null, a = typeof n.cause == "string" ? n.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function Ei(e, n, s, a) {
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
        let K = i.current.get(A);
        K || (K = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(A, K)), E.url && da.test(E.url) && (K.lastNonEmptyUrl !== void 0 && K.lastNonEmptyUrl !== E.url ? K.autoRetryResolvedUrl === E.url ? (K.autoRetryResolvedUrl = void 0, K.lastNonEmptyUrl = E.url) : (K.timer !== null && (clearTimeout(K.timer), K.timer = null), K.gen += 1, K.attempt = 0, K.inFlight = !1, K.exhausted = !1, K.autoRetryResolvedUrl = void 0, K.lastNonEmptyUrl = E.url) : K.lastNonEmptyUrl === void 0 && (K.lastNonEmptyUrl = E.url));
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
    (C, I, E, A, K) => {
      if (!I) {
        K?.();
        return;
      }
      const G = `${C}\0${I}`;
      let k = i.current.get(G);
      if (k || (k = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(G, k)), k.timer !== null || k.inFlight) return;
      if (k.exhausted || k.attempt >= Sl) {
        k.exhausted = !0, K?.();
        return;
      }
      const { invalidateFn: z, resolveFn: W } = g.current;
      if (!z && !W) {
        k.exhausted = !0, K?.();
        return;
      }
      const L = Io[k.attempt];
      k.attempt += 1;
      const ee = k.gen;
      k.timer = setTimeout(() => {
        if (k.timer = null, !r.current || k.gen !== ee) return;
        const { invalidateFn: M, resolveFn: y } = g.current, $ = M ? M(I, { forceRefresh: !0 }) : y ? y(I) : null;
        if (!$) {
          k.exhausted = !0, K?.();
          return;
        }
        k.inFlight = !0, $.then(
          (w) => {
            if (!r.current || k.gen !== ee) return;
            k.inFlight = !1;
            const Y = Il(w);
            if (Y.playbackUrl) {
              k.autoRetryResolvedUrl = Y.playbackUrl, (!A || !M) && s(
                (R) => R[E] === Y.playbackUrl ? R : { ...R, [E]: Y.playbackUrl }
              ), p((R) => ({ ...R, [C]: (R[C] ?? 0) + 1 }));
              return;
            }
            if (Y.cause === "unauthorized") {
              k.exhausted = !0, K?.();
              return;
            }
            Y.cause !== "transcoding" && S(C, I, E, A, K);
          },
          () => {
            !r.current || k.gen !== ee || (k.inFlight = !1, S(C, I, E, A, K));
          }
        );
      }, L);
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
function Ai(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function wl(e) {
  const n = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return n.includes("UNAUTHORIZED") || n.includes("SANDBOX_VIOLATION") || n.includes("INVALID_FILE_PATH") || n.includes("EACCES") || n.includes("EPERM") ? "unauthorized" : n.includes("ENOENT") || n.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function Ar(e) {
  const n = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function wo(e, n, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && n?.({ status: "playing" });
      },
      (a) => {
        s && n?.(Ar(a));
      }
    );
  } catch (a) {
    s && n?.(Ar(a));
  }
}
function Di(e, n) {
  return e ? ge(e.sourceRange.startTime) + Math.min(Math.max(0, ge(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function Dr(e, n, s, a, i, r, o, c, p, g = !1, h) {
  const f = `decoded_${d.useId()}`, v = $i(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", N = v ? o?.[v] : void 0, [S, C] = d.useState(), I = N ?? (S?.uri === v && S?.projectFilePath === p ? S?.url : void 0), [E, A] = d.useState(), K = d.useRef(null), G = Di(e, n), k = h?.volume ?? 1, z = h?.onAudioStatus, W = h?.retrySignal ?? 0, L = h?.mediaReloadSignal ?? 0, ee = h?.suppressAutoResolve === !0, M = h?.zeroCopy === !0, y = d.useRef({
    sourceTime: G,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: z,
    onReadyChange: h?.onReadyChange,
    onFrameAvailable: h?.onFrameAvailable,
    onError: h?.onError,
    onGetImageDataCall: h?.onGetImageDataCall,
    liveHandleRef: h?.liveHandleRef,
    clipId: e?.id
  });
  return y.current = {
    sourceTime: G,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: z,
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
        if (!w || !da.test(w)) {
          C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
            uri: v,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        C({ uri: v, url: w, projectFilePath: p });
      }
    }).catch((w) => {
      $ && (C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
        uri: v,
        kind: b ? "image" : "video",
        cause: wl(w),
        message: w instanceof Error ? w.message : String(w)
      }));
    }), () => {
      $ = !1;
    };
  }, [v, N, c, p, ee, b]), d.useEffect(() => {
    if (!I || !da.test(I)) {
      y.current.liveHandleRef && (y.current.liveHandleRef.current = null), y.current.onReadyChange?.(!1), y.current.onAudioStatus?.({ status: "idle" }), N !== void 0 && y.current.onError?.({
        uri: v,
        url: N,
        kind: b ? "image" : "video",
        cause: "expired"
      });
      return;
    }
    if (b) {
      y.current.onAudioStatus?.({ status: "idle" });
      const se = new Image();
      if (se.crossOrigin = "anonymous", M) {
        let U = !1;
        const me = () => {
          U || se.naturalWidth > 0 && se.naturalHeight > 0 && (U = !0, y.current.liveHandleRef && (y.current.liveHandleRef.current = {
            clipId: y.current.clipId,
            url: I,
            kind: "image",
            element: se,
            ready: !0
          }), y.current.onReadyChange?.(!0), y.current.onFrameAvailable?.());
        };
        return y.current.liveHandleRef && (y.current.liveHandleRef.current = {
          clipId: y.current.clipId,
          url: I,
          kind: "image",
          element: se,
          ready: !1
        }), se.onload = me, se.onerror = () => {
          C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({ uri: v, url: I, kind: "image", cause: "decode_failed" });
        }, y.current.onReadyChange?.(!1), se.src = I, se.complete && se.naturalWidth > 0 && me(), () => {
          se.onload = null, se.onerror = null, se.removeAttribute("src"), y.current.liveHandleRef?.current?.element === se && (y.current.liveHandleRef.current = null);
        };
      }
      const de = document.createElement("canvas");
      de.width = i, de.height = r;
      const pe = de.getContext("2d", { willReadFrequently: !0 });
      return pe ? (se.onload = () => {
        const U = se.naturalWidth, me = se.naturalHeight;
        if (!U || !me) return;
        const Ce = Math.min(i / U, r / me);
        g ? pe.clearRect(0, 0, i, r) : (pe.fillStyle = "#000", pe.fillRect(0, 0, i, r)), pe.drawImage(se, (i - U * Ce) / 2, (r - me * Ce) / 2, U * Ce, me * Ce), y.current.onGetImageDataCall?.(), A({ url: I, frame: pe.getImageData(0, 0, i, r) });
      }, se.onerror = () => {
        C(void 0), y.current.onError?.({ uri: v, url: I, kind: "image", cause: "decode_failed" });
      }, se.src = I, () => {
        se.onload = null, se.onerror = null, se.removeAttribute("src");
      }) : void 0;
    }
    const { entry: $ } = Me.acquire(f, I, "video", {
      clipId: y.current.clipId,
      role: g ? "overlay" : "primary"
    }), w = $.element;
    if (K.current = w, M) {
      let se = !1;
      const de = (U = !1) => {
        const me = w.readyState >= 2 && !w.seeking;
        y.current.liveHandleRef && (y.current.liveHandleRef.current = {
          clipId: y.current.clipId,
          url: I,
          kind: "video",
          element: w,
          ready: me
        }), me && !se && (se = !0, y.current.onReadyChange?.(!0)), U && me && y.current.onFrameAvailable?.();
      }, pe = () => {
        de(!0), y.current.playing && w.paused && Vt(w, y.current);
      };
      return w.onloadedmetadata = () => {
        Vt(w, y.current, !0), de(!1);
      }, w.onloadeddata = pe, w.oncanplay = pe, w.onseeked = () => de(!0), w.onerror = () => {
        se = !1, Me.evictByUrl(I), C(void 0), y.current.liveHandleRef?.current?.element === w && (y.current.liveHandleRef.current = null), y.current.onReadyChange?.(!1), y.current.onError?.({ uri: v, url: I, kind: "video", cause: "decode_failed" });
      }, Vt(w, y.current, !0), de(!1), se || y.current.onReadyChange?.(!1), () => {
        K.current = null, y.current.liveHandleRef?.current?.element === w && (y.current.liveHandleRef.current = null), Me.release(f), y.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const Y = document.createElement("canvas");
    Y.width = i, Y.height = r;
    const R = Y.getContext("2d", { willReadFrequently: !0 });
    if (!R) {
      Me.release(f);
      return;
    }
    const q = (se, de, pe) => {
      if (!de || !pe) return;
      const U = Math.min(i / de, r / pe);
      g ? R.clearRect(0, 0, i, r) : (R.fillStyle = "#000", R.fillRect(0, 0, i, r)), R.drawImage(se, (i - de * U) / 2, (r - pe * U) / 2, de * U, pe * U), y.current.onGetImageDataCall?.(), A({ url: I, frame: R.getImageData(0, 0, i, r) });
    };
    let _;
    const X = () => {
      !w.seeking && w.readyState >= 2 && (q(w, w.videoWidth, w.videoHeight), y.current.onFrameAvailable?.());
    }, oe = () => {
      K.current === w && (X(), _ = w.requestVideoFrameCallback(oe));
    }, re = () => {
      y.current.playing && w.paused && Vt(w, y.current);
    };
    return w.onloadedmetadata = () => Vt(w, y.current, !0), w.onloadeddata = () => {
      X(), re();
    }, w.oncanplay = () => {
      X(), re();
    }, w.onseeked = X, w.onerror = () => {
      Me.evictByUrl(I), C(void 0), y.current.onError?.({ uri: v, url: I, kind: "video", cause: "decode_failed" });
    }, w.requestVideoFrameCallback ? _ = w.requestVideoFrameCallback(oe) : w.ontimeupdate = X, Vt(w, y.current, !0), w.readyState >= 2 && X(), () => {
      K.current = null, _ !== void 0 && w.cancelVideoFrameCallback(_), Me.release(f), y.current.onAudioStatus?.({ status: "idle" });
    };
  }, [f, I, b, i, r, g, M, L]), d.useEffect(() => {
    K.current && (e?.id && Sa(K.current, "video", e.id, g ? "overlay" : "primary"), M && y.current.liveHandleRef?.current?.element === K.current && (y.current.liveHandleRef.current = {
      ...y.current.liveHandleRef.current,
      clipId: e?.id,
      ready: K.current.readyState >= 2
    }), Vt(K.current, y.current));
  }, [I, e?.id, G, s, a, k, W, g, M]), M ? void 0 : E?.url === I ? E?.frame : void 0;
}
function Ml(e, n, s, a, i, r = !0, o, c, p, g) {
  const h = d.useId(), [f, v] = d.useState({}), b = Ei(
    p,
    a,
    v,
    g ?? i ?? ""
  ), N = d.useRef([]), S = d.useRef(/* @__PURE__ */ new Map()), C = d.useRef({ playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: p });
  C.current = { playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: p }, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const I = r ? e.map((k) => {
    const z = $i(k.clip) ? k.clip.mediaRef.uri : Ai(k.clip, s), W = `${i ?? ""}::${z ?? ""}`, L = z ? s?.[z] ?? f[W] : void 0, ee = Di(k.clip, k.sourceOffset), M = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: z, cacheKey: W, url: L, sourceTime: ee, reloadNonce: M };
  }) : [], E = I.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(I);
  }, [E, b.syncSpecs]);
  const A = I.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !A) return;
    let k = !0;
    for (const z of I) {
      if (!z.uri || z.url || b.isRetryingOrExhausted(z.clipId, z.uri)) continue;
      const { uri: W, cacheKey: L } = z;
      a(W).then((ee) => {
        !k || !ee || v((M) => M[L] === ee ? M : { ...M, [L]: ee });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [a, A]);
  const K = I.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|"), G = () => {
    const k = [];
    for (const z of I) {
      const W = S.current.get(z.clip.id);
      W && k.push({
        clipId: z.clip.id,
        url: W.url,
        kind: W.kind,
        element: W.element,
        ready: W.ready
      });
    }
    N.current = k;
  };
  return d.useEffect(() => {
    const k = S.current, z = /* @__PURE__ */ new Set();
    for (const W of I) {
      if (!W.url || !da.test(W.url)) continue;
      z.add(W.clip.id);
      const L = k.get(W.clip.id);
      if (L && L.url === W.url && L.reloadNonce === W.reloadNonce) {
        L.sync(W.sourceTime, C.current.playing);
        continue;
      }
      L && (L.cleanup(), k.delete(W.clip.id));
      const { url: ee, clip: M, uri: y, cacheKey: $, reloadNonce: w } = W, Y = M.mediaRef.kind === "image", R = `overlay_zc_${h}_${M.id}`;
      if (Y) {
        const q = new Image();
        q.crossOrigin = "anonymous";
        const _ = {
          ownerId: R,
          url: ee,
          reloadNonce: w,
          kind: "image",
          element: q,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            q.onload = null, q.onerror = null, q.removeAttribute("src");
          }
        };
        q.onload = () => {
          q.naturalWidth > 0 && q.naturalHeight > 0 && (b.markSuccess(M.id, y), _.ready = !0, G(), C.current.onAnyReady?.());
        }, q.onerror = () => {
          _.ready = !1, b.scheduleRetry(M.id, y, $, !!(y && s?.[y]));
        }, k.set(M.id, _), q.src = ee, q.complete && q.naturalWidth > 0 && (b.markSuccess(M.id, y), _.ready = !0, C.current.onAnyReady?.());
      } else {
        const { entry: q } = Me.acquire(R, ee, "video", {
          clipId: M.id,
          role: "overlay"
        }), _ = q.element;
        let X = { sourceTime: W.sourceTime, playing: C.current.playing, muted: !0 };
        const oe = {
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
        }, re = (de = !1) => {
          const pe = _.readyState >= 2 && !_.seeking, U = oe.ready;
          oe.ready = pe, pe && (b.markSuccess(M.id, y), G(), U || C.current.onAnyReady?.(), de && C.current.onFrameAvailable?.()), X.playing && _.paused && Vt(_, X);
        }, se = () => re(!0);
        _.onloadedmetadata = () => {
          Vt(_, X, !0), re(!1);
        }, _.onloadeddata = se, _.oncanplay = se, _.onseeked = se, _.onerror = () => {
          oe.ready = !1, Me.evictByUrl(ee), b.scheduleRetry(M.id, y, $, !!(y && s?.[y]));
        }, k.set(M.id, oe), Vt(_, X, !0);
      }
    }
    for (const [W, L] of k.entries())
      z.has(W) || (L.cleanup(), k.delete(W));
    G();
  }, [K, r]), d.useEffect(() => {
    for (const k of I)
      S.current.get(k.clip.id)?.sync(k.sourceTime, n);
    G();
  }, [n, e, K]), d.useEffect(() => () => {
    for (const k of S.current.values())
      k.cleanup();
    S.current.clear(), N.current = [];
  }, []), N;
}
function jl(e, n, s, a, i, r, o, c, p, g) {
  const h = d.useId(), [f, v] = d.useState({}), b = Ei(
    p,
    r,
    v,
    g ?? o ?? ""
  ), [N, S] = d.useState({}), C = d.useRef(/* @__PURE__ */ new Map()), I = d.useRef({ playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: p });
  I.current = { playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: p }, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const E = e.map((k) => {
    const z = $i(k.clip) ? k.clip.mediaRef.uri : Ai(k.clip, i), W = `${o ?? ""}::${z ?? ""}`, L = z ? i?.[z] ?? f[W] : void 0, ee = Di(k.clip, k.sourceOffset), M = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: z, cacheKey: W, url: L, sourceTime: ee, reloadNonce: M };
  }), A = E.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(E);
  }, [A, b.syncSpecs]);
  const K = E.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!r || !K) return;
    let k = !0;
    for (const z of E) {
      if (!z.uri || z.url || b.isRetryingOrExhausted(z.clipId, z.uri)) continue;
      const { uri: W, cacheKey: L } = z;
      r(W).then((ee) => {
        !k || !ee || v((M) => M[L] === ee ? M : { ...M, [L]: ee });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [r, K]);
  const G = E.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|");
  return d.useEffect(() => {
    const k = C.current, z = /* @__PURE__ */ new Set();
    for (const W of E) {
      if (!W.url || !da.test(W.url)) continue;
      z.add(W.clip.id);
      const L = k.get(W.clip.id);
      if (L && L.url === W.url && L.reloadNonce === W.reloadNonce) {
        L.sync(W.sourceTime, I.current.playing);
        continue;
      }
      L && (L.cleanup(), k.delete(W.clip.id));
      const { url: ee, clip: M, uri: y, cacheKey: $, reloadNonce: w } = W, Y = M.mediaRef.kind === "image", R = document.createElement("canvas");
      R.width = s, R.height = a;
      const q = R.getContext("2d", { willReadFrequently: !0 });
      if (!q) continue;
      const _ = (X, oe, re) => {
        if (!oe || !re) return;
        const se = Math.min(s / oe, a / re);
        q.clearRect(0, 0, s, a), q.drawImage(X, (s - oe * se) / 2, (a - re * se) / 2, oe * se, re * se), I.current.onGetImageDataCall?.();
        const de = q.getImageData(0, 0, s, a);
        S((pe) => ({ ...pe, [M.id]: de }));
      };
      if (Y) {
        const X = new Image();
        X.crossOrigin = "anonymous", X.onload = () => {
          b.markSuccess(M.id, y), _(X, X.naturalWidth, X.naturalHeight);
        }, X.onerror = () => {
          b.scheduleRetry(M.id, y, $, !!(y && i?.[y]));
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
        const X = `overlay_rgba_${h}_${M.id}`, { entry: oe } = Me.acquire(X, ee, "video", {
          clipId: M.id,
          role: "overlay"
        }), re = oe.element;
        let se = { sourceTime: W.sourceTime, playing: I.current.playing, muted: !0 }, de;
        const pe = () => {
          !re.seeking && re.readyState >= 2 && (b.markSuccess(M.id, y), _(re, re.videoWidth, re.videoHeight));
        }, U = () => {
          k.has(M.id) && (pe(), de = re.requestVideoFrameCallback(U));
        };
        re.onloadedmetadata = () => Vt(re, se, !0), re.onloadeddata = pe, re.oncanplay = pe, re.onseeked = pe, re.onerror = () => {
          Me.evictByUrl(ee), b.scheduleRetry(M.id, y, $, !!(y && i?.[y]));
        }, re.requestVideoFrameCallback ? de = re.requestVideoFrameCallback(U) : re.ontimeupdate = pe, Vt(re, se, !0), re.readyState >= 2 && pe(), k.set(M.id, {
          url: ee,
          reloadNonce: w,
          sync: (me, Ce) => {
            se = { sourceTime: me, playing: Ce, muted: !0 }, Vt(re, se);
          },
          cleanup: () => {
            de !== void 0 && re.cancelVideoFrameCallback(de), Me.release(X);
          }
        });
      }
    }
    for (const [W, L] of k.entries())
      z.has(W) || (L.cleanup(), k.delete(W), S((ee) => {
        if (!(W in ee)) return ee;
        const M = { ...ee };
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
function Tl(e, n, s, a, i, r, o) {
  const c = d.useId(), [p, g] = d.useState({}), h = Ei(
    r,
    a,
    g,
    o ?? i ?? ""
  ), [f, v] = d.useState({}), b = d.useRef(/* @__PURE__ */ new Map()), N = d.useRef({ clips: [], playing: n }), S = d.useRef(r);
  S.current = r, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const C = e.map((M) => {
    const y = Ai(M.clip, s), $ = `${i ?? ""}::${y ?? ""}`, w = y ? s?.[y] ?? p[$] : void 0, Y = h.reloadNonces[M.clip.id] ?? 0;
    return {
      clipId: M.clip.id,
      uri: y,
      cacheKey: $,
      url: w,
      reloadNonce: Y,
      sourceTimeSec: M.sourceTimeSec,
      elementVolume: M.elementVolume
    };
  });
  N.current = { clips: C, playing: n };
  const I = C.map((M) => `${M.clipId}:${M.uri ?? ""}:${M.url ?? ""}`).join("|");
  d.useEffect(() => {
    h.syncSpecs(C);
  }, [I, h.syncSpecs]);
  const E = d.useCallback((M, y) => {
    v(($) => {
      const w = $[M];
      return w?.status === y.status && w?.message === y.message ? $ : { ...$, [M]: y };
    });
  }, []), A = C.filter((M) => M.uri && !M.url && !h.isRetryingOrExhausted(M.clipId, M.uri)).map((M) => M.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !A) return;
    let M = !0;
    for (const y of C) {
      if (!y.uri || y.url || h.isRetryingOrExhausted(y.clipId, y.uri)) continue;
      const { uri: $, cacheKey: w } = y;
      a($).then((Y) => {
        !M || !Y || g((R) => R[w] === Y ? R : { ...R, [w]: Y });
      }).catch(() => {
      });
    }
    return () => {
      M = !1;
    };
  }, [a, A]);
  const K = C.map((M) => `${M.clipId}:${M.url ?? ""}:${M.reloadNonce}`).join("|"), G = C.map((M) => `${M.clipId}:${M.sourceTimeSec.toFixed(3)}:${M.elementVolume.toFixed(4)}`).join("|");
  d.useEffect(() => {
    const M = b.current, y = /* @__PURE__ */ new Set();
    for (const $ of N.current.clips) {
      if (!$.url || !da.test($.url)) continue;
      y.add($.clipId);
      let w = M.get($.clipId);
      if (w && (w.url !== $.url || w.reloadNonce !== $.reloadNonce) && (Me.release(w.ownerId), M.delete($.clipId), w = void 0), !w) {
        const Y = `audio_${c}_${$.clipId}`, { entry: R } = Me.acquire(Y, $.url, "audio", {
          clipId: $.clipId
        }), q = R.element, _ = $.clipId, X = (pe) => {
          const U = N.current.clips.find((me) => me.clipId === _);
          U && ci(
            q,
            U.sourceTimeSec,
            U.elementVolume,
            N.current.playing,
            pe,
            (me) => E(_, me)
          );
        }, oe = $.url, re = $.uri, se = $.cacheKey, de = () => {
          h.markSuccess(_, re), N.current.playing && q.paused ? X(!1) : N.current.playing || E(_, { status: "idle" });
        };
        q.onloadedmetadata = () => X(!0), q.onloadeddata = de, q.oncanplay = de, q.onerror = () => {
          Me.evictByUrl(oe), E(_, { status: "error", message: "音频加载失败，请检查素材文件" }), h.scheduleRetry(_, re, se, !!(re && s?.[re]), () => {
            E(_, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, X(!0), w = { url: $.url, reloadNonce: $.reloadNonce, ownerId: Y, element: q }, M.set($.clipId, w);
      }
    }
    for (const [$, w] of M.entries())
      y.has($) || (Me.release(w.ownerId), M.delete($));
    v(($) => {
      let w = !1;
      const Y = {};
      for (const R of y)
        $[R] && (Y[R] = $[R]);
      for (const R of Object.keys($))
        y.has(R) || (w = !0);
      return w ? Y : $;
    });
  }, [K, c, E]), d.useEffect(() => {
    for (const M of N.current.clips) {
      const y = b.current.get(M.clipId);
      y && ci(
        y.element,
        M.sourceTimeSec,
        M.elementVolume,
        n,
        !1,
        ($) => E(M.clipId, $)
      );
    }
  }, [K, n, G, E]), d.useEffect(() => () => {
    for (const M of b.current.values())
      Me.release(M.ownerId);
    b.current.clear();
  }, []);
  const k = d.useCallback(() => {
    for (const [M, y] of b.current.entries()) {
      const $ = N.current.clips.find((w) => w.clipId === M);
      $ && (h.resetForManualRetry(M, $.uri), $.uri && y.element.error && (Me.evictByUrl(y.url), S.current?.($.uri, { forceRefresh: !0 })), ci(
        y.element,
        $.sourceTimeSec,
        $.elementVolume,
        N.current.playing,
        !1,
        (w) => E(M, w)
      ));
    }
  }, [E, h.resetForManualRetry]), z = Object.values(f), W = z.find((M) => M.status === "error");
  if (W) return { ...W, retryAudioPlayback: k };
  const L = z.find((M) => M.status === "blocked");
  return L ? { ...L, retryAudioPlayback: k } : {
    status: n && z.some((M) => M.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function ci(e, n, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, p = Math.min(Math.max(0, n), c);
    Number.isFinite(p) && (!a || i || !e.seeking) && Math.abs(e.currentTime - p) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = p);
  }
  a && e.paused ? wo(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function Vt(e, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, p = Math.min(Math.max(0, n), c);
  Number.isFinite(p) && (!s || o || !e.seeking) && Math.abs(e.currentTime - p) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = p), s && e.paused ? wo(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const _l = 16;
function Yd({
  testId: e,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: o = !1,
  stepPx: c = _l,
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
    const k = G.currentTarget, z = G.pointerId;
    if (C.current = z, typeof k.setPointerCapture == "function")
      try {
        k.setPointerCapture(z);
      } catch {
      }
    const W = n === "vertical" ? G.clientX : G.clientY, L = a, ee = (y) => {
      const $ = y;
      if (C.current !== null && typeof $.pointerId == "number" && $.pointerId !== C.current)
        return;
      const w = I.current, Y = w.orientation === "vertical" ? $.clientX : $.clientY;
      if (!Number.isFinite(Y)) return;
      const R = Y - W, q = w.reverseDelta ? -R : R, _ = Math.max(
        w.min,
        Math.min(Math.max(w.min, w.max), Math.round(L + q))
      );
      w.onResize(_);
    }, M = (y) => {
      y.type !== "blur" && C.current !== null && typeof y.pointerId == "number" && y.pointerId !== C.current || E();
    };
    typeof window < "u" && (window.addEventListener("pointermove", ee), window.addEventListener("pointerup", M), window.addEventListener("pointercancel", M), window.addEventListener("blur", M)), S.current = {
      startPos: W,
      startValue: L,
      pointerId: G.pointerId,
      captureElement: k,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", ee), window.removeEventListener("pointerup", M), window.removeEventListener("pointercancel", M), window.removeEventListener("blur", M));
      }
    }, N(!0), g?.();
  }, K = (G) => {
    let k = 0;
    if (n === "vertical" ? G.key === "ArrowRight" ? k = 1 : G.key === "ArrowLeft" && (k = -1) : G.key === "ArrowDown" ? k = 1 : G.key === "ArrowUp" && (k = -1), k === 0) return;
    G.preventDefault();
    const z = (o ? -k : k) * c, W = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + z))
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
      title: p ?? s,
      "data-testid": e,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: A,
      onKeyDown: K,
      onDoubleClick: (G) => {
        G.preventDefault(), G.stopPropagation(), v();
      }
    }
  );
}
function Rl(e, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function $l(e, n, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const o = s?.liveSyncPhase;
  return o === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : o === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function El(e, n) {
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
function Al() {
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
function Dl() {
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
function Fl() {
  return /* @__PURE__ */ t.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const Qd = d.memo(function({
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
  onToggleOrcaPopover: K,
  onToggleGitHubPopover: G,
  onToggleSplitCompare: k,
  onTogglePluginProposals: z,
  onOpenExportModal: W,
  onToggleLocale: L,
  onToggleSystemPopover: ee
}) {
  const [M, y] = d.useState(!1), [$, w] = d.useState(n), Y = () => {
    y(!1);
    const oe = $.trim();
    oe && oe !== n ? E(oe) : w(n);
  }, R = Rl(g, p), q = $l(
    s,
    g,
    p,
    h,
    f,
    v
  ), _ = El(s, b), X = f + v;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "data-testid": "topbar-brand-logo", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx(Al, {}) }),
          M ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: $,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (oe) => w(oe.target.value),
              onBlur: Y,
              onKeyDown: (oe) => {
                oe.key === "Enter" && Y(), oe.key === "Escape" && (w(n), y(!1));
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
                w(n), y(!0);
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
                /* @__PURE__ */ t.jsx(Dl, {}),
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
              onClick: z,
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
              onClick: K,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${R}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: q })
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
                /* @__PURE__ */ t.jsx(Fl, {}),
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
              onClick: L,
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
function Ol(e, n) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(n));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function Bl(e, n) {
  const s = Ol(e, n);
  return `${Math.round(e / s)}:${Math.round(n / s)}`;
}
function Pl(e) {
  let n = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = ge(a.timelineStart) + ge(a.sourceRange.duration);
      i > n && (n = i);
    }
  return n;
}
const zl = d.memo(function({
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
  const N = bi(s), S = gi(s), [C, I] = d.useState(null), [E, A] = d.useState(""), K = d.useRef(!1), G = (L) => {
    c && (K.current = !1, I(L.id), A(L.name));
  }, k = (L) => {
    if (K.current) return;
    K.current = !0;
    const ee = E.trim();
    I(null), ee && ee !== L.name && c && c(L.id, ee);
  }, z = () => {
    K.current || (K.current = !0, I(null));
  }, W = N.length > 1 && !!p;
  return /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: "aio-timeline-tabbar",
      "data-testid": "timeline-tab-bar",
      "data-ovs-target": "zone:timeline_tabs",
      role: "tablist",
      "aria-label": n === "zh-CN" ? "多时间轴列表" : "Timelines",
      children: [
        /* @__PURE__ */ t.jsx("div", { className: "aio-timeline-tabs-scroll", children: N.map((L) => {
          const ee = L.id === S, M = C === L.id, y = Pl(L), $ = Bl(L.settings.width, L.settings.height);
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": ee,
              tabIndex: 0,
              className: `aio-tl-tab ${ee ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${L.id}`,
              onClick: () => {
                M || i?.(L.id);
              },
              onKeyDown: (w) => {
                !M && (w.key === "Enter" || w.key === " ") && (w.preventDefault(), i?.(L.id));
              },
              onDoubleClick: (w) => {
                w.stopPropagation(), G(L);
              },
              children: [
                M ? /* @__PURE__ */ t.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${L.id}`,
                    value: E,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (w) => w.stopPropagation(),
                    onChange: (w) => A(w.target.value),
                    onBlur: () => k(L),
                    onKeyDown: (w) => {
                      w.key === "Enter" ? (w.preventDefault(), k(L)) : w.key === "Escape" && (w.preventDefault(), w.stopPropagation(), z());
                    }
                  }
                ) : /* @__PURE__ */ t.jsx("span", { className: "aio-tl-tab-name", title: `${L.name} (${$}, ${L.settings.fps}fps)`, children: L.name }),
                /* @__PURE__ */ t.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  $,
                  " · ",
                  y.toFixed(1),
                  "s"
                ] }),
                c && !M && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${L.id}`,
                    title: n === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": n === "zh-CN" ? `重命名 ${L.name}` : `Rename ${L.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), G(L);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${L.id}`,
                    title: n === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": n === "zh-CN" ? `复制 ${L.name}` : `Duplicate ${L.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), o(L.id);
                    },
                    children: "⧉"
                  }
                ),
                W && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${L.id}`,
                    title: n === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": n === "zh-CN" ? `删除 ${L.name}` : `Delete ${L.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), p?.(L.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            L.id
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
function eu({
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
    () => s ? [] : ll(e, n?.current, h),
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
const Ll = 8, ms = 0.05, li = 212;
function Fr(e) {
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
function Hl() {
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
function Ul(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Wl(e, n) {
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
function Zl(e) {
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
function Vl(e, n) {
  const s = Math.max(1, ca(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const o = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function ql(e, n) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, n)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function Or(e) {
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
const Kl = (e) => () => {
};
function Fi(e, n, s) {
  const a = d.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return d.useSyncExternalStore(
    n ?? Kl,
    a,
    () => e
  );
}
const Gl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: o
}) {
  const c = Fi(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: vs(c)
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
        onChange: (p) => o(Cn(Number(p.target.value), r))
      }
    )
  ] });
}), Xl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const o = Fi(n, s, a), c = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return d.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${c}%` },
      title: vs(o)
    }
  );
}), Jl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Fi(n, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${o}%` },
      "aria-hidden": "true"
    }
  );
}), tu = d.memo(function({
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
  canUndo: K = !1,
  canRedo: G = !1,
  lastTimelineError: k = null,
  nowMs: z,
  onSelectClip: W,
  onScrubPlayhead: L,
  onSplitAtPlayhead: ee,
  onSplitClipAtFrame: M,
  onMoveClip: y,
  onTrimClip: $,
  onRippleDeleteClip: w,
  onCloseTrackGaps: Y,
  onSnapCutsToBeats: R,
  onToggleTrackSolo: q,
  onToggleTrackMute: _,
  onToggleTrackLock: X,
  onToggleTrackHidden: oe,
  onIsolateTrackVisibility: re,
  onShowAllHiddenTracks: se,
  onToggleClipEnabled: de,
  onAddVideoTrack: pe,
  onAddAudioTrack: U,
  onInsertMediaClip: me,
  onUpsertSubtitleCue: Ce,
  onUndo: Pe,
  onRedo: xe,
  onBeginTimelineTransaction: He,
  onEndTimelineTransaction: qt,
  trackDensity: kt,
  onChangeTrackDensity: Sn,
  isExpanded: rn = !1,
  onToggleExpand: In,
  onSwitchTimeline: ua,
  onCreateTimeline: qn,
  onDuplicateTimeline: jt,
  onRenameTimeline: Ma,
  onDeleteTimeline: ma,
  onImportProjectAsTimeline: Kn,
  importingTimelineProject: un = !1,
  onCutDeadAir: mn,
  cuttingDeadAir: wn = !1,
  onMultiAspectReframe: Et,
  reframingTimeline: Mn = !1,
  onScoreTimelineSfx: on,
  scoringTimelineSfx: jn = !1
}) {
  const [at, Kt] = d.useState("select"), [Tn, Gn] = d.useState(!0), [Ue, Xn] = d.useState(1), [On, Jn] = d.useState("standard"), Yn = kt ?? On, Ga = d.useCallback(
    (u) => {
      Sn ? Sn(u) : Jn(u);
    },
    [Sn]
  ), _n = d.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const D = Math.max(Ha, Math.min(Ua, u)), F = Math.round(D / ms) * ms, O = Math.max(Ha, Math.min(Ua, F));
    return Number(O.toFixed(2));
  }, []), [Bn, ja] = d.useState(!1), [dt, Rn] = d.useState(null), [Gt, Ze] = d.useState(
    null
  ), [Nt, Ke] = d.useState(null), [st, ze] = d.useState(null), [Lt, Qn] = d.useState(null), [Xa, Le] = d.useState(
    () => z ?? Date.now()
  ), Ht = d.useRef(null), Ut = d.useRef(null), Pn = d.useRef(null), hn = d.useCallback(
    () => p ? p() : o,
    [p, o]
  ), ha = d.useRef({ zoom: 1, displayTotalFrames: 1 }), ut = d.useRef(null), mt = d.useRef(null), it = d.useRef(null);
  it.current = Nt;
  const ht = d.useRef(null);
  ht.current = st;
  const tt = d.useRef(
    Hl()
  ), Je = d.useRef(null), zn = d.useRef(null), At = z ?? Xa;
  d.useEffect(() => {
    if (z !== void 0 || h.length === 0) return;
    Le(Date.now());
    const u = setInterval(() => {
      Le(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [z, h]), d.useEffect(() => () => {
    Je.current?.dispose(), Je.current = null, ut.current && clearTimeout(ut.current), mt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(mt.current);
  }, []);
  const Ct = d.useCallback((u) => {
    Qn(u), ut.current && clearTimeout(ut.current), ut.current = setTimeout(() => {
      Qn(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!k) {
      zn.current = null;
      return;
    }
    k !== zn.current && (zn.current = k, Ct(k));
  }, [k, Ct]);
  const ye = i.settings.fps, cn = Hc(i, 15), Ee = Ue < 1 ? Math.max(cn, Math.round(cn / Ue)) : cn, Ta = d.useMemo(
    () => r.reduce((u, D) => u + D.clips.length, 0),
    [r]
  ), ft = d.useMemo(
    () => r.filter((u) => Ia(u)).length,
    [r]
  ), Tt = Ta === 0, fn = d.useMemo(
    () => Wl(r, a),
    [r, a]
  ), ln = d.useMemo(() => Uc(i), [i]), pn = d.useMemo(
    () => ln.filter((u) => u.isDownbeat).map((u) => u.frame),
    [ln]
  ), ea = d.useMemo(
    () => ec(i),
    [i]
  ), bn = d.useMemo(
    () => Wc(Ee, ye, Ue),
    [Ee, ye, Ue]
  );
  ha.current = { zoom: Ue, displayTotalFrames: Ee };
  const $n = d.useCallback(
    (u, D) => {
      const F = u.getBoundingClientRect(), O = Ht.current?.getBoundingClientRect() ?? null, V = u.scrollLeft, ae = u.clientWidth > 0 ? u.clientWidth : F.width, Q = O && O.width > 0 ? Math.max(0, O.left - F.left + V) : li, he = O && O.width > 0 ? O.width : u.scrollWidth > Q ? u.scrollWidth - Q : ae > Q ? Math.max(
        1,
        (D > 1 ? ae * D : ae) - Q
      ) : 0, Ae = u.scrollWidth > ae ? u.scrollWidth - ae : D > 1 && ae > 0 ? Math.max(0, Math.round(ae * D) - ae) : 0;
      return {
        scrollRect: F,
        rulerRect: O,
        oldScrollLeft: V,
        viewportWidth: ae,
        gutterWidth: Q,
        trackWidth: he,
        maxScrollLeft: Ae
      };
    },
    []
  ), ta = d.useCallback(
    (u) => {
      const D = Ut.current;
      if (!D) return;
      const F = ha.current, O = $n(D, F.zoom);
      if (O.trackWidth <= 0) return;
      let V;
      if (typeof u == "number" && Number.isFinite(u))
        V = u;
      else {
        const Ae = Math.min(
          100,
          Math.max(0, hn().value / Math.max(1, F.displayTotalFrames) * 100)
        ), ne = O.scrollRect.left + O.gutterWidth - O.oldScrollLeft + Ae / 100 * O.trackWidth, ke = O.scrollRect.left + O.gutterWidth, wt = O.scrollRect.left + O.viewportWidth;
        ne >= ke && ne <= wt ? V = ne : V = ke + Math.max(0, wt - ke) / 2;
      }
      const ae = V - O.scrollRect.left - O.gutterWidth, he = (O.oldScrollLeft + ae) / O.trackWidth * Math.max(1, F.displayTotalFrames);
      Pn.current = {
        anchorFrame: he,
        anchorViewportOffset: ae,
        gutterWidth: O.gutterWidth
      };
    },
    [$n, hn]
  ), Xt = d.useCallback(
    (u, D) => {
      Pn.current || ta(D), Xn((F) => {
        const O = typeof u == "function" ? u(F) : u;
        return _n(O);
      });
    },
    [ta, _n]
  );
  d.useLayoutEffect(() => {
    const u = Pn.current;
    if (!u) return;
    Pn.current = null;
    const D = Ut.current;
    if (!D) return;
    const F = $n(D, Ue);
    if (F.trackWidth <= 0) return;
    const V = u.anchorFrame / Math.max(1, Ee) * F.trackWidth - u.anchorViewportOffset, ae = Math.max(
      0,
      Math.min(F.maxScrollLeft, Math.round(V))
    );
    D.scrollLeft = ae;
  }, [Ue, Ee, $n]), d.useEffect(() => {
    const u = Ut.current;
    if (!u) return;
    const D = (F) => {
      if (!(F.ctrlKey || F.metaKey)) return;
      F.preventDefault();
      const O = F.deltaY < 0, V = O ? 1.2 : 1 / 1.2;
      Xt((ae) => {
        let Q = _n(ae * V);
        return O && Q <= ae && ae < Ua ? Q = _n(ae + ms) : !O && Q >= ae && ae > Ha && (Q = _n(ae - ms)), Q;
      }, F.clientX);
    };
    return u.addEventListener("wheel", D, { passive: !1 }), () => {
      u.removeEventListener("wheel", D);
    };
  }, [_n, Xt]);
  const Ln = d.useCallback(
    (u) => {
      const D = u && u > 0 ? u : Ht.current?.getBoundingClientRect().width || 960, F = Math.max(1, Ee / Math.max(1, ye));
      return Math.max(10, D / F);
    },
    [Ee, ye]
  ), pt = d.useCallback(
    (u) => {
      const D = [];
      for (const F of r)
        for (const O of F.clips) {
          if (u && O.id === u) continue;
          const V = O.timelineStart.value, ae = V + ca(O, ye);
          D.push(V, ae);
        }
      return D;
    },
    [r, ye]
  ), Jt = d.useCallback(
    (u, D) => tc({
      rawFrame: u,
      snappingEnabled: Tn,
      snapTolerancePx: Ll,
      zoomPxPerSec: Ln(D?.laneWidthPx),
      fps: ye,
      playheadFrame: D?.excludePlayhead ? -1 : hn().value,
      clipEdgeFrames: pt(D?.excludeClipId),
      downbeatFrames: pn
    }),
    [
      Tn,
      Ln,
      ye,
      hn,
      pt,
      pn
    ]
  ), rt = d.useCallback(
    (u) => u ? r.find((D) => D.clips.some((F) => F.id === u)) ?? null : null,
    [r]
  ), nt = d.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const F = fn.get(u.id)?.shortLabel ?? u.name;
      return Ct(
        a === "zh-CN" ? `「${F}」轨道已锁定，请先解锁后再编辑` : `Track "${F}" is locked. Unlock it before editing.`
      ), !0;
    },
    [fn, Ct, a]
  ), St = d.useCallback(() => {
    if (!g) return;
    const u = rt(g);
    nt(u) || ee(g);
  }, [g, rt, nt, ee]), fa = d.useCallback(() => {
    if (!g || !w) return;
    const u = rt(g);
    nt(u) || (w(g), Ct(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    g,
    w,
    rt,
    nt,
    Ct,
    a
  ]), ot = d.useCallback(() => {
    const u = rt(g), D = u && u.kind === "video" ? u : r.find((F) => F.kind === "video") ?? r[0];
    D && (nt(D) || Y(D.id));
  }, [g, rt, r, nt, Y]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const u = (D) => {
      if (Ul(D.target)) return;
      const F = D.key.toLowerCase();
      if ((D.metaKey || D.ctrlKey) && F === "b") {
        D.preventDefault(), St();
        return;
      }
      if (!(D.metaKey || D.ctrlKey || D.altKey)) {
        if (D.shiftKey && F === "z") {
          D.preventDefault(), Xn(1);
          return;
        }
        if (D.shiftKey && F === "v") {
          D.preventDefault();
          const O = rt(g) ?? r.find((V) => V.kind === "video") ?? r[0];
          O && oe?.(O.id);
          return;
        }
        if (!D.shiftKey) {
          if (F === "d") {
            if (g && de) {
              D.preventDefault();
              const O = rt(g);
              nt(O) || de(g);
            }
            return;
          }
          if (F === "a" || F === "v") {
            D.preventDefault(), Kt("select"), Rn(null);
            return;
          }
          if (F === "b") {
            D.preventDefault(), Kt("blade");
            return;
          }
          if (F === "n") {
            D.preventDefault(), Gn((O) => !O);
            return;
          }
          (D.key === "Delete" || D.key === "Backspace") && g && w && (D.preventDefault(), fa());
        }
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    St,
    fa,
    g,
    w,
    r,
    rt,
    nt,
    oe,
    de
  ]);
  const Hn = d.useCallback(
    (u, D) => {
      const F = Math.max(1, D.width), O = Math.min(1, Math.max(0, (u - D.left) / F)), V = Math.min(cn, Math.round(O * Ee)), ae = Jt(V, {
        excludePlayhead: !0,
        laneWidthPx: F
      });
      Ze(ae.guideFrame), L(Cn(ae.frame, ye));
    },
    [cn, Ee, Jt, L, ye]
  ), _a = (u) => {
    if (u.button !== 0) return;
    const D = Ht.current;
    if (!D) return;
    u.preventDefault(), Je.current?.dispose(), Je.current = null;
    let F = null;
    const O = () => {
      mt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(mt.current), mt.current = null), F = null;
    }, V = () => {
      mt.current = null, !(F === null || !Ht.current) && (Hn(F, Ht.current.getBoundingClientRect()), F = null);
    }, ae = Fr({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: He,
      onEndTransaction: () => {
        Je.current = null, qt?.();
      },
      onMove: (Q) => {
        F = Q.clientX, typeof requestAnimationFrame == "function" ? mt.current === null && (mt.current = requestAnimationFrame(V)) : V();
      },
      onCommit: () => {
        const Q = F;
        O(), Q !== null && Ht.current && Hn(Q, Ht.current.getBoundingClientRect()), Ze(null);
      },
      onAbort: () => {
        O(), Ze(null);
      },
      onCommitError: (Q) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", Q);
      }
    });
    Je.current = ae;
    try {
      const Q = D.getBoundingClientRect();
      Hn(u.clientX, Q);
    } catch (Q) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", Q), ae.dispose();
    }
  }, bt = (u, D, F, O) => {
    if (u.button !== 0 || at === "blade" && D === "move" || (u.stopPropagation(), nt(F))) return;
    Je.current?.dispose(), Je.current = null;
    const ae = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), Q = Math.max(1, ae?.width ?? 960), he = O.timelineStart.value, Ae = Math.max(1, ca(O, ye)), ne = he + Ae, ke = Math.max(0, O.sourceRange.startTime.value), wt = Vl(O, ye);
    let Dt = 0, Wt;
    if (F.kind === "video" || F.kind === "subtitle")
      for (const fe of F.clips) {
        if (fe.id === O.id) continue;
        const le = fe.timelineStart.value, Qe = le + ca(fe, ye);
        Qe <= he && Qe > Dt && (Dt = Qe), le >= ne && (Wt === void 0 || le < Wt) && (Wt = le);
      }
    W(O.id);
    const en = {
      kind: D,
      clipId: O.id,
      sourceTrackId: F.id,
      sourceTrackKind: F.kind,
      startClientX: u.clientX,
      origStartFrame: he,
      origDurationFrames: Ae,
      origSourceInFrame: ke,
      mediaDurationFrames: wt,
      minNeighborStartFrame: Dt,
      maxNeighborEndFrame: Wt,
      laneWidthPx: Q,
      currentStartFrame: he,
      currentDurationFrames: Ae,
      targetTrackId: F.id,
      targetTrackKind: F.kind,
      deltaFrames: 0
    };
    Ke(en), it.current = en;
    const gt = (fe) => {
      const le = it.current;
      if (!le) return;
      const Qe = fe.clientX - le.startClientX, ue = Math.round(Qe / le.laneWidthPx * Ee);
      if (le.kind === "move") {
        const Be = Math.max(0, le.origStartFrame + ue), Ve = Jt(Be, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        });
        Ze(Ve.guideFrame);
        let Re = le.targetTrackId, vt = le.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const xn = document.elementsFromPoint(
            fe.clientX,
            fe.clientY
          );
          for (const An of xn) {
            const Ft = An.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Ft) {
              const Ot = r.find((Bt) => Bt.id === Ft);
              Ot && (Re = Ot.id, vt = Ot.kind);
              break;
            }
          }
        }
        const Xe = {
          ...le,
          currentStartFrame: Ve.frame,
          targetTrackId: Re,
          targetTrackKind: vt,
          deltaFrames: Ve.frame - le.origStartFrame
        };
        it.current = Xe, Ke(Xe);
      } else if (le.kind === "trim-in") {
        const Be = le.origStartFrame + ue, Ve = Jt(Be, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), Re = cr({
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
        const vt = {
          ...le,
          currentStartFrame: Re.nextStartFrame,
          currentDurationFrames: Re.nextEndFrame - Re.nextStartFrame,
          deltaFrames: Re.nextStartFrame - le.origStartFrame
        };
        it.current = vt, Ke(vt);
      } else {
        const Be = le.origStartFrame + le.origDurationFrames, Ve = Be + ue, Re = Jt(Ve, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), vt = cr({
          edge: "out",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: Be,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: Re.frame,
          fps: ye,
          maxEndFrame: le.maxNeighborEndFrame
        });
        Ze(Re.snapped ? vt.clampedFrame : null);
        const Xe = {
          ...le,
          currentDurationFrames: vt.nextEndFrame - vt.nextStartFrame,
          deltaFrames: vt.nextEndFrame - Be
        };
        it.current = Xe, Ke(Xe);
      }
    }, ct = Fr({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: He,
      onEndTransaction: () => {
        Je.current = null, qt?.();
      },
      onMove: gt,
      onAbort: () => {
        it.current = null, Ke(null), Ze(null);
      },
      onCommit: () => {
        const fe = it.current;
        if (it.current = null, Ke(null), Ze(null), !!fe)
          if (fe.kind === "move") {
            const le = r.find(
              (Qe) => Qe.id === fe.targetTrackId
            );
            le && le.kind !== fe.sourceTrackKind ? Ct(
              a === "zh-CN" ? `「${Or(fe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${fe.sourceTrackKind} clip onto ${le.kind} track`
            ) : le && le.locked ? nt(le) : y && (fe.currentStartFrame !== fe.origStartFrame || fe.targetTrackId !== fe.sourceTrackId) && y(
              fe.clipId,
              fe.targetTrackId,
              Cn(fe.currentStartFrame, ye)
            );
          } else fe.kind === "trim-in" && $ ? fe.deltaFrames !== 0 && $(
            fe.clipId,
            "in",
            Cn(fe.deltaFrames, ye)
          ) : fe.kind === "trim-out" && $ && fe.deltaFrames !== 0 && $(
            fe.clipId,
            "out",
            Cn(fe.deltaFrames, ye)
          );
      },
      onCommitError: (fe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", fe), Ct(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Je.current = ct;
  }, Z = (u, D) => {
    const F = D.timelineStart.value, O = Math.max(1, ca(D, ye)), V = F + O, Q = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let he;
    if (Q && Q.width > 0) {
      const ke = Math.min(
        1,
        Math.max(0, (u.clientX - Q.left) / Q.width)
      );
      he = Math.round(ke * Ee);
    } else
      he = Math.round(F + O / 2);
    const Ae = Jt(he, {
      excludeClipId: D.id,
      laneWidthPx: Q?.width
    }), ne = or(ye);
    return O >= ne * 2 ? Math.min(V - ne, Math.max(F + ne, Ae.frame)) : Math.min(V - 1, Math.max(F + 1, Ae.frame));
  }, It = (u, D, F) => {
    if (at === "blade") {
      if (u.stopPropagation(), nt(D)) return;
      const O = F.timelineStart.value, V = Math.max(1, ca(F, ye)), ae = O + V, Q = or(ye), he = dt && dt.clipId === F.id ? dt.frame : Z(u, F);
      if (V < Q * 2 || he - O < Q || ae - he < Q) {
        Ct(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${Q} 帧` : `Cannot split: both resulting segments must be at least ${Q} frames`
        ), Rn(null);
        return;
      }
      M ? M(F.id, he) : (L(Cn(he, ye)), ee(F.id)), Rn(null);
      return;
    }
    W(F.id);
  }, gn = (u, D, F) => {
    if (!me) return;
    const O = u.kind === "audio" ? "audio" : "video", V = D ? r.find((Q) => Q.id === D) : (() => {
      const Q = r.filter((Ae) => Ae.kind === O);
      return Q.find((Ae) => !Ae.locked) ?? Q[0];
    })();
    if (!V) return;
    if (V.kind !== O) {
      Ct(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Or(V.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (nt(V)) return;
    me(V.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: F ?? hn().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ye * 4)),
      mode: "insert"
    });
    const ae = fn.get(V.id);
    Ct(
      a === "zh-CN" ? `已将素材插入到 ${ae?.shortLabel ?? V.name}` : `Inserted media onto ${ae?.shortLabel ?? V.name}`
    );
  }, Un = (u, D) => {
    u.preventDefault();
    const F = u.dataTransfer?.getData("application/x-ovs-media");
    if (F)
      try {
        const O = JSON.parse(F), V = u.currentTarget.getBoundingClientRect(), ae = V.width > 0 ? Math.min(1, Math.max(0, (u.clientX - V.left) / V.width)) : 0, Q = Math.round(ae * Ee);
        gn(O, D.id, Q);
      } catch {
      }
  }, _t = d.useCallback(() => {
    const u = ht.current;
    if (!u || !Ce) {
      ht.current = null, ze(null);
      return;
    }
    const D = u.text.trim();
    if (!D) {
      ht.current = null, ze(null);
      return;
    }
    const F = Math.max(0, Math.round(u.startFrame)), O = Math.max(F + 1, Math.round(u.endFrame));
    ht.current = null, ze(null), Ce(u.trackId, u.clipId, {
      id: u.cueId,
      range: rr(
        Cn(F, ye),
        Cn(O - F, ye)
      ),
      text: D
    });
  }, [Ce, ye]), En = d.useCallback(() => {
    ht.current = null, ze(null);
  }, []), We = (u) => {
    if (nt(u) || !Ce) return;
    const D = u.clips[0];
    if (!D) return;
    const F = Math.max(0, hn().value), O = Math.max(12, Math.round(ye * 2)), V = `cue_custom_${Date.now().toString(36).slice(-5)}`, ae = {
      id: V,
      range: rr(
        Cn(F, ye),
        Cn(O, ye)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    Ce(u.id, D.id, ae), tt.current.open();
    const Q = {
      trackId: u.id,
      clipId: D.id,
      cueId: V,
      text: ae.text,
      startFrame: F,
      endFrame: F + O
    };
    ht.current = Q, ze(Q);
  }, Yt = h.filter(
    (u) => go(u, At)
  ), Qt = d.useMemo(
    () => new Set(b ?? []),
    [b]
  ), Ye = d.useMemo(
    () => new Set(S ?? []),
    [S]
  ), Rt = (u, D) => {
    if (E)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const F = Qt.has(u), O = N === u, V = Ye.has(u);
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
  }, $t = N ? N.startsWith("clip:") || N.startsWith("track:") || N.startsWith("zone:") ? N : `clip:${N}` : Yt.find((u) => u.targetAnchor.startsWith("clip:"))?.targetAnchor;
  d.useEffect(() => {
    if (E || C || I || Nt !== null)
      return;
    const u = Ut.current;
    if (!u || !$t || !$t.startsWith("clip:")) return;
    const D = $t.replace(/"/g, '\\"'), F = u.querySelector(
      `[data-ovs-target="${D}"]`
    );
    if (!F) return;
    const O = u.getBoundingClientRect(), V = F.getBoundingClientRect();
    if (O.width <= 0 || V.width <= 0) return;
    const ae = O.left + li + 12, Q = O.right - 12;
    if (V.left >= ae && V.right <= Q)
      return;
    const he = Math.max(
      80,
      O.width - li
    ), Ae = V.left < ae ? V.left - ae - he * 0.2 : V.right - Q + he * 0.2, ne = Math.max(0, u.scrollLeft + Ae);
    if (typeof u.scrollTo == "function") {
      const ke = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      u.scrollTo({
        left: ne,
        behavior: ke ? "auto" : "smooth"
      });
    } else
      u.scrollLeft = ne;
  }, [
    $t,
    E,
    C,
    I,
    Nt
  ]);
  const vn = f.slice(-3).reverse(), Se = vn.length > 0 ? vn.map((u) => ({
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
    const D = Zc(u.id, 36), F = D.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${F} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: D.map((O, V) => {
          const ae = Math.max(2, O * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: V * 4 + 0.5,
              y: (14 - ae) / 2,
              width: 2.5,
              height: ae,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            V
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
      className: `aio-timeline-dock ${at === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": at,
      "data-snapping-enabled": Tn ? "true" : "false",
      "data-track-density": Yn,
      onPointerDownCapture: be,
      onMouseDownCapture: be,
      style: {
        "--aio-track-row-height": `${Co[Yn]}px`
      },
      children: [
        /* @__PURE__ */ t.jsx(
          zl,
          {
            locale: a,
            project: i,
            importingProject: un,
            onSwitchTimeline: ua,
            onCreateTimeline: qn,
            onDuplicateTimeline: jt,
            onRenameTimeline: Ma,
            onDeleteTimeline: ma,
            onImportProjectAsTimeline: Kn,
            onMultiAspectReframe: Et,
            reframingTimeline: Mn,
            onScoreTimelineSfx: on,
            scoringTimelineSfx: jn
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Se.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Se.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
                  className: `aio-tool-btn ${at === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": at === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    Kt("select"), Rn(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${at === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": at === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => Kt("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${Tn ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": Tn,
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
                disabled: Tt || !g,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: St,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Tt || !g || !w,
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
                disabled: Tt,
                onClick: ot,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Tt,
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
                disabled: !!wn || !mn || !r.some(
                  (u) => (u.kind === "audio" || u.kind === "video") && u.clips.some(
                    (D) => D.enabled && D.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(D.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => mn?.(),
                children: wn ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !K || !Pe,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => Pe?.(),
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
                className: `btn btn-secondary btn-compact ${Bn ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Bn,
                onClick: () => ja((u) => !u),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            ),
            ft > 0 && /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "aio-tool-btn aio-unhide-all-btn",
                "data-testid": "timeline-unhide-all-tracks-btn",
                title: a === "zh-CN" ? "显示所有已隐藏轨道" : "Show all hidden tracks",
                onClick: () => se?.(),
                children: a === "zh-CN" ? `已隐藏 ${ft} 轨 · 全部显示` : `${ft} Hidden · Show All`
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ t.jsx(
              Gl,
              {
                fallbackPlayhead: o,
                subscribePlayhead: c,
                getPlayhead: p,
                totalFrames: cn,
                fps: ye,
                onScrubPlayhead: L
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
                    onClick: () => Ga(u.id),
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
                  disabled: Ue <= Ha,
                  onClick: () => Xt((u) => yr(u, "out")),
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
                  min: Ha,
                  max: Ua,
                  step: ms,
                  value: Ue,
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
                  disabled: Ue >= Ua,
                  onClick: () => Xt((u) => yr(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(Ue * 100),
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
                className: `btn btn-secondary btn-compact ${rn ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": rn,
                title: rn ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => In?.(),
                children: rn ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Bn && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ea.map((u) => {
            const D = Ds(u.label), F = (u.durationFrames / Math.max(1, ye)).toFixed(1);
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
                      onClick: () => gn(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        Tt && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Ut, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: Ue > 1 ? `${Math.round(Ue * 100)}%` : "100%" },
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
                      disabled: !U,
                      onClick: () => U?.(),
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
                    "aria-valuemax": cn,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: _a,
                    children: [
                      bn.map((u) => /* @__PURE__ */ t.jsx(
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
                            left: `${Math.min(100, Gt / Math.max(1, Ee) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        Xl,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: c,
                          getPlayhead: p,
                          displayTotalFrames: Ee,
                          rulerRef: Ht
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const D = fn.get(u.id), F = D?.anchor ?? `track:${u.id}`, O = D?.shortLabel ?? u.name, V = Ge(F), ae = Ia(u), Q = Nt !== null && Nt.kind === "move" && Nt.targetTrackId === u.id && Nt.sourceTrackId !== u.id, he = v?.[u.id], Ae = Rt(
                  u.id,
                  he !== void 0
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${ae ? "aio-track-hidden" : ""} ${Q ? "aio-track-drop-target" : ""} ${Ae.choreoClass}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-track-hidden": ae ? "true" : "false",
                    "data-ovs-target": F,
                    "data-choreo-state": Ae.choreoState,
                    "data-ovs-choreo-entering": he !== void 0 ? "true" : void 0,
                    style: V || he !== void 0 || Ae.isMaskedPending ? {
                      ...Ae.isMaskedPending ? {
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
                          ae && /* @__PURE__ */ t.jsx(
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
                          u.kind === "subtitle" && Ce && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => We(u),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn aio-eye-btn ${ae ? "aio-hidden-active" : ""}`,
                              "data-testid": `track-hidden-${u.id}`,
                              "data-ovs-target": `track-hidden:${u.id}`,
                              "aria-pressed": ae,
                              "aria-label": a === "zh-CN" ? ae ? "显示轨道" : "隐藏轨道" : ae ? "Enable Track" : "Disable Track",
                              title: a === "zh-CN" ? "隐藏轨道 / 显示轨道 (Shift+V · Option+点击独显)" : "Disable / Enable Track (Shift+V · Alt+Click Isolate)",
                              onClick: (ne) => {
                                ne.altKey && re ? re(u.id) : oe?.(u.id);
                              },
                              children: ae ? /* @__PURE__ */ t.jsx("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M2 2L14 14M6.5 6.6A2.2 2.2 0 0 0 9.4 9.5M4.2 4.4C2.7 5.4 1.7 6.8 1.2 8c1 2.4 3.7 4.2 6.8 4.2 1.2 0 2.3-.3 3.3-.8M8 3.8c3.1 0 5.8 1.8 6.8 4.2-.4.9-1 1.8-1.8 2.5", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }) }) : /* @__PURE__ */ t.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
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
                              onClick: () => q?.(u.id),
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
                          onDrop: (ne) => Un(ne, u),
                          onMouseLeave: () => {
                            dt?.trackId === u.id && Rn(null);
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
                            ln.filter((ne) => ne.isDownbeat).map((ne) => {
                              const ke = Math.min(
                                100,
                                ne.frame / Math.max(1, Ee) * 100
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
                                  left: `${Math.min(100, Gt / Math.max(1, Ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            dt && dt.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, dt.frame / Math.max(1, Ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              Jl,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: c,
                                getPlayhead: p,
                                displayTotalFrames: Ee
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (ne) => ne.subtitleCues.map((ke) => {
                                const wt = ke.range.startTime.value, Dt = Math.max(1, ke.range.duration.value), Wt = wt / Math.max(1, Ee) * 100, en = Math.max(
                                  8,
                                  Dt / Math.max(1, Ee) * 100
                                ), gt = st !== null && st.cueId === ke.id, ct = v?.[ke.id], fe = `clip:${ke.id}`, le = Ge(fe), Qe = Rt(
                                  ke.id,
                                  ct !== void 0
                                );
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${ne.enabled ? "" : "aio-clip-disabled"} ${gt ? "aio-subtitle-editing" : ""} ${Qe.choreoClass}`,
                                    "data-testid": `subtitle-cue-${ke.id}`,
                                    "data-clip-enabled": ne.enabled ? "true" : "false",
                                    "data-ovs-target": fe,
                                    "data-choreo-state": Qe.choreoState,
                                    "data-ovs-choreo-entering": ct !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Wt}%`,
                                      width: `${en}%`,
                                      ...Qe.isMaskedPending ? {
                                        opacity: 0,
                                        transform: "translateY(-10px) scale(0.94)"
                                      } : !ne.enabled || u.muted ? { opacity: 0.45 } : { opacity: 1 },
                                      ...le ? {
                                        borderColor: le.colorHex,
                                        boxShadow: `0 0 0 1.5px ${le.colorHex}`
                                      } : {},
                                      ...ct !== void 0 ? { "--stagger-index": ct } : {}
                                    },
                                    onClick: () => W(ne.id),
                                    onDoubleClick: (ue) => {
                                      if (ue.stopPropagation(), nt(u)) return;
                                      tt.current.open();
                                      const Be = {
                                        trackId: u.id,
                                        clipId: ne.id,
                                        cueId: ke.id,
                                        text: ke.text,
                                        startFrame: wt,
                                        endFrame: wt + Dt
                                      };
                                      ht.current = Be, ze(Be);
                                    },
                                    children: gt ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (ue) => ue.stopPropagation(),
                                        onPointerDown: (ue) => ue.stopPropagation(),
                                        onBlur: (ue) => {
                                          const Be = ue.relatedTarget, Ve = !!(Be && ue.currentTarget.contains(Be));
                                          tt.current.handleBlur(
                                            Ve,
                                            _t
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
                                              value: st.text,
                                              onChange: (ue) => {
                                                const Be = ue.target.value;
                                                ze((Ve) => {
                                                  const Re = Ve ? { ...Ve, text: Be } : null;
                                                  return ht.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), tt.current.handleKeyDown(
                                                  ue.key,
                                                  _t,
                                                  En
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
                                              value: st.startFrame,
                                              onChange: (ue) => {
                                                const Be = Number(ue.target.value);
                                                ze((Ve) => {
                                                  const Re = Ve ? { ...Ve, startFrame: Be } : null;
                                                  return ht.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), tt.current.handleKeyDown(
                                                  ue.key,
                                                  _t,
                                                  En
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
                                              value: st.endFrame,
                                              onChange: (ue) => {
                                                const Be = Number(ue.target.value);
                                                ze((Ve) => {
                                                  const Re = Ve ? { ...Ve, endFrame: Be } : null;
                                                  return ht.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), tt.current.handleKeyDown(
                                                  ue.key,
                                                  _t,
                                                  En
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
                                                tt.current.handleExplicitSave(
                                                  _t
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
                              const ke = Nt?.clipId === ne.id, wt = ke ? Nt.currentStartFrame : ne.timelineStart.value, Dt = ke ? Nt.currentDurationFrames : Math.max(1, ca(ne, ye)), Wt = wt / Math.max(1, Ee) * 100, en = Math.max(
                                4,
                                Dt / Math.max(1, Ee) * 100
                              ), gt = ne.id === g, ct = `clip:${ne.id}`, fe = Ge(ct), le = v?.[ne.id], Qe = Rt(
                                ne.id,
                                le !== void 0
                              );
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": gt,
                                  "data-testid": `timeline-clip-${ne.id}`,
                                  "data-clip-start-frame": wt,
                                  "data-clip-duration-frames": Dt,
                                  "data-clip-enabled": ne.enabled ? "true" : "false",
                                  "data-ovs-target": ct,
                                  "data-choreo-state": Qe.choreoState,
                                  "data-ovs-choreo-entering": le !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Zl(u.kind)} ${ne.enabled ? "" : "aio-clip-disabled"} ${gt ? "clip-selected" : ""} ${ke ? "clip-dragging" : ""} ${Qe.choreoClass}`,
                                  style: {
                                    left: `${Wt}%`,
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
                                  onPointerDown: (ue) => bt(ue, "move", u, ne),
                                  onMouseMove: (ue) => {
                                    if (at !== "blade" || u.locked) return;
                                    const Be = Z(ue, ne);
                                    Rn({
                                      trackId: u.id,
                                      clipId: ne.id,
                                      frame: Be
                                    });
                                  },
                                  onClick: (ue) => It(ue, u, ne),
                                  onKeyDown: (ue) => {
                                    (ue.key === "Enter" || ue.key === " ") && (ue.preventDefault(), W(ne.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${ne.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ue) => bt(ue, "trim-in", u, ne)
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
                                        children: ql(Nt.deltaFrames, ye)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${ne.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ue) => bt(ue, "trim-out", u, ne)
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
}), Yl = [0.5, 1, 1.5];
function Ql({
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
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Yl.map((f) => {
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
const ed = {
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
function td(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function nd({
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
  const [S, C] = d.useState(""), [I, E] = d.useState({}), [A, K] = d.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), G = d.useRef(!0), k = d.useRef(!1), [z, W] = d.useState(!1);
  d.useEffect(() => (G.current = !0, () => {
    G.current = !1;
  }), []);
  const L = ed[n.triggerKind], ee = i ?? nc, M = [...n.options].sort((_, X) => _.recommended && !X.recommended ? -1 : !_.recommended && X.recommended ? 1 : 0), y = s ? Math.round(
    s.steps.reduce((_, X) => {
      const oe = I[X.stepId], re = oe?.enabledByUser ?? X.enabledByUser, se = !!oe?.downgradeToLocal;
      return !re || se || X.routeTier !== "external_paid_hero" ? _ : _ + X.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (_) => {
    _.preventDefault();
    const X = S.trim();
    X && (f(n, X), C(""));
  }, w = a?.candidates[0] ?? null, Y = Ds(n.pausedNodeId), R = new Set(o), q = (r ?? []).filter(
    (_) => !R.has(_.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${L.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": L.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? L.badgeZh : L.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${Y}` : `Paused: ${Y}` })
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
                    (y ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((_) => {
                const X = I[_.stepId], oe = X?.enabledByUser ?? _.enabledByUser, re = !!X?.downgradeToLocal, se = td(_, re);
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
          Ql,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: A,
            onChangeCeilingUsd: K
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
                      _.origin === "hybrid_merged" ? "融合最优" : _.authorBotIds.map((oe) => Ds(oe)).join(" + "),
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
              q.length > 0 && N && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: q.slice(-2).map((_, X) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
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
          const X = n.providerBudgetRequest, re = !!X && _.actionType === "approve_plan" ? X?.pricingUnknown ? `允许并预留 $${A.toFixed(2)} 上限${_.recommended ? "（推荐）" : ""}` : Math.abs(A - (X?.recommendedCeilingUsd ?? 0)) < 1e-3 ? _.labelZh : `确认生成（上限 $${A.toFixed(2)}）${_.recommended ? "（推荐）" : ""}` : _.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${_.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${_.optionId}`,
              "data-action-type": _.actionType,
              disabled: !!(g || z),
              "aria-busy": !!(g || z),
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
function ad(e) {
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
const di = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function Br({
  locale: e,
  snapshot: n,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = d.useState([]), [c, p] = d.useState(""), [g, h] = d.useState(!1), f = n.snapshotId ?? n.itemId ?? n.gateId ?? n.approvalId ?? n.sessionId ?? "native", v = s || g;
  if (n.status === "resolved") {
    const S = ad(n.resolvedAtIso), C = n.selectedSummary || "已确认";
    return /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${f}`,
        "data-needme-source": n.source,
        children: [
          /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: di[n.source] }),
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
      "aria-label": di[n.source],
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: di[n.source] }),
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
                      (A) => E ? [...A, S.optionId] : A.filter((K) => K !== S.optionId)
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
function sd(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function Oi(e) {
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
function qa(e, n = 0, s) {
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
      const I = Oi(C);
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
      const S = sd(e.slice(N + 2, b)), C = qa(e.slice(f + 1, N), n + 1, s);
      v = S ? /* @__PURE__ */ t.jsx("a", { href: S, target: "_blank", rel: "noopener noreferrer", children: C }, f) : /* @__PURE__ */ t.jsx(d.Fragment, { children: C }, f);
    } else if (e[f] === "*") {
      const N = e[f + 1] === "*", S = f + (N ? 2 : 1), C = c[S] ?? 0;
      if (C <= S || N && e[C + 1] !== "*") continue;
      const I = qa(e.slice(S, C), n + 1, s);
      b = C + (N ? 1 : 0), v = N ? /* @__PURE__ */ t.jsx("strong", { children: I }, f) : /* @__PURE__ */ t.jsx("em", { children: I }, f);
    } else continue;
    g.push(e.slice(h, f), v), h = b + 1, f = b;
  }
  return g.push(e.slice(h)), g;
}
const Mo = /^\s*```/, jo = /^\s*(#{1,6})\s+(.+)$/, wi = /^\s*([-*]|(\d+)\.)\s+(.+)$/, fs = /^\s*>\s?/, Pr = (e) => Mo.test(e) || jo.test(e) || wi.test(e) || fs.test(e);
function Mi(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function id(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = Mi(e), a = Mi(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const zr = (e, n) => qa(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, n);
function Lr(e, n) {
  return e.map((s, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    qa(s, 0, n)
  ] }, a));
}
function ji({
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
    const h = g.match(jo), f = g.match(wi), v = id(g, r[c]);
    if (Mo.test(g)) {
      const b = [];
      for (; c < r.length && !/^\s*```\s*$/.test(r[c]); ) b.push(r[c++]);
      c < r.length && c++, o.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: b.join(`
`) }) }, p));
    } else if (h) {
      const b = h[1].length === 1 ? "h1" : h[1].length === 2 ? "h2" : "h3";
      o.push(/* @__PURE__ */ t.jsx(b, { children: qa(h[2], 0, i) }, p));
    } else if (f) {
      const b = f[2] !== void 0, N = [f[3]];
      for (; ; ) {
        const C = r[c]?.match(wi);
        if (!C || b !== (C[2] !== void 0)) break;
        N.push(C[3]), c++;
      }
      const S = b ? "ol" : "ul";
      o.push(/* @__PURE__ */ t.jsx(S, { start: b ? Number(f[2]) : void 0, children: N.map((C, I) => /* @__PURE__ */ t.jsx("li", { children: qa(C, 0, i) }, I)) }, p));
    } else if (fs.test(g)) {
      const b = [g.replace(fs, "")];
      for (; c < r.length && fs.test(r[c]); ) b.push(r[c++].replace(fs, ""));
      o.push(/* @__PURE__ */ t.jsx("blockquote", { children: Lr(b, i) }, p));
    } else if (v) {
      c++;
      const b = [];
      for (; c < r.length && r[c].trim() && !Pr(r[c]); )
        b.push(Mi(r[c++]));
      o.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((N, S) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[S] }, children: zr(N, i) }, S)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: b.map((N, S) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((C, I) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[I] }, children: zr(N[I] ?? "", i) }, I)) }, S)) })
      ] }) }, p));
    } else {
      const b = [g];
      for (; c < r.length && r[c].trim() && !Pr(r[c]); ) b.push(r[c++]);
      o.push(/* @__PURE__ */ t.jsx("p", { children: Lr(b, i) }, p));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${a ? ` ${a}` : ""}`, children: o });
}
function rd({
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
        const z = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        z && z.startsWith("data:image/png;base64,") && v(z);
      } catch (z) {
        C(
          z instanceof Error ? z.message : "接触表预览加载失败。"
        );
      } finally {
        N(!1);
      }
    }
  }, A = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", K = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", G = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: K })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: ac.map((k) => {
          const z = sc[k], W = o.dimensions[k];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${W.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: z.labelZh }),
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
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((k, z) => /* @__PURE__ */ t.jsx("li", { children: k }, z)) }),
        (o.telemetry.plasticAiLookDetected || o.telemetry.collageStyleMismatchDetected || o.continuityWarningsZh && o.continuityWarningsZh.length > 0) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-veto-badges", children: [
          o.telemetry.plasticAiLookDetected && /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "PLASTIC_AI_LOOK_VETO" }),
          o.telemetry.collageStyleMismatchDetected && /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "COLLAGE_STYLE_MISMATCH_VETO" }),
          o.continuityWarningsZh?.map((k, z) => /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-continuity-warn", children: k }, z))
        ] }),
        o.surgicalCritiques.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-critique-list", children: o.surgicalCritiques.map((k, z) => /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-critique-row", children: [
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
        ] }, `${k.clipId}_${z}`)) }),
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
          vc,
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
function od({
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
function cd({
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
            const K = i === A.botId, G = a.get(A.botId), k = s.get(A.botId) ?? 0, z = G?.state === "working" ? "dot-working" : G?.state === "waiting" ? "dot-warn" : G?.state === "offline" || A.paused ? "dot-muted" : "dot-ok";
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": K,
                className: `ovs-filter-pill ${K ? "ovs-filter-pill-active" : ""}`,
                "data-testid": `bots-filter-member-${A.botId}`,
                title: `${A.displayName} (${k})`,
                onClick: () => {
                  S(!1), K ? g() : h(A.botId);
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${z}`, "aria-hidden": "true" }),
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
                    const K = c === A.sessionId;
                    return /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        "aria-selected": K,
                        className: `ovs-inline-session-option ${K ? "ovs-inline-session-option-active" : ""}`,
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
const ld = /(https?:\/\/)[^/@\s]+@/gi, dd = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, ui = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, ud = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function Va(e) {
  if (!e) return;
  let n = e.replace(ld, "$1[redacted]@").replace(dd, "[redacted]");
  ui.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = ui.exec(n)) !== null; ) {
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
    a.push({ start: r, end: o }), ui.lastIndex = o;
  }
  if (a.length > 0) {
    const r = [];
    let o = 0;
    for (const c of a)
      c.start > o && r.push(n.slice(o, c.start)), r.push("[redacted]"), o = c.end;
    o < n.length && r.push(n.slice(o)), n = r.join("");
  }
  return n.replace(ud, "[path]").replace(/\0/g, "").trim() || void 0;
}
function La(e) {
  return e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`;
}
function Hr(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function To(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
const md = d.memo(function({
  startedAtMs: n
}) {
  const [s, a] = d.useState(Date.now);
  d.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [n]);
  const i = To(n, Math.max(s, n));
  return i !== void 0 ? /* @__PURE__ */ t.jsx("span", { className: "ovs-live-elapsed", "data-testid": "live-elapsed-suffix", children: ` · ${i}s` }) : null;
});
function hd(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? null : e < 1e3 ? `${Math.round(e)}ms` : `${(e / 1e3).toFixed(1)}s`;
}
function fd({ messageId: e, steps: n, live: s }) {
  const a = d.useRef(null);
  return d.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ t.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((i) => {
    const r = hd(i.durationMs), o = Va(i.argsPreview), c = Va(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), p = (o && o !== "[path]" ? o : c) || o, g = Va(i.outputPreview);
    return /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ t.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ t.jsx(ji, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ t.jsxs("span", { children: [
          Va(i.label) ?? i.label,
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
function Wa(e) {
  const n = e.trim().replace(/\/+/g, "/");
  return n.startsWith("/private/tmp/") || n.startsWith("/private/var/") ? n.slice(8) : n;
}
function mi(e) {
  return e.trim().replace(/^(?:\.\/)+/, "").replace(/\/+/g, "/");
}
function pd(e) {
  if (!e) return null;
  const n = Wa(e), s = n.lastIndexOf("/");
  return s > 0 ? n.slice(0, s) : null;
}
function Ur(e) {
  const n = e.trim();
  return !!(!n || /[\u0000-\u001f\u007f]/.test(e) || n.includes("\\") || /^(?:file|javascript|vbscript|data):/i.test(n) || n.split("/").includes(".."));
}
function Wr(e, n, s) {
  const a = n.find(
    (o) => o.sourceUriOrPath === e || o.playbackUrl === e
  );
  if (a) return a;
  const i = Wa(e), r = n.find(
    (o) => Wa(o.sourceUriOrPath) === i
  );
  if (r) return r;
  if (!e.startsWith("/") && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)) {
    const o = mi(e);
    if (!o || o.split("/").includes("..")) return;
    if (s) {
      const c = Wa(`${s}/${o}`);
      return n.find(
        (p) => Wa(p.sourceUriOrPath) === c || mi(p.sourceUriOrPath) === o
      );
    }
    return n.find(
      (c) => mi(c.sourceUriOrPath) === o || c.sourceUriOrPath.startsWith("/") && Wa(c.sourceUriOrPath).endsWith(`/${o}`)
    );
  }
}
function bd(e, n, s) {
  const a = e.trim();
  if (Ur(a)) return;
  let i = a;
  if (a.includes("%")) {
    try {
      i = decodeURIComponent(a);
    } catch {
      i = a;
    }
    if (Ur(i)) return;
  }
  const r = Wr(a, n, s);
  if (r) return r;
  const o = i.trim();
  if (o !== a)
    return Wr(o, n, s);
}
function hs(e, n, s) {
  return `${e ?? ""}\0${n}\0${s.mediaId}\0${s.sourceUriOrPath}`;
}
function Zr(e, n) {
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
function gd(e) {
  return e === "video" ? "🎞️" : e === "audio" ? "🎵" : e === "image" ? "🖼️" : "📄";
}
function vd(e, n) {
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
function xd({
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
        const h = c.authorized && c.playbackUrl ? Oi(c.playbackUrl) : void 0;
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
function yd(e, n) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, o]) => o > 1 ? `${r} ×${o}` : r).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const kd = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], hi = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Nd = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Cd(e) {
  return wa[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function Sd(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const nu = d.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: p,
  permissionMode: g = "ask_before_generating",
  budgetGuard: h = lc,
  costLedger: f = [],
  vaultRecords: v = [],
  onRefreshProviderBalance: b,
  activeExecutionPlan: N = null,
  pendingNeedsMeCards: S = [],
  conflictSessions: C = [],
  autoApprovePolicy: I,
  conflictAuditLog: E = [],
  rolledBackAuditIds: A = [],
  initialCostLedgerOpen: K = !1,
  roomTitle: G = null,
  roomMode: k = "local_builtin_studio",
  orcaGroupTitle: z,
  orcaConnected: W = !1,
  discoveredBots: L,
  defaultResponderBotId: ee = "director-bot",
  roomMessages: M = [],
  harnessManifest: y,
  continueInOrcaNote: $ = null,
  orcaDispatchFeedback: w,
  projectName: Y = "未命名工程",
  environments: R = [],
  activeEnvironmentId: q = "local",
  onSelectEnvironment: _,
  installedEngines: X = [],
  loadingEngines: oe = !1,
  engineModels: re = [],
  loadingModels: se = !1,
  selectedAgentId: de = null,
  selectedModelId: pe = null,
  selectedEffort: U = null,
  onSelectEngine: me,
  onSelectModel: Ce,
  onSelectEffort: Pe,
  memberSessions: xe = [],
  memberSessionsByBot: He,
  inspectedSessionBotId: qt = null,
  activeSessionId: kt = null,
  loadingSessions: Sn = !1,
  onOpenSessionsPopover: rn,
  onSelectSessionMember: In,
  onLoadMemberSessions: ua,
  onReadMemberSessionHistory: qn,
  onSelectSession: jt,
  onCreateNewSession: Ma,
  onRenameSession: ma,
  mentionOnlyMode: Kn = !1,
  onToggleMentionOnlyMode: un,
  onSteerNowMessage: mn,
  onResolveRuntimeApproval: wn,
  onRecoverFailedMessage: Et,
  onOpenRoleSoulEditor: Mn,
  queuedFollowUps: on = [],
  nativeFollowUp: jn = !1,
  canRetryOrcaReply: at,
  onRetryOrcaReply: Kt,
  canUndoChatActions: Tn,
  onUndoChatActions: Gn,
  onAdoptChatActions: Ue,
  onConfirmChatMedia: Xn,
  onConfirmAllChatMedia: On,
  teamLiveStatus: Jn = [],
  initialTeamMenuOpen: Yn = !1,
  initialMoreMenuOpen: Ga = !1,
  initialMembersPopoverOpen: _n = !1,
  onSetDefaultResponderBotId: Bn,
  onOpenManageBotsDrawer: ja,
  onOpenImportOrcaGroupWizard: dt,
  onOpenCreateTeamTemplateWizard: Rn,
  onRetryOrcaDispatch: Gt,
  onPickAttachments: Ze,
  onDropAttachments: Nt,
  onSendRoomMessage: Ke,
  onInterruptTurn: st,
  onQueueFollowUp: ze,
  onRunFourBotDemo: Lt,
  onSendInstruction: Qn,
  onAcceptPatch: Xa,
  onRetryPatch: Le,
  onRejectPatch: Ht,
  onToggleComparePatch: Ut,
  onPromoteTakeProposal: Pn,
  onChangePermissionMode: hn,
  onUpdateBudgetCap: ha,
  onSelectNeedsMeOption: ut,
  onFreeformNeedsMeReply: mt,
  onToggleSplitCompareCandidate: it,
  onToggleAutoApprovePolicy: ht,
  onRollbackConflictAudit: tt,
  shotRoutingPreview: Je = null,
  onOpenModelSettings: zn,
  virtualGroupRelayStatus: At = null,
  onStopTeamCollaboration: Ct,
  defaultAestheticScopeTag: ye,
  onLoadContactSheetPreview: cn,
  onSubmitTasteCorrection: Ee,
  onDirectExportFromAesthetic: Ta,
  onLocalizedClipRedo: ft,
  hostAdapter: Tt,
  onProviderNeedsMeCard: fn,
  onApproveUniversalProviderBudget: ln,
  onRejectUniversalProviderBudget: pn,
  onUpsertNeedsMeCard: ea,
  onDismissNeedsMeCard: bn,
  disableProviderNeedsMeSubscription: $n = !1,
  pendingNeedsMeDecisionIds: ta,
  onResumeApprovedProviderTurn: Xt,
  nativeNeedMeSnapshots: Ln = [],
  nativeNeedMeErrors: pt,
  onResolveNativeNeedMe: Jt,
  onAuthorizeIntermediateMedia: rt,
  onAddIntermediateMediaToTimeline: nt,
  projectFilePath: St = null,
  unavailableIntermediateMediaKeys: fa,
  onResolveIntermediateMedia: ot,
  onRefreshBrokenMedia: Hn
}) {
  const _a = d.useRef(0);
  d.useEffect(() => {
    _a.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = _a.current);
  });
  const [bt, Z] = d.useState(""), [It, gn] = d.useState(Yn), [Un, _t] = d.useState(Ga), [En, We] = d.useState(
    _n
  ), [Yt, Qt] = d.useState(K), [Ye, Rt] = d.useState(!1), [$t, vn] = d.useState(!1), [Se, Ge] = d.useState(!1), [ve, be] = d.useState(!1), [u, D] = d.useState(null), [F, O] = d.useState({}), [V, ae] = d.useState(null), Q = d.useRef(0), he = d.useRef(St);
  he.current = St;
  const Ae = d.useRef(St), [ne, ke] = d.useState(() => /* @__PURE__ */ new Set()), wt = d.useRef(/* @__PURE__ */ new Set()), Dt = d.useRef(/* @__PURE__ */ new Map());
  d.useEffect(() => {
    Ae.current !== St && (Ae.current = St, Q.current += 1, ae(null), O({}), ke((l) => l.size === 0 ? l : /* @__PURE__ */ new Set()), wt.current.clear(), Dt.current.clear());
  }, [St]);
  const Wt = d.useMemo(() => pd(St), [St]), [en, gt] = d.useState({}), [ct, fe] = d.useState([]), [le, Qe] = d.useState(null), [ue, Be] = d.useState(!1), [Ve, Re] = d.useState(!1), [vt, Xe] = d.useState(!1), [xn, An] = d.useState(null), [tn, Ft] = d.useState(), [Ot, Bt] = d.useState(-1), [yn, nn] = d.useState([]), Pt = d.useRef(), [pa, na] = d.useState({}), [ba, Ja] = d.useState({}), [xt, Dn] = d.useState(null);
  d.useEffect(() => {
    if (!xt) return;
    const l = (x) => {
      x.key === "Escape" && Dn(null);
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [xt]);
  const [xs, Ra] = d.useState([]), [Bs, dn] = d.useState(null), [Ya, Ps] = d.useState({}), zt = d.useRef(/* @__PURE__ */ new Set()), [$a, aa] = d.useState(() => /* @__PURE__ */ new Set()), Qa = d.useRef(ea);
  Qa.current = ea;
  const es = $n ? void 0 : Tt?.onProviderNeedsMeCard ?? fn;
  d.useEffect(() => {
    if (!es) return;
    const l = es((x) => {
      if (Qa.current) {
        Qa.current(x);
        return;
      }
      Ra((P) => {
        const te = P.findIndex((j) => j.decisionId === x.decisionId);
        return te >= 0 ? P.map((j, H) => H === te ? x : j) : [...P, x];
      });
    });
    return () => {
      l?.();
    };
  }, [es]);
  const kn = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of S)
      l.set(x.decisionId, x);
    for (const x of xs)
      l.has(x.decisionId) || l.set(x.decisionId, x);
    return Array.from(l.values());
  }, [S, xs]), zs = async (l, x, P) => {
    if (zt.current.has(l.decisionId))
      return;
    if (dn(null), ut) {
      zt.current.add(l.decisionId), aa(new Set(zt.current));
      try {
        await ut(l, x, P);
      } finally {
        zt.current.delete(l.decisionId), aa(new Set(zt.current));
      }
      return;
    }
    if (!l.providerBudgetRequest) return;
    const te = l.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const j = Tt?.rejectUniversalProviderBudget ?? pn;
      zt.current.add(l.decisionId), aa(new Set(zt.current));
      try {
        j && await Promise.resolve(j({ decisionId: l.decisionId })).catch(
          () => {
          }
        );
      } finally {
        zt.current.delete(l.decisionId), aa(new Set(zt.current)), Ra(
          (H) => H.filter((Fe) => Fe.decisionId !== l.decisionId)
        ), bn?.(l.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const j = Tt?.approveUniversalProviderBudget ?? ln;
      if (!j) {
        dn(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const H = x.payload?.maxBudgetCeilingUsd, Fe = typeof H == "number" && Number.isFinite(H) && H > 0 ? H : te.recommendedCeilingUsd;
      zt.current.add(l.decisionId), aa(new Set(zt.current));
      try {
        const Ie = await j({
          projectId: te.projectId,
          providerId: te.providerId,
          modelId: te.modelId,
          inputSha256: te.inputSha256,
          maxBudgetCeilingUsd: Fe,
          decisionId: l.decisionId
        });
        if (!Ie.ok) {
          dn(Ie.messageZh);
          return;
        }
        Ra((Te) => Te.filter((_e) => _e.decisionId !== l.decisionId)), bn?.(l.decisionId), Xt?.({
          card: l,
          approvalToken: Ie.approvalToken,
          maxBudgetCeilingUsd: Ie.maxBudgetCeilingUsd
        }), Ke?.({
          content: `已批准 ${te.modelId} 单次预算上限 $${Ie.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${Ie.approvalToken} 继续执行。`
        });
      } catch (Ie) {
        dn(
          Ie instanceof Error ? Ie.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        zt.current.delete(l.decisionId), aa(new Set(zt.current));
      }
    }
  }, ys = d.useRef(null), Ea = d.useRef(null), Ls = d.useRef(null), Aa = d.useRef(null), Wn = d.useRef(!0), [ks, ga] = d.useState(!0), m = d.useRef(0), T = d.useRef(!1), B = d.useRef(null), J = d.useRef(null), ce = d.useRef(null), De = ic(f), Ne = d.useCallback(() => {
    const l = Aa.current;
    if (!l) return;
    T.current = !0, l.scrollTop = l.scrollHeight, m.current = l.scrollTop, B.current !== null && (typeof cancelAnimationFrame == "function" && typeof B.current == "number" ? cancelAnimationFrame(B.current) : clearTimeout(B.current), B.current = null);
    const x = () => {
      T.current = !1, B.current = null;
    };
    typeof requestAnimationFrame == "function" ? B.current = requestAnimationFrame(x) : B.current = setTimeout(x, 0);
  }, []);
  d.useEffect(() => {
    const l = Aa.current;
    if (!l || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      Wn.current && Ne();
    });
    return x.observe(l), () => x.disconnect();
  }, [Ne]), d.useEffect(() => () => {
    B.current !== null && (typeof cancelAnimationFrame == "function" && typeof B.current == "number" ? cancelAnimationFrame(B.current) : clearTimeout(B.current));
  }, []);
  const je = L?.filter((l) => l.origin === "orca_real_bot") ?? [], $e = k === "orca_linked_group" ? je.filter(lr) : [], et = $e.length > 0 ? $e : rc(ee), Nn = tn?.query ?? "", Zn = $e.filter(({ displayName: l }) => l.toLowerCase().includes(Nn)), Ns = /* @__PURE__ */ new Set([...yn, ...[...M].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), Li = [
    ...oc.some((l) => l.includes(Nn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Ns).flatMap((l) => Zn.filter(({ botId: x }) => x === l))
  ], Hi = Zn.filter(({ botId: l }) => !Ns.has(l)), Da = [...Li, ...Hi], ts = !!(tn && Da.length);
  d.useEffect(() => {
    if (Pt.current === void 0 || !J.current) return;
    const l = Pt.current;
    Pt.current = void 0, J.current.focus(), J.current.setSelectionRange(l, l);
  }, [bt]);
  const ns = $e.filter((l) => !l.paused).length, va = $e.length > 0 ? "orca_linked_group" : "local_builtin_studio", Ui = va === "local_builtin_studio" && je.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    je.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: dt, children: "导入已有团队" })
  ] }), sa = et.find((l) => l.botId === ee) ?? et[0] ?? null, as = y ?? cc({
    roomMode: va,
    orcaConnected: W,
    linkedBotCount: ns
  }), Fa = [...M].reverse().find(
    (l) => !l.readOnlySideChat && l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), xa = () => {
    gn(!1), _t(!1), We(!1);
  }, Mt = () => {
    Ft(void 0), Re(!1), Xe(!1), Qt(!1), Rt(!1), vn(!1), Ge(!1), be(!1);
  }, Wi = It || Un || En || ts || Ve || vt || Yt || Ye || $t || Se || ve;
  d.useEffect(() => {
    if (!Wi) return;
    const l = (P) => {
      P.key === "Escape" && (xa(), Mt());
    }, x = (P) => {
      const te = P.target;
      if (te instanceof Node) {
        if (!ys.current?.contains(te)) {
          xa(), Mt();
          return;
        }
        Ea.current?.contains(te) || xa(), Ls.current?.contains(te) || Mt();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", x);
    };
  }, [Wi]);
  const Do = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Hs = (l, x) => {
    const P = l.slice(0, x), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(P), j = te?.[1]?.toLowerCase();
    if (j === void 0 || j.includes(" ") && !$e.some(({ displayName: Ie }) => Ie.toLowerCase().startsWith(j))) {
      Ft(void 0);
      return;
    }
    const H = x - (te?.[1]?.length ?? 0) - 1, Fe = l[H - 1];
    if (Fe && /[._%+@-]/.test(Fe)) {
      Ft(void 0);
      return;
    }
    tn?.start === H && tn.end === x && tn.query === j || (Ft({ start: H, end: x, query: j }), Bt(-1), Xe(!1), Qt(!1));
  }, Fo = (l, x) => {
    Z(l), l.startsWith("/") ? (Re(!0), Ft(void 0), Xe(!1), Qt(!1)) : (Re(!1), Hs(l, x));
  }, Us = async (l) => {
    Qe(null);
    try {
      const x = await l();
      fe((P) => [...new Map(
        [...P, ...x].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (x) {
      Qe(x instanceof Error ? x.message : String(x));
    }
  }, Zi = (l) => Us(
    async () => l.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: uc(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Oo = (l) => {
    l.preventDefault(), Be(!1);
    const x = Array.from(l.dataTransfer.files);
    x.length && (Nt ? Us(() => Nt(x)) : Zi(x));
  }, Cs = (l = "idle") => {
    const x = bt.trim();
    if (!(!x && ct.length === 0)) {
      if (Wn.current = !0, ga(!0), l === "steer_now" && mn) {
        mn({
          content: x,
          ...ct.length > 0 ? { attachments: ct } : {},
          ...xn ? { selectedSkillId: xn } : {}
        }), Z(""), fe([]), An(null), Mt(), J.current && (J.current.style.height = "auto");
        return;
      }
      if (l === "queue" && !jn && ze) {
        ze(x), Z(""), An(null), J.current && (J.current.style.height = "auto");
        return;
      }
      Ke ? Ke({
        content: x,
        ...ct.length > 0 ? { attachments: ct } : {},
        ...xn ? { selectedSkillId: xn } : {}
      }) : Qn(x), Z(""), fe([]), An(null), Mt(), J.current && (J.current.style.height = "auto");
    }
  }, Bo = (l) => {
    l.preventDefault(), Cs(Fa ? "queue" : "idle");
  }, Po = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (ts) {
        if (l.key === "Escape") {
          l.preventDefault(), Ft(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const x = Da.length, P = Ot < 0 ? l.key === "ArrowDown" ? 0 : x - 1 : (Ot + (l.key === "ArrowDown" ? 1 : -1) + x) % x;
          Bt(P), document.getElementById(`mention-option-${Da[P]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const x = Da[Math.max(Ot, 0)];
          x && Vi(x);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), Cs(Fa ? "queue" : "idle"));
    }
  }, Vi = (l) => {
    if (!tn) return;
    const x = `@${l.displayName} `, P = bt.slice(tn.end).replace(/^ +/, "");
    Pt.current = tn.start + x.length, Z(bt.slice(0, tn.start) + x + P), l.botId !== "everyone" && nn((te) => [l.botId, ...te.filter((j) => j !== l.botId)]), Ft(void 0);
  }, zo = (l) => {
    na((x) => ({
      ...x,
      [l]: !x[l]
    }));
  }, ia = sa ? sa.displayName : "分镜导演", Ws = X.find((l) => l.agentId === de) ?? X.find((l) => l.isDefault) ?? X[0] ?? null, ya = re.find((l) => l.modelId === pe) ?? re.find((l) => l.isDefault) ?? re[0] ?? null, Lo = R.find((l) => l.id === q) ?? R[0] ?? { label: "本机" }, Ss = xe.find((l) => l.sessionId === kt) ?? null, Is = W && X.length > 0, qi = Is ? [
    Ws?.displayName ?? Ws?.agentId,
    ya?.label ?? ya?.modelId,
    ya && ya.effortsKnown !== !1 && ya.efforts.length > 0 ? U ?? ya.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", ws = new Map(Jn.map((l) => [l.botId, l])), Ho = Jn.filter(({ state: l }) => l === "working").length, Uo = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of M)
      x.senderType === "bot" && l.set(x.senderId, (l.get(x.senderId) ?? 0) + 1);
    return l;
  }, [M]), Ms = d.useMemo(
    () => new Map(et.map((l) => [l.botId, l.displayName])),
    [et]
  ), Ki = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of xe)
      x.title && l.set(x.sessionId, x.title);
    if (He)
      for (const x of Object.values(He))
        for (const P of x)
          P.title && l.set(P.sessionId, P.title);
    return l;
  }, [xe, He]), js = u ? F[u] ?? null : null, Wo = u ? He?.[u] ?? (qt === u ? xe : []) : [], Gi = () => {
    Q.current += 1, D(null), ae(null);
  }, Xi = (l) => {
    Q.current += 1, D(l), In?.(l), ua?.(l);
    const x = F[l] ?? null;
    x ? (V?.botId !== l || V?.sessionId !== x) && Vs(l, x) : ae(null);
  }, ss = (l, x, P = he.current) => {
    const te = hs(P, l, x);
    ke((j) => {
      if (j.has(te)) return j;
      const H = new Set(j);
      return H.add(te), H;
    });
  }, Ji = (l, x, P = he.current) => {
    const te = hs(P, l, x);
    ke((j) => {
      if (!j.has(te)) return j;
      const H = new Set(j);
      return H.delete(te), H;
    });
  }, Yi = (l, x) => !!(fa?.has(`${l}\0${x.sourceUriOrPath}`) || ne.has(hs(St, l, x))), Zs = (l, x, P = he.current) => {
    Ji(l, x, P);
    const te = /* @__PURE__ */ new Map([
      [
        x.sourceUriOrPath,
        {
          ok: !0,
          authorized: x.authorized,
          sourceUriOrPath: x.sourceUriOrPath,
          playbackUrl: x.playbackUrl,
          displayName: x.displayName,
          kind: x.kind,
          mimeType: x.mimeType,
          sizeBytes: x.sizeBytes
        }
      ]
    ]);
    ae((j) => j && {
      ...j,
      messages: j.messages.map(
        (H) => H.messageId === l ? Zr([H], te)[0] : H
      )
    });
  }, Vs = async (l, x) => {
    const P = ++Q.current, te = he.current;
    if (O((H) => ({ ...H, [l]: x })), !x) {
      ae(null);
      return;
    }
    if (!qn) {
      ae(null);
      return;
    }
    const j = He?.[l]?.find((H) => H.sessionId === x)?.title ?? Ki.get(x);
    ae({
      botId: l,
      sessionId: x,
      sessionTitle: j,
      loading: !0,
      messages: []
    });
    try {
      const H = await qn({
        memberId: l,
        sessionId: x,
        limit: 60
      });
      if (Q.current !== P || he.current !== te)
        return;
      if (!H.ok) {
        ae({
          botId: l,
          sessionId: x,
          sessionTitle: j,
          loading: !1,
          error: H.error ?? "读取会话记录失败。",
          messages: []
        });
        return;
      }
      const Fe = Ms.get(l), Ie = H.messages.map(
        (Te) => Te.senderType === "bot" && Te.senderId === l && Fe ? { ...Te, senderName: Fe } : Te
      );
      if (ae({
        botId: l,
        sessionId: x,
        sessionTitle: H.sessionTitle ?? j,
        loading: !1,
        messages: Ie
      }), ot) {
        const Te = /* @__PURE__ */ new Map();
        for (const _e of Ie) {
          const lt = [
            ..._e.turnTrace?.intermediateMedia ?? [],
            ..._e.turnTrace?.activitySteps?.flatMap((qe) => qe.mediaItems ?? []) ?? []
          ];
          for (const qe of lt)
            qe.sourceUriOrPath.startsWith(("https:"+"//")) || qe.sourceUriOrPath.startsWith(("http:"+"//")) || qe.authorized && qe.playbackUrl?.startsWith(("https:"+"//")) || Te.has(qe.sourceUriOrPath) || Te.set(qe.sourceUriOrPath, qe);
        }
        if (Te.size > 0) {
          const _e = [...Te.entries()], lt = await Promise.all(
            _e.map(async ([yt, an]) => {
              try {
                const Vn = await ot({
                  mediaPathOrUri: yt,
                  displayName: an.displayName,
                  caption: an.caption,
                  kind: an.kind,
                  projectFilePath: te ?? void 0
                });
                return [yt, Vn];
              } catch {
                return [
                  yt,
                  {
                    ok: !1,
                    authorized: !1,
                    sourceUriOrPath: yt,
                    displayName: an.displayName,
                    kind: an.kind
                  }
                ];
              }
            })
          );
          if (Q.current !== P || he.current !== te)
            return;
          const qe = new Map(lt);
          ke((yt) => {
            const an = new Set(yt);
            let Vn = !1;
            for (const ls of Ie) {
              const Ks = [
                ...ls.turnTrace?.intermediateMedia ?? [],
                ...ls.turnTrace?.activitySteps?.flatMap((ka) => ka.mediaItems ?? []) ?? []
              ];
              for (const ka of Ks) {
                const Pa = qe.get(ka.sourceUriOrPath);
                if (!Pa) continue;
                const za = hs(te, ls.messageId, ka);
                Pa.ok ? an.delete(za) && (Vn = !0) : an.has(za) || (an.add(za), Vn = !0);
              }
            }
            return Vn ? an : yt;
          }), ae((yt) => !yt || yt.botId !== l || yt.sessionId !== x || Q.current !== P || he.current !== te ? yt : {
            ...yt,
            messages: Zr(yt.messages, qe)
          });
        }
      }
    } catch (H) {
      if (Q.current !== P || he.current !== te)
        return;
      ae({
        botId: l,
        sessionId: x,
        sessionTitle: j,
        loading: !1,
        error: H instanceof Error ? H.message : "读取会话记录失败。",
        messages: []
      });
    }
  }, Qi = async (l, x) => {
    if (!rt) return;
    const P = Q.current, te = he.current, j = await rt(l, x);
    if (!(Q.current !== P || he.current !== te)) {
      if (j && typeof j == "object" && "ok" in j) {
        j.ok && j.authorized && j.playbackUrl ? Zs(
          l,
          {
            ...x,
            authorized: !0,
            playbackUrl: j.playbackUrl,
            mimeType: j.mimeType ?? x.mimeType,
            sizeBytes: j.sizeBytes ?? x.sizeBytes
          },
          te
        ) : j.ok || ss(l, x, te);
        return;
      }
      if (Oa && ot) {
        const H = await ot({
          mediaPathOrUri: x.sourceUriOrPath,
          displayName: x.displayName,
          caption: x.caption,
          kind: x.kind,
          projectFilePath: te ?? void 0
        }).catch(() => null);
        if (Q.current !== P || he.current !== te)
          return;
        H?.ok && H.authorized && H.playbackUrl ? Zs(
          l,
          {
            ...x,
            authorized: !0,
            playbackUrl: H.playbackUrl,
            mimeType: H.mimeType ?? x.mimeType,
            sizeBytes: H.sizeBytes ?? x.sizeBytes
          },
          te
        ) : H && !H.ok && ss(l, x, te);
      }
    }
  }, Zo = async (l, x, P) => {
    const te = Q.current, j = he.current, H = hs(j, l, x), Fe = `${H}\0${P}`, Ie = Dt.current.get(H) ?? 0;
    if (wt.current.has(Fe) || Ie >= 1) {
      ss(l, x, j);
      return;
    }
    wt.current.add(Fe), Dt.current.set(H, Ie + 1);
    const Te = Hn ?? (ot ? async (_e, lt) => await ot({
      mediaPathOrUri: lt.sourceUriOrPath,
      displayName: lt.displayName,
      caption: lt.caption,
      kind: lt.kind,
      projectFilePath: j ?? void 0
    }) : void 0);
    if (!Te) {
      ss(l, x, j);
      return;
    }
    try {
      const _e = await Te(l, x);
      if (Q.current !== te || he.current !== j)
        return;
      if (_e && _e.ok && _e.authorized && _e.playbackUrl && _e.playbackUrl !== P) {
        Ji(l, x, j), Oa && Zs(
          l,
          {
            ...x,
            authorized: !0,
            playbackUrl: _e.playbackUrl,
            mimeType: _e.mimeType ?? x.mimeType,
            sizeBytes: _e.sizeBytes ?? x.sizeBytes
          },
          j
        );
        return;
      }
    } catch {
      if (Q.current !== te || he.current !== j)
        return;
    }
    ss(l, x, j);
  }, Vo = (l) => {
    const x = `@${l.displayName} `;
    Z((P) => P.trimStart().startsWith(`@${l.displayName}`) ? P : `${x}${P}`), nn((P) => [l.botId, ...P.filter((te) => te !== l.botId)]), J.current?.focus();
  }, Oa = !!(u && js && V && V.botId === u && V.sessionId === js), ra = d.useMemo(() => u ? Oa && V ? V.messages : M.filter(
    (l) => l.senderType === "bot" && l.senderId === u
  ) : M, [u, M, Oa, V]), Ba = ra[ra.length - 1], qo = Ba ? [
    ra.length,
    Ba.messageId,
    Ba.content.length,
    Ba.turnTrace?.activitySteps?.length ?? 0,
    Ba.turnTrace?.state ?? "",
    Ba.turnTrace?.intermediateMedia?.length ?? 0
  ].join(":") : "empty", Ko = `${u ?? "all"}:${js ?? ""}`;
  d.useEffect(() => {
    Wn.current && Ne();
  }, [qo, Ko, Ne]);
  const is = as.mcpServers[0], qs = G?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), rs = va === "orca_linked_group" ? `${ns} 位真实 Bot 已连接 · ${Ho} 位工作中 · 默认负责人：${ia}` : `本地协作模式 · 默认负责人：${ia}（连接 Orca 后可切换真实团队）`, Go = new Set(A), os = [...E].reverse().find((l) => !Go.has(l.auditId)), Xo = i.length > 0 || r.length > 0, er = u !== null || M.length > 0 || kn.length > 0 || !!(Je && Je.length > 0) || !!(os && tt), Ts = h.projectCostCapUsd <= 0 || h.runCostCapUsd <= 0, cs = Ts ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${De.toFixed(2)}/$${Sd(
    h.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: ys,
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
                    className: `aio-status-dot ${ns > 0 && W ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ns > 0 && W ? "green" : "muted",
                    title: z ? `${z} · ${rs}` : rs,
                    "aria-label": z ? `${z} · ${rs}` : rs
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": z ? !0 : void 0, title: z ?? qs, children: z ? `Orca Group · ${z}` : qs }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": En,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${ia}）`,
                    onClick: () => {
                      const l = !En;
                      xa(), We(l);
                    },
                    children: [
                      va === "local_builtin_studio" ? "内置预览 · " : "",
                      et.length,
                      " 人"
                    ]
                  }
                ),
                kn.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      kn.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${It ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": It,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !It;
                      xa(), gn(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Un ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Un,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !Un;
                      xa(), _t(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              En && /* @__PURE__ */ t.jsxs(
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
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: va === "orca_linked_group" ? `${ns} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    et.map((l) => {
                      const x = l.botId === sa?.botId, P = W && l.origin === "orca_real_bot" && lr(l) && !l.paused, te = ws.get(l.botId), j = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : P ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": P ? "green" : "muted",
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
                                l.paused ? "暂停" : te ? hi[te.state] : P ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${x ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${l.botId}`,
                                title: x ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${l.displayName}）`,
                                "aria-label": `设 ${l.displayName} 为默认负责人`,
                                "aria-pressed": x,
                                onClick: () => {
                                  Bn?.(l.botId), We(!1);
                                },
                                children: x ? "★ 默认" : "☆ 设为默认"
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
              It && /* @__PURE__ */ t.jsxs(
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
                          gn(!1), dt?.();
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
                          gn(!1), Rn?.();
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
                          gn(!1), ja?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Mn && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          gn(!1), Mn(sa?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    is && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${is.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: is.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Un && /* @__PURE__ */ t.jsxs(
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
                          _t(!1), Lt("brand-15s-flagship");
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
                          _t(!1), Lt("tech-unboxing-15s");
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
                          _t(!1), Lt("mood-color-demo");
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
                          _t(!1), Mt(), Qt((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          cs,
                          "）"
                        ]
                      }
                    ),
                    zn && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          _t(!1), zn();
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
        Jn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: et.map(({ botId: l, displayName: x }) => {
          const P = ws.get(l), te = P ? `${x} · ${hi[P.state]}` : "", j = u === l;
          return P && /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `ovs-team-live-item ${j ? "ovs-team-live-item-active" : ""}`,
              "data-testid": `team-live-pill-${l}`,
              "data-state": P.state,
              "data-active-chat-id": P.activeChatId,
              "aria-pressed": j,
              title: `${te}${P.activeSummary ? ` — ${P.activeSummary}` : ""}`,
              onClick: () => {
                j ? Gi() : Xi(l);
              },
              children: [
                /* @__PURE__ */ t.jsxs("span", { className: "ovs-team-live-head", title: te, children: [
                  /* @__PURE__ */ t.jsx("strong", { className: "ovs-team-live-label", children: x }),
                  " ",
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-team-live-status", children: `· ${hi[P.state]}` })
                ] }),
                P.activeSummary && /* @__PURE__ */ t.jsx("small", { className: "ovs-team-live-summary", children: P.activeSummary })
              ]
            },
            l
          );
        }) }),
        et.length > 0 && (va === "orca_linked_group" || M.length > 0 || Jn.length > 0) && /* @__PURE__ */ t.jsx(
          cd,
          {
            visibleMembers: et,
            totalMessageCount: M.length,
            botMessageCountById: Uo,
            liveByBot: ws,
            selectedBotId: u,
            sessionsForSelectedBot: Wo,
            loadingSessions: Sn,
            activeInspectSessionId: js,
            activeInspectSessionTitle: V?.sessionTitle,
            onSelectAll: Gi,
            onSelectBot: Xi,
            onOpenBotSessions: (l) => {
              In?.(l), ua?.(l);
            },
            onSelectInspectSession: (l, x) => {
              Vs(l, x);
            },
            onQuickMentionBot: Vo
          }
        ),
        Ui,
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
              Ct && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Ct,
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
              const x = l.scrollTop < m.current - 2;
              if (T.current && !x) {
                T.current = !1, m.current = l.scrollTop;
                return;
              }
              if (T.current = !1, x) {
                Wn.current = !1, ga(!1), m.current = l.scrollTop;
                return;
              }
              const P = l.scrollTop > m.current + 1, te = l.scrollHeight - l.scrollTop - l.clientHeight;
              P && te <= 24 && (Wn.current = !0, ga(!0)), m.current = l.scrollTop;
            },
            onClick: xa,
            children: [
              z && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${z}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${z}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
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
              p && !kn.some(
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
              !er && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Ui,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: kd.map((l) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Wn.current = !0, ga(!0), Ke ? Ke({ content: l }) : Qn(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              Oa && V?.loading && /* @__PURE__ */ t.jsx("div", { className: "aio-hub-banner aio-hub-banner-info", "data-testid": "inspected-session-loading", children: "正在读取该会话历史记录…" }),
              Oa && V?.error && /* @__PURE__ */ t.jsx("div", { className: "aio-guardrail-alert", role: "alert", "data-testid": "inspected-session-error", children: V.error }),
              u && !V?.loading && !V?.error && ra.length === 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-single-bot-empty-hint", "data-testid": "single-bot-empty-hint", children: [
                "暂无「",
                Ms.get(u) ?? u,
                "」在当前筛选范围的对话记录；可切换上方「当前会话」查看其历史/协作会话，或点击「发消息给 ",
                Ms.get(u) ?? u,
                "」。"
              ] }),
              (() => {
                const l = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Map();
                for (const j of ra)
                  j.senderType === "bot" && x.set(j.senderId, j.messageId);
                const P = /* @__PURE__ */ new Map();
                for (const j of ra) {
                  const H = j.turnTrace, Fe = H?.activitySteps?.length ? H.activitySteps : H ? Hr(H) : [], Ie = /* @__PURE__ */ new Map();
                  for (const Te of Fe)
                    if (Te.kind === "need_me" && Te.needMeSnapshot) {
                      const _e = La(Te.needMeSnapshot);
                      Ie.set(_e, Te.needMeSnapshot), l.add(_e);
                    }
                  for (const Te of H?.needMeSnapshots ?? []) {
                    const _e = La(Te);
                    Ie.set(_e, Te), l.add(_e);
                  }
                  if (j.senderType === "bot" && x.get(j.senderId) === j.messageId) {
                    for (const Te of Ln)
                      if (Te.botId && Te.botId === j.senderId) {
                        const _e = La(Te);
                        !l.has(_e) && !Ie.has(_e) && (Ie.set(_e, Te), l.add(_e));
                      }
                  }
                  Ie.size > 0 && P.set(j.messageId, [...Ie.values()]);
                }
                const te = [];
                for (const j of Ln) {
                  const H = La(j);
                  l.has(H) || (l.add(H), te.push(j));
                }
                return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                  ra.map((j) => {
                    const H = j.turnTrace, Fe = H?.actionExecution, Ie = w?.[j.messageId], Te = !!pa[j.messageId], _e = !!ba[j.messageId], lt = H?.state === "working", qe = H?.activitySteps?.length ? H.activitySteps : H ? Hr(H) : [], yt = [...qe].reverse().find((ie) => ie.kind === "tool" && ie.state === "running"), an = [...qe].reverse().find((ie) => ie.kind === "assistant_note"), Vn = lt && H.agentStatusDetail === "waiting_approval", ls = lt ? void 0 : To(H?.startedAtMs, H?.completedAtMs), Ks = Vn ? "等待确认中" : yt ? `正在执行：${yt.label}` : "思考中", ka = j.orcaChatId ?? H?.orcaChatId, Pa = j.readOnlySideChat && j.senderType === "bot" ? H?.orcaChatTitle ?? (ka ? Ki.get(ka) : void 0) ?? ws.get(j.senderId)?.activeSummary ?? "侧聊协同" : void 0, za = !lt || j.content !== an?.label && j.content !== an?.detail && !(H.orcaChatId && qe.length && j.content.startsWith("已发送给「")), _s = qe.filter(
                      (ie) => ie.kind === "assistant_note" && (lt || !za || ie.label.trim() !== j.content.trim())
                    ), Jo = !lt && H?.state !== "interrupted" && _s.length > 0 && (_s.length > 1 || _s.some(
                      (ie) => ie.state === "info" || !!ie.timestampIso || !!ie.mediaItems?.length || /[#*\n`![|]/.test(ie.label)
                    )), ds = qe.filter((ie) => ie.kind === "thinking"), tr = vd(H, qe), nr = (ie, Oe) => {
                      const we = bd(ie, tr, Wt);
                      if (!we) return;
                      const Zt = Oe || we.displayName, sr = gd(we.kind);
                      if (Yi(j.messageId, we))
                        return /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-unavailable",
                            "data-testid": "chat-md-resolved-media-chip",
                            "data-media-status": "unavailable",
                            title: we.sourceUriOrPath,
                            children: [
                              sr,
                              " ",
                              Zt,
                              " · 资源已移动或清理"
                            ]
                          }
                        );
                      const ir = we.authorized && we.playbackUrl ? Oi(we.playbackUrl) : void 0;
                      return ir ? /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-authorized",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "authorized",
                          title: Oe || we.caption || we.displayName,
                          onClick: () => Dn({
                            src: ir,
                            alt: Oe || we.caption || we.displayName,
                            media: we
                          }),
                          children: [
                            sr,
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
                          onClick: () => void Qi(j.messageId, we),
                          children: [
                            "🔒 ",
                            Zt,
                            " · 待授权预览"
                          ]
                        }
                      );
                    }, ar = P.get(j.messageId) ?? [];
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${j.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${j.messageId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ t.jsx("strong", { children: j.senderName }),
                            Pa && /* @__PURE__ */ t.jsxs(
                              "span",
                              {
                                className: "ovs-peer-session-badge",
                                "data-testid": `peer-session-badge-${j.messageId}`,
                                title: Pa,
                                children: [
                                  "协作会话 · ",
                                  Pa
                                ]
                              }
                            ),
                            H && /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${H.state}`,
                                "data-testid": `turn-state-pill-${j.messageId}`,
                                children: Nd[H.state]
                              }
                            )
                          ] }),
                          lt && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${j.messageId}`, title: H.thinkingSummary, children: [
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Ks,
                              qe.length > 0 && ` · ${qe.length} 步`,
                              H?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(md, { startedAtMs: H.startedAtMs })
                            ] }),
                            st && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${j.messageId}`,
                                onClick: () => st(j.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          qe.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !lt && /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${j.messageId}`,
                                "aria-expanded": Te,
                                onClick: () => zo(j.messageId),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: Te ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsx("span", { children: yd(qe, ls) })
                                ]
                              }
                            ),
                            (lt || Te) && /* @__PURE__ */ t.jsx(fd, { messageId: j.messageId, steps: qe, live: lt })
                          ] }),
                          Jo && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${j.messageId}`,
                              children: _s.map((ie, Oe) => /* @__PURE__ */ t.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${j.messageId}-${Oe}`,
                                  children: /* @__PURE__ */ t.jsx(
                                    ji,
                                    {
                                      text: ie.label,
                                      onImageClick: (we, Zt) => Dn({ src: we, alt: Zt }),
                                      resolveLocalImage: nr
                                    }
                                  )
                                },
                                ie.stepId
                              ))
                            }
                          ),
                          ar.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${j.messageId}`,
                              children: ar.map((ie) => {
                                const Oe = La(ie);
                                return /* @__PURE__ */ t.jsx(
                                  Br,
                                  {
                                    locale: n,
                                    snapshot: ie,
                                    errorMessage: pt?.[Oe] ?? null,
                                    onResolve: Jt
                                  },
                                  Oe
                                );
                              })
                            }
                          ),
                          za && (j.senderType === "bot" && (H?.state === "done" || !H) ? xc(j.content).map((ie, Oe) => {
                            if (ie.kind === "treatment") {
                              const we = (Zt) => {
                                Ke ? Ke({ content: Zt }) : Qn(Zt);
                              };
                              return /* @__PURE__ */ t.jsx(
                                od,
                                {
                                  data: ie.data,
                                  onStartShoot: (Zt) => we(`按视觉方案「${Zt.title}」立即按此开拍执行`),
                                  onSwitchLook: (Zt) => we(`保留「${Zt.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${j.messageId}_t_${Oe}`
                              );
                            }
                            return ie.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                              rd,
                              {
                                data: ie.data,
                                defaultScopeTag: ye,
                                onLoadContactSheetPreview: cn,
                                onSubmitTasteCorrection: Ee,
                                onDirectExport: Ta,
                                onLocalizedClipRedo: ft
                              },
                              `${j.messageId}_r_${Oe}`
                            ) : /* @__PURE__ */ t.jsx(
                              ji,
                              {
                                text: ie.text,
                                onImageClick: (we, Zt) => Dn({ src: we, alt: Zt }),
                                resolveLocalImage: nr
                              },
                              `${j.messageId}_m_${Oe}`
                            );
                          }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: j.content })),
                          /* @__PURE__ */ t.jsx(
                            xd,
                            {
                              messageId: j.messageId,
                              items: tr,
                              isUnavailable: Yi,
                              onOpenLightbox: (ie, Oe, we) => Dn({ src: ie, alt: Oe, media: we }),
                              onAuthorizeMedia: rt ? Qi : void 0,
                              onAddToTimeline: nt,
                              onMediaError: (ie, Oe, we) => void Zo(ie, Oe, we)
                            }
                          ),
                          Fe && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ t.jsx("span", { children: Fe.summaryZh }),
                            Fe.status === "applied" && Tn?.(Fe.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Gn?.(j.messageId), children: "撤销" }),
                            Fe.pendingActions?.some((ie) => ie.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Ue?.(j.messageId), children: "采纳到时间轴" }),
                            Fe.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              Fe.skippedCount,
                              " 项：",
                              Fe.warnings?.at(-1)
                            ] }),
                            Fe.pendingMediaAuthorizations && Fe.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!Ya[j.messageId],
                                    onChange: (ie) => {
                                      const Oe = ie.currentTarget.checked;
                                      Ps((we) => ({ ...we, [j.messageId]: Oe }));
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
                                  disabled: !On,
                                  onClick: () => On?.(j.messageId, !!Ya[j.messageId]),
                                  children: `全部上轨（共 ${Fe.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            Fe.pendingMediaAuthorizations?.map((ie) => /* @__PURE__ */ t.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (Oe) => {
                                  Oe.preventDefault(), Xn?.(j.messageId, ie.requestId, new FormData(Oe.currentTarget).has("directory"));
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
                                  /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Xn, children: "确认授权并导入时间轴" })
                                ]
                              },
                              ie.requestId
                            )),
                            Fe.pendingActions?.map((ie, Oe) => ie.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              ie.prompt
                            ] }, Oe))
                          ] }),
                          j.senderType === "system" && j.content === dc && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: dt,
                              children: "导入已有团队"
                            }
                          ),
                          (j.orcaChatId ?? H?.orcaChatId) && (Vn || H?.state === "blocked" && at?.(j.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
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
                                    onChange: (ie) => {
                                      const Oe = ie.target.value;
                                      gt((we) => ({ ...we, [j.messageId]: Oe }));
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
                                      const ie = j.orcaChatId ?? H?.orcaChatId ?? "", Oe = (en[j.messageId] ?? "").trim() || "同意继续";
                                      wn && ie ? wn({
                                        kind: "chat_waiting_reply",
                                        environmentId: H?.orcaChatEnvironment ?? q,
                                        sessionId: ie,
                                        replyText: Oe
                                      }) : Ke && Ke({ content: Oe }), gt((we) => ({ ...we, [j.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            H?.state === "blocked" && at?.(j.messageId) && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => Kt?.(j.messageId),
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
                                    Et ? Et(j, { kind: "retry", labelZh: "一键重试投递" }) : Gt?.(j);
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
                                    Et ? Et(j, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Gt?.(j);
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
                                    Et ? Et(j, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Mt(), Ge(!0));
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
                          (H?.thinkingSummary || ds.length > 0) && !lt && /* @__PURE__ */ t.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${j.messageId}`,
                                "aria-expanded": _e,
                                onClick: () => Ja((ie) => ({
                                  ...ie,
                                  [j.messageId]: !ie[j.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: _e ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${j.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        ds.length > 0 ? `（${ds.length} 段）` : ""
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            _e && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "ovs-thinking-detail-list",
                                "data-testid": `turn-thinking-drawer-${j.messageId}`,
                                children: ds.length > 0 ? ds.map((ie) => /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Va(ie.label) ?? ie.label }, ie.stepId)) : /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Va(H?.thinkingSummary) ?? H?.thinkingSummary })
                              }
                            )
                          ] }),
                          H?.artifactLinks && H.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${j.messageId}`,
                              children: H.artifactLinks.map((ie) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                                ie.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                ie.labelZh
                              ] }, ie.artifactId))
                            }
                          ),
                          H && !H.orcaChatId && (H.state === "working" || H.state === "thinking" || H.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${j.messageId}`,
                              onClick: () => st?.(j.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      j.messageId
                    );
                  }),
                  te.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: te.map((j) => {
                    const H = La(j);
                    return /* @__PURE__ */ t.jsx(
                      Br,
                      {
                        locale: n,
                        snapshot: j,
                        errorMessage: pt?.[H] ?? null,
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
                        Je.reduce((l, x) => l + x.estimatedCostUsd, 0).toFixed(2),
                        Je.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: Je.map((l, x) => {
                      const P = l.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ t.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${x + 1}`,
                          "data-channel": l.chosenChannel,
                          children: [
                            /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              x + 1,
                              " 镜 ·",
                              " ",
                              l.shotSemanticClass === "title_typography" ? "标题字卡" : l.shotSemanticClass === "infographic_motion" ? "数据动效" : l.shotSemanticClass === "brand_endcard" ? "品牌落版" : l.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: P ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: P ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((te) => Ds(te)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              kn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: kn.map((l) => {
                const x = l.conflictId ? C.find(
                  (te) => te.conflictId === l.conflictId
                ) ?? null : null, P = (l.planId && N?.planId === l.planId, N);
                return /* @__PURE__ */ t.jsx(
                  nd,
                  {
                    locale: n,
                    card: l,
                    activePlan: P,
                    conflictSession: x,
                    autoApprovePolicy: I,
                    conflictAuditLog: E,
                    rolledBackAuditIds: A,
                    activeCompareCandidateId: c,
                    errorMessage: l.providerBudgetRequest ? Bs ?? p : null,
                    actionPending: !!(ta?.has(l.decisionId) || $a.has(l.decisionId)),
                    onSelectOption: (te, j, H) => zs(te, j, H),
                    onFreeformReply: (te, j) => mt?.(te, j),
                    onToggleSplitComparePatch: it,
                    onToggleAutoApprovePolicy: ht,
                    onRollbackConflictAudit: tt
                  },
                  l.decisionId
                );
              }) }),
              os && tt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      os.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      os.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => tt(os.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              er && Xo && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((l) => {
                    const x = Cd(l.authorBotId), P = o === l.patchId;
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${l.patchId}`,
                        style: { borderLeftColor: x.colorHex },
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ t.jsx(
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
                                onClick: () => Xa(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${P ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => Ut(l.patchId),
                                children: P ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => Le(l.patchId),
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
                            onClick: () => Pn(l.clipId, l.takeId),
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
            ref: Ls,
            className: `ovs-composer-dock${ue ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Bo,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Be(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Be(!1);
            },
            onDrop: Oo,
            children: [
              !ks && ra.length > 0 && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "ovs-chat-jump-to-latest",
                  "data-testid": "chat-jump-to-latest-btn",
                  onClick: () => {
                    Wn.current = !0, ga(!0), Ne();
                  },
                  children: n === "zh-CN" ? "↓ 回到最新" : "↓ Latest"
                }
              ),
              /* @__PURE__ */ t.jsx(
                yc,
                {
                  open: Yt,
                  locale: n,
                  permissionMode: g,
                  budgetGuard: h,
                  projectSpentUsd: De,
                  costLedger: f,
                  vaultRecords: v,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: hn,
                  onUpdateBudgetCap: ha,
                  onOpenModelSettings: zn
                }
              ),
              /* @__PURE__ */ t.jsx(
                kc,
                {
                  open: Ye,
                  locale: n,
                  onPickAttachment: () => {
                    Mt(), Ze ? Us(Ze) : ce.current?.click();
                  },
                  onTriggerMention: () => {
                    const l = J.current;
                    if (Mt(), !l) return;
                    l.focus();
                    const { selectionStart: x, selectionEnd: P } = l, te = bt.slice(0, x), j = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), H = j + bt.slice(P);
                    Pt.current = j.length, Z(H), Hs(H, j.length);
                  },
                  onTriggerSlash: () => {
                    Mt(), Re(!0);
                  },
                  onTriggerSkills: () => {
                    Mt(), Xe(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Nc,
                {
                  open: $t,
                  locale: n,
                  members: et,
                  defaultResponderBotId: sa?.botId ?? null,
                  mentionOnly: Kn,
                  onSelectResponder: (l) => {
                    un?.(!1), Bn?.(l), vn(!1);
                  },
                  onSelectMentionOnly: () => {
                    un?.(!0), vn(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Cc,
                {
                  open: Se,
                  locale: n,
                  orcaConnected: W,
                  loadingEngines: oe,
                  loadingModels: se,
                  engines: X,
                  models: re,
                  selectedAgentId: Ws?.agentId ?? null,
                  selectedModelId: ya?.modelId ?? null,
                  selectedEffort: U,
                  hasActiveSession: !!(kt || M.some((l) => l.orcaChatId || l.turnTrace?.orcaChatId)),
                  onSelectEngine: (l) => me?.(l),
                  onSelectModel: (l, x) => {
                    Ce?.(l, x), Ge(!1);
                  },
                  onSelectEffort: (l) => {
                    Pe?.(l), Ge(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Sc,
                {
                  open: ve,
                  locale: n,
                  memberName: Ms.get(qt ?? sa?.botId ?? "") ?? ia,
                  members: et,
                  selectedMemberId: qt ?? sa?.botId ?? null,
                  onSelectMember: (l) => {
                    In?.(l), ua?.(l);
                  },
                  environments: R,
                  activeEnvironmentId: q,
                  sessions: qt && He ? He[qt] ?? [] : xe,
                  activeSessionId: kt,
                  loading: Sn,
                  onClose: () => be(!1),
                  onSelectEnvironment: _,
                  onSelectSession: (l) => {
                    jt?.(l), be(!1);
                  },
                  onInspectSession: qn ? (l) => {
                    const x = qt ?? sa?.botId ?? null;
                    be(!1), x && (D(x), Vs(x, l));
                  } : void 0,
                  onCreateNewSession: () => {
                    Ma?.(), be(!1);
                  },
                  onRenameSession: (l, x) => ma?.(l, x)
                }
              ),
              !Ze && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: ce,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Zi(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              le && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                le
              ] }),
              ts && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Li], ["BOTS", Hi]].map(([l, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: l }),
                    x.map((P, te) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${P.botId}`,
                        "data-testid": `mention-option-${P.botId}`,
                        "aria-selected": Da[Math.max(Ot, 0)]?.botId === P.botId,
                        onMouseDown: (j) => j.preventDefault(),
                        onClick: () => Vi(P),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${te % 3}`, children: P.botId === "everyone" ? "👥" : P.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: P.displayName }),
                          P.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      P.botId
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
                  children: as.slashCommands.map((l) => /* @__PURE__ */ t.jsxs(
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
              vt && (() => {
                const l = as.installedSkills.filter(
                  (P) => P.category !== "director" && !dr(P.skillId)
                ), x = as.installedSkills.filter(
                  (P) => P.category === "director" || dr(P.skillId)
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
                            l.map((P) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${P.skillId}`,
                                onClick: () => {
                                  Z(P.triggerPromptZh), An(null), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: P.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: P.descriptionZh })
                                ]
                              },
                              P.skillId
                            ))
                          ]
                        }
                      ),
                      x.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            x.map((P) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${P.skillId}`,
                                onClick: () => {
                                  Z(P.triggerPromptZh), An(P.skillId), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: P.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: P.descriptionZh })
                                ]
                              },
                              P.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                xn && (() => {
                  const l = as.installedSkills.find(
                    (x) => x.skillId === xn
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
                              l?.labelZh ?? xn
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => An(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                ct.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: ct.map((l) => /* @__PURE__ */ t.jsxs(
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
                                (x) => x.filter(
                                  (P) => P.attachmentId !== l.attachmentId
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
                on.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      on.length,
                      "）：",
                      on[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: J,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${ia}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: bt,
                    "aria-autocomplete": "list",
                    "aria-controls": ts ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ts && Ot >= 0 ? `mention-option-${Da[Ot]?.botId}` : void 0,
                    onChange: (l) => {
                      Fo(l.target.value, l.target.selectionStart), Do(l.target);
                    },
                    onSelect: (l) => {
                      const x = l.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Hs(x.value, x.selectionStart) : Ft(void 0);
                    },
                    onKeyDown: Po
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
                              Mt(), Rt(l);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${$t ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": $t,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const l = !$t;
                              Mt(), vn(l);
                            },
                            children: n === "zh-CN" ? `回复：${Kn ? "仅 @" : ia} ▾` : `Replies: ${Kn ? "Mentions" : ia} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Ts ? "ovs-composer-budget-local" : ""} ${Yt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": Ts ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${cs}` : `Guardrail & budget: ${cs}`,
                            "aria-expanded": Yt,
                            title: Ts ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${h.runCostCapUsd.toFixed(2)} · 工程 ${cs}）`,
                            onClick: () => {
                              const l = !Yt;
                              Mt(), Qt(l);
                            },
                            children: [
                              "🛡 ",
                              cs
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Se ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Is,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Se,
                            title: qi,
                            onClick: () => {
                              if (!Is) return;
                              const l = !Se;
                              Mt(), Ge(l);
                            },
                            children: [
                              qi,
                              Is ? " ▾" : ""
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
                              onClick: () => st?.(Fa.messageId),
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
                              onClick: () => Cs("queue"),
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
                              onClick: () => Cs("steer_now"),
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
                          Mt(), l && rn?.(), be(l);
                        },
                        children: [
                          "🖥 ",
                          Lo.label,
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
                          Mt(), l && rn?.(), be(l);
                        },
                        children: [
                          "👥 ",
                          z || Y || qs,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Ss ? Ss.title : rs,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${is?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Ss ? Ss.title : is?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        xt && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": xt.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => Dn(null),
            children: /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (l) => l.stopPropagation(),
                children: [
                  /* @__PURE__ */ t.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ t.jsx("strong", { children: xt.alt }),
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      xt.media && nt && (xt.media.kind === "image" || xt.media.kind === "video" || xt.media.kind === "audio") && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            nt(xt.media), Dn(null);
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
                          onClick: () => Dn(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "ovs-media-lightbox-body", children: xt.media?.kind === "video" ? /* @__PURE__ */ t.jsx(
                    "video",
                    {
                      src: xt.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": xt.alt
                    }
                  ) : /* @__PURE__ */ t.jsx("img", { src: xt.src, alt: xt.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), _o = [400, 1200, 2500], Es = _o.length;
function Id(e) {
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
function wd(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const Bi = 0.25, Pi = 4, fi = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Vr = [0.5, 1, 1.5, 2, 3], Md = 960, jd = 540, Ro = 480, $o = 270, qr = Ro, Kr = $o, Eo = 4;
function Td(e) {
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
function _d(e, n) {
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
            if (!Td(a)) return !1;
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
function Rd(e, n, s = Eo) {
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
function $d(e, n, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, o = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!r || !o) return !1;
  const c = Math.min(s / r, a / o), p = r * c, g = o * c, h = (s - p) / 2, f = (a - g) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, h, f, p, g), !0;
}
function Ed({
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
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: vs(e && n ? i : s) });
}
function Gr(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(Bi, Math.min(Pi, e));
  return Math.round(n * 100) / 100;
}
function Xr(e, n) {
  if (n === "in")
    return fi.find((a) => a > e + 1e-4) ?? Pi;
  for (let s = fi.length - 1; s >= 0; s -= 1) {
    const a = fi[s];
    if (a < e - 1e-4)
      return a;
  }
  return Bi;
}
function Ad(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Dd(e, n) {
  const s = As(e.rate), a = As(n);
  return s.num === a.num && s.den === a.den ? e.value : co(e, n, "nearest").value;
}
function Jr(e, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Dd(n, a));
  return oo(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function Fd(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Yr(e, n) {
  const s = Math.max(0, ge(n)), a = e.tracks.filter(
    (c) => c.kind === "video" && la(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !i || c.solo), o = [];
  for (const c of r) {
    const p = c.clips.find((g) => {
      if (!g.enabled || Fd(g)) return !1;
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
function Od(e, n, s) {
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
function Ao(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Qr(e, n) {
  const s = Math.max(0, ge(n)), a = e.filter(
    (c) => c.kind === "audio" && la(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !c.muted && (!i || c.solo)), o = [];
  for (const c of r) {
    const p = typeof c.volumeDb == "number" ? c.volumeDb : typeof c.metadata?.volumeDb == "number" ? c.metadata.volumeDb : void 0, g = Ao(p), h = Math.max(0, Math.min(1, g));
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
    (a) => a.kind === "video" && la(a)
  );
  return n.some((a) => a.solo) ? n.filter((a) => a.solo) : n;
}
function eo(e, n, s) {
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
      const C = Math.max(0.02, Math.min(0.98, S / N)), I = ur(b.presetId);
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
      const C = Math.max(0.02, Math.min(0.98, (a - S) / N)), I = ur(b.presetId);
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
function to(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = Dc.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Fc(a.data), r = Oc.safeParse({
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
function no(e, n, s, a) {
  const i = Math.max(0, ge(s));
  let r = null, o = null;
  for (const g of Ka(e)) {
    for (const h of g.clips) {
      if (!h.enabled) continue;
      const f = ge(h.timelineStart), v = Math.max(0.04, ge(h.sourceRange.duration)), b = f + v;
      if (i >= f - 1e-4 && i <= b + 1e-4) {
        const N = to(h);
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
  const c = to(n);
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
function ao(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = fc.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Bc(a.data), r = pc.safeParse({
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
function so(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ka(e))
    for (const c of o.clips) {
      if (!c.enabled || !c.mathExplainer) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = mr(c.mathExplainer.templateId);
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
  const r = mr(n.mathExplainer.templateId);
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
function io(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ka(e))
    for (const c of o.clips) {
      if (!c.enabled || !c.motion3D) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = pr(c.motion3D.presetId);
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
  const r = pr(n.motion3D.presetId);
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
function ro(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ka(e))
    for (const c of o.clips) {
      if (!c.enabled) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = ao(c);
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
  const r = ao(n);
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
const au = d.memo(function({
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
  cursorsHidden: K,
  splitCompareOpen: G,
  splitPositionPct: k,
  comparePatch: z,
  isExpanded: W = !1,
  onToggleExpand: L,
  onImportMedia: ee,
  onOpenProject: M,
  onGenerateFirstShot: y,
  onTogglePlay: $,
  onUndo: w,
  onRedo: Y,
  onToggleCursorsHidden: R,
  onToggleSplitCompare: q,
  onChangeSplitPosition: _,
  onOpenEditingRoom: X,
  viralityReport: oe = null,
  viralityOverlayOpen: re,
  onToggleViralityOverlay: se
}) {
  const de = Ka(a), pe = new Set(de.map((m) => m.id)), U = i?.enabled && !a.tracks.some(
    (m) => (!la(m) || m.kind === "video" && !pe.has(m.id)) && m.clips.some((T) => T.id === i.id)
  ) ? i : null, [me, Ce] = d.useState("16:9"), [Pe, xe] = d.useState(!1), [He, qt] = d.useState("fit"), [kt, Sn] = d.useState(1), [rn, In] = d.useState({
    x: 0,
    y: 0
  }), [ua, qn] = d.useState(!1), [jt, Ma] = d.useState({ width: 0, height: 0 }), ma = d.useRef(null), Kn = d.useRef(null), un = d.useRef(null), mn = d.useRef(null), wn = d.useRef(null), Et = d.useRef(null), Mn = d.useRef(null), on = d.useRef(null), jn = d.useRef(null), at = d.useRef(null), Kt = d.useRef(null), [Tn, Gn] = d.useState(!1), [Ue, Xn] = d.useState(!1), [On, Jn] = d.useState({ status: "idle" }), [Yn, Ga] = d.useState(0), [_n, Bn] = d.useState(0), [ja, dt] = d.useState({}), [Rn, Gt] = d.useState({}), [Ze, Nt] = d.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Ke = d.useRef(null), st = d.useRef(0), ze = d.useMemo(() => {
    const m = Object.entries(ja);
    if (m.length === 0) return c;
    const T = { ...c ?? {} };
    for (const [B, J] of m) {
      const ce = c?.[B];
      ce && ce !== J.baseUrl || (J.url ? T[B] = J.url : delete T[B]);
    }
    return T;
  }, [c, ja]), Lt = d.useRef({
    key: "",
    time: N
  }), Qn = d.useCallback((m) => () => {
  }, []), Xa = d.useCallback(() => {
    const m = C ? C() : N;
    if (!I) {
      const $e = `paused:${m.value}:${m.rate}`;
      return Lt.current.key !== $e && (Lt.current = { key: $e, time: m }), Lt.current.time;
    }
    const T = Math.max(0, ge(m)), B = Yr(a, m).map(($e) => `${$e.track.id}:${$e.clip.id}`).join(","), J = Qr(a.tracks, m).map(($e) => `${$e.track.id}:${$e.clip.id}`).join(","), ce = Jr(a.tracks, m, a.settings.fps).map(($e) => $e.id).join(","), De = eo(a, U, m), Ne = !!(no(a, U, m, !0) || io(a, U, m, !0) || so(a, U, m, !0) || ro(a, U, m, !0)), je = De || Ne ? `dyn:${m.value}:${m.rate}` : `play:${B}|${J}|${ce}|${Math.floor(T)}`;
    return Lt.current.key !== je && (Lt.current = { key: je, time: m }), Lt.current.time;
  }, [C, N, I, a, U]), Le = d.useSyncExternalStore(
    S ?? Qn,
    Xa,
    () => N
  ), Ht = d.useRef(Le);
  Ht.current = C ? C() : N;
  const Ut = d.useRef(null), [Pn, hn] = d.useState(!1), [ha, ut] = d.useState(null), mt = d.useRef(!1), it = d.useRef(null), ht = d.useRef(void 0), tt = `${a.id}\0${v ?? ""}\0${a.activeTimelineId ?? ""}`, Je = d.useRef(tt), [zn, At] = d.useState(0), Ct = d.useRef(I);
  Ct.current = I;
  const ye = d.useRef(() => {
  }), cn = d.useRef(() => {
  }), Ee = d.useRef(!0), Ta = d.useRef(!0);
  Je.current !== tt && (Je.current = tt, mt.current = !1, Ut.current = null, it.current = null, ht.current = void 0, Lt.current = { key: "", time: N });
  const ft = d.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  d.useEffect(() => {
    const m = ma.current;
    if (!m) return;
    (() => {
      const J = m.getBoundingClientRect();
      if (J.width > 0 && J.height > 0) {
        const ce = Math.floor(J.width), De = Math.floor(J.height);
        Ma(
          (Ne) => Ne.width === ce && Ne.height === De ? Ne : { width: ce, height: De }
        );
      }
    })();
    let B = null;
    return typeof ResizeObserver < "u" && (B = new ResizeObserver((J) => {
      const ce = J[0];
      if (!ce) return;
      const De = Math.floor(ce.contentRect.width), Ne = Math.floor(ce.contentRect.height);
      De > 0 && Ne > 0 && Ma(
        (je) => je.width === De && je.height === Ne ? je : { width: De, height: Ne }
      );
    }), B.observe(m)), () => {
      B?.disconnect();
    };
  }, []);
  const Tt = d.useMemo(() => {
    if (jt.width <= 0 || jt.height <= 0) return null;
    const m = Ad(me), T = Math.max(1, jt.width - 4), B = Math.max(1, jt.height - 4), J = Math.max(1, Math.floor(Math.min(T, B * m))), ce = Math.max(1, Math.floor(J / m));
    return { width: J, height: ce };
  }, [jt.width, jt.height, me]), fn = He === "fit" ? 1 : kt, ln = He === "custom" && kt > 1, pn = d.useMemo(() => {
    if (!ln) return { maxX: 0, maxY: 0 };
    const m = Tt?.width ?? qr, T = Tt?.height ?? Kr, B = jt.width > 0 ? jt.width : m, J = jt.height > 0 ? jt.height : T;
    return {
      maxX: Math.max(0, Math.round((m * kt - B) / 2)),
      maxY: Math.max(0, Math.round((T * kt - J) / 2))
    };
  }, [ln, Tt, jt.width, jt.height, kt]), ea = d.useCallback(
    (m, T) => ({
      x: Math.max(-pn.maxX, Math.min(pn.maxX, Math.round(m))),
      y: Math.max(-pn.maxY, Math.min(pn.maxY, Math.round(T)))
    }),
    [pn.maxX, pn.maxY]
  ), bn = d.useMemo(
    () => ln ? ea(rn.x, rn.y) : { x: 0, y: 0 },
    [ln, ea, rn.x, rn.y]
  ), $n = d.useCallback(() => {
    qt("fit"), Sn(1), In({ x: 0, y: 0 });
  }, []), ta = d.useCallback((m) => {
    const T = Gr(m);
    qt("custom"), Sn(T), T <= 1 && In({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const m = ma.current;
    if (!m) return;
    const T = (B) => {
      if (!(B.ctrlKey || B.metaKey)) return;
      B.preventDefault();
      const J = B.deltaY < 0 ? 1.2 : 1 / 1.2;
      qt("custom"), Sn((ce) => {
        const De = Gr(ce * J);
        return De <= 1 && In({ x: 0, y: 0 }), De;
      });
    };
    return m.addEventListener("wheel", T, { passive: !1 }), () => {
      m.removeEventListener("wheel", T);
    };
  }, []), d.useEffect(() => () => {
    jn.current?.(), jn.current = null;
  }, []);
  const Xt = d.useMemo(() => Fs(b), [b]), Ln = d.useMemo(
    () => Jr(
      a.tracks,
      Le,
      a.settings.fps
    ),
    [a.tracks, Le, a.settings.fps]
  ), pt = d.useMemo(
    () => eo(a, U, Le),
    [a, U, Le]
  ), Jt = Math.max(2, Ln.reduce((m, T) => m + T.text.split(/\r?\n/).length, 0)), rt = ge(Le), nt = (m) => m ? a.tracks.filter(la).flatMap((T) => T.clips).find((T) => T.id === m && T.enabled) : void 0, St = d.useMemo(
    () => Yr(a, Le),
    [a, Le]
  ), fa = St[0]?.clip, ot = d.useMemo(
    () => r && !I ? [] : St.slice(1),
    [r, I, St]
  ), Hn = d.useMemo(
    () => r && !I ? [] : Qr(a.tracks, Le),
    [r, I, a.tracks, Le]
  ), _a = d.useMemo(
    () => Ue ? Hn.map((m) => ({ ...m, elementVolume: 0 })) : Hn,
    [Hn, Ue]
  ), bt = Tl(
    _a,
    I,
    ze,
    p,
    v,
    h,
    tt
  ), Z = r && !I ? U : fa, It = d.useMemo(
    () => Z ? a.tracks.find((m) => m.clips.some((T) => T.id === Z.id)) : void 0,
    [a.tracks, Z]
  ), gn = d.useMemo(
    () => a.tracks.some((m) => m.kind === "audio" && la(m) && m.solo),
    [a.tracks]
  ), Un = It ? typeof It.volumeDb == "number" ? It.volumeDb : typeof It.metadata?.volumeDb == "number" ? It.metadata.volumeDb : void 0 : void 0, _t = Math.max(0, Math.min(1, Ao(Un))), En = Ue || !It || It.muted || !la(It) || gn && !It.solo || _t <= 0, We = !!Z, Yt = !!(Z && !mc(Z) && ot.length === 0), Qt = pt?.blendOptions, Ye = Z && (Z.id === Qt?.fromSeed || Z.id === Qt?.toSeed) ? Qt : void 0, Rt = Ye ? nt(Z?.id === Ye.fromSeed ? Ye.toSeed : Ye.fromSeed) : void 0, $t = d.useMemo(
    () => a.nodeGraphs.find((m) => m.id === Z?.nodeGraphId) ?? o,
    [a.nodeGraphs, Z?.nodeGraphId, o]
  ), vn = Z?.metadata?.storyboard === !0, Se = !!(!G && !Ye && _d($t, Xt) && (!Z || !vn && Z.mediaRef.kind !== "missing")), Ge = !G;
  Ee.current = Se, Ta.current = Ge;
  const ve = Se ? Md : Ro, be = Se ? jd : $o, u = Z?.mediaRef.uri, D = u ? ze?.[u] : void 0, F = d.useRef(Ze);
  F.current = Ze;
  const O = d.useCallback(() => {
    Ke.current !== null && (clearTimeout(Ke.current), Ke.current = null), st.current += 1;
  }, []);
  d.useEffect(() => () => {
    O();
  }, [O]), d.useEffect(() => {
    O(), mt.current = !1, Ut.current = null, hn(!1), ut(null), dt({}), Gt({}), Nt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const m of [
      un.current,
      mn.current,
      wn.current,
      Et.current
    ]) {
      const T = m?.getContext("2d");
      m && T && T.clearRect(0, 0, m.width, m.height);
    }
    Me.syncLookaheadPins([]);
  }, [tt, O]);
  const V = d.useCallback(
    (m) => {
      F.current = m, Nt(m);
    },
    []
  ), ae = d.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), Q = d.useRef(null);
  d.useEffect(() => {
    O(), Q.current = null, ut(null), V({ clipId: Z?.id ?? "", uri: u ?? "", phase: "idle", attempt: 0 }), ae.current = {
      clipId: Z?.id ?? "",
      uri: u ?? "",
      url: u ? c?.[u] : void 0
    };
  }, [Z?.id, u, O, V]), d.useEffect(() => {
    const m = Z?.id ?? "", T = u ?? "", B = T ? c?.[T] : void 0, J = ae.current;
    if (J.clipId !== m || J.uri !== T) {
      ae.current = { clipId: m, uri: T, url: B };
      return;
    }
    if (B && B !== J.url) {
      ae.current = { clipId: m, uri: T, url: B }, T && (Gt((Ne) => {
        if (!Ne[T]) return Ne;
        const je = { ...Ne };
        return delete je[T], je;
      }), dt((Ne) => {
        if (!(T in Ne)) return Ne;
        const je = { ...Ne };
        return delete je[T], je;
      }));
      const ce = Q.current;
      if (!!(ce && ce.clipId === m && ce.uri === T && ce.gen === st.current && (ce.resolvedUrl === void 0 || ce.resolvedUrl === B))) {
        ce?.resolvedUrl === B && (Q.current = null);
        return;
      }
      O(), Q.current = null, ut(null), V({ clipId: m, uri: T, phase: "idle", attempt: 0 });
    }
  }, [Z?.id, u, c, O, V]), ht.current !== Z?.id && (ht.current && Z?.id && Z.mediaRef.kind !== "missing" && !vn ? it.current = {
    clipId: Z.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : it.current = null, ht.current = Z?.id), (!Z || Z.mediaRef.kind === "missing" || ha === Z.id) && (mt.current = !1);
  const he = d.useCallback(
    async (m, T = !0) => {
      if (h)
        return await h(m, { forceRefresh: T });
      if (g)
        return await g(m, { forceRefresh: T });
      if (p)
        try {
          const B = await p(m);
          return B ? { uri: m, playbackUrl: B } : { uri: m, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (B) {
          const J = (B instanceof Error ? B.message : String(B ?? "")).toUpperCase(), ce = J.includes("UNAUTHORIZED") || J.includes("SANDBOX_VIOLATION") || J.includes("INVALID_FILE_PATH") ? "unauthorized" : J.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: m, playbackUrl: null, cause: ce, message: B instanceof Error ? B.message : String(B) };
        }
      return { uri: m, playbackUrl: null, cause: "unknown" };
    },
    [h, g, p]
  ), Ae = d.useCallback(
    (m, T, B, J = "decode_failed") => {
      if (B >= Es) {
        Q.current = null, V({
          clipId: m.id,
          uri: T,
          phase: "failed",
          attempt: Es,
          cause: J
        });
        return;
      }
      O();
      const ce = st.current, De = B + 1;
      V({
        clipId: m.id,
        uri: T,
        phase: "retrying",
        attempt: De,
        cause: J
      });
      const Ne = _o[B];
      Ke.current = setTimeout(() => {
        Ke.current = null, st.current === ce && (Q.current = { clipId: m.id, uri: T, gen: ce }, he(T, !0).then((je) => {
          if (st.current === ce) {
            if (je.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(je.playbackUrl)) {
              Q.current?.gen === ce && (Q.current.resolvedUrl = je.playbackUrl), h || dt(($e) => ({
                ...$e,
                [T]: { url: je.playbackUrl, baseUrl: c?.[T] }
              })), ut(null), Bn(($e) => $e + 1);
              return;
            }
            if (Q.current = null, je.cause === "transcoding") {
              Gt(($e) => ({ ...$e, [T]: !0 })), V({
                clipId: m.id,
                uri: T,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (je.cause === "unauthorized") {
              V({
                clipId: m.id,
                uri: T,
                phase: "failed",
                attempt: De,
                cause: "unauthorized"
              });
              return;
            }
            Ae(m, T, De, je.cause ?? J);
          }
        }));
      }, Ne);
    },
    [O, he, h, c, V]
  ), ne = d.useCallback(
    (m) => {
      hn(m), m && (O(), Q.current = null, ut(null), V({ clipId: Z?.id ?? "", uri: u ?? "", phase: "idle", attempt: 0 }), u && Gt((T) => {
        if (!T[u]) return T;
        const B = { ...T };
        return delete B[u], B;
      }));
    },
    [O, Z?.id, u, V]
  ), ke = d.useCallback(() => {
    Ct.current || ((Ee.current || Ta.current) && ye.current(), Ee.current || cn.current());
  }, []), wt = d.useCallback(
    (m) => {
      if (!Z?.id) return;
      const T = m?.uri ?? Z.mediaRef.uri, B = m?.url ?? D;
      if (B && Me.evictByUrl(B), ut(Z.id), Z.mediaRef.kind === "missing") return;
      if (!!!(h || g || p)) {
        V({ clipId: Z.id, uri: T, phase: "idle", attempt: 0 });
        return;
      }
      if (!h && T && dt((Ne) => ({
        ...Ne,
        [T]: { url: null, baseUrl: c?.[T] }
      })), m?.cause === "unauthorized") {
        O(), Q.current = null, V({
          clipId: Z.id,
          uri: T,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const ce = F.current;
      if (ce.clipId === Z.id && ce.uri === T && ce.phase === "retrying" && Ke.current !== null)
        return;
      Q.current = null;
      const De = ce.clipId === Z.id && ce.uri === T ? ce.attempt : 0;
      Ae(Z, T, De, m?.cause ?? "decode_failed");
    },
    [
      Z,
      D,
      h,
      g,
      p,
      c,
      O,
      Ae,
      V
    ]
  ), Dt = d.useCallback(() => {
    if (!Z || Z.mediaRef.kind === "missing") return;
    const m = Z.mediaRef.uri;
    O(), Q.current = null;
    const T = st.current;
    D && Me.evictByUrl(D), ut(null), V({ clipId: Z.id, uri: m, phase: "retrying", attempt: 0 }), h || dt((B) => ({
      ...B,
      [m]: { url: null, baseUrl: c?.[m] }
    })), he(m, !0).then((B) => {
      st.current === T && (B.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(B.playbackUrl) ? (h || dt((J) => ({
        ...J,
        [m]: { url: B.playbackUrl, baseUrl: c?.[m] }
      })), ut(null), V({ clipId: Z.id, uri: m, phase: "idle", attempt: 0 }), Bn((J) => J + 1)) : B.cause === "transcoding" ? (Gt((J) => ({ ...J, [m]: !0 })), V({ clipId: Z.id, uri: m, phase: "idle", attempt: 0 })) : (ut(Z.id), V({
        clipId: Z.id,
        uri: m,
        phase: "failed",
        attempt: Es,
        cause: B.cause ?? "missing_file"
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
    ft.current.getImageDataCallCount += 1;
  }, []), en = Dr(
    Z,
    Z ? rt - ge(Z.timelineStart) : 0,
    I,
    En,
    ve,
    be,
    ze,
    p,
    v,
    Yt,
    {
      volume: _t,
      onAudioStatus: Jn,
      retrySignal: Yn,
      mediaReloadSignal: _n,
      suppressAutoResolve: !!(Z?.id && Ze.clipId === Z.id && Ze.phase !== "idle"),
      zeroCopy: Se,
      liveHandleRef: Ut,
      onReadyChange: ne,
      onFrameAvailable: ke,
      onError: wt,
      onGetImageDataCall: Wt
    }
  ), gt = bt.status === "error" ? bt : On.status === "error" ? On : bt.status === "blocked" ? bt : On.status === "blocked" ? On : { status: "idle" }, ct = d.useCallback(() => {
    bt.retryAudioPlayback(), Ga((m) => m + 1);
  }, [bt.retryAudioPlayback]), fe = d.useCallback(() => {
    At((m) => m + 1);
  }, []), le = Ml(
    Ge ? ot : [],
    I,
    ze,
    p,
    v,
    Ge,
    fe,
    ke,
    h,
    tt
  ), Qe = jl(
    Ge ? [] : ot,
    I,
    ve,
    be,
    ze,
    p,
    v,
    Wt,
    h,
    tt
  ), ue = pt?.transition.durationSec ?? 0, Be = Rt ? ge(Rt.sourceRange.duration) : 0, Ve = (Rt?.id === Ye?.fromSeed ? Be - ue : 0) + ue * (Ye?.progress ?? 0), Re = Dr(
    Rt?.id !== Z?.id ? Rt : null,
    Ve,
    !1,
    !0,
    ve,
    be,
    ze,
    p,
    v,
    !1,
    {
      onGetImageDataCall: Wt
    }
  ), vt = d.useMemo(() => ({
    ...Z && !Se ? { [Z.id]: en ?? vi(Z, ve, be) } : {},
    ...Rt && !Se ? { [Rt.id]: Re ?? vi(Rt, ve, be) } : {}
  }), [Z, en, Rt, Re, Se, ve, be]), Xe = Se ? !!(Z && ha !== Z.id && (Pn || mt.current)) : !!(uo(Z?.id, vt, Ye) || vn), xn = Se ? Xe ? "true" : void 0 : en ? "true" : void 0;
  d.useEffect(() => {
    const m = Se && !!Ut.current?.ready;
    I && We && !Xe && !m && Z?.mediaRef.kind !== "missing" && (ft.current.notReadyFlashCount += 1);
  }, [I, We, Xe, Se, Z?.mediaRef.kind]);
  const An = !!(u && (f?.[u] === "pending" || Rn[u]) && !Xe), tn = !!(Z && Ze.clipId === Z.id && Ze.phase === "retrying"), Ft = d.useMemo(() => {
    if (!Z || Z.mediaRef.kind === "missing" || Ze.clipId !== Z.id || Ze.phase !== "failed") return null;
    const m = Ze.cause ?? "decode_failed", T = Id(m), B = wd(Z.mediaRef.uri);
    return {
      clipId: Z.id,
      clipName: Z.name,
      fileName: B,
      uri: Z.mediaRef.uri,
      cause: m,
      causeLabelZh: T,
      messageZh: `素材「${Z.name}」(${B}) 加载失败：${T}`
    };
  }, [Z, Ze]);
  d.useEffect(() => {
    const m = /* @__PURE__ */ new Set();
    if (ze) {
      const T = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((B) => B.tracks)
      ];
      for (const B of T)
        for (const J of B.clips) {
          const ce = ze[J.mediaRef.uri];
          ce && m.add(ce);
          for (const De of J.takes) {
            const Ne = ze[De.mediaRef.uri];
            Ne && m.add(Ne);
          }
        }
    }
    Me.pruneUnusedUrls(m);
  }, [a.tracks, a.timelines, ze]);
  const Ot = d.useCallback(
    (m) => {
      if (!ze) return;
      const T = Rd(a.tracks, m, Eo), B = [];
      for (const J of T) {
        const ce = ze[J.uri];
        !ce || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(ce) || B.push({
          pinId: J.pinId,
          url: ce,
          kind: J.kind,
          seekTimeSec: J.sourceStartSec
        });
      }
      Me.syncLookaheadPins(B);
    },
    [a.tracks, ze]
  );
  d.useEffect(() => {
    Ot(rt);
  }, [Ot, rt]);
  const Bt = d.useMemo(
    () => no(
      a,
      U,
      Le,
      I
    ),
    [a, U, Le, I]
  ), yn = d.useMemo(
    () => io(a, U, Le, I),
    [a, U, Le, I]
  ), nn = d.useMemo(
    () => so(
      a,
      U,
      Le,
      I
    ),
    [a, U, Le, I]
  ), Pt = d.useMemo(
    () => ro(
      a,
      U,
      Le,
      I
    ),
    [a, U, Le, I]
  ), pa = d.useMemo(() => {
    if (!G || !o)
      return null;
    const m = z ?? {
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
      const T = hc(a, {
        ...m,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: T.nodeGraphs.find((J) => J.id === o.id) ?? T.nodeGraphs[0] ?? o,
        luts: Fs(T.luts),
        label: m.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Xt,
        label: m.summaryZh ?? "Bot 新方案"
      };
    }
  }, [G, o, z, a, Xt]);
  d.useEffect(() => {
    if (Se) {
      Gn(!1), Mn.current?.dispose(), on.current?.dispose(), Mn.current = null, on.current = null;
      return;
    }
    let m = !1;
    Gn(!1);
    const T = gr(), B = gr();
    return Mn.current = T, on.current = B, Promise.all([
      T.initialize(un.current),
      B.initialize(Et.current)
    ]).then(() => {
      m || Gn(!0);
    }), () => {
      m = !0, T.dispose(), B.dispose(), Mn.current = null, on.current = null;
    };
  }, [Se]);
  const na = d.useCallback(() => {
    if (typeof window > "u") return;
    const m = Me.getStats(), T = {
      zeroCopyDrawCount: ft.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: ft.current.rgbaFallbackDrawCount,
      getImageDataCallCount: ft.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: ft.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: ft.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...ft.current.cutTransitionLatenciesMs],
      poolHits: m.hits,
      poolMisses: m.misses,
      videoPoolSize: m.videoPoolSize,
      audioPoolSize: m.audioPoolSize,
      canvasWidth: ve,
      canvasHeight: be,
      zeroCopyActive: Se
    };
    window.__OVS_PREVIEW_PERF__ = T;
  }, [ve, be, Se]), ba = d.useCallback(() => {
    if (Se && Z) {
      const m = un.current, T = Ut.current;
      if (m && T && T.ready && (T.kind === "image" || T.element.readyState >= 2 && !T.element.seeking)) {
        const J = m.getContext("2d");
        if (J && $d(J, T.element, ve, be, Yt) && (mt.current = !0, ft.current.zeroCopyDrawCount += 1, it.current && it.current.clipId === Z.id)) {
          const ce = typeof performance < "u" ? performance.now() : Date.now();
          ft.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, ce - it.current.startMs).toFixed(2))
          ), it.current = null;
        }
      }
    } else if (!Z) {
      mt.current = !1;
      const m = un.current, T = m?.getContext("2d");
      m && T && T.clearRect(0, 0, m.width, m.height);
      const B = Ut.current;
      if (B?.kind === "video")
        try {
          B.element.pause();
        } catch {
        }
    }
    if (Ge) {
      const m = mn.current;
      if (m) {
        const T = m.getContext("2d");
        if (T) {
          T.clearRect(0, 0, ve, be);
          const B = le.current;
          if (B.length > 0) {
            let J = !1;
            for (const ce of B) {
              if (!(ce.ready && (ce.kind === "image" || ce.element.readyState >= 2 && !ce.element.seeking))) continue;
              const Ne = ce.kind === "video" ? ce.element.videoWidth : ce.element.naturalWidth, je = ce.kind === "video" ? ce.element.videoHeight : ce.element.naturalHeight;
              if (!Ne || !je) continue;
              const $e = Math.min(ve / Ne, be / je), et = Ne * $e, Nn = je * $e;
              T.drawImage(
                ce.element,
                (ve - et) / 2,
                (be - Nn) / 2,
                et,
                Nn
              ), J = !0;
            }
            J && (ft.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    na();
  }, [
    Se,
    Ge,
    Z,
    ve,
    be,
    Yt,
    na
  ]);
  ye.current = ba, d.useEffect(() => {
    if (!We) {
      mt.current = !1;
      for (const m of [
        un.current,
        mn.current,
        wn.current,
        Et.current
      ]) {
        const T = m?.getContext("2d");
        m && T && T.clearRect(0, 0, m.width, m.height);
      }
    }
  }, [We]), d.useEffect(() => {
    if (!Se && !Ge) {
      na();
      return;
    }
    ba();
  }, [
    Se,
    Ge,
    Pn,
    zn,
    ot,
    Z?.id,
    Le,
    ba,
    na
  ]), d.useEffect(() => {
    if (!I || !Se && !Ge) return;
    let m = !1, T = 0, B = 0;
    const J = (ce) => {
      m || (ba(), ce - B >= 250 && (B = ce, Ot(ge(Ht.current))), T = requestAnimationFrame(J));
    };
    return T = requestAnimationFrame(J), () => {
      m = !0, cancelAnimationFrame(T);
    };
  }, [I, Se, Ge, ba, Ot]);
  const Ja = d.useCallback(() => {
    Se || !Tn || !$t || !Xe || !br($t)?.ok || (vr({
      graph: $t,
      luts: Xt,
      activeClip: Z ?? null,
      width: ve,
      height: be,
      renderer: Mn.current ?? void 0,
      transitionBlend: Ye,
      decodedFrames: vt
    }), ft.current.rgbaFallbackDrawCount += 1, G && pa && Et.current && (on.current?.attachFallbackCanvas(Et.current), br(pa.graph)?.ok && vr({
      graph: pa.graph,
      luts: pa.luts,
      activeClip: Z ?? null,
      width: ve,
      height: be,
      renderer: on.current ?? void 0,
      transitionBlend: Ye,
      decodedFrames: vt
    })), na());
  }, [
    Se,
    Tn,
    Xe,
    $t,
    Xt,
    Z,
    vt,
    Le,
    ve,
    be,
    G,
    pa,
    Ye,
    na
  ]);
  cn.current = Ja, d.useEffect(() => {
    Ja();
  }, [Ja]), d.useEffect(() => {
    if (Ge) return;
    const m = mn.current;
    if (!m) return;
    const T = m.getContext("2d");
    if (!T) return;
    if (ot.length === 0) {
      T.clearRect(0, 0, ve, be);
      return;
    }
    const B = ot.map((De) => Qe[De.clip.id]), J = Od(ve, be, B);
    if (T.clearRect(0, 0, ve, be), !J) return;
    const ce = typeof T.createImageData == "function" ? T.createImageData(ve, be) : new ImageData(ve, be);
    ce.data.set(J.data), T.putImageData(ce, 0, 0);
  }, [Ge, ot, Qe, ve, be]), d.useEffect(() => {
    const m = wn.current;
    if (!m) return;
    const T = m.getContext("2d");
    if (!T) return;
    if (nn) {
      const J = Rc({
        scene: nn.scene,
        timeSec: nn.localTimeSec,
        width: ve,
        height: be
      });
      Rs(T, J);
      return;
    }
    if (yn) {
      const J = $c({
        scene: yn.scene,
        timeSec: yn.localTimeSec,
        width: ve,
        height: be
      });
      Rs(T, J);
      return;
    }
    if (Pt) {
      const J = Ec({
        templateId: Pt.templateId,
        timeSec: Pt.localTimeSec,
        params: Pt.params,
        width: ve,
        height: be
      });
      Rs(T, J);
      return;
    }
    if (!Bt) {
      T.clearRect(0, 0, ve, be);
      return;
    }
    const B = Ac({
      templateId: Bt.templateId,
      timeSec: Bt.localTimeSec,
      params: Bt.params,
      width: ve,
      height: be
    });
    Rs(T, B);
  }, [nn, yn, Pt, Bt, ve, be]);
  const xt = (m) => {
    const T = Kn.current;
    if (!T) return;
    const B = T.getBoundingClientRect();
    if (B.width <= 0) return;
    const J = Math.round(
      Math.max(0, Math.min(100, (m - B.left) / B.width * 100))
    );
    _(J);
  }, Dn = (m) => {
    if (m.stopPropagation(), m.preventDefault(), Kt.current = m.pointerId, xe(!0), typeof m.currentTarget.setPointerCapture == "function")
      try {
        m.currentTarget.setPointerCapture(m.pointerId);
      } catch {
      }
    xt(m.clientX);
  }, xs = (m) => {
    Pe && (Kt.current !== null && typeof m.pointerId == "number" && m.pointerId !== Kt.current || (m.stopPropagation(), xt(m.clientX)));
  }, Ra = (m) => {
    if (Pe && !(Kt.current !== null && typeof m.pointerId == "number" && m.pointerId !== Kt.current) && (m.stopPropagation(), Kt.current = null, xe(!1), typeof m.currentTarget.releasePointerCapture == "function"))
      try {
        m.currentTarget.releasePointerCapture(m.pointerId);
      } catch {
      }
  }, Bs = (m) => {
    if (!ln || typeof m.button == "number" && m.button !== 0 || m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]'))
      return;
    m.preventDefault(), jn.current?.(), jn.current = null;
    const T = m.currentTarget, B = m.pointerId;
    if (at.current = B, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(B);
      } catch {
      }
    const J = m.clientX, ce = m.clientY, De = bn.x, Ne = bn.y, je = (Nn) => {
      const Zn = Nn;
      if (at.current !== null && typeof Zn.pointerId == "number" && Zn.pointerId !== at.current || !Number.isFinite(Zn.clientX) || !Number.isFinite(Zn.clientY))
        return;
      const Ns = Zn.clientX - J, zi = Zn.clientY - ce;
      In(ea(De + Ns, Ne + zi));
    }, $e = () => {
      if (at.current = null, typeof window < "u" && (window.removeEventListener("pointermove", je), window.removeEventListener("pointerup", et), window.removeEventListener("pointercancel", et), window.removeEventListener("blur", et)), typeof T.releasePointerCapture == "function")
        try {
          T.releasePointerCapture(B);
        } catch {
        }
    }, et = (Nn) => {
      Nn.type !== "blur" && at.current !== null && typeof Nn.pointerId == "number" && Nn.pointerId !== at.current || (jn.current = null, $e(), qn(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", je), window.addEventListener("pointerup", et), window.addEventListener("pointercancel", et), window.addEventListener("blur", et)), jn.current = $e, qn(!0);
  }, dn = Math.max(0, Math.min(100, k)), Ya = mo(a).length, Ps = He === "custom" && Vr.some((m) => Math.abs(m - kt) < 1e-4), zt = He === "fit" ? "fit" : String(kt), [$a, aa] = d.useState(!1), [Qa, es] = d.useState(!1), kn = re ?? Qa, zs = I === !0 && !$a && !kn, ys = () => {
    se ? se() : es((m) => !m);
  }, Ea = a.tracks.filter((m) => m.kind === "video"), Aa = Ea.some((m) => m.clips.length > 0) && Ea.every((m) => Ia(m)), Wn = Ea.some(
    (m) => !Ia(m) && m.clips.some((T) => {
      if (T.enabled) return !1;
      const B = ge(T.timelineStart), J = ge(T.sourceRange.duration);
      return rt >= B && rt < B + J;
    })
  ), ks = !We && (Aa || Wn), ga = {
    ...Tt ? {
      width: `${Tt.width}px`,
      height: `${Tt.height}px`
    } : {},
    ...He === "custom" ? {
      transform: `translate3d(${bn.x}px, ${bn.y}px, 0) scale(${fn})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: U?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: He === "custom" && kt <= Bi,
                  onClick: () => ta(Xr(fn, "out")),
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
                    T === "fit" ? $n() : ta(Number(T));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    He === "custom" && !Ps && /* @__PURE__ */ t.jsxs("option", { value: String(kt), children: [
                      Math.round(kt * 100),
                      "%"
                    ] }),
                    Vr.map((m) => /* @__PURE__ */ t.jsxs("option", { value: String(m), children: [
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
                  disabled: He === "custom" && kt >= Pi,
                  onClick: () => ta(Xr(fn, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${He === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: n === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: $n,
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
                onClick: q,
                children: n === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !K,
                onClick: R,
                children: K ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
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
                onClick: () => L?.(),
                children: W ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Ya && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => ee?.(),
            children: [
              "含未绑定占位分镜 (",
              Ya,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              ref: ma,
              className: `aio-viewport-stage-box ${ln ? "aio-viewport-pannable" : ""} ${ua ? "aio-viewport-panning" : ""} ${zs ? "aio-viewport-stage-playing-clean" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-layer-mask-pill aio-virality-pill ${kn ? "aio-layer-mask-pill-active" : ""}`,
                    "data-testid": "preview-virality-overlay-toggle",
                    "aria-pressed": kn,
                    style: { position: "absolute", top: 10, right: 10, zIndex: 7 },
                    onPointerDown: (m) => m.stopPropagation(),
                    onDoubleClick: (m) => m.stopPropagation(),
                    onClick: (m) => {
                      m.stopPropagation(), ys();
                    },
                    children: n === "zh-CN" ? "热力/安全区" : "Heatmap/Safe"
                  }
                ),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Kn,
                    className: `aio-viewport-frame aio-aspect-${me.replace(":", "-")}`,
                    "data-testid": "preview-viewport-frame",
                    "data-all-video-hidden": Aa ? "true" : "false",
                    "data-preview-zoom-mode": He,
                    "data-preview-zoom-scale": fn.toFixed(2),
                    "data-preview-pan-x": String(bn.x),
                    "data-preview-pan-y": String(bn.y),
                    style: ga,
                    onDragOver: (m) => {
                      !We && ee && m.dataTransfer.types.includes("Files") && m.preventDefault();
                    },
                    onDrop: (m) => {
                      !We && ee && m.dataTransfer.files.length && (m.preventDefault(), ee(Array.from(m.dataTransfer.files)));
                    },
                    onPointerDown: Bs,
                    onDoubleClick: (m) => {
                      m.target instanceof Element && m.target.closest('[data-testid="split-compare-divider"]') || $n();
                    },
                    children: [
                      !We && !ks && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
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
                          /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: y, children: "AI 生成首镜" }),
                          M && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: M, children: "打开工程" })
                        ] }),
                        /* @__PURE__ */ t.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                      ] }),
                      We && !Xe && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: Z?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : An ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                        "素材未就绪或待解码 · ",
                        /* @__PURE__ */ t.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                      ] }) : tn ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: un,
                          width: ve,
                          height: be,
                          className: "aio-preview-canvas",
                          "data-testid": "compositor-preview-canvas",
                          "data-storyboard": Z?.metadata?.storyboard === !0 ? Z.name : void 0,
                          "data-decoded-media": xn,
                          "data-active-transition-preset": pt?.transition.presetId ?? "",
                          hidden: !Xe,
                          "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                        },
                        Se ? "zero-copy-2d" : "rgba-compositor"
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: mn,
                          width: ve,
                          height: be,
                          className: "aio-preview-video-overlay-canvas",
                          "data-testid": "preview-video-overlay-canvas",
                          "data-overlay-count": ot.length,
                          "data-overlay-clip-ids": ot.map((m) => m.clip.id).join(","),
                          hidden: !We || ot.length === 0,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: wn,
                          width: ve,
                          height: be,
                          className: "aio-preview-motion-canvas",
                          "data-testid": "preview-motion-overlay-canvas",
                          "data-motion-template": Bt?.templateId ?? "",
                          "data-motion-window-mode": Bt?.mode ?? "",
                          hidden: !We,
                          "aria-hidden": "true"
                        }
                      ),
                      We && pt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill",
                          "data-testid": "preview-live-transition-badge",
                          children: n === "zh-CN" ? `转场 · ${pt.displayNameZh} ${Math.round(pt.progress * 100)}%` : `Transition · ${pt.displayNameEn} ${Math.round(pt.progress * 100)}%`
                        }
                      ),
                      We && !pt && nn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-math-explainer-badge",
                          children: n === "zh-CN" ? `公式动效 · ${nn.titleZh}` : `Math Motion · ${nn.titleEn}`
                        }
                      ),
                      We && !pt && !nn && yn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-3d-badge",
                          children: n === "zh-CN" ? `3D · ${yn.titleZh}` : `3D · ${yn.titleEn}`
                        }
                      ),
                      We && !pt && !nn && !yn && Pt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-programmatic-badge",
                          children: n === "zh-CN" ? `编程动效 · ${Pt.titleZh}` : `Motion Canvas · ${Pt.titleEn}`
                        }
                      ),
                      We && !pt && !nn && !yn && !Pt && Bt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-motion-badge",
                          children: n === "zh-CN" ? `动效 · ${Bt.nameZh}` : `Motion · ${Bt.nameEn}`
                        }
                      ),
                      (We || ks) && Ln.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-subtitle-overlay",
                          "data-testid": "preview-subtitle-overlay",
                          "aria-live": "polite",
                          children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Jt > 2 ? {
                            WebkitLineClamp: Jt,
                            fontSize: `${10.5 / Jt}cqh`
                          } : void 0, children: Ln.map((m, T) => /* @__PURE__ */ t.jsxs(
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
                      kn && /* @__PURE__ */ t.jsxs(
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
                      We && G && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-split-compare-overlay",
                          "data-testid": "split-compare-overlay",
                          children: [
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-split-after-clip",
                                style: { clipPath: `inset(0 0 0 ${dn}%)` },
                                children: /* @__PURE__ */ t.jsx(
                                  "canvas",
                                  {
                                    ref: Et,
                                    width: qr,
                                    height: Kr,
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
                                "aria-valuenow": dn,
                                tabIndex: 0,
                                style: { left: `${dn}%` },
                                onMouseDown: (m) => m.stopPropagation(),
                                onDoubleClick: (m) => m.stopPropagation(),
                                onPointerDown: Dn,
                                onPointerMove: xs,
                                onPointerUp: Ra,
                                onPointerCancel: Ra,
                                onKeyDown: (m) => {
                                  m.key === "ArrowLeft" ? (m.preventDefault(), _(Math.max(0, dn - 5))) : m.key === "ArrowRight" && (m.preventDefault(), _(Math.min(100, dn + 5)));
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
          We && G && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: dn,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (m) => _(Number(m.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              dn,
              "%）"
            ] })
          ] })
        ] }),
        tn && !Ft && /* @__PURE__ */ t.jsx(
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
              Es,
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
        !Ue && (gt.status === "blocked" || gt.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: gt.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: gt.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: gt.message ?? (gt.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: ct,
                  children: gt.status === "blocked" ? "启用音频" : "重试音频"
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
                onClick: Y,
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
                className: `btn btn-secondary btn-compact ${Ue ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Ue,
                "aria-label": Ue ? n === "zh-CN" ? "取消静音" : "Unmute" : n === "zh-CN" ? "静音预览" : "Mute",
                title: Ue ? n === "zh-CN" ? "取消静音" : "Unmute preview" : n === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => Xn((m) => !m),
                children: Ue ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              Ed,
              {
                subscribePlayhead: S,
                getPlayhead: C,
                fallbackPlayhead: Le
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((m) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${me === m ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${m}`,
              onClick: () => Ce(m),
              children: m
            },
            m
          )) })
        ] })
      ]
    }
  );
}), Bd = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function su({ project: e, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: c, openSettings: p, focusPrompt: g }) {
  const [h, f] = d.useState(!1), [v, b] = d.useState([]), [N, S] = d.useState(""), C = d.useRef(null);
  d.useEffect(() => {
    g && C.current?.focus();
  }, [g]);
  const [I, E] = d.useState(5), [A, K] = d.useState("480p"), [G, k] = d.useState("16:9"), [z, W] = d.useState(!1), [L, ee] = d.useState({}), [M, y] = d.useState(), [$, w] = d.useState(!1), [Y, R] = d.useState(), q = e.modelPoolConfig ?? bc, _ = d.useMemo(() => gc(q.customFalEndpoints).filter((U) => U.modality === "video" && q.enabledModelIds.includes(U.modelId)), [q]), X = n?.id ?? "new-shot", oe = d.useMemo(() => {
    const U = v.filter((Ce) => _.some((Pe) => Pe.modelId === Ce)), me = (Ce) => L[Ce]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: X,
      prompt: N.trim(),
      endpointIds: (U.length ? U : _.slice(0, 1).map((Ce) => Ce.modelId)).slice(0, h ? 3 : 1),
      dispatchMode: h ? "multi_model" : "single",
      durationSec: I,
      resolution: A,
      aspectRatio: G,
      audio: z,
      startImageUrl: L.startImageUrl?.trim() || void 0,
      endImageUrl: L.endImageUrl?.trim() || void 0,
      videoUrl: L.videoUrl?.trim() || void 0,
      referenceImageUrls: me("referenceImageUrls"),
      referenceVideoUrls: me("referenceVideoUrls"),
      referenceAudioUrls: me("referenceAudioUrls")
    };
  }, [N, _, v, h, X, e.id, I, A, G, z, L]);
  d.useEffect(() => {
    if (!s || !a || !i || !oe.prompt || !oe.endpointIds.length || !oe.durationSec || oe.durationSec < 2 || oe.durationSec > 45) return;
    let U = !0;
    const me = setTimeout(() => {
      i(oe).then((Ce) => {
        U && y({ request: oe, quote: Ce });
      }).catch(() => {
        U && y({ request: oe, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      U = !1, clearTimeout(me);
    };
  }, [s, a, i, oe, e.costLedger, e.budgetGuard]);
  const re = M?.request === oe ? M.quote : void 0, se = re?.ok ? re.reservedCostUsd : re?.estimatedCostUsd, de = e.tracks.filter((U) => U.kind === "take-candidates").flatMap((U) => U.clips.flatMap((me) => me.takes.filter((Ce) => Ce.mediaRef.metadata?.gatewayProviderId === "fal").map((Ce) => ({ carrier: me, take: Ce })))), pe = async () => {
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
      /* @__PURE__ */ t.jsx("textarea", { ref: C, value: N, maxLength: 4e3, disabled: $, onChange: (U) => S(U.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: $, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: h, onChange: (U) => f(U.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: h,
            value: h ? [...oe.endpointIds] : oe.endpointIds[0] ?? "",
            onChange: (U) => b(Array.from(U.target.selectedOptions, (me) => me.value).slice(0, 3)),
            children: [
              !_.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              _.map((U) => /* @__PURE__ */ t.jsx("option", { value: U.modelId, children: U.displayName }, U.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (U) => E(Number(U.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: A, onChange: (U) => K(hr.parse(U.target.value)), children: hr.options.map((U) => /* @__PURE__ */ t.jsx("option", { children: U }, U)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: G, onChange: (U) => k(fr.parse(U.target.value)), children: fr.options.map((U) => /* @__PURE__ */ t.jsx("option", { children: U }, U)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: z, onChange: (U) => W(U.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Bd.map(([U, me]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          me,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: L[U] ?? "",
              placeholder: U.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (Ce) => ee({ ...L, [U]: Ce.target.value })
            }
          )
        ] }, U))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        se !== void 0 && `预占 $${se.toFixed(2)} · `,
        re?.ok ? "预算充足" : re?.messageZh ?? "填写生成参数后显示预算与费用。",
        re?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void pe(), disabled: !re?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    ($ || Y) && /* @__PURE__ */ t.jsx("p", { role: "status", children: $ ? "正在生成并下载候选镜头…" : Y?.messageZh }),
    Y?.lanes?.filter((U) => !U.ok).map((U) => /* @__PURE__ */ t.jsxs("small", { children: [
      U.endpointId,
      "：",
      U.errorMessage ?? "生成失败"
    ] }, U.endpointId)),
    de.map(({ carrier: U, take: me }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: me.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(U.id, me.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => o(me.id), children: "采用到主轨 V1" })
    ] }, me.id))
  ] });
}
export {
  Qd as A,
  Xd as B,
  su as F,
  Fl as G,
  eu as M,
  nd as N,
  au as P,
  Zd as S,
  od as V,
  Vd as a,
  Ys as b,
  Pl as c,
  Gd as d,
  Pc as e,
  Bl as f,
  Fs as g,
  qd as h,
  xr as i,
  ai as j,
  Jd as k,
  Me as l,
  Kd as m,
  go as n,
  nu as o,
  Ud as p,
  Yd as q,
  vr as r,
  tu as s,
  Hc as t,
  Wd as u,
  Si as v,
  rd as w,
  eo as x,
  to as y
};
