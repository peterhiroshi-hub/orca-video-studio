/* Bundled offline from IcestoneTech/video-studio-core@852fbd6fbb6992e9f943d7f053594fe3bb56889e (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { U as xs, y as ge, x as vi, X as Ys, Y as lo, o as ec, u as tc, createRationalTime as Sn, z as uo, v as Ds, getProjectTimelines as xi, getActiveTimelineId as yi, isTrackHidden as ua, Z as Ta, _ as nc, $ as ac, createTimeRange as cr, a0 as Fs, a1 as lr, a2 as dr, a3 as sc, AESTHETIC_DIMENSION_KEYS as ic, AESTHETIC_DIMENSION_SPECS as rc, a4 as oc, a5 as ur, a6 as cc, BROADCAST_MENTION_ALIASES as lc, a7 as dc, a8 as uc, a9 as mc, isBuiltinDirectorSkillId as mr, aa as hc, trackParticipates as da, ab as fc, ac as pc, B as hr, getMathExplainerTemplate as fr, e as bc, d as gc, ad as vc, ae as xc, H as pr, i as br } from "./core-schema.js";
import { A as yc, s as kc, C as Nc, a as Cc, b as Sc, c as Ic, M as wc } from "./workbench-modals.js";
import { c as Mc, a as jc, e as mo, N as Tc, r as Qs, C as _c, b as ei, W as $c, p as Rc, d as Ec, f as Rs, g as Ac, h as Dc, i as Fc, j as gr, k as Oc, l as Bc, m as Pc, n as zc } from "./ovs-engines.js";
const Lc = Mc();
function Os(e) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...Lc])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function vr(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: mo(e) };
  } catch (n) {
    return n instanceof Tc ? {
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
function xr() {
  return new $c();
}
function Zd(e) {
  return Rc(e);
}
function ho(e, n, s) {
  const a = e ? n?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? n?.[s.fromSeed] : a, r = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function ki(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = jc(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(n, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const c = n * 0.075, p = n - 2 * c, g = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(c, 0, p, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${g * 0.036}px monospace`, r.fillText(`STORYBOARD · ${xs(e.timelineStart)} · ${ge(e.sourceRange.duration).toFixed(2)}s`, c, s * 0.14, p), r.fillStyle = "#f1ede7", r.font = `600 ${g * 0.08}px system-ui`;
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
function yr(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = ho(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : ki(e.activeClip, n, s);
  if (r) {
    const p = { graph: e.graph, sourceFrame: r, luts: Os(e.luts) };
    return e.renderer?.renderFrame(p) ?? Qs(p, e.capability);
  }
  if (!i)
    return {
      frame: ei(n, s, [10, 14, 24, 255]),
      plan: mo(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? _c,
      renderTimeMs: 0
    };
  const { source: o } = i, c = Os(e.luts);
  if (a) {
    const p = i.from && !a.fadeFromBlack ? i.from : ei(n, s, [10, 14, 24, 255]), g = i.to && !a.fadeToBlack ? i.to : ei(n, s, [10, 14, 24, 255]), h = e.graph.nodes.find((v) => v.kind === "output"), f = h ? e.graph.edges.find((v) => v.toNodeId === h.id) : void 0;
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
      }) : Qs(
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
  }) : Qs(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: c
    },
    e.capability
  );
}
function fo(e) {
  return vi(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Vd(e, n) {
  const [s, a] = d.useState();
  d.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let g = !0;
    const h = vi(e.tracks).all, f = /* @__PURE__ */ new Set();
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
  const { video: i, audio: r, all: o } = vi(e.tracks), c = lo(e.tracks, e.settings.fps).length > 0, p = n && s?.project === e ? o.filter((g) => s.ids.has(g.id)) : fo(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !i.length && !r.length && !c,
    missing: p,
    draftLabel: p.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const qd = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ri = null;
function Ei(e, n = {}) {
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
function Hc(e, n, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (f) => f.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (f, v) => f + v.clips.length,
    0
  ), c = e.tracks.reduce((f, v) => f + v.clips.length, 0);
  if (n === "otio") {
    const f = kr(e, "otio", s);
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
    const f = kr(e, "fcpxml", s);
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
  const p = Ei(e, s.localRender), g = s.alphaMode ?? "none", h = s.outputDir ?? ".work/renders";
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
function ti(e, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Ri;
  if (!a)
    return Hc(e, n, s);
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
async function Kd(e, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return ti(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Ri, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Ei(e, s.localRender), r = s.outputDir ?? ".work/renders", c = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return ti(e, n, {
      ...s,
      overlayAssets: c
    });
  }
  return ti(e, n, s);
}
function kr(e, n, s = {}) {
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Ys.parse({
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
    return Ys.parse({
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
  const r = s.provider !== void 0 ? s.provider : Ri, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Ei(e, s.localRender);
  return Ys.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const Ua = 0.25, Wa = 8, ni = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Uc(e, n) {
  const s = Ds(e), a = Ds(n);
  return s.num === a.num && s.den === a.den;
}
function Ni(e, n) {
  return Uc(e.rate, n) ? { value: e.value, rate: n } : uo(e, n, "nearest");
}
function Gd(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const s = n.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function la(e, n) {
  return Ni(e.sourceRange.duration, n).value;
}
function Wc(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const c = o.timelineStart.value + la(o, s);
      c > i && (i = c);
    }
  return Math.max(a, i);
}
function Nr(e, n) {
  if (n === "in")
    return ni.find((a) => a > e + 1e-6) ?? Wa;
  for (let s = ni.length - 1; s >= 0; s--) {
    const a = ni[s];
    if (a < e - 1e-6)
      return a;
  }
  return Ua;
}
function Zc(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = Ni(i.time, n);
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
        const r = Ni(i.sourceRange.duration, n);
        for (const o of i.beatMarkers) {
          if (o.time.value < 0 || ec(o.time, r) > 0) continue;
          const c = tc(i.timelineStart, o.time, n);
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
function Vc(e, n, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, c = Math.max(1, Math.round(r * o)), p = [4, 5, 3, 2].find(
    (v) => c >= v && c % v === 0
  ), g = p ?? (c >= 4 ? 4 : Math.max(1, c)), h = [];
  let f = -1;
  for (let v = 0; v <= a; v += c) {
    v !== f && (h.push({
      frame: v,
      pct: Math.min(100, v / i * 100),
      label: xs(Sn(v, n)),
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
function qc(e, n = 48) {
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
const Kc = 550, Gc = 320, ai = 1800, Cr = 8e3, Ci = 40, si = 864e5, Es = 9e4, Sr = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], Va = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], ii = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Ai(e) {
  let n = 2166136261;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Xc(e) {
  const n = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(n), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(n, s);
  if (a) return n;
  if (i) return s;
}
function po(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function bo(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function ri(e, n) {
  if (bo(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : Sr[Ai(e) % Sr.length];
}
function oi(e) {
  return bo(e) ? Ta[e].colorHex : Va[Ai(e) % Va.length];
}
const Ir = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function go(e) {
  let n = e.trim().toLowerCase();
  for (; Ir.test(n); )
    n = n.replace(Ir, "");
  return n;
}
const Si = /\b(clip:[A-Za-z0-9._:-]+|track-hidden:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Jc = {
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
}, Yc = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Qc = /* @__PURE__ */ new Set([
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
]), Ii = [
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
], el = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, tl = /(https?:\/\/)[^/@\s]+@/gi, nl = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, ci = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function al(e) {
  ci.lastIndex = 0;
  let n;
  const s = [];
  for (; (n = ci.exec(e)) !== null; ) {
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
    s.push({ start: r, end: o }), ci.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function wi(e) {
  return al(
    e.replace(tl, "$1[redacted]@").replace(el, "[redacted]")
  ).replace(nl, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function vo(e, n, s = 0) {
  for (const a of Ii) {
    const i = e[a];
    if (typeof i == "string") {
      const r = wi(i);
      r && (n[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (n[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && vo(
        i,
        n,
        s + 1
      );
    }
}
function Mi(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (vo(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const p of Ii) {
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
        return Mi(i);
    } catch {
    }
  const s = {}, a = Si.exec(n);
  a && (s.targetAnchor = a[1]);
  for (const i of Ii) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(n);
    if (o && o[2]) {
      const c = wi(o[2]);
      c && (s[i] = c);
    }
  }
  return Object.keys(s).length > 0 ? Mi(s) : n.startsWith("{") || n.startsWith("[") ? "" : wi(n).slice(0, 200);
}
function sl(e) {
  if (!e) return null;
  const n = Si.exec(e);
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
  if (r && Si.test(r))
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
function wr(e, n) {
  if (!e) return null;
  const s = go(e);
  if (!s || Qc.has(s))
    return null;
  const a = sl(n), i = Jc[s];
  if (i)
    return a ?? i;
  if (!Yc.has(s))
    return null;
  if (a) return a;
  const r = (n ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function On(e, n = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function Mr(e, n, s) {
  const a = s ? go(s) : void 0, i = {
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
    return On(o, 16);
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
function il(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((r, o) => po(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of n)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = Ai(r.botId) % Va.length;
    let c = r.colorHex;
    for (let p = 0; p < Va.length; p++) {
      const g = Va[(o + p) % Va.length];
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
function rl(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function ol(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${rl(s.botId)}`
  });
}
function bs(e) {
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
      (r, o) => po(e[r].botId, e[o].botId)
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
      const c = ii[o % ii.length], p = Math.floor(o / ii.length), g = Math.min(0.92, Math.max(0.08, c.x + p * 0.04)), h = Math.min(0.88, Math.max(0.12, c.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(g.toFixed(2)), y: Number(h.toFixed(2)) }
      };
    });
  }
  return ol(il(s));
}
const cl = {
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
function gs(e, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function ll(e, n, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return gs(360 + n * 110 + r * 80, 555 + o * 24, s, a);
  if (e.startsWith("track-hidden:"))
    return gs(132, 540 + n * 32, s, a);
  const c = cl[e] ?? { x: 480 + n * 90, y: 260 };
  return gs(c.x + (r - 0.5) * 90, c.y + (o - 0.5) * 40, s, a);
}
function dl(e, n, s, a, i) {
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
        return gs(f, v, a, i);
      }
    }
  }
  return ll(
    n.targetAnchor,
    s,
    a,
    i,
    n.relativeOffset
  );
}
function xo(e, n) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - s <= a;
}
function ul(e, n, s) {
  const a = bs(
    e.filter((h) => xo(h, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, c = Math.max(24, r - 320), p = Math.max(24, o - 88), g = [];
  for (let h = 0; h < a.length; h++) {
    const f = a[h];
    let { x: v, y: b } = dl(n, f, h, r, o);
    for (let N = 0; N < 6 && g.some(
      (I) => Math.abs(I.point.x - v) < 156 && Math.abs(I.point.y - b) < 42
    ); N++) {
      const C = v + 164;
      C <= c ? v = C : (v = Math.max(12, v - 164), b = Math.min(p, Math.max(12, b + (N % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: f, point: gs(v, b, r, o) });
  }
  return g;
}
function Xd(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return bs(s);
  if (s.length === 0) return bs(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return bs(Array.from(i.values()));
}
function jr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    n[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${n[a.kind]}`);
  }
  return s;
}
const ml = [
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
], hl = [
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
function Tr(e, n, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(n?.[a]))
      return !0;
  return !1;
}
function Jd(e, n) {
  const s = [], a = {};
  let i = 0;
  const r = xi(e), o = xi(n), c = new Map(r.map((y) => [y.id, y])), p = new Map(o.map((y) => [y.id, y])), g = yi(e), h = yi(n), f = g !== h;
  let v = !1;
  for (const y of o) {
    const R = c.get(y.id);
    R ? R.name !== y.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${On(y.name, 8)}`
    }) : (y.id === h && (v = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${On(y.name, 8)}`
    }));
  }
  for (const y of r)
    p.has(y.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${On(y.name, 8)}`
    });
  if (f && !v) {
    const y = p.get(h);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${On(y?.name ?? h, 8)}`
    });
  }
  const b = f ? c.get(h) : void 0, N = f ? b?.tracks ?? [] : e.tracks, S = e.nodeGraphs, C = new Map(
    N.map((y) => [y.id, y])
  ), I = /* @__PURE__ */ new Map();
  for (const y of N)
    for (const R of y.clips)
      I.set(R.id, R);
  const E = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Set();
  for (const y of n.tracks)
    for (const R of y.clips) {
      E.set(R.id, R);
      for (const w of R.subtitleCues)
        A.add(w.id);
    }
  const K = jr(n.tracks), G = jr(N), k = new Map(
    S.map((y) => [y.id, y])
  ), P = new Map(
    n.nodeGraphs.map((y) => [y.id, y])
  );
  for (const y of n.tracks) {
    const R = C.get(y.id), w = K.get(y.id) ?? "V1", J = `track:${w}`;
    !R && y.clips.length === 0 ? (a[y.id] = i++, s.push({
      targetId: y.id,
      maskTargetId: y.id,
      targetAnchor: J,
      role: y.kind === "audio" ? "audio-beat-bot" : y.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${w}`
    })) : R && ua(y) !== ua(R) && s.push({
      targetId: `track-hidden:${y.id}`,
      targetAnchor: `track-hidden:${y.id}`,
      role: y.kind === "audio" ? "audio-beat-bot" : y.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "modify",
      actionBubbleZh: ua(y) ? `隐藏轨道 ${w}` : `显示轨道 ${w}`
    });
    for (const $ of y.clips) {
      const V = I.get($.id);
      if (y.kind === "subtitle") {
        const Be = new Map(
          (V?.subtitleCues ?? []).map((xe) => [xe.id, xe])
        );
        for (const xe of $.subtitleCues) {
          const Le = Be.get(xe.id);
          !V || !Le ? (a[xe.id] = i++, s.push({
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
        if (V)
          for (const xe of V.subtitleCues)
            A.has(xe.id) || s.push({
              targetId: `deleted:${xe.id}`,
              targetAnchor: J,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${On(xe.text, 8)}`
            });
        continue;
      }
      if (!V) {
        a[$.id] = i++;
        const Be = On($.name, 10);
        y.kind === "audio" ? s.push({
          targetId: $.id,
          maskTargetId: $.id,
          targetAnchor: `clip:${$.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Be}`
        }) : y.kind === "take-candidates" ? s.push({
          targetId: $.id,
          maskTargetId: $.id,
          targetAnchor: `clip:${$.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Be}`
        }) : s.push({
          targetId: $.id,
          maskTargetId: $.id,
          targetAnchor: `clip:${$.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Be}`
        });
        continue;
      }
      const _ = On($.name, 10), X = JSON.stringify($.mediaRef) !== JSON.stringify(V.mediaRef) || $.activeTakeId !== V.activeTakeId || JSON.stringify($.takes) !== JSON.stringify(V.takes), ce = JSON.stringify($.transitionIn) !== JSON.stringify(V.transitionIn) || JSON.stringify($.transitionOut) !== JSON.stringify(V.transitionOut), re = JSON.stringify($.motion3D) !== JSON.stringify(V.motion3D) || JSON.stringify($.metadata?.commercialMotion) !== JSON.stringify(V.metadata?.commercialMotion) || JSON.stringify($.metadata?.programmaticMotion) !== JSON.stringify(V.metadata?.programmaticMotion), se = Tr(
        V.metadata,
        $.metadata,
        ml
      ) || JSON.stringify($.beatMarkers) !== JSON.stringify(V.beatMarkers), de = (Be) => Be ? Be.nodes.filter(
        (xe) => xe.kind !== "color_grade" && xe.kind !== "lut_3d"
      ) : null, pe = $.nodeGraphId !== V.nodeGraphId || JSON.stringify(
        V.nodeGraphId ? de(k.get(V.nodeGraphId)) : null
      ) !== JSON.stringify(
        $.nodeGraphId ? de(P.get($.nodeGraphId)) : null
      ), H = JSON.stringify($.postprocessing) !== JSON.stringify(V.postprocessing) || JSON.stringify($.mathExplainer) !== JSON.stringify(V.mathExplainer) || Tr(
        V.metadata,
        $.metadata,
        hl
      ) || pe, me = $.name !== V.name, Se = JSON.stringify($.timelineStart) !== JSON.stringify(V.timelineStart) || JSON.stringify($.sourceRange) !== JSON.stringify(V.sourceRange) || $.enabled !== V.enabled || JSON.stringify($.markers) !== JSON.stringify(V.markers);
      if (X || ce || re || se || H || me || Se) {
        let Be = y.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `调整 ${_}`;
        X ? (Be = y.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `替换镜头 ${_}`) : ce ? (Be = "edit-export-bot", xe = "添加转场动效") : re ? (Be = "edit-export-bot", xe = "应用动效参数") : se ? (Be = "audio-beat-bot", xe = `调整音频 ${_}`) : H ? (Be = "visual-grade-bot", xe = `调整效果 ${_}`) : me && (Be = "director-bot", xe = `重命名 ${_}`), s.push({
          targetId: $.id,
          targetAnchor: `clip:${$.id}`,
          role: Be,
          kind: "modify",
          actionBubbleZh: xe
        });
      }
    }
  }
  for (const y of N) {
    if (y.kind === "subtitle") continue;
    const R = K.get(y.id) ?? G.get(y.id) ?? "V1";
    for (const w of y.clips)
      E.has(w.id) || s.push({
        targetId: `deleted:${w.id}`,
        targetAnchor: `track:${R}`,
        role: y.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${On(w.name, 10)}`
      });
  }
  const U = /* @__PURE__ */ new Map();
  for (const y of S)
    for (const R of y.nodes)
      (R.kind === "color_grade" || R.kind === "lut_3d") && U.set(`${y.id}:${R.id}`, R.params);
  let z = !1, ee = JSON.stringify(e.luts) !== JSON.stringify(n.luts), M = ee ? "应用 LUT 调色" : "更新调色";
  for (const y of n.nodeGraphs)
    for (const R of y.nodes) {
      if (R.kind !== "color_grade" && R.kind !== "lut_3d") continue;
      const w = U.get(`${y.id}:${R.id}`);
      if (JSON.stringify(w) !== JSON.stringify(R.params)) {
        if (z = !0, R.kind === "lut_3d")
          ee = !0, M = "应用 LUT 调色";
        else if (R.kind === "color_grade") {
          const J = Number(R.params.temperature ?? 0), $ = Number(w?.temperature ?? 0);
          J > $ ? M = "应用暖色调" : J < $ ? M = "应用冷色调" : ee || (M = "调整调色参数");
        }
      }
    }
  return (z || ee) && s.push({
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
function ms(e, n, s, a) {
  const i = a?.find((p) => p.botId === e)?.displayName, r = s?.trim(), c = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return c && c !== e ? c : Ta[n].displayNameZh;
}
function _r(e) {
  const n = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return n ? `✓ 已落轨 ${On(n, 12)}` : "✓ 已落轨";
}
function $r(e, n = Ci) {
  if (e.length <= n) return e;
  const s = n - 1, a = e.slice(0, s), i = e.slice(s), r = i[i.length - 1], o = [];
  for (const c of i)
    c.maskTargetIds ? o.push(...c.maskTargetIds) : c.maskTargetId && o.push(c.maskTargetId);
  return a.push({
    ...r,
    ...o.length > 0 ? { maskTargetIds: o } : {}
  }), a;
}
class Yd {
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
    const i = Mi(
      n.argsPreview ?? n.detail
    ), r = i || n.label, o = wr(n.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const c = this.discoveredBots.find((f) => f.botId === a), p = c ? `${c.role ?? ""} ${c.displayName}` : void 0, g = ri(a, p), h = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: n.displayName,
      role: g,
      targetAnchor: o,
      actionBubbleZh: Mr(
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
      if (b.length > Ci) {
        const S = b.slice(0, h.stepIndex + 1), C = $r(
          b.slice(h.stepIndex + 1),
          Math.max(1, Ci - S.length)
        );
        h.steps = [...S, ...C];
      } else
        h.steps = b;
      f && v < h.steps.length && (h.phase = "stepping", h.dwellStartedAtMs = void 0, h.stepIndex = v, this.activateCurrentStep(h), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = $r([...r]), c = { ...n.enteringTargets }, p = /* @__PURE__ */ new Set();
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
          actorDisplayName: ms(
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
          actorDisplayName: c.displayName ?? ms(c.botId, o.role, void 0, r)
        };
      const p = r.find(
        (g) => g.origin === "orca_real_bot" && ri(g.botId, `${g.role ?? ""} ${g.displayName}`) === o.role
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
      const g = Math.max(120, Cr - i);
      return Math.min(ai, g);
    }
    const r = Math.max(1, a - n.stepIndex), o = Math.max(
      r * 40,
      Cr - ai - i
    ), c = Math.floor(o / r), p = a > 8 ? Gc : Kc;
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
      const h = c.turnTrace?.activitySteps ?? [], f = c.turnTrace?.toolCalls ?? [], v = [...h].reverse().find((P) => P.kind === "tool" && P.state === "running"), b = [...f].reverse().find((P) => P.status === "running");
      if (!v && !b) continue;
      const N = v?.toolName ?? b?.toolName, S = v?.detail ?? b?.argsPreview ?? v?.label ?? b?.outputSummary, C = wr(N, S);
      if (!C) continue;
      const I = Xc(c);
      if (I === void 0) continue;
      const E = Math.min(I, n);
      if (!p && n - E > Es) continue;
      const A = i.get(o), K = A ? `${A.role ?? ""} ${A.displayName}` : void 0, G = ri(o, K), k = p?.state === "working";
      r.set(o, {
        botId: o,
        role: G,
        displayNameZh: ms(
          o,
          G,
          c.senderName,
          this.discoveredBots
        ),
        colorHex: oi(o),
        status: "working",
        targetAnchor: C,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Mr(
          v?.label ?? S,
          G,
          N
        ),
        updatedAtIso: k ? new Date(n).toISOString() : new Date(E).toISOString(),
        ttlMs: k ? si : Es
      });
    }
    for (const [o, c] of this.liveToolEvents.entries()) {
      const p = a.get(o);
      p && p.state !== "working" || n - c.timestampMs > Es || r.set(o, {
        botId: o,
        role: c.role,
        displayNameZh: ms(
          o,
          c.role,
          c.displayName,
          this.discoveredBots
        ),
        colorHex: oi(o),
        status: "working",
        targetAnchor: c.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: c.actionBubbleZh,
        updatedAtIso: new Date(Math.min(c.timestampMs, n)).toISOString(),
        ttlMs: p?.state === "working" ? si : Es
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
      const N = ms(
        v,
        b.role,
        b.actorDisplayName ?? (v === o ? s.actor?.displayName : void 0),
        c
      ), S = v === h, C = i && S || i ? _r(b.actionBubbleZh) : b.actionBubbleZh;
      f.push({
        botId: v,
        role: b.role,
        displayNameZh: N,
        colorHex: oi(v),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: S && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: C,
        updatedAtIso: r,
        ttlMs: i ? ai : si
      });
    }
    return f;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const v of a) r.set(v.botId, v);
    for (const v of i) r.set(v.botId, v);
    const o = bs(Array.from(r.values())), c = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, p = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], g = this.activeChoreo ? this.activeChoreo.activeTargetId : null, h = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], f = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(c) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(p) || this.cachedActiveTargetId !== g || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(h);
    this.cachedPresence = o, this.cachedEnteringTargets = c, this.cachedPendingTargetIds = p, this.cachedActiveTargetId = g, this.cachedRevealedTargetIds = h, s && f && this.onChange();
  }
}
const yo = "ovs.workbench.layout.v1", ko = 356, wa = 304, fl = 580, No = 312, Ma = 240, pl = 540, Co = 260, li = 168, bl = 52, vs = 8, So = 42, gl = 360, vl = 260, xl = 300, Io = {
  compact: 38,
  standard: 52,
  wide: 74
};
function sn(e, n, s) {
  const a = Math.max(n, s), i = Math.round(e);
  return Math.max(n, Math.min(a, i));
}
function wo(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function yl(e, n, s) {
  const a = (n ? vs : 0) + (s ? vs : 0), o = (n ? wa : 0) + (s ? Ma : So) + a, c = Math.min(
    gl,
    Math.max(vl, e - o)
  );
  return e < 480 ? Math.min(c, Math.max(180, Math.floor(e * 0.45))) : c;
}
function di(e, n, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, o = a?.leftHubActive ?? !0, c = a?.rightDrawerOpen ?? !0, p = (o ? vs : 0) + (c ? vs : 0), g = yl(
    i,
    o,
    c
  ), h = Math.max(
    180,
    Math.min(fl, Math.floor(i * 0.45))
  ), f = Math.max(
    180,
    Math.min(pl, Math.floor(i * 0.4))
  );
  let v, b, N, S, C, I;
  if (o && c) {
    const U = Math.max(
      0,
      Math.floor(i - p - g)
    ), z = Math.min(wa, h), ee = Math.min(Ma, f);
    v = sn(s.leftHubWidth, z, h), b = sn(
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
      const w = Math.max(0, v - z), J = Math.min(M, w);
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
    const y = Math.max(
      0,
      Math.floor(i - b - p - g)
    ), R = Math.max(
      0,
      Math.floor(i - v - p - g)
    );
    S = Math.max(v, Math.min(h, y)), N = Math.min(wa, S), I = Math.max(b, Math.min(f, R)), C = Math.min(Ma, I);
  } else if (o) {
    const U = Math.max(
      0,
      Math.floor(
        i - So - p - g
      )
    );
    S = Math.max(
      Math.min(wa, U),
      Math.min(h, U)
    ), N = Math.min(wa, S), v = sn(s.leftHubWidth, N, S), I = f, C = Math.min(Ma, I), b = sn(s.rightDrawerWidth, C, I);
  } else if (c) {
    const U = Math.max(
      0,
      Math.floor(i - p - g)
    );
    I = Math.max(
      Math.min(Ma, U),
      Math.min(f, U)
    ), C = Math.min(Ma, I), b = sn(s.rightDrawerWidth, C, I), S = h, N = Math.min(wa, S), v = sn(s.leftHubWidth, N, S);
  } else
    S = h, N = Math.min(wa, S), v = sn(s.leftHubWidth, N, S), I = f, C = Math.min(Ma, I), b = sn(s.rightDrawerWidth, C, I);
  const E = bl + vs, A = Math.max(
    0,
    Math.floor(r - E - li)
  ), K = Math.min(
    xl,
    A
  ), G = Math.max(
    li,
    Math.floor(r - E - K)
  ), k = Math.min(li, G), P = sn(
    s.timelineHeight,
    k,
    G
  );
  return {
    leftHubWidth: v,
    rightDrawerWidth: b,
    timelineHeight: P,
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
function kl() {
  const e = {
    leftHubWidth: ko,
    rightDrawerWidth: No,
    timelineHeight: Co,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(yo);
    if (!n) return e;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, c = wo(a.trackDensity) ? a.trackDensity : e.trackDensity;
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
function Nl(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        yo,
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
function Rr() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Qd(e, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [i, r] = d.useState(
    () => kl()
  ), [o, c] = d.useState(() => Rr()), [p, g] = d.useState("none"), [h, f] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const J = () => {
      const _ = e.current?.getBoundingClientRect(), X = Rr(), ce = _ && Number.isFinite(_.width) && _.width > 0 ? Math.round(_.width) : X.width, re = _ && Number.isFinite(_.height) && _.height > 0 ? Math.round(_.height) : X.height;
      c(
        (se) => se.width === ce && se.height === re ? se : { width: ce, height: re }
      );
    };
    J(), window.addEventListener("resize", J);
    let $ = null;
    return typeof ResizeObserver < "u" && e.current && ($ = new ResizeObserver((V) => {
      const _ = V[0];
      if (!_) return;
      const { width: X, height: ce } = _.contentRect;
      if (X > 0 && ce > 0) {
        const re = Math.round(X), se = Math.round(ce);
        c(
          (de) => de.width === re && de.height === se ? de : { width: re, height: se }
        );
      }
    }), $.observe(e.current)), () => {
      window.removeEventListener("resize", J), $?.disconnect();
    };
  }, [e]);
  const v = d.useMemo(
    () => di(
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: S, timelineHeight: C } = v, I = i.trackDensity, E = Io[I], A = d.useCallback(
    (J) => {
      r(($) => {
        const V = J($);
        return Nl(V), V;
      });
    },
    []
  ), K = d.useCallback(
    (J) => {
      Number.isFinite(J) && A(($) => {
        const V = di(
          o.width,
          o.height,
          {
            leftHubWidth: $.leftHubWidth,
            rightDrawerWidth: $.rightDrawerWidth,
            timelineHeight: $.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), _ = sn(
          J,
          V.bounds.leftMin,
          V.bounds.leftMax
        ), X = s && a && $.rightDrawerWidth > V.rightDrawerWidth ? V.rightDrawerWidth : $.rightDrawerWidth;
        return $.leftHubWidth === _ && $.rightDrawerWidth === X ? $ : { ...$, leftHubWidth: _, rightDrawerWidth: X };
      });
    },
    [o.width, o.height, s, a, A]
  ), G = d.useCallback(() => {
    K(ko);
  }, [K]), k = d.useCallback(
    (J) => {
      Number.isFinite(J) && A(($) => {
        const V = di(
          o.width,
          o.height,
          {
            leftHubWidth: $.leftHubWidth,
            rightDrawerWidth: $.rightDrawerWidth,
            timelineHeight: $.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), _ = sn(
          J,
          V.bounds.rightMin,
          V.bounds.rightMax
        ), X = s && a && $.leftHubWidth > V.leftHubWidth ? V.leftHubWidth : $.leftHubWidth;
        return $.rightDrawerWidth === _ && $.leftHubWidth === X ? $ : { ...$, leftHubWidth: X, rightDrawerWidth: _ };
      });
    },
    [o.width, o.height, s, a, A]
  ), P = d.useCallback(() => {
    k(No);
  }, [k]), U = d.useCallback(
    (J) => {
      if (!Number.isFinite(J)) return;
      const $ = sn(
        J,
        b.timelineMin,
        b.timelineMax
      );
      A(
        (V) => V.timelineHeight === $ ? V : { ...V, timelineHeight: $ }
      );
    },
    [b.timelineMin, b.timelineMax, A]
  ), z = d.useCallback(() => {
    const J = sn(
      Co,
      b.timelineMin,
      b.timelineMax
    );
    A(($) => ({ ...$, timelineHeight: J }));
  }, [b.timelineMin, b.timelineMax, A]), ee = d.useCallback(
    (J) => {
      wo(J) && A(
        ($) => $.trackDensity === J ? $ : { ...$, trackDensity: J }
      );
    },
    [A]
  ), M = d.useCallback(() => {
    g((J) => J === "preview" ? "none" : "preview");
  }, []), y = d.useCallback(() => {
    g((J) => J === "timeline" ? "none" : "timeline");
  }, []), R = d.useCallback(() => {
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
    resetRightDrawerWidth: P,
    setTimelineHeight: U,
    resetTimelineHeight: z,
    setTrackDensity: ee,
    toggleExpandPreview: M,
    toggleExpandTimeline: y,
    restoreExpandedZone: R,
    setIsResizing: f
  };
}
const Er = 8, Ar = 10, Bs = "data-ovs-preview-media-host";
function Cl() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Bs}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Bs, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function ja(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = Cl();
  i && e.parentElement !== i && i.appendChild(e);
}
function Sl(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(Bs) === "true" && n.childElementCount === 0 && n.remove());
}
function ji(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function ca(e) {
  ji(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  Sl(e);
}
function Dr(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class Il {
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), ca(i.element), !0) : !1;
  }
  acquire(n, s, a, i) {
    const r = this.entries.find((f) => f.ownerId === n);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((f) => f.id !== r.id), ca(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, ja(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(n);
    const o = this.entries.filter((f) => f.ownerId === null && f.kind === a && f.url === s).sort((f, v) => v.lastUsedSeq - f.lastUsedSeq);
    for (const f of o)
      f.element.error !== null && (this.entries = this.entries.filter((v) => v.id !== f.id), ca(f.element));
    const c = this.entries.filter((f) => f.ownerId === null && f.kind === a && f.url === s).sort((f, v) => v.lastUsedSeq - f.lastUsedSeq)[0];
    if (c)
      return this.poolHits += 1, c.ownerId = n, c.lastUsedSeq = ++this.seqCounter, ji(c.element), c.element.playbackRate = 1, ja(c.element, a, i?.clipId, i?.role), { entry: c, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const p = a === "video" ? Er : Ar;
    for (; this.countKind(a) >= p && this.evictOne(a, !0); )
      ;
    const g = document.createElement(a);
    g.crossOrigin = "anonymous", g.preload = "auto", g.playbackRate = 1, a === "video" && (g.playsInline = !0), ja(g, a, i?.clipId, i?.role);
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
      ji(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, ja(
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
        this.entries = this.entries.filter((h) => h.id !== r.id), ca(r.element);
      else {
        if (r.pinnedBy.add(n), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const h = Dr(r.element, i);
          Math.abs(r.element.currentTime - h) > 0.05 && (r.element.currentTime = h);
        }
        return;
      }
    const o = a === "video" ? Er : Ar;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const c = document.createElement(a);
    c.crossOrigin = "anonymous", c.preload = "auto", c.muted = !0, c.playbackRate = 1, a === "video" && (c.playsInline = !0), ja(c, a, void 0, "lookahead");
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
        const h = Dr(c, i);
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
      a.ownerId === null && ja(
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
      i.url === n ? (ca(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(n) {
    const s = this.entries.findIndex((i) => i.ownerId === n);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (ca(a.element), !0) : !1;
  }
  pruneUnusedUrls(n) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !n.has(a.url) ? ca(a.element) : s.push(a);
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
      ca(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${Bs}="true"]`).forEach((n) => n.remove());
  }
}
const je = new Il();
function Di(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const ma = /^ovs-media:\/\/local\/[a-f0-9]+$/, Mo = [400, 1200, 2500], wl = Mo.length;
function Ml(e) {
  if (typeof e == "string")
    return ma.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const n = e, s = typeof n.playbackUrl == "string" && ma.test(n.playbackUrl) ? n.playbackUrl : null, a = typeof n.cause == "string" ? n.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function Fi(e, n, s, a) {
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
        K || (K = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(A, K)), E.url && ma.test(E.url) && (K.lastNonEmptyUrl !== void 0 && K.lastNonEmptyUrl !== E.url ? K.autoRetryResolvedUrl === E.url ? (K.autoRetryResolvedUrl = void 0, K.lastNonEmptyUrl = E.url) : (K.timer !== null && (clearTimeout(K.timer), K.timer = null), K.gen += 1, K.attempt = 0, K.inFlight = !1, K.exhausted = !1, K.autoRetryResolvedUrl = void 0, K.lastNonEmptyUrl = E.url) : K.lastNonEmptyUrl === void 0 && (K.lastNonEmptyUrl = E.url));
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
      if (k.exhausted || k.attempt >= wl) {
        k.exhausted = !0, K?.();
        return;
      }
      const { invalidateFn: P, resolveFn: U } = g.current;
      if (!P && !U) {
        k.exhausted = !0, K?.();
        return;
      }
      const z = Mo[k.attempt];
      k.attempt += 1;
      const ee = k.gen;
      k.timer = setTimeout(() => {
        if (k.timer = null, !r.current || k.gen !== ee) return;
        const { invalidateFn: M, resolveFn: y } = g.current, R = M ? M(I, { forceRefresh: !0 }) : y ? y(I) : null;
        if (!R) {
          k.exhausted = !0, K?.();
          return;
        }
        k.inFlight = !0, R.then(
          (w) => {
            if (!r.current || k.gen !== ee) return;
            k.inFlight = !1;
            const J = Ml(w);
            if (J.playbackUrl) {
              k.autoRetryResolvedUrl = J.playbackUrl, (!A || !M) && s(
                ($) => $[E] === J.playbackUrl ? $ : { ...$, [E]: J.playbackUrl }
              ), p(($) => ({ ...$, [C]: ($[C] ?? 0) + 1 }));
              return;
            }
            if (J.cause === "unauthorized") {
              k.exhausted = !0, K?.();
              return;
            }
            J.cause !== "transcoding" && S(C, I, E, A, K);
          },
          () => {
            !r.current || k.gen !== ee || (k.inFlight = !1, S(C, I, E, A, K));
          }
        );
      }, z);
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
function Oi(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function jl(e) {
  const n = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return n.includes("UNAUTHORIZED") || n.includes("SANDBOX_VIOLATION") || n.includes("INVALID_FILE_PATH") || n.includes("EACCES") || n.includes("EPERM") ? "unauthorized" : n.includes("ENOENT") || n.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function Fr(e) {
  const n = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function jo(e, n, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && n?.({ status: "playing" });
      },
      (a) => {
        s && n?.(Fr(a));
      }
    );
  } catch (a) {
    s && n?.(Fr(a));
  }
}
function Bi(e, n) {
  return e ? ge(e.sourceRange.startTime) + Math.min(Math.max(0, ge(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function Or(e, n, s, a, i, r, o, c, p, g = !1, h) {
  const f = `decoded_${d.useId()}`, v = Di(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", N = v ? o?.[v] : void 0, [S, C] = d.useState(), I = N ?? (S?.uri === v && S?.projectFilePath === p ? S?.url : void 0), [E, A] = d.useState(), K = d.useRef(null), G = Bi(e, n), k = h?.volume ?? 1, P = h?.onAudioStatus, U = h?.retrySignal ?? 0, z = h?.mediaReloadSignal ?? 0, ee = h?.suppressAutoResolve === !0, M = h?.zeroCopy === !0, y = d.useRef({
    sourceTime: G,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: P,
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
    onAudioStatus: P,
    onReadyChange: h?.onReadyChange,
    onFrameAvailable: h?.onFrameAvailable,
    onError: h?.onError,
    onGetImageDataCall: h?.onGetImageDataCall,
    liveHandleRef: h?.liveHandleRef,
    clipId: e?.id
  }, d.useEffect(() => (je.retainConsumer(), () => {
    je.releaseConsumer();
  }), []), d.useEffect(() => {
    if (!v || N || !c || ee) return;
    let R = !0;
    return c(v).then((w) => {
      if (R) {
        if (!w || !ma.test(w)) {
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
      R && (C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
        uri: v,
        kind: b ? "image" : "video",
        cause: jl(w),
        message: w instanceof Error ? w.message : String(w)
      }));
    }), () => {
      R = !1;
    };
  }, [v, N, c, p, ee, b]), d.useEffect(() => {
    if (!I || !ma.test(I)) {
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
        let H = !1;
        const me = () => {
          H || se.naturalWidth > 0 && se.naturalHeight > 0 && (H = !0, y.current.liveHandleRef && (y.current.liveHandleRef.current = {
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
        const H = se.naturalWidth, me = se.naturalHeight;
        if (!H || !me) return;
        const Se = Math.min(i / H, r / me);
        g ? pe.clearRect(0, 0, i, r) : (pe.fillStyle = "#000", pe.fillRect(0, 0, i, r)), pe.drawImage(se, (i - H * Se) / 2, (r - me * Se) / 2, H * Se, me * Se), y.current.onGetImageDataCall?.(), A({ url: I, frame: pe.getImageData(0, 0, i, r) });
      }, se.onerror = () => {
        C(void 0), y.current.onError?.({ uri: v, url: I, kind: "image", cause: "decode_failed" });
      }, se.src = I, () => {
        se.onload = null, se.onerror = null, se.removeAttribute("src");
      }) : void 0;
    }
    const { entry: R } = je.acquire(f, I, "video", {
      clipId: y.current.clipId,
      role: g ? "overlay" : "primary"
    }), w = R.element;
    if (K.current = w, M) {
      let se = !1;
      const de = (H = !1) => {
        const me = w.readyState >= 2 && !w.seeking;
        y.current.liveHandleRef && (y.current.liveHandleRef.current = {
          clipId: y.current.clipId,
          url: I,
          kind: "video",
          element: w,
          ready: me
        }), me && !se && (se = !0, y.current.onReadyChange?.(!0)), H && me && y.current.onFrameAvailable?.();
      }, pe = () => {
        de(!0), y.current.playing && w.paused && Zt(w, y.current);
      };
      return w.onloadedmetadata = () => {
        Zt(w, y.current, !0), de(!1);
      }, w.onloadeddata = pe, w.oncanplay = pe, w.onseeked = () => de(!0), w.onerror = () => {
        se = !1, je.evictByUrl(I), C(void 0), y.current.liveHandleRef?.current?.element === w && (y.current.liveHandleRef.current = null), y.current.onReadyChange?.(!1), y.current.onError?.({ uri: v, url: I, kind: "video", cause: "decode_failed" });
      }, Zt(w, y.current, !0), de(!1), se || y.current.onReadyChange?.(!1), () => {
        K.current = null, y.current.liveHandleRef?.current?.element === w && (y.current.liveHandleRef.current = null), je.release(f), y.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const J = document.createElement("canvas");
    J.width = i, J.height = r;
    const $ = J.getContext("2d", { willReadFrequently: !0 });
    if (!$) {
      je.release(f);
      return;
    }
    const V = (se, de, pe) => {
      if (!de || !pe) return;
      const H = Math.min(i / de, r / pe);
      g ? $.clearRect(0, 0, i, r) : ($.fillStyle = "#000", $.fillRect(0, 0, i, r)), $.drawImage(se, (i - de * H) / 2, (r - pe * H) / 2, de * H, pe * H), y.current.onGetImageDataCall?.(), A({ url: I, frame: $.getImageData(0, 0, i, r) });
    };
    let _;
    const X = () => {
      !w.seeking && w.readyState >= 2 && (V(w, w.videoWidth, w.videoHeight), y.current.onFrameAvailable?.());
    }, ce = () => {
      K.current === w && (X(), _ = w.requestVideoFrameCallback(ce));
    }, re = () => {
      y.current.playing && w.paused && Zt(w, y.current);
    };
    return w.onloadedmetadata = () => Zt(w, y.current, !0), w.onloadeddata = () => {
      X(), re();
    }, w.oncanplay = () => {
      X(), re();
    }, w.onseeked = X, w.onerror = () => {
      je.evictByUrl(I), C(void 0), y.current.onError?.({ uri: v, url: I, kind: "video", cause: "decode_failed" });
    }, w.requestVideoFrameCallback ? _ = w.requestVideoFrameCallback(ce) : w.ontimeupdate = X, Zt(w, y.current, !0), w.readyState >= 2 && X(), () => {
      K.current = null, _ !== void 0 && w.cancelVideoFrameCallback(_), je.release(f), y.current.onAudioStatus?.({ status: "idle" });
    };
  }, [f, I, b, i, r, g, M, z]), d.useEffect(() => {
    K.current && (e?.id && ja(K.current, "video", e.id, g ? "overlay" : "primary"), M && y.current.liveHandleRef?.current?.element === K.current && (y.current.liveHandleRef.current = {
      ...y.current.liveHandleRef.current,
      clipId: e?.id,
      ready: K.current.readyState >= 2
    }), Zt(K.current, y.current));
  }, [I, e?.id, G, s, a, k, U, g, M]), M ? void 0 : E?.url === I ? E?.frame : void 0;
}
function Tl(e, n, s, a, i, r = !0, o, c, p, g) {
  const h = d.useId(), [f, v] = d.useState({}), b = Fi(
    p,
    a,
    v,
    g ?? i ?? ""
  ), N = d.useRef([]), S = d.useRef(/* @__PURE__ */ new Map()), C = d.useRef({ playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: p });
  C.current = { playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: p }, d.useEffect(() => (je.retainConsumer(), () => {
    je.releaseConsumer();
  }), []);
  const I = r ? e.map((k) => {
    const P = Di(k.clip) ? k.clip.mediaRef.uri : Oi(k.clip, s), U = `${i ?? ""}::${P ?? ""}`, z = P ? s?.[P] ?? f[U] : void 0, ee = Bi(k.clip, k.sourceOffset), M = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: P, cacheKey: U, url: z, sourceTime: ee, reloadNonce: M };
  }) : [], E = I.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(I);
  }, [E, b.syncSpecs]);
  const A = I.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !A) return;
    let k = !0;
    for (const P of I) {
      if (!P.uri || P.url || b.isRetryingOrExhausted(P.clipId, P.uri)) continue;
      const { uri: U, cacheKey: z } = P;
      a(U).then((ee) => {
        !k || !ee || v((M) => M[z] === ee ? M : { ...M, [z]: ee });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [a, A]);
  const K = I.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|"), G = () => {
    const k = [];
    for (const P of I) {
      const U = S.current.get(P.clip.id);
      U && k.push({
        clipId: P.clip.id,
        url: U.url,
        kind: U.kind,
        element: U.element,
        ready: U.ready
      });
    }
    N.current = k;
  };
  return d.useEffect(() => {
    const k = S.current, P = /* @__PURE__ */ new Set();
    for (const U of I) {
      if (!U.url || !ma.test(U.url)) continue;
      P.add(U.clip.id);
      const z = k.get(U.clip.id);
      if (z && z.url === U.url && z.reloadNonce === U.reloadNonce) {
        z.sync(U.sourceTime, C.current.playing);
        continue;
      }
      z && (z.cleanup(), k.delete(U.clip.id));
      const { url: ee, clip: M, uri: y, cacheKey: R, reloadNonce: w } = U, J = M.mediaRef.kind === "image", $ = `overlay_zc_${h}_${M.id}`;
      if (J) {
        const V = new Image();
        V.crossOrigin = "anonymous";
        const _ = {
          ownerId: $,
          url: ee,
          reloadNonce: w,
          kind: "image",
          element: V,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            V.onload = null, V.onerror = null, V.removeAttribute("src");
          }
        };
        V.onload = () => {
          V.naturalWidth > 0 && V.naturalHeight > 0 && (b.markSuccess(M.id, y), _.ready = !0, G(), C.current.onAnyReady?.());
        }, V.onerror = () => {
          _.ready = !1, b.scheduleRetry(M.id, y, R, !!(y && s?.[y]));
        }, k.set(M.id, _), V.src = ee, V.complete && V.naturalWidth > 0 && (b.markSuccess(M.id, y), _.ready = !0, C.current.onAnyReady?.());
      } else {
        const { entry: V } = je.acquire($, ee, "video", {
          clipId: M.id,
          role: "overlay"
        }), _ = V.element;
        let X = { sourceTime: U.sourceTime, playing: C.current.playing, muted: !0 };
        const ce = {
          ownerId: $,
          url: ee,
          reloadNonce: w,
          kind: "video",
          element: _,
          ready: _.readyState >= 2,
          sync: (de, pe) => {
            X = { sourceTime: de, playing: pe, muted: !0 }, Zt(_, X);
          },
          cleanup: () => {
            je.release($);
          }
        }, re = (de = !1) => {
          const pe = _.readyState >= 2 && !_.seeking, H = ce.ready;
          ce.ready = pe, pe && (b.markSuccess(M.id, y), G(), H || C.current.onAnyReady?.(), de && C.current.onFrameAvailable?.()), X.playing && _.paused && Zt(_, X);
        }, se = () => re(!0);
        _.onloadedmetadata = () => {
          Zt(_, X, !0), re(!1);
        }, _.onloadeddata = se, _.oncanplay = se, _.onseeked = se, _.onerror = () => {
          ce.ready = !1, je.evictByUrl(ee), b.scheduleRetry(M.id, y, R, !!(y && s?.[y]));
        }, k.set(M.id, ce), Zt(_, X, !0);
      }
    }
    for (const [U, z] of k.entries())
      P.has(U) || (z.cleanup(), k.delete(U));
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
function _l(e, n, s, a, i, r, o, c, p, g) {
  const h = d.useId(), [f, v] = d.useState({}), b = Fi(
    p,
    r,
    v,
    g ?? o ?? ""
  ), [N, S] = d.useState({}), C = d.useRef(/* @__PURE__ */ new Map()), I = d.useRef({ playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: p });
  I.current = { playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: p }, d.useEffect(() => (je.retainConsumer(), () => {
    je.releaseConsumer();
  }), []);
  const E = e.map((k) => {
    const P = Di(k.clip) ? k.clip.mediaRef.uri : Oi(k.clip, i), U = `${o ?? ""}::${P ?? ""}`, z = P ? i?.[P] ?? f[U] : void 0, ee = Bi(k.clip, k.sourceOffset), M = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: P, cacheKey: U, url: z, sourceTime: ee, reloadNonce: M };
  }), A = E.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(E);
  }, [A, b.syncSpecs]);
  const K = E.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!r || !K) return;
    let k = !0;
    for (const P of E) {
      if (!P.uri || P.url || b.isRetryingOrExhausted(P.clipId, P.uri)) continue;
      const { uri: U, cacheKey: z } = P;
      r(U).then((ee) => {
        !k || !ee || v((M) => M[z] === ee ? M : { ...M, [z]: ee });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [r, K]);
  const G = E.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|");
  return d.useEffect(() => {
    const k = C.current, P = /* @__PURE__ */ new Set();
    for (const U of E) {
      if (!U.url || !ma.test(U.url)) continue;
      P.add(U.clip.id);
      const z = k.get(U.clip.id);
      if (z && z.url === U.url && z.reloadNonce === U.reloadNonce) {
        z.sync(U.sourceTime, I.current.playing);
        continue;
      }
      z && (z.cleanup(), k.delete(U.clip.id));
      const { url: ee, clip: M, uri: y, cacheKey: R, reloadNonce: w } = U, J = M.mediaRef.kind === "image", $ = document.createElement("canvas");
      $.width = s, $.height = a;
      const V = $.getContext("2d", { willReadFrequently: !0 });
      if (!V) continue;
      const _ = (X, ce, re) => {
        if (!ce || !re) return;
        const se = Math.min(s / ce, a / re);
        V.clearRect(0, 0, s, a), V.drawImage(X, (s - ce * se) / 2, (a - re * se) / 2, ce * se, re * se), I.current.onGetImageDataCall?.();
        const de = V.getImageData(0, 0, s, a);
        S((pe) => ({ ...pe, [M.id]: de }));
      };
      if (J) {
        const X = new Image();
        X.crossOrigin = "anonymous", X.onload = () => {
          b.markSuccess(M.id, y), _(X, X.naturalWidth, X.naturalHeight);
        }, X.onerror = () => {
          b.scheduleRetry(M.id, y, R, !!(y && i?.[y]));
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
        const X = `overlay_rgba_${h}_${M.id}`, { entry: ce } = je.acquire(X, ee, "video", {
          clipId: M.id,
          role: "overlay"
        }), re = ce.element;
        let se = { sourceTime: U.sourceTime, playing: I.current.playing, muted: !0 }, de;
        const pe = () => {
          !re.seeking && re.readyState >= 2 && (b.markSuccess(M.id, y), _(re, re.videoWidth, re.videoHeight));
        }, H = () => {
          k.has(M.id) && (pe(), de = re.requestVideoFrameCallback(H));
        };
        re.onloadedmetadata = () => Zt(re, se, !0), re.onloadeddata = pe, re.oncanplay = pe, re.onseeked = pe, re.onerror = () => {
          je.evictByUrl(ee), b.scheduleRetry(M.id, y, R, !!(y && i?.[y]));
        }, re.requestVideoFrameCallback ? de = re.requestVideoFrameCallback(H) : re.ontimeupdate = pe, Zt(re, se, !0), re.readyState >= 2 && pe(), k.set(M.id, {
          url: ee,
          reloadNonce: w,
          sync: (me, Se) => {
            se = { sourceTime: me, playing: Se, muted: !0 }, Zt(re, se);
          },
          cleanup: () => {
            de !== void 0 && re.cancelVideoFrameCallback(de), je.release(X);
          }
        });
      }
    }
    for (const [U, z] of k.entries())
      P.has(U) || (z.cleanup(), k.delete(U), S((ee) => {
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
function $l(e, n, s, a, i, r, o) {
  const c = d.useId(), [p, g] = d.useState({}), h = Fi(
    r,
    a,
    g,
    o ?? i ?? ""
  ), [f, v] = d.useState({}), b = d.useRef(/* @__PURE__ */ new Map()), N = d.useRef({ clips: [], playing: n }), S = d.useRef(r);
  S.current = r, d.useEffect(() => (je.retainConsumer(), () => {
    je.releaseConsumer();
  }), []);
  const C = e.map((M) => {
    const y = Oi(M.clip, s), R = `${i ?? ""}::${y ?? ""}`, w = y ? s?.[y] ?? p[R] : void 0, J = h.reloadNonces[M.clip.id] ?? 0;
    return {
      clipId: M.clip.id,
      uri: y,
      cacheKey: R,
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
  const E = d.useCallback((M, y) => {
    v((R) => {
      const w = R[M];
      return w?.status === y.status && w?.message === y.message ? R : { ...R, [M]: y };
    });
  }, []), A = C.filter((M) => M.uri && !M.url && !h.isRetryingOrExhausted(M.clipId, M.uri)).map((M) => M.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !A) return;
    let M = !0;
    for (const y of C) {
      if (!y.uri || y.url || h.isRetryingOrExhausted(y.clipId, y.uri)) continue;
      const { uri: R, cacheKey: w } = y;
      a(R).then((J) => {
        !M || !J || g(($) => $[w] === J ? $ : { ...$, [w]: J });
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
    for (const R of N.current.clips) {
      if (!R.url || !ma.test(R.url)) continue;
      y.add(R.clipId);
      let w = M.get(R.clipId);
      if (w && (w.url !== R.url || w.reloadNonce !== R.reloadNonce) && (je.release(w.ownerId), M.delete(R.clipId), w = void 0), !w) {
        const J = `audio_${c}_${R.clipId}`, { entry: $ } = je.acquire(J, R.url, "audio", {
          clipId: R.clipId
        }), V = $.element, _ = R.clipId, X = (pe) => {
          const H = N.current.clips.find((me) => me.clipId === _);
          H && ui(
            V,
            H.sourceTimeSec,
            H.elementVolume,
            N.current.playing,
            pe,
            (me) => E(_, me)
          );
        }, ce = R.url, re = R.uri, se = R.cacheKey, de = () => {
          h.markSuccess(_, re), N.current.playing && V.paused ? X(!1) : N.current.playing || E(_, { status: "idle" });
        };
        V.onloadedmetadata = () => X(!0), V.onloadeddata = de, V.oncanplay = de, V.onerror = () => {
          je.evictByUrl(ce), E(_, { status: "error", message: "音频加载失败，请检查素材文件" }), h.scheduleRetry(_, re, se, !!(re && s?.[re]), () => {
            E(_, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, X(!0), w = { url: R.url, reloadNonce: R.reloadNonce, ownerId: J, element: V }, M.set(R.clipId, w);
      }
    }
    for (const [R, w] of M.entries())
      y.has(R) || (je.release(w.ownerId), M.delete(R));
    v((R) => {
      let w = !1;
      const J = {};
      for (const $ of y)
        R[$] && (J[$] = R[$]);
      for (const $ of Object.keys(R))
        y.has($) || (w = !0);
      return w ? J : R;
    });
  }, [K, c, E]), d.useEffect(() => {
    for (const M of N.current.clips) {
      const y = b.current.get(M.clipId);
      y && ui(
        y.element,
        M.sourceTimeSec,
        M.elementVolume,
        n,
        !1,
        (R) => E(M.clipId, R)
      );
    }
  }, [K, n, G, E]), d.useEffect(() => () => {
    for (const M of b.current.values())
      je.release(M.ownerId);
    b.current.clear();
  }, []);
  const k = d.useCallback(() => {
    for (const [M, y] of b.current.entries()) {
      const R = N.current.clips.find((w) => w.clipId === M);
      R && (h.resetForManualRetry(M, R.uri), R.uri && y.element.error && (je.evictByUrl(y.url), S.current?.(R.uri, { forceRefresh: !0 })), ui(
        y.element,
        R.sourceTimeSec,
        R.elementVolume,
        N.current.playing,
        !1,
        (w) => E(M, w)
      ));
    }
  }, [E, h.resetForManualRetry]), P = Object.values(f), U = P.find((M) => M.status === "error");
  if (U) return { ...U, retryAudioPlayback: k };
  const z = P.find((M) => M.status === "blocked");
  return z ? { ...z, retryAudioPlayback: k } : {
    status: n && P.some((M) => M.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function ui(e, n, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, p = Math.min(Math.max(0, n), c);
    Number.isFinite(p) && (!a || i || !e.seeking) && Math.abs(e.currentTime - p) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = p);
  }
  a && e.paused ? jo(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function Zt(e, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, p = Math.min(Math.max(0, n), c);
  Number.isFinite(p) && (!s || o || !e.seeking) && Math.abs(e.currentTime - p) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = p), s && e.paused ? jo(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const Rl = 16;
function eu({
  testId: e,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: o = !1,
  stepPx: c = Rl,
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
    const k = G.currentTarget, P = G.pointerId;
    if (C.current = P, typeof k.setPointerCapture == "function")
      try {
        k.setPointerCapture(P);
      } catch {
      }
    const U = n === "vertical" ? G.clientX : G.clientY, z = a, ee = (y) => {
      const R = y;
      if (C.current !== null && typeof R.pointerId == "number" && R.pointerId !== C.current)
        return;
      const w = I.current, J = w.orientation === "vertical" ? R.clientX : R.clientY;
      if (!Number.isFinite(J)) return;
      const $ = J - U, V = w.reverseDelta ? -$ : $, _ = Math.max(
        w.min,
        Math.min(Math.max(w.min, w.max), Math.round(z + V))
      );
      w.onResize(_);
    }, M = (y) => {
      y.type !== "blur" && C.current !== null && typeof y.pointerId == "number" && y.pointerId !== C.current || E();
    };
    typeof window < "u" && (window.addEventListener("pointermove", ee), window.addEventListener("pointerup", M), window.addEventListener("pointercancel", M), window.addEventListener("blur", M)), S.current = {
      startPos: U,
      startValue: z,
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
    const P = (o ? -k : k) * c, U = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + P))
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
      onKeyDown: K,
      onDoubleClick: (G) => {
        G.preventDefault(), G.stopPropagation(), v();
      }
    }
  );
}
function El(e, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Al(e, n, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const o = s?.liveSyncPhase;
  return o === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : o === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Dl(e, n) {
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
function Fl() {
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
function Ol() {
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
function Bl() {
  return /* @__PURE__ */ t.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const tu = d.memo(function({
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
  onTogglePluginProposals: P,
  onOpenExportModal: U,
  onToggleLocale: z,
  onToggleSystemPopover: ee
}) {
  const [M, y] = d.useState(!1), [R, w] = d.useState(n), J = () => {
    y(!1);
    const ce = R.trim();
    ce && ce !== n ? E(ce) : w(n);
  }, $ = El(g, p), V = Al(
    s,
    g,
    p,
    h,
    f,
    v
  ), _ = Dl(s, b), X = f + v;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "data-testid": "topbar-brand-logo", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx(Fl, {}) }),
          M ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: R,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ce) => w(ce.target.value),
              onBlur: J,
              onKeyDown: (ce) => {
                ce.key === "Enter" && J(), ce.key === "Escape" && (w(n), y(!1));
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
                /* @__PURE__ */ t.jsx(Ol, {}),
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${$}`, "aria-hidden": "true" }),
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
              onClick: P,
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
              onClick: K,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${$}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: V })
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
                /* @__PURE__ */ t.jsx(Bl, {}),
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
              onClick: z,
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
function Pl(e, n) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(n));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function zl(e, n) {
  const s = Pl(e, n);
  return `${Math.round(e / s)}:${Math.round(n / s)}`;
}
function Ll(e) {
  let n = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = ge(a.timelineStart) + ge(a.sourceRange.duration);
      i > n && (n = i);
    }
  return n;
}
const Hl = d.memo(function({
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
  const N = xi(s), S = yi(s), [C, I] = d.useState(null), [E, A] = d.useState(""), K = d.useRef(!1), G = (z) => {
    c && (K.current = !1, I(z.id), A(z.name));
  }, k = (z) => {
    if (K.current) return;
    K.current = !0;
    const ee = E.trim();
    I(null), ee && ee !== z.name && c && c(z.id, ee);
  }, P = () => {
    K.current || (K.current = !0, I(null));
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
        /* @__PURE__ */ t.jsx("div", { className: "aio-timeline-tabs-scroll", children: N.map((z) => {
          const ee = z.id === S, M = C === z.id, y = Ll(z), R = zl(z.settings.width, z.settings.height);
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": ee,
              tabIndex: 0,
              className: `aio-tl-tab ${ee ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${z.id}`,
              onClick: () => {
                M || i?.(z.id);
              },
              onKeyDown: (w) => {
                !M && (w.key === "Enter" || w.key === " ") && (w.preventDefault(), i?.(z.id));
              },
              onDoubleClick: (w) => {
                w.stopPropagation(), G(z);
              },
              children: [
                M ? /* @__PURE__ */ t.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${z.id}`,
                    value: E,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (w) => w.stopPropagation(),
                    onChange: (w) => A(w.target.value),
                    onBlur: () => k(z),
                    onKeyDown: (w) => {
                      w.key === "Enter" ? (w.preventDefault(), k(z)) : w.key === "Escape" && (w.preventDefault(), w.stopPropagation(), P());
                    }
                  }
                ) : /* @__PURE__ */ t.jsx("span", { className: "aio-tl-tab-name", title: `${z.name} (${R}, ${z.settings.fps}fps)`, children: z.name }),
                /* @__PURE__ */ t.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  R,
                  " · ",
                  y.toFixed(1),
                  "s"
                ] }),
                c && !M && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${z.id}`,
                    title: n === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": n === "zh-CN" ? `重命名 ${z.name}` : `Rename ${z.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), G(z);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${z.id}`,
                    title: n === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": n === "zh-CN" ? `复制 ${z.name}` : `Duplicate ${z.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), o(z.id);
                    },
                    children: "⧉"
                  }
                ),
                U && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${z.id}`,
                    title: n === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": n === "zh-CN" ? `删除 ${z.name}` : `Delete ${z.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), p?.(z.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            z.id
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
function nu({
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
    () => s ? [] : ul(e, n?.current, h),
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
const Ul = 8, hs = 0.05, mi = 212;
function Br(e) {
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
function Wl() {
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
function Zl(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Vl(e, n) {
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
function ql(e) {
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
function Kl(e, n) {
  const s = Math.max(1, la(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const o = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function Gl(e, n) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, n)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function Pr(e) {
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
const Xl = (e) => () => {
};
function Pi(e, n, s) {
  const a = d.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return d.useSyncExternalStore(
    n ?? Xl,
    a,
    () => e
  );
}
const Jl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: o
}) {
  const c = Pi(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: xs(c)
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
        onChange: (p) => o(Sn(Number(p.target.value), r))
      }
    )
  ] });
}), Yl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const o = Pi(n, s, a), c = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return d.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${c}%` },
      title: xs(o)
    }
  );
}), Ql = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Pi(n, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${o}%` },
      "aria-hidden": "true"
    }
  );
}), au = d.memo(function({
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
  nowMs: P,
  onSelectClip: U,
  onScrubPlayhead: z,
  onSplitAtPlayhead: ee,
  onSplitClipAtFrame: M,
  onMoveClip: y,
  onTrimClip: R,
  onRippleDeleteClip: w,
  onCloseTrackGaps: J,
  onSnapCutsToBeats: $,
  onToggleTrackSolo: V,
  onToggleTrackMute: _,
  onToggleTrackLock: X,
  onToggleTrackHidden: ce,
  onIsolateTrackVisibility: re,
  onShowAllHiddenTracks: se,
  onToggleClipEnabled: de,
  onAddVideoTrack: pe,
  onAddAudioTrack: H,
  onInsertMediaClip: me,
  onUpsertSubtitleCue: Se,
  onUndo: Be,
  onRedo: xe,
  onBeginTimelineTransaction: Le,
  onEndTimelineTransaction: Vt,
  trackDensity: yt,
  onChangeTrackDensity: In,
  isExpanded: rn = !1,
  onToggleExpand: wn,
  onSwitchTimeline: ha,
  onCreateTimeline: qn,
  onDuplicateTimeline: Mt,
  onRenameTimeline: _a,
  onDeleteTimeline: fa,
  onImportProjectAsTimeline: Kn,
  importingTimelineProject: mn = !1,
  onCutDeadAir: hn,
  cuttingDeadAir: Mn = !1,
  onMultiAspectReframe: Rt,
  reframingTimeline: jn = !1,
  onScoreTimelineSfx: on,
  scoringTimelineSfx: Tn = !1
}) {
  const [nt, qt] = d.useState("select"), [_n, Gn] = d.useState(!0), [He, Xn] = d.useState(1), [Bn, Jn] = d.useState("standard"), Yn = yt ?? Bn, Xa = d.useCallback(
    (m) => {
      In ? In(m) : Jn(m);
    },
    [In]
  ), $n = d.useCallback((m) => {
    if (!Number.isFinite(m)) return 1;
    const D = Math.max(Ua, Math.min(Wa, m)), O = Math.round(D / hs) * hs, B = Math.max(Ua, Math.min(Wa, O));
    return Number(B.toFixed(2));
  }, []), [Pn, $a] = d.useState(!1), [lt, Rn] = d.useState(null), [Kt, Ze] = d.useState(
    null
  ), [kt, Ke] = d.useState(null), [at, Pe] = d.useState(null), [zt, Qn] = d.useState(null), [Ja, ze] = d.useState(
    () => P ?? Date.now()
  ), Lt = d.useRef(null), Ht = d.useRef(null), zn = d.useRef(null), fn = d.useCallback(
    () => p ? p() : o,
    [p, o]
  ), pa = d.useRef({ zoom: 1, displayTotalFrames: 1 }), dt = d.useRef(null), ut = d.useRef(null), st = d.useRef(null);
  st.current = kt;
  const mt = d.useRef(null);
  mt.current = at;
  const et = d.useRef(
    Wl()
  ), Je = d.useRef(null), Ln = d.useRef(null), Et = P ?? Ja;
  d.useEffect(() => {
    if (P !== void 0 || h.length === 0) return;
    ze(Date.now());
    const m = setInterval(() => {
      ze(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [P, h]), d.useEffect(() => () => {
    Je.current?.dispose(), Je.current = null, dt.current && clearTimeout(dt.current), ut.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(ut.current);
  }, []);
  const Nt = d.useCallback((m) => {
    Qn(m), dt.current && clearTimeout(dt.current), dt.current = setTimeout(() => {
      Qn(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!k) {
      Ln.current = null;
      return;
    }
    k !== Ln.current && (Ln.current = k, Nt(k));
  }, [k, Nt]);
  const ye = i.settings.fps, cn = Wc(i, 15), Ee = He < 1 ? Math.max(cn, Math.round(cn / He)) : cn, Ra = d.useMemo(
    () => r.reduce((m, D) => m + D.clips.length, 0),
    [r]
  ), ht = d.useMemo(
    () => r.filter((m) => ua(m)).length,
    [r]
  ), jt = Ra === 0, pn = d.useMemo(
    () => Vl(r, a),
    [r, a]
  ), ln = d.useMemo(() => Zc(i), [i]), bn = d.useMemo(
    () => ln.filter((m) => m.isDownbeat).map((m) => m.frame),
    [ln]
  ), ea = d.useMemo(
    () => nc(i),
    [i]
  ), gn = d.useMemo(
    () => Vc(Ee, ye, He),
    [Ee, ye, He]
  );
  pa.current = { zoom: He, displayTotalFrames: Ee };
  const En = d.useCallback(
    (m, D) => {
      const O = m.getBoundingClientRect(), B = Lt.current?.getBoundingClientRect() ?? null, Z = m.scrollLeft, ne = m.clientWidth > 0 ? m.clientWidth : O.width, Y = B && B.width > 0 ? Math.max(0, B.left - O.left + Z) : mi, he = B && B.width > 0 ? B.width : m.scrollWidth > Y ? m.scrollWidth - Y : ne > Y ? Math.max(
        1,
        (D > 1 ? ne * D : ne) - Y
      ) : 0, Ae = m.scrollWidth > ne ? m.scrollWidth - ne : D > 1 && ne > 0 ? Math.max(0, Math.round(ne * D) - ne) : 0;
      return {
        scrollRect: O,
        rulerRect: B,
        oldScrollLeft: Z,
        viewportWidth: ne,
        gutterWidth: Y,
        trackWidth: he,
        maxScrollLeft: Ae
      };
    },
    []
  ), ta = d.useCallback(
    (m) => {
      const D = Ht.current;
      if (!D) return;
      const O = pa.current, B = En(D, O.zoom);
      if (B.trackWidth <= 0) return;
      let Z;
      if (typeof m == "number" && Number.isFinite(m))
        Z = m;
      else {
        const Ae = Math.min(
          100,
          Math.max(0, fn().value / Math.max(1, O.displayTotalFrames) * 100)
        ), te = B.scrollRect.left + B.gutterWidth - B.oldScrollLeft + Ae / 100 * B.trackWidth, Ce = B.scrollRect.left + B.gutterWidth, It = B.scrollRect.left + B.viewportWidth;
        te >= Ce && te <= It ? Z = te : Z = Ce + Math.max(0, It - Ce) / 2;
      }
      const ne = Z - B.scrollRect.left - B.gutterWidth, he = (B.oldScrollLeft + ne) / B.trackWidth * Math.max(1, O.displayTotalFrames);
      zn.current = {
        anchorFrame: he,
        anchorViewportOffset: ne,
        gutterWidth: B.gutterWidth
      };
    },
    [En, fn]
  ), Gt = d.useCallback(
    (m, D) => {
      zn.current || ta(D), Xn((O) => {
        const B = typeof m == "function" ? m(O) : m;
        return $n(B);
      });
    },
    [ta, $n]
  );
  d.useLayoutEffect(() => {
    const m = zn.current;
    if (!m) return;
    zn.current = null;
    const D = Ht.current;
    if (!D) return;
    const O = En(D, He);
    if (O.trackWidth <= 0) return;
    const Z = m.anchorFrame / Math.max(1, Ee) * O.trackWidth - m.anchorViewportOffset, ne = Math.max(
      0,
      Math.min(O.maxScrollLeft, Math.round(Z))
    );
    D.scrollLeft = ne;
  }, [He, Ee, En]), d.useEffect(() => {
    const m = Ht.current;
    if (!m) return;
    const D = (O) => {
      if (!(O.ctrlKey || O.metaKey)) return;
      O.preventDefault();
      const B = O.deltaY < 0, Z = B ? 1.2 : 1 / 1.2;
      Gt((ne) => {
        let Y = $n(ne * Z);
        return B && Y <= ne && ne < Wa ? Y = $n(ne + hs) : !B && Y >= ne && ne > Ua && (Y = $n(ne - hs)), Y;
      }, O.clientX);
    };
    return m.addEventListener("wheel", D, { passive: !1 }), () => {
      m.removeEventListener("wheel", D);
    };
  }, [$n, Gt]);
  const Hn = d.useCallback(
    (m) => {
      const D = m && m > 0 ? m : Lt.current?.getBoundingClientRect().width || 960, O = Math.max(1, Ee / Math.max(1, ye));
      return Math.max(10, D / O);
    },
    [Ee, ye]
  ), ft = d.useCallback(
    (m) => {
      const D = [];
      for (const O of r)
        for (const B of O.clips) {
          if (m && B.id === m) continue;
          const Z = B.timelineStart.value, ne = Z + la(B, ye);
          D.push(Z, ne);
        }
      return D;
    },
    [r, ye]
  ), Xt = d.useCallback(
    (m, D) => ac({
      rawFrame: m,
      snappingEnabled: _n,
      snapTolerancePx: Ul,
      zoomPxPerSec: Hn(D?.laneWidthPx),
      fps: ye,
      playheadFrame: D?.excludePlayhead ? -1 : fn().value,
      clipEdgeFrames: ft(D?.excludeClipId),
      downbeatFrames: bn
    }),
    [
      _n,
      Hn,
      ye,
      fn,
      ft,
      bn
    ]
  ), it = d.useCallback(
    (m) => m ? r.find((D) => D.clips.some((O) => O.id === m)) ?? null : null,
    [r]
  ), tt = d.useCallback(
    (m) => {
      if (!m || !m.locked) return !1;
      const O = pn.get(m.id)?.shortLabel ?? m.name;
      return Nt(
        a === "zh-CN" ? `「${O}」轨道已锁定，请先解锁后再编辑` : `Track "${O}" is locked. Unlock it before editing.`
      ), !0;
    },
    [pn, Nt, a]
  ), Ct = d.useCallback(() => {
    if (!g) return;
    const m = it(g);
    tt(m) || ee(g);
  }, [g, it, tt, ee]), ba = d.useCallback(() => {
    if (!g || !w) return;
    const m = it(g);
    tt(m) || (w(g), Nt(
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
    const m = it(g), D = m && m.kind === "video" ? m : r.find((O) => O.kind === "video") ?? r[0];
    D && (tt(D) || J(D.id));
  }, [g, it, r, tt, J]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const m = (D) => {
      if (Zl(D.target)) return;
      const O = D.key.toLowerCase();
      if ((D.metaKey || D.ctrlKey) && O === "b") {
        D.preventDefault(), Ct();
        return;
      }
      if (!(D.metaKey || D.ctrlKey || D.altKey)) {
        if (D.shiftKey && O === "z") {
          D.preventDefault(), Xn(1);
          return;
        }
        if (D.shiftKey && O === "v") {
          D.preventDefault();
          const B = it(g) ?? r.find((Z) => Z.kind === "video") ?? r[0];
          B && ce?.(B.id);
          return;
        }
        if (!D.shiftKey) {
          if (O === "d") {
            if (g && de) {
              D.preventDefault();
              const B = it(g);
              tt(B) || de(g);
            }
            return;
          }
          if (O === "a" || O === "v") {
            D.preventDefault(), qt("select"), Rn(null);
            return;
          }
          if (O === "b") {
            D.preventDefault(), qt("blade");
            return;
          }
          if (O === "n") {
            D.preventDefault(), Gn((B) => !B);
            return;
          }
          (D.key === "Delete" || D.key === "Backspace") && g && w && (D.preventDefault(), ba());
        }
      }
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [
    Ct,
    ba,
    g,
    w,
    r,
    it,
    tt,
    ce,
    de
  ]);
  const Un = d.useCallback(
    (m, D) => {
      const O = Math.max(1, D.width), B = Math.min(1, Math.max(0, (m - D.left) / O)), Z = Math.min(cn, Math.round(B * Ee)), ne = Xt(Z, {
        excludePlayhead: !0,
        laneWidthPx: O
      });
      Ze(ne.guideFrame), z(Sn(ne.frame, ye));
    },
    [cn, Ee, Xt, z, ye]
  ), Ea = (m) => {
    if (m.button !== 0) return;
    const D = Lt.current;
    if (!D) return;
    m.preventDefault(), Je.current?.dispose(), Je.current = null;
    let O = null;
    const B = () => {
      ut.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(ut.current), ut.current = null), O = null;
    }, Z = () => {
      ut.current = null, !(O === null || !Lt.current) && (Un(O, Lt.current.getBoundingClientRect()), O = null);
    }, ne = Br({
      windowTarget: window,
      captureTarget: m.currentTarget,
      onBeginTransaction: Le,
      onEndTransaction: () => {
        Je.current = null, Vt?.();
      },
      onMove: (Y) => {
        O = Y.clientX, typeof requestAnimationFrame == "function" ? ut.current === null && (ut.current = requestAnimationFrame(Z)) : Z();
      },
      onCommit: () => {
        const Y = O;
        B(), Y !== null && Lt.current && Un(Y, Lt.current.getBoundingClientRect()), Ze(null);
      },
      onAbort: () => {
        B(), Ze(null);
      },
      onCommitError: (Y) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", Y);
      }
    });
    Je.current = ne;
    try {
      const Y = D.getBoundingClientRect();
      Un(m.clientX, Y);
    } catch (Y) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", Y), ne.dispose();
    }
  }, pt = (m, D, O, B) => {
    if (m.button !== 0 || nt === "blade" && D === "move" || (m.stopPropagation(), tt(O))) return;
    Je.current?.dispose(), Je.current = null;
    const ne = m.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), Y = Math.max(1, ne?.width ?? 960), he = B.timelineStart.value, Ae = Math.max(1, la(B, ye)), te = he + Ae, Ce = Math.max(0, B.sourceRange.startTime.value), It = Kl(B, ye);
    let At = 0, Ut;
    if (O.kind === "video" || O.kind === "subtitle")
      for (const fe of O.clips) {
        if (fe.id === B.id) continue;
        const le = fe.timelineStart.value, Qe = le + la(fe, ye);
        Qe <= he && Qe > At && (At = Qe), le >= te && (Ut === void 0 || le < Ut) && (Ut = le);
      }
    U(B.id);
    const Qt = {
      kind: D,
      clipId: B.id,
      sourceTrackId: O.id,
      sourceTrackKind: O.kind,
      startClientX: m.clientX,
      origStartFrame: he,
      origDurationFrames: Ae,
      origSourceInFrame: Ce,
      mediaDurationFrames: It,
      minNeighborStartFrame: At,
      maxNeighborEndFrame: Ut,
      laneWidthPx: Y,
      currentStartFrame: he,
      currentDurationFrames: Ae,
      targetTrackId: O.id,
      targetTrackKind: O.kind,
      deltaFrames: 0
    };
    Ke(Qt), st.current = Qt;
    const bt = (fe) => {
      const le = st.current;
      if (!le) return;
      const Qe = fe.clientX - le.startClientX, ue = Math.round(Qe / le.laneWidthPx * Ee);
      if (le.kind === "move") {
        const Oe = Math.max(0, le.origStartFrame + ue), Ve = Xt(Oe, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        });
        Ze(Ve.guideFrame);
        let $e = le.targetTrackId, gt = le.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const yn = document.elementsFromPoint(
            fe.clientX,
            fe.clientY
          );
          for (const Dn of yn) {
            const Dt = Dn.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Dt) {
              const Ft = r.find((Ot) => Ot.id === Dt);
              Ft && ($e = Ft.id, gt = Ft.kind);
              break;
            }
          }
        }
        const Xe = {
          ...le,
          currentStartFrame: Ve.frame,
          targetTrackId: $e,
          targetTrackKind: gt,
          deltaFrames: Ve.frame - le.origStartFrame
        };
        st.current = Xe, Ke(Xe);
      } else if (le.kind === "trim-in") {
        const Oe = le.origStartFrame + ue, Ve = Xt(Oe, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), $e = dr({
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
        Ze(Ve.snapped ? $e.clampedFrame : null);
        const gt = {
          ...le,
          currentStartFrame: $e.nextStartFrame,
          currentDurationFrames: $e.nextEndFrame - $e.nextStartFrame,
          deltaFrames: $e.nextStartFrame - le.origStartFrame
        };
        st.current = gt, Ke(gt);
      } else {
        const Oe = le.origStartFrame + le.origDurationFrames, Ve = Oe + ue, $e = Xt(Ve, {
          excludeClipId: le.clipId,
          laneWidthPx: le.laneWidthPx
        }), gt = dr({
          edge: "out",
          currentStartFrame: le.origStartFrame,
          currentEndFrame: Oe,
          currentSourceInFrame: le.origSourceInFrame,
          currentSourceOutFrame: le.origSourceInFrame + le.origDurationFrames,
          mediaDurationFrames: le.mediaDurationFrames,
          requestedFrame: $e.frame,
          fps: ye,
          maxEndFrame: le.maxNeighborEndFrame
        });
        Ze($e.snapped ? gt.clampedFrame : null);
        const Xe = {
          ...le,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextEndFrame - Oe
        };
        st.current = Xe, Ke(Xe);
      }
    }, ot = Br({
      windowTarget: window,
      captureTarget: m.currentTarget,
      onBeginTransaction: Le,
      onEndTransaction: () => {
        Je.current = null, Vt?.();
      },
      onMove: bt,
      onAbort: () => {
        st.current = null, Ke(null), Ze(null);
      },
      onCommit: () => {
        const fe = st.current;
        if (st.current = null, Ke(null), Ze(null), !!fe)
          if (fe.kind === "move") {
            const le = r.find(
              (Qe) => Qe.id === fe.targetTrackId
            );
            le && le.kind !== fe.sourceTrackKind ? Nt(
              a === "zh-CN" ? `「${Pr(fe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${fe.sourceTrackKind} clip onto ${le.kind} track`
            ) : le && le.locked ? tt(le) : y && (fe.currentStartFrame !== fe.origStartFrame || fe.targetTrackId !== fe.sourceTrackId) && y(
              fe.clipId,
              fe.targetTrackId,
              Sn(fe.currentStartFrame, ye)
            );
          } else fe.kind === "trim-in" && R ? fe.deltaFrames !== 0 && R(
            fe.clipId,
            "in",
            Sn(fe.deltaFrames, ye)
          ) : fe.kind === "trim-out" && R && fe.deltaFrames !== 0 && R(
            fe.clipId,
            "out",
            Sn(fe.deltaFrames, ye)
          );
      },
      onCommitError: (fe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", fe), Nt(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Je.current = ot;
  }, W = (m, D) => {
    const O = D.timelineStart.value, B = Math.max(1, la(D, ye)), Z = O + B, Y = m.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let he;
    if (Y && Y.width > 0) {
      const Ce = Math.min(
        1,
        Math.max(0, (m.clientX - Y.left) / Y.width)
      );
      he = Math.round(Ce * Ee);
    } else
      he = Math.round(O + B / 2);
    const Ae = Xt(he, {
      excludeClipId: D.id,
      laneWidthPx: Y?.width
    }), te = lr(ye);
    return B >= te * 2 ? Math.min(Z - te, Math.max(O + te, Ae.frame)) : Math.min(Z - 1, Math.max(O + 1, Ae.frame));
  }, St = (m, D, O) => {
    if (nt === "blade") {
      if (m.stopPropagation(), tt(D)) return;
      const B = O.timelineStart.value, Z = Math.max(1, la(O, ye)), ne = B + Z, Y = lr(ye), he = lt && lt.clipId === O.id ? lt.frame : W(m, O);
      if (Z < Y * 2 || he - B < Y || ne - he < Y) {
        Nt(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${Y} 帧` : `Cannot split: both resulting segments must be at least ${Y} frames`
        ), Rn(null);
        return;
      }
      M ? M(O.id, he) : (z(Sn(he, ye)), ee(O.id)), Rn(null);
      return;
    }
    U(O.id);
  }, vn = (m, D, O) => {
    if (!me) return;
    const B = m.kind === "audio" ? "audio" : "video", Z = D ? r.find((Y) => Y.id === D) : (() => {
      const Y = r.filter((Ae) => Ae.kind === B);
      return Y.find((Ae) => !Ae.locked) ?? Y[0];
    })();
    if (!Z) return;
    if (Z.kind !== B) {
      Nt(
        a === "zh-CN" ? `「${m.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Pr(Z.kind)}」轨道` : `Incompatible track kind for ${m.label}`
      );
      return;
    }
    if (tt(Z)) return;
    me(Z.id, {
      mediaAssetId: m.mediaAssetId,
      label: m.label,
      kind: m.kind,
      atFrame: O ?? fn().value,
      durationFrames: Math.min(m.durationFrames, Math.round(ye * 4)),
      mode: "insert"
    });
    const ne = pn.get(Z.id);
    Nt(
      a === "zh-CN" ? `已将素材插入到 ${ne?.shortLabel ?? Z.name}` : `Inserted media onto ${ne?.shortLabel ?? Z.name}`
    );
  }, Wn = (m, D) => {
    m.preventDefault();
    const O = m.dataTransfer?.getData("application/x-ovs-media");
    if (O)
      try {
        const B = JSON.parse(O), Z = m.currentTarget.getBoundingClientRect(), ne = Z.width > 0 ? Math.min(1, Math.max(0, (m.clientX - Z.left) / Z.width)) : 0, Y = Math.round(ne * Ee);
        vn(B, D.id, Y);
      } catch {
      }
  }, Tt = d.useCallback(() => {
    const m = mt.current;
    if (!m || !Se) {
      mt.current = null, Pe(null);
      return;
    }
    const D = m.text.trim();
    if (!D) {
      mt.current = null, Pe(null);
      return;
    }
    const O = Math.max(0, Math.round(m.startFrame)), B = Math.max(O + 1, Math.round(m.endFrame));
    mt.current = null, Pe(null), Se(m.trackId, m.clipId, {
      id: m.cueId,
      range: cr(
        Sn(O, ye),
        Sn(B - O, ye)
      ),
      text: D
    });
  }, [Se, ye]), An = d.useCallback(() => {
    mt.current = null, Pe(null);
  }, []), Ue = (m) => {
    if (tt(m) || !Se) return;
    const D = m.clips[0];
    if (!D) return;
    const O = Math.max(0, fn().value), B = Math.max(12, Math.round(ye * 2)), Z = `cue_custom_${Date.now().toString(36).slice(-5)}`, ne = {
      id: Z,
      range: cr(
        Sn(O, ye),
        Sn(B, ye)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    Se(m.id, D.id, ne), et.current.open();
    const Y = {
      trackId: m.id,
      clipId: D.id,
      cueId: Z,
      text: ne.text,
      startFrame: O,
      endFrame: O + B
    };
    mt.current = Y, Pe(Y);
  }, Jt = h.filter(
    (m) => xo(m, Et)
  ), Yt = d.useMemo(
    () => new Set(b ?? []),
    [b]
  ), Ye = d.useMemo(
    () => new Set(S ?? []),
    [S]
  ), _t = (m, D) => {
    if (E)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const O = Yt.has(m), B = N === m, Z = Ye.has(m);
    return O && !B && !Z ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : B ? {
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
  }, $t = N ? N.startsWith("clip:") || N.startsWith("track:") || N.startsWith("zone:") ? N : `clip:${N}` : Jt.find((m) => m.targetAnchor.startsWith("clip:"))?.targetAnchor;
  d.useEffect(() => {
    if (E || C || I || kt !== null)
      return;
    const m = Ht.current;
    if (!m || !$t || !$t.startsWith("clip:")) return;
    const D = $t.replace(/"/g, '\\"'), O = m.querySelector(
      `[data-ovs-target="${D}"]`
    );
    if (!O) return;
    const B = m.getBoundingClientRect(), Z = O.getBoundingClientRect();
    if (B.width <= 0 || Z.width <= 0) return;
    const ne = B.left + mi + 12, Y = B.right - 12;
    if (Z.left >= ne && Z.right <= Y)
      return;
    const he = Math.max(
      80,
      B.width - mi
    ), Ae = Z.left < ne ? Z.left - ne - he * 0.2 : Z.right - Y + he * 0.2, te = Math.max(0, m.scrollLeft + Ae);
    if (typeof m.scrollTo == "function") {
      const Ce = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      m.scrollTo({
        left: te,
        behavior: Ce ? "auto" : "smooth"
      });
    } else
      m.scrollLeft = te;
  }, [
    $t,
    E,
    C,
    I,
    kt
  ]);
  const xn = f.slice(-3).reverse(), Ie = xn.length > 0 ? xn.map((m) => ({
    id: m.id,
    name: Ta[m.role].displayNameZh,
    color: Ta[m.role].colorHex,
    text: m.summaryZh
  })) : Jt.map((m) => ({
    id: m.botId,
    name: m.displayNameZh,
    color: m.colorHex,
    text: m.actionBubbleZh
  })), Ge = (m) => Jt.find((D) => D.targetAnchor === m) ?? null, ve = (m) => {
    const D = qc(m.id, 36), O = D.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${O} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: D.map((B, Z) => {
          const ne = Math.max(2, B * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: Z * 4 + 0.5,
              y: (14 - ne) / 2,
              width: 2.5,
              height: ne,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Z
          );
        })
      }
    );
  }, be = d.useCallback(() => {
    (Yt.size > 0 || N !== null || Ye.size > 0 || Object.keys(v ?? {}).length > 0) && A?.();
  }, [
    Yt,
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
      "data-snapping-enabled": _n ? "true" : "false",
      "data-track-density": Yn,
      onPointerDownCapture: be,
      onMouseDownCapture: be,
      style: {
        "--aio-track-row-height": `${Io[Yn]}px`
      },
      children: [
        /* @__PURE__ */ t.jsx(
          Hl,
          {
            locale: a,
            project: i,
            importingProject: mn,
            onSwitchTimeline: ha,
            onCreateTimeline: qn,
            onDuplicateTimeline: Mt,
            onRenameTimeline: _a,
            onDeleteTimeline: fa,
            onImportProjectAsTimeline: Kn,
            onMultiAspectReframe: Rt,
            reframingTimeline: jn,
            onScoreTimelineSfx: on,
            scoringTimelineSfx: Tn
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Ie.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ie.map((m) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: m.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ t.jsx("strong", { children: m.name }),
                /* @__PURE__ */ t.jsx("span", { children: m.text })
              ] }, m.id)) }),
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
                    qt("select"), Rn(null);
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
                className: `aio-tool-btn ${_n ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": _n,
                title: "磁吸对齐开关 (N)",
                onClick: () => Gn((m) => !m),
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
                onClick: ba,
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
                onClick: $,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-cut-dead-air-btn",
                disabled: !!Mn || !hn || !r.some(
                  (m) => (m.kind === "audio" || m.kind === "video") && m.clips.some(
                    (D) => D.enabled && D.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(D.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => hn?.(),
                children: Mn ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !K || !Be,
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
                className: `btn btn-secondary btn-compact ${Pn ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Pn,
                onClick: () => $a((m) => !m),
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
              Jl,
              {
                fallbackPlayhead: o,
                subscribePlayhead: c,
                getPlayhead: p,
                totalFrames: cn,
                fps: ye,
                onScrubPlayhead: z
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
                ].map((m) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Yn === m.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${m.id}`,
                    "aria-pressed": Yn === m.id,
                    title: `${a === "zh-CN" ? m.zh : m.en} (${m.px}px)`,
                    onClick: () => Xa(m.id),
                    children: a === "zh-CN" ? m.zh : m.en
                  },
                  m.id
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
                  disabled: He <= Ua,
                  onClick: () => Gt((m) => Nr(m, "out")),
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
                  min: Ua,
                  max: Wa,
                  step: hs,
                  value: He,
                  onChange: (m) => Gt(Number(m.target.value))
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
                  disabled: He >= Wa,
                  onClick: () => Gt((m) => Nr(m, "in")),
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
                className: `btn btn-secondary btn-compact ${rn ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": rn,
                title: rn ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => wn?.(),
                children: rn ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Pn && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ea.map((m) => {
            const D = Fs(m.label), O = (m.durationFrames / Math.max(1, ye)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (B) => {
                  B.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(m)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: D }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    O,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${m.mediaAssetId}`,
                      onClick: () => vn(m),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              m.mediaAssetId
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
                      disabled: !H,
                      onClick: () => H?.(),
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
                    "aria-valuemax": cn,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: Ea,
                    children: [
                      gn.map((m) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${m.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${m.pct}%` },
                          children: m.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: m.label })
                        },
                        m.frame
                      )),
                      Kt !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Kt / Math.max(1, Ee) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        Yl,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: c,
                          getPlayhead: p,
                          displayTotalFrames: Ee,
                          rulerRef: Lt
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((m) => {
                const D = pn.get(m.id), O = D?.anchor ?? `track:${m.id}`, B = D?.shortLabel ?? m.name, Z = Ge(O), ne = ua(m), Y = kt !== null && kt.kind === "move" && kt.targetTrackId === m.id && kt.sourceTrackId !== m.id, he = v?.[m.id], Ae = _t(
                  m.id,
                  he !== void 0
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${m.locked ? "aio-track-locked" : ""} ${ne ? "aio-track-hidden" : ""} ${Y ? "aio-track-drop-target" : ""} ${Ae.choreoClass}`,
                    "data-testid": `track-row-${m.id}`,
                    "data-track-id": m.id,
                    "data-track-kind": m.kind,
                    "data-track-locked": m.locked ? "true" : "false",
                    "data-track-hidden": ne ? "true" : "false",
                    "data-ovs-target": O,
                    "data-choreo-state": Ae.choreoState,
                    "data-ovs-choreo-entering": he !== void 0 ? "true" : void 0,
                    style: Z || he !== void 0 || Ae.isMaskedPending ? {
                      ...Ae.isMaskedPending ? {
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
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: B }),
                          ne && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-hidden-badge",
                              "data-testid": `track-hidden-badge-${m.id}`,
                              children: a === "zh-CN" ? "已隐藏" : "Hidden"
                            }
                          ),
                          Z && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${O}`,
                              style: { background: Z.colorHex },
                              children: Z.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          m.kind === "subtitle" && Se && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Ue(m),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn aio-eye-btn ${ne ? "aio-hidden-active" : ""}`,
                              "data-testid": `track-hidden-${m.id}`,
                              "data-ovs-target": `track-hidden:${m.id}`,
                              "aria-pressed": ne,
                              "aria-label": a === "zh-CN" ? ne ? "显示轨道" : "隐藏轨道" : ne ? "Enable Track" : "Disable Track",
                              title: a === "zh-CN" ? "隐藏轨道 / 显示轨道 (Shift+V · Option+点击独显)" : "Disable / Enable Track (Shift+V · Alt+Click Isolate)",
                              onClick: (te) => {
                                te.altKey && re ? re(m.id) : ce?.(m.id);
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
                              className: `mute-btn ${m.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${m.id}`,
                              "aria-pressed": m.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => V?.(m.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${m.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${m.id}`,
                              "aria-pressed": m.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => _(m.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${m.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${m.id}`,
                              "aria-pressed": m.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => X(m.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${m.id}`,
                          onDragOver: (te) => te.preventDefault(),
                          onDrop: (te) => Wn(te, m),
                          onMouseLeave: () => {
                            lt?.trackId === m.id && Rn(null);
                          },
                          children: [
                            m.locked && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${m.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            ln.filter((te) => te.isDownbeat).map((te) => {
                              const Ce = Math.min(
                                100,
                                te.frame / Math.max(1, Ee) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${Ce}%` },
                                  "aria-hidden": "true"
                                },
                                `${m.id}-${te.id}`
                              );
                            }),
                            Kt !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Kt / Math.max(1, Ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            lt && lt.trackId === m.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, lt.frame / Math.max(1, Ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              Ql,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: c,
                                getPlayhead: p,
                                displayTotalFrames: Ee
                              }
                            ),
                            m.kind === "subtitle" ? m.clips.flatMap(
                              (te) => te.subtitleCues.map((Ce) => {
                                const It = Ce.range.startTime.value, At = Math.max(1, Ce.range.duration.value), Ut = It / Math.max(1, Ee) * 100, Qt = Math.max(
                                  8,
                                  At / Math.max(1, Ee) * 100
                                ), bt = at !== null && at.cueId === Ce.id, ot = v?.[Ce.id], fe = `clip:${Ce.id}`, le = Ge(fe), Qe = _t(
                                  Ce.id,
                                  ot !== void 0
                                );
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${te.enabled ? "" : "aio-clip-disabled"} ${bt ? "aio-subtitle-editing" : ""} ${Qe.choreoClass}`,
                                    "data-testid": `subtitle-cue-${Ce.id}`,
                                    "data-clip-enabled": te.enabled ? "true" : "false",
                                    "data-ovs-target": fe,
                                    "data-choreo-state": Qe.choreoState,
                                    "data-ovs-choreo-entering": ot !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Ut}%`,
                                      width: `${Qt}%`,
                                      ...Qe.isMaskedPending ? {
                                        opacity: 0,
                                        transform: "translateY(-10px) scale(0.94)"
                                      } : !te.enabled || m.muted ? { opacity: 0.45 } : { opacity: 1 },
                                      ...le ? {
                                        borderColor: le.colorHex,
                                        boxShadow: `0 0 0 1.5px ${le.colorHex}`
                                      } : {},
                                      ...ot !== void 0 ? { "--stagger-index": ot } : {}
                                    },
                                    onClick: () => U(te.id),
                                    onDoubleClick: (ue) => {
                                      if (ue.stopPropagation(), tt(m)) return;
                                      et.current.open();
                                      const Oe = {
                                        trackId: m.id,
                                        clipId: te.id,
                                        cueId: Ce.id,
                                        text: Ce.text,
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
                                                  const $e = Ve ? { ...Ve, text: Oe } : null;
                                                  return mt.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), et.current.handleKeyDown(
                                                  ue.key,
                                                  Tt,
                                                  An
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
                                                  const $e = Ve ? { ...Ve, startFrame: Oe } : null;
                                                  return mt.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), et.current.handleKeyDown(
                                                  ue.key,
                                                  Tt,
                                                  An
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
                                                  const $e = Ve ? { ...Ve, endFrame: Oe } : null;
                                                  return mt.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), et.current.handleKeyDown(
                                                  ue.key,
                                                  Tt,
                                                  An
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
                                        children: Ce.text
                                      }
                                    )
                                  },
                                  Ce.id
                                );
                              })
                            ) : m.clips.map((te) => {
                              const Ce = kt?.clipId === te.id, It = Ce ? kt.currentStartFrame : te.timelineStart.value, At = Ce ? kt.currentDurationFrames : Math.max(1, la(te, ye)), Ut = It / Math.max(1, Ee) * 100, Qt = Math.max(
                                4,
                                At / Math.max(1, Ee) * 100
                              ), bt = te.id === g, ot = `clip:${te.id}`, fe = Ge(ot), le = v?.[te.id], Qe = _t(
                                te.id,
                                le !== void 0
                              );
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": bt,
                                  "data-testid": `timeline-clip-${te.id}`,
                                  "data-clip-start-frame": It,
                                  "data-clip-duration-frames": At,
                                  "data-clip-enabled": te.enabled ? "true" : "false",
                                  "data-ovs-target": ot,
                                  "data-choreo-state": Qe.choreoState,
                                  "data-ovs-choreo-entering": le !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${ql(m.kind)} ${te.enabled ? "" : "aio-clip-disabled"} ${bt ? "clip-selected" : ""} ${Ce ? "clip-dragging" : ""} ${Qe.choreoClass}`,
                                  style: {
                                    left: `${Ut}%`,
                                    width: `${Qt}%`,
                                    ...Qe.isMaskedPending ? {
                                      opacity: 0,
                                      transform: "translateY(-10px) scale(0.94)"
                                    } : !te.enabled || (m.kind === "audio" || m.kind === "subtitle") && m.muted ? { opacity: 0.45 } : { opacity: 1 },
                                    ...fe ? {
                                      borderColor: fe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${fe.colorHex}`
                                    } : {},
                                    ...le !== void 0 ? { "--stagger-index": le } : {}
                                  },
                                  onPointerDown: (ue) => pt(ue, "move", m, te),
                                  onMouseMove: (ue) => {
                                    if (nt !== "blade" || m.locked) return;
                                    const Oe = W(ue, te);
                                    Rn({
                                      trackId: m.id,
                                      clipId: te.id,
                                      frame: Oe
                                    });
                                  },
                                  onClick: (ue) => St(ue, m, te),
                                  onKeyDown: (ue) => {
                                    (ue.key === "Enter" || ue.key === " ") && (ue.preventDefault(), U(te.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${te.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ue) => pt(ue, "trim-in", m, te)
                                      }
                                    ),
                                    te.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${te.id}`,
                                        title: `入场转场 · ${te.transitionIn.presetId} (${te.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          te.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: te.name }),
                                      te.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${te.id}`,
                                          title: `公式与架构动效 · ${te.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      te.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${te.id}`,
                                          title: `3D 动效 · ${te.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!te.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${te.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      fe && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${te.id}`,
                                          style: { background: fe.colorHex },
                                          children: fe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    m.kind === "audio" && ve(te),
                                    te.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${te.id}`,
                                        title: `出场转场 · ${te.transitionOut.presetId} (${te.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          te.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    Ce && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Gl(kt.deltaFrames, ye)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${te.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ue) => pt(ue, "trim-out", m, te)
                                      }
                                    )
                                  ]
                                },
                                te.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  m.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}), ed = [0.5, 1, 1.5];
function td({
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
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: ed.map((f) => {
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
const nd = {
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
function ad(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function sd({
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
  ), G = d.useRef(!0), k = d.useRef(!1), [P, U] = d.useState(!1);
  d.useEffect(() => (G.current = !0, () => {
    G.current = !1;
  }), []);
  const z = nd[n.triggerKind], ee = i ?? sc, M = [...n.options].sort((_, X) => _.recommended && !X.recommended ? -1 : !_.recommended && X.recommended ? 1 : 0), y = s ? Math.round(
    s.steps.reduce((_, X) => {
      const ce = I[X.stepId], re = ce?.enabledByUser ?? X.enabledByUser, se = !!ce?.downgradeToLocal;
      return !re || se || X.routeTier !== "external_paid_hero" ? _ : _ + X.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, R = (_) => {
    _.preventDefault();
    const X = S.trim();
    X && (f(n, X), C(""));
  }, w = a?.candidates[0] ?? null, J = Fs(n.pausedNodeId), $ = new Set(o), V = (r ?? []).filter(
    (_) => !$.has(_.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${z.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": z.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? z.badgeZh : z.badgeEn }),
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
                    (y ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((_) => {
                const X = I[_.stepId], ce = X?.enabledByUser ?? _.enabledByUser, re = !!X?.downgradeToLocal, se = ad(_, re);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ce ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${_.stepId}`,
                    "data-route-tier": re ? "local_zero_cost" : _.routeTier,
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
          td,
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
                      _.origin === "hybrid_merged" ? "融合最优" : _.authorBotIds.map((ce) => Fs(ce)).join(" + "),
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
              V.length > 0 && N && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: V.slice(-2).map((_, X) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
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
              disabled: !!(g || P),
              "aria-busy": !!(g || P),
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
                de && typeof de.then == "function" ? (U(!0), de.finally(() => {
                  k.current = !1, G.current && U(!1);
                }).catch(() => {
                })) : k.current = !1;
              },
              children: re
            },
            _.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: R, children: [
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
function id(e) {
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
const hi = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function zr({
  locale: e,
  snapshot: n,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = d.useState([]), [c, p] = d.useState(""), [g, h] = d.useState(!1), f = n.snapshotId ?? n.itemId ?? n.gateId ?? n.approvalId ?? n.sessionId ?? "native", v = s || g;
  if (n.status === "resolved") {
    const S = id(n.resolvedAtIso), C = n.selectedSummary || "已确认";
    return /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${f}`,
        "data-needme-source": n.source,
        children: [
          /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: hi[n.source] }),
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
      "aria-label": hi[n.source],
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: hi[n.source] }),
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
function rd(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function zi(e) {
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
function Ka(e, n = 0, s) {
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
      const I = zi(C);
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
      const S = rd(e.slice(N + 2, b)), C = Ka(e.slice(f + 1, N), n + 1, s);
      v = S ? /* @__PURE__ */ t.jsx("a", { href: S, target: "_blank", rel: "noopener noreferrer", children: C }, f) : /* @__PURE__ */ t.jsx(d.Fragment, { children: C }, f);
    } else if (e[f] === "*") {
      const N = e[f + 1] === "*", S = f + (N ? 2 : 1), C = c[S] ?? 0;
      if (C <= S || N && e[C + 1] !== "*") continue;
      const I = Ka(e.slice(S, C), n + 1, s);
      b = C + (N ? 1 : 0), v = N ? /* @__PURE__ */ t.jsx("strong", { children: I }, f) : /* @__PURE__ */ t.jsx("em", { children: I }, f);
    } else continue;
    g.push(e.slice(h, f), v), h = b + 1, f = b;
  }
  return g.push(e.slice(h)), g;
}
const To = /^\s*```/, _o = /^\s*(#{1,6})\s+(.+)$/, Ti = /^\s*([-*]|(\d+)\.)\s+(.+)$/, ps = /^\s*>\s?/, Lr = (e) => To.test(e) || _o.test(e) || Ti.test(e) || ps.test(e);
function _i(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function od(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = _i(e), a = _i(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Hr = (e, n) => Ka(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, n);
function Ur(e, n) {
  return e.map((s, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Ka(s, 0, n)
  ] }, a));
}
function $i({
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
    const h = g.match(_o), f = g.match(Ti), v = od(g, r[c]);
    if (To.test(g)) {
      const b = [];
      for (; c < r.length && !/^\s*```\s*$/.test(r[c]); ) b.push(r[c++]);
      c < r.length && c++, o.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: b.join(`
`) }) }, p));
    } else if (h) {
      const b = h[1].length === 1 ? "h1" : h[1].length === 2 ? "h2" : "h3";
      o.push(/* @__PURE__ */ t.jsx(b, { children: Ka(h[2], 0, i) }, p));
    } else if (f) {
      const b = f[2] !== void 0, N = [f[3]];
      for (; ; ) {
        const C = r[c]?.match(Ti);
        if (!C || b !== (C[2] !== void 0)) break;
        N.push(C[3]), c++;
      }
      const S = b ? "ol" : "ul";
      o.push(/* @__PURE__ */ t.jsx(S, { start: b ? Number(f[2]) : void 0, children: N.map((C, I) => /* @__PURE__ */ t.jsx("li", { children: Ka(C, 0, i) }, I)) }, p));
    } else if (ps.test(g)) {
      const b = [g.replace(ps, "")];
      for (; c < r.length && ps.test(r[c]); ) b.push(r[c++].replace(ps, ""));
      o.push(/* @__PURE__ */ t.jsx("blockquote", { children: Ur(b, i) }, p));
    } else if (v) {
      c++;
      const b = [];
      for (; c < r.length && r[c].trim() && !Lr(r[c]); )
        b.push(_i(r[c++]));
      o.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((N, S) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[S] }, children: Hr(N, i) }, S)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: b.map((N, S) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((C, I) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[I] }, children: Hr(N[I] ?? "", i) }, I)) }, S)) })
      ] }) }, p));
    } else {
      const b = [g];
      for (; c < r.length && r[c].trim() && !Lr(r[c]); ) b.push(r[c++]);
      o.push(/* @__PURE__ */ t.jsx("p", { children: Ur(b, i) }, p));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${a ? ` ${a}` : ""}`, children: o });
}
function cd({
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
        const P = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        P && P.startsWith("data:image/png;base64,") && v(P);
      } catch (P) {
        C(
          P instanceof Error ? P.message : "接触表预览加载失败。"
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
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: ic.map((k) => {
          const P = rc[k], U = o.dimensions[k];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${U.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: P.labelZh }),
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
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((k, P) => /* @__PURE__ */ t.jsx("li", { children: k }, P)) }),
        (o.telemetry.plasticAiLookDetected || o.telemetry.collageStyleMismatchDetected || o.continuityWarningsZh && o.continuityWarningsZh.length > 0) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-veto-badges", children: [
          o.telemetry.plasticAiLookDetected && /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "PLASTIC_AI_LOOK_VETO" }),
          o.telemetry.collageStyleMismatchDetected && /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "COLLAGE_STYLE_MISMATCH_VETO" }),
          o.continuityWarningsZh?.map((k, P) => /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-continuity-warn", children: k }, P))
        ] }),
        o.surgicalCritiques.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-critique-list", children: o.surgicalCritiques.map((k, P) => /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-critique-row", children: [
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
        ] }, `${k.clipId}_${P}`)) }),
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
          yc,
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
function ld({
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
function dd({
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
            const K = i === A.botId, G = a.get(A.botId), k = s.get(A.botId) ?? 0, P = G?.state === "working" ? "dot-working" : G?.state === "waiting" ? "dot-warn" : G?.state === "offline" || A.paused ? "dot-muted" : "dot-ok";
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
                  /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${P}`, "aria-hidden": "true" }),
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
const ud = /(https?:\/\/)[^/@\s]+@/gi, md = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, fi = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, hd = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function qa(e) {
  if (!e) return;
  let n = e.replace(ud, "$1[redacted]@").replace(md, "[redacted]");
  fi.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = fi.exec(n)) !== null; ) {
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
    a.push({ start: r, end: o }), fi.lastIndex = o;
  }
  if (a.length > 0) {
    const r = [];
    let o = 0;
    for (const c of a)
      c.start > o && r.push(n.slice(o, c.start)), r.push("[redacted]"), o = c.end;
    o < n.length && r.push(n.slice(o)), n = r.join("");
  }
  return n.replace(hd, "[path]").replace(/\0/g, "").trim() || void 0;
}
function Ha(e) {
  return e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`;
}
function Wr(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function $o(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
const fd = d.memo(function({
  startedAtMs: n
}) {
  const [s, a] = d.useState(Date.now);
  d.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [n]);
  const i = $o(n, Math.max(s, n));
  return i !== void 0 ? /* @__PURE__ */ t.jsx("span", { className: "ovs-live-elapsed", "data-testid": "live-elapsed-suffix", children: ` · ${i}s` }) : null;
});
function pd(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? null : e < 1e3 ? `${Math.round(e)}ms` : `${(e / 1e3).toFixed(1)}s`;
}
function bd({ messageId: e, steps: n, live: s }) {
  const a = d.useRef(null);
  return d.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ t.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((i) => {
    const r = pd(i.durationMs), o = qa(i.argsPreview), c = qa(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), p = (o && o !== "[path]" ? o : c) || o, g = qa(i.outputPreview);
    return /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ t.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ t.jsx($i, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ t.jsxs("span", { children: [
          qa(i.label) ?? i.label,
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
function Za(e) {
  const n = e.trim().replace(/\/+/g, "/");
  return n.startsWith("/private/tmp/") || n.startsWith("/private/var/") ? n.slice(8) : n;
}
function pi(e) {
  return e.trim().replace(/^(?:\.\/)+/, "").replace(/\/+/g, "/");
}
function gd(e) {
  if (!e) return null;
  const n = Za(e), s = n.lastIndexOf("/");
  return s > 0 ? n.slice(0, s) : null;
}
function Zr(e) {
  const n = e.trim();
  return !!(!n || /[\u0000-\u001f\u007f]/.test(e) || n.includes("\\") || /^(?:file|javascript|vbscript|data):/i.test(n) || n.split("/").includes(".."));
}
function Vr(e, n, s) {
  const a = n.find(
    (o) => o.sourceUriOrPath === e || o.playbackUrl === e
  );
  if (a) return a;
  const i = Za(e), r = n.find(
    (o) => Za(o.sourceUriOrPath) === i
  );
  if (r) return r;
  if (!e.startsWith("/") && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)) {
    const o = pi(e);
    if (!o || o.split("/").includes("..")) return;
    if (s) {
      const c = Za(`${s}/${o}`);
      return n.find(
        (p) => Za(p.sourceUriOrPath) === c || pi(p.sourceUriOrPath) === o
      );
    }
    return n.find(
      (c) => pi(c.sourceUriOrPath) === o || c.sourceUriOrPath.startsWith("/") && Za(c.sourceUriOrPath).endsWith(`/${o}`)
    );
  }
}
function vd(e, n, s) {
  const a = e.trim();
  if (Zr(a)) return;
  let i = a;
  if (a.includes("%")) {
    try {
      i = decodeURIComponent(a);
    } catch {
      i = a;
    }
    if (Zr(i)) return;
  }
  const r = Vr(a, n, s);
  if (r) return r;
  const o = i.trim();
  if (o !== a)
    return Vr(o, n, s);
}
function fs(e, n, s) {
  return `${e ?? ""}\0${n}\0${s.mediaId}\0${s.sourceUriOrPath}`;
}
function qr(e, n) {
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
function xd(e) {
  return e === "video" ? "🎞️" : e === "audio" ? "🎵" : e === "image" ? "🖼️" : "📄";
}
function yd(e, n) {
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
function kd({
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
        const h = c.authorized && c.playbackUrl ? zi(c.playbackUrl) : void 0;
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
function Nd(e, n) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, o]) => o > 1 ? `${r} ×${o}` : r).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const Cd = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], bi = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Sd = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Id(e) {
  return Ta[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function wd(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const su = d.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: p,
  permissionMode: g = "ask_before_generating",
  budgetGuard: h = uc,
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
  orcaGroupTitle: P,
  orcaConnected: U = !1,
  discoveredBots: z,
  defaultResponderBotId: ee = "director-bot",
  roomMessages: M = [],
  harnessManifest: y,
  continueInOrcaNote: R = null,
  orcaDispatchFeedback: w,
  projectName: J = "未命名工程",
  environments: $ = [],
  activeEnvironmentId: V = "local",
  onSelectEnvironment: _,
  installedEngines: X = [],
  loadingEngines: ce = !1,
  engineModels: re = [],
  loadingModels: se = !1,
  selectedAgentId: de = null,
  selectedModelId: pe = null,
  selectedEffort: H = null,
  onSelectEngine: me,
  onSelectModel: Se,
  onSelectEffort: Be,
  memberSessions: xe = [],
  memberSessionsByBot: Le,
  inspectedSessionBotId: Vt = null,
  activeSessionId: yt = null,
  loadingSessions: In = !1,
  onOpenSessionsPopover: rn,
  onSelectSessionMember: wn,
  onLoadMemberSessions: ha,
  onReadMemberSessionHistory: qn,
  onSelectSession: Mt,
  onCreateNewSession: _a,
  onRenameSession: fa,
  mentionOnlyMode: Kn = !1,
  onToggleMentionOnlyMode: mn,
  onSteerNowMessage: hn,
  onResolveRuntimeApproval: Mn,
  onRecoverFailedMessage: Rt,
  onOpenRoleSoulEditor: jn,
  queuedFollowUps: on = [],
  nativeFollowUp: Tn = !1,
  canRetryOrcaReply: nt,
  onRetryOrcaReply: qt,
  canUndoChatActions: _n,
  onUndoChatActions: Gn,
  onAdoptChatActions: He,
  onConfirmChatMedia: Xn,
  onConfirmAllChatMedia: Bn,
  teamLiveStatus: Jn = [],
  initialTeamMenuOpen: Yn = !1,
  initialMoreMenuOpen: Xa = !1,
  initialMembersPopoverOpen: $n = !1,
  onSetDefaultResponderBotId: Pn,
  onOpenManageBotsDrawer: $a,
  onOpenImportOrcaGroupWizard: lt,
  onOpenCreateTeamTemplateWizard: Rn,
  onRetryOrcaDispatch: Kt,
  onPickAttachments: Ze,
  onDropAttachments: kt,
  onSendRoomMessage: Ke,
  onInterruptTurn: at,
  onQueueFollowUp: Pe,
  onRunFourBotDemo: zt,
  onSendInstruction: Qn,
  onAcceptPatch: Ja,
  onRetryPatch: ze,
  onRejectPatch: Lt,
  onToggleComparePatch: Ht,
  onPromoteTakeProposal: zn,
  onChangePermissionMode: fn,
  onUpdateBudgetCap: pa,
  onSelectNeedsMeOption: dt,
  onFreeformNeedsMeReply: ut,
  onToggleSplitCompareCandidate: st,
  onToggleAutoApprovePolicy: mt,
  onRollbackConflictAudit: et,
  shotRoutingPreview: Je = null,
  onOpenModelSettings: Ln,
  virtualGroupRelayStatus: Et = null,
  onStopTeamCollaboration: Nt,
  defaultAestheticScopeTag: ye,
  onLoadContactSheetPreview: cn,
  onSubmitTasteCorrection: Ee,
  onDirectExportFromAesthetic: Ra,
  onLocalizedClipRedo: ht,
  hostAdapter: jt,
  onProviderNeedsMeCard: pn,
  onApproveUniversalProviderBudget: ln,
  onRejectUniversalProviderBudget: bn,
  onUpsertNeedsMeCard: ea,
  onDismissNeedsMeCard: gn,
  disableProviderNeedsMeSubscription: En = !1,
  pendingNeedsMeDecisionIds: ta,
  onResumeApprovedProviderTurn: Gt,
  nativeNeedMeSnapshots: Hn = [],
  nativeNeedMeErrors: ft,
  onResolveNativeNeedMe: Xt,
  onAuthorizeIntermediateMedia: it,
  onAddIntermediateMediaToTimeline: tt,
  projectFilePath: Ct = null,
  unavailableIntermediateMediaKeys: ba,
  onResolveIntermediateMedia: rt,
  onRefreshBrokenMedia: Un
}) {
  const Ea = d.useRef(0);
  d.useEffect(() => {
    Ea.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = Ea.current);
  });
  const [pt, W] = d.useState(""), [St, vn] = d.useState(Yn), [Wn, Tt] = d.useState(Xa), [An, Ue] = d.useState(
    $n
  ), [Jt, Yt] = d.useState(K), [Ye, _t] = d.useState(!1), [$t, xn] = d.useState(!1), [Ie, Ge] = d.useState(!1), [ve, be] = d.useState(!1), [m, D] = d.useState(null), [O, B] = d.useState({}), [Z, ne] = d.useState(null), Y = d.useRef(0), he = d.useRef(Ct);
  he.current = Ct;
  const Ae = d.useRef(Ct), [te, Ce] = d.useState(() => /* @__PURE__ */ new Set()), It = d.useRef(/* @__PURE__ */ new Set()), At = d.useRef(/* @__PURE__ */ new Map());
  d.useEffect(() => {
    Ae.current !== Ct && (Ae.current = Ct, Y.current += 1, ne(null), B({}), Ce((l) => l.size === 0 ? l : /* @__PURE__ */ new Set()), It.current.clear(), At.current.clear());
  }, [Ct]);
  const Ut = d.useMemo(() => gd(Ct), [Ct]), [Qt, bt] = d.useState({}), [ot, fe] = d.useState([]), [le, Qe] = d.useState(null), [ue, Oe] = d.useState(!1), [Ve, $e] = d.useState(!1), [gt, Xe] = d.useState(!1), [yn, Dn] = d.useState(null), [en, Dt] = d.useState(), [Ft, Ot] = d.useState(-1), [kn, tn] = d.useState([]), Bt = d.useRef(), [ga, na] = d.useState({}), [va, Ya] = d.useState({}), [vt, Fn] = d.useState(null);
  d.useEffect(() => {
    if (!vt) return;
    const l = (x) => {
      x.key === "Escape" && Fn(null);
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [vt]);
  const [ys, Aa] = d.useState([]), [Ps, dn] = d.useState(null), [Qa, zs] = d.useState({}), Pt = d.useRef(/* @__PURE__ */ new Set()), [Da, aa] = d.useState(() => /* @__PURE__ */ new Set()), es = d.useRef(ea);
  es.current = ea;
  const ts = En ? void 0 : jt?.onProviderNeedsMeCard ?? pn;
  d.useEffect(() => {
    if (!ts) return;
    const l = ts((x) => {
      if (es.current) {
        es.current(x);
        return;
      }
      Aa((F) => {
        const Q = F.findIndex((T) => T.decisionId === x.decisionId);
        return Q >= 0 ? F.map((T, L) => L === Q ? x : T) : [...F, x];
      });
    });
    return () => {
      l?.();
    };
  }, [ts]);
  const Nn = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of S)
      l.set(x.decisionId, x);
    for (const x of ys)
      l.has(x.decisionId) || l.set(x.decisionId, x);
    return Array.from(l.values());
  }, [S, ys]), Ls = async (l, x, F) => {
    if (Pt.current.has(l.decisionId))
      return;
    if (dn(null), dt) {
      Pt.current.add(l.decisionId), aa(new Set(Pt.current));
      try {
        await dt(l, x, F);
      } finally {
        Pt.current.delete(l.decisionId), aa(new Set(Pt.current));
      }
      return;
    }
    if (!l.providerBudgetRequest) return;
    const Q = l.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const T = jt?.rejectUniversalProviderBudget ?? bn;
      Pt.current.add(l.decisionId), aa(new Set(Pt.current));
      try {
        T && await Promise.resolve(T({ decisionId: l.decisionId })).catch(
          () => {
          }
        );
      } finally {
        Pt.current.delete(l.decisionId), aa(new Set(Pt.current)), Aa(
          (L) => L.filter((De) => De.decisionId !== l.decisionId)
        ), gn?.(l.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const T = jt?.approveUniversalProviderBudget ?? ln;
      if (!T) {
        dn(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const L = x.payload?.maxBudgetCeilingUsd, De = typeof L == "number" && Number.isFinite(L) && L > 0 ? L : Q.recommendedCeilingUsd;
      Pt.current.add(l.decisionId), aa(new Set(Pt.current));
      try {
        const we = await T({
          projectId: Q.projectId,
          providerId: Q.providerId,
          modelId: Q.modelId,
          inputSha256: Q.inputSha256,
          maxBudgetCeilingUsd: De,
          decisionId: l.decisionId
        });
        if (!we.ok) {
          dn(we.messageZh);
          return;
        }
        Aa((Te) => Te.filter((_e) => _e.decisionId !== l.decisionId)), gn?.(l.decisionId), Gt?.({
          card: l,
          approvalToken: we.approvalToken,
          maxBudgetCeilingUsd: we.maxBudgetCeilingUsd
        }), Ke?.({
          content: `已批准 ${Q.modelId} 单次预算上限 $${we.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${we.approvalToken} 继续执行。`
        });
      } catch (we) {
        dn(
          we instanceof Error ? we.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        Pt.current.delete(l.decisionId), aa(new Set(Pt.current));
      }
    }
  }, ks = d.useRef(null), xa = d.useRef(null), Hs = d.useRef(null), sa = d.useRef(null), nn = d.useRef(!0), [Us, ya] = d.useState(!0), ia = d.useRef(0), Fa = d.useRef(!1), u = d.useRef(null), j = d.useRef(null), q = d.useRef(null), ae = oc(f), oe = d.useCallback(() => {
    const l = sa.current;
    if (!l) return;
    Fa.current = !0, l.scrollTop = l.scrollHeight, ia.current = l.scrollTop, u.current !== null && (typeof cancelAnimationFrame == "function" && typeof u.current == "number" ? cancelAnimationFrame(u.current) : clearTimeout(u.current), u.current = null);
    const x = () => {
      Fa.current = !1, u.current = null;
    };
    typeof requestAnimationFrame == "function" ? u.current = requestAnimationFrame(x) : u.current = setTimeout(x, 0);
  }, []);
  d.useEffect(() => {
    const l = sa.current;
    if (!l || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      nn.current && oe();
    });
    return x.observe(l), () => x.disconnect();
  }, [oe]), d.useEffect(() => () => {
    u.current !== null && (typeof cancelAnimationFrame == "function" && typeof u.current == "number" ? cancelAnimationFrame(u.current) : clearTimeout(u.current));
  }, []);
  const Re = z?.filter((l) => l.origin === "orca_real_bot") ?? [], Ne = k === "orca_linked_group" ? Re.filter(ur) : [], ke = Ne.length > 0 ? Ne : cc(ee), We = en?.query ?? "", un = Ne.filter(({ displayName: l }) => l.toLowerCase().includes(We)), Cn = /* @__PURE__ */ new Set([...kn, ...[...M].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), Ns = [
    ...lc.some((l) => l.includes(We)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Cn).flatMap((l) => un.filter(({ botId: x }) => x === l))
  ], Cs = un.filter(({ botId: l }) => !Cn.has(l)), Oa = [...Ns, ...Cs], ns = !!(en && Oa.length);
  d.useEffect(() => {
    if (Bt.current === void 0 || !j.current) return;
    const l = Bt.current;
    Bt.current = void 0, j.current.focus(), j.current.setSelectionRange(l, l);
  }, [pt]);
  const as = Ne.filter((l) => !l.paused).length, Na = Ne.length > 0 ? "orca_linked_group" : "local_builtin_studio", Ui = Na === "local_builtin_studio" && Re.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Re.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: lt, children: "导入已有团队" })
  ] }), ra = ke.find((l) => l.botId === ee) ?? ke[0] ?? null, ss = y ?? dc({
    roomMode: Na,
    orcaConnected: U,
    linkedBotCount: as
  }), Ba = [...M].reverse().find(
    (l) => !l.readOnlySideChat && l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), Ca = () => {
    vn(!1), Tt(!1), Ue(!1);
  }, wt = () => {
    Dt(void 0), $e(!1), Xe(!1), Yt(!1), _t(!1), xn(!1), Ge(!1), be(!1);
  }, Wi = St || Wn || An || ns || Ve || gt || Jt || Ye || $t || Ie || ve;
  d.useEffect(() => {
    if (!Wi) return;
    const l = (F) => {
      F.key === "Escape" && (Ca(), wt());
    }, x = (F) => {
      const Q = F.target;
      if (Q instanceof Node) {
        if (!ks.current?.contains(Q)) {
          Ca(), wt();
          return;
        }
        xa.current?.contains(Q) || Ca(), Hs.current?.contains(Q) || wt();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", x);
    };
  }, [Wi]);
  const Oo = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Ws = (l, x) => {
    const F = l.slice(0, x), Q = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(F), T = Q?.[1]?.toLowerCase();
    if (T === void 0 || T.includes(" ") && !Ne.some(({ displayName: we }) => we.toLowerCase().startsWith(T))) {
      Dt(void 0);
      return;
    }
    const L = x - (Q?.[1]?.length ?? 0) - 1, De = l[L - 1];
    if (De && /[._%+@-]/.test(De)) {
      Dt(void 0);
      return;
    }
    en?.start === L && en.end === x && en.query === T || (Dt({ start: L, end: x, query: T }), Ot(-1), Xe(!1), Yt(!1));
  }, Bo = (l, x) => {
    W(l), l.startsWith("/") ? ($e(!0), Dt(void 0), Xe(!1), Yt(!1)) : ($e(!1), Ws(l, x));
  }, Zs = async (l) => {
    Qe(null);
    try {
      const x = await l();
      fe((F) => [...new Map(
        [...F, ...x].map((Q) => [Q.filePath, Q])
      ).values()].slice(0, 16));
    } catch (x) {
      Qe(x instanceof Error ? x.message : String(x));
    }
  }, Zi = (l) => Zs(
    async () => l.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: hc(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Po = (l) => {
    l.preventDefault(), Oe(!1);
    const x = Array.from(l.dataTransfer.files);
    x.length && (kt ? Zs(() => kt(x)) : Zi(x));
  }, Ss = (l = "idle") => {
    const x = pt.trim();
    if (!(!x && ot.length === 0)) {
      if (nn.current = !0, ya(!0), l === "steer_now" && hn) {
        hn({
          content: x,
          ...ot.length > 0 ? { attachments: ot } : {},
          ...yn ? { selectedSkillId: yn } : {}
        }), W(""), fe([]), Dn(null), wt(), j.current && (j.current.style.height = "auto");
        return;
      }
      if (l === "queue" && !Tn && Pe) {
        Pe(x), W(""), Dn(null), j.current && (j.current.style.height = "auto");
        return;
      }
      Ke ? Ke({
        content: x,
        ...ot.length > 0 ? { attachments: ot } : {},
        ...yn ? { selectedSkillId: yn } : {}
      }) : Qn(x), W(""), fe([]), Dn(null), wt(), j.current && (j.current.style.height = "auto");
    }
  }, zo = (l) => {
    l.preventDefault(), Ss(Ba ? "queue" : "idle");
  }, Lo = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (ns) {
        if (l.key === "Escape") {
          l.preventDefault(), Dt(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const x = Oa.length, F = Ft < 0 ? l.key === "ArrowDown" ? 0 : x - 1 : (Ft + (l.key === "ArrowDown" ? 1 : -1) + x) % x;
          Ot(F), document.getElementById(`mention-option-${Oa[F]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const x = Oa[Math.max(Ft, 0)];
          x && Vi(x);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), Ss(Ba ? "queue" : "idle"));
    }
  }, Vi = (l) => {
    if (!en) return;
    const x = `@${l.displayName} `, F = pt.slice(en.end).replace(/^ +/, "");
    Bt.current = en.start + x.length, W(pt.slice(0, en.start) + x + F), l.botId !== "everyone" && tn((Q) => [l.botId, ...Q.filter((T) => T !== l.botId)]), Dt(void 0);
  }, Ho = (l) => {
    na((x) => ({
      ...x,
      [l]: !x[l]
    }));
  }, oa = ra ? ra.displayName : "分镜导演", Vs = X.find((l) => l.agentId === de) ?? X.find((l) => l.isDefault) ?? X[0] ?? null, Sa = re.find((l) => l.modelId === pe) ?? re.find((l) => l.isDefault) ?? re[0] ?? null, Uo = $.find((l) => l.id === V) ?? $[0] ?? { label: "本机" }, Is = xe.find((l) => l.sessionId === yt) ?? null, ws = U && X.length > 0, qi = ws ? [
    Vs?.displayName ?? Vs?.agentId,
    Sa?.label ?? Sa?.modelId,
    Sa && Sa.effortsKnown !== !1 && Sa.efforts.length > 0 ? H ?? Sa.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Ms = new Map(Jn.map((l) => [l.botId, l])), Wo = Jn.filter(({ state: l }) => l === "working").length, Zo = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of M)
      x.senderType === "bot" && l.set(x.senderId, (l.get(x.senderId) ?? 0) + 1);
    return l;
  }, [M]), js = d.useMemo(
    () => new Map(ke.map((l) => [l.botId, l.displayName])),
    [ke]
  ), Ki = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of xe)
      x.title && l.set(x.sessionId, x.title);
    if (Le)
      for (const x of Object.values(Le))
        for (const F of x)
          F.title && l.set(F.sessionId, F.title);
    return l;
  }, [xe, Le]), Ts = m ? O[m] ?? null : null, Vo = m ? Le?.[m] ?? (Vt === m ? xe : []) : [], Gi = () => {
    Y.current += 1, D(null), ne(null);
  }, Xi = (l) => {
    Y.current += 1, D(l), wn?.(l), ha?.(l);
    const x = O[l] ?? null;
    x ? (Z?.botId !== l || Z?.sessionId !== x) && Ks(l, x) : ne(null);
  }, is = (l, x, F = he.current) => {
    const Q = fs(F, l, x);
    Ce((T) => {
      if (T.has(Q)) return T;
      const L = new Set(T);
      return L.add(Q), L;
    });
  }, Ji = (l, x, F = he.current) => {
    const Q = fs(F, l, x);
    Ce((T) => {
      if (!T.has(Q)) return T;
      const L = new Set(T);
      return L.delete(Q), L;
    });
  }, Yi = (l, x) => !!(ba?.has(`${l}\0${x.sourceUriOrPath}`) || te.has(fs(Ct, l, x))), qs = (l, x, F = he.current) => {
    Ji(l, x, F);
    const Q = /* @__PURE__ */ new Map([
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
    ne((T) => T && {
      ...T,
      messages: T.messages.map(
        (L) => L.messageId === l ? qr([L], Q)[0] : L
      )
    });
  }, Ks = async (l, x) => {
    const F = ++Y.current, Q = he.current;
    if (B((L) => ({ ...L, [l]: x })), !x) {
      ne(null);
      return;
    }
    if (!qn) {
      ne(null);
      return;
    }
    const T = Le?.[l]?.find((L) => L.sessionId === x)?.title ?? Ki.get(x);
    ne({
      botId: l,
      sessionId: x,
      sessionTitle: T,
      loading: !0,
      messages: []
    });
    try {
      const L = await qn({
        memberId: l,
        sessionId: x,
        limit: 60
      });
      if (Y.current !== F || he.current !== Q)
        return;
      if (!L.ok) {
        ne({
          botId: l,
          sessionId: x,
          sessionTitle: T,
          loading: !1,
          error: L.error ?? "读取会话记录失败。",
          messages: []
        });
        return;
      }
      const De = js.get(l), we = L.messages.map(
        (Te) => Te.senderType === "bot" && Te.senderId === l && De ? { ...Te, senderName: De } : Te
      );
      if (ne({
        botId: l,
        sessionId: x,
        sessionTitle: L.sessionTitle ?? T,
        loading: !1,
        messages: we
      }), rt) {
        const Te = /* @__PURE__ */ new Map();
        for (const _e of we) {
          const ct = [
            ..._e.turnTrace?.intermediateMedia ?? [],
            ..._e.turnTrace?.activitySteps?.flatMap((qe) => qe.mediaItems ?? []) ?? []
          ];
          for (const qe of ct)
            qe.sourceUriOrPath.startsWith(("https:"+"//")) || qe.sourceUriOrPath.startsWith(("http:"+"//")) || qe.authorized && qe.playbackUrl?.startsWith(("https:"+"//")) || Te.has(qe.sourceUriOrPath) || Te.set(qe.sourceUriOrPath, qe);
        }
        if (Te.size > 0) {
          const _e = [...Te.entries()], ct = await Promise.all(
            _e.map(async ([xt, an]) => {
              try {
                const Vn = await rt({
                  mediaPathOrUri: xt,
                  displayName: an.displayName,
                  caption: an.caption,
                  kind: an.kind,
                  projectFilePath: Q ?? void 0
                });
                return [xt, Vn];
              } catch {
                return [
                  xt,
                  {
                    ok: !1,
                    authorized: !1,
                    sourceUriOrPath: xt,
                    displayName: an.displayName,
                    kind: an.kind
                  }
                ];
              }
            })
          );
          if (Y.current !== F || he.current !== Q)
            return;
          const qe = new Map(ct);
          Ce((xt) => {
            const an = new Set(xt);
            let Vn = !1;
            for (const ds of we) {
              const Js = [
                ...ds.turnTrace?.intermediateMedia ?? [],
                ...ds.turnTrace?.activitySteps?.flatMap((Ia) => Ia.mediaItems ?? []) ?? []
              ];
              for (const Ia of Js) {
                const za = qe.get(Ia.sourceUriOrPath);
                if (!za) continue;
                const La = fs(Q, ds.messageId, Ia);
                za.ok ? an.delete(La) && (Vn = !0) : an.has(La) || (an.add(La), Vn = !0);
              }
            }
            return Vn ? an : xt;
          }), ne((xt) => !xt || xt.botId !== l || xt.sessionId !== x || Y.current !== F || he.current !== Q ? xt : {
            ...xt,
            messages: qr(xt.messages, qe)
          });
        }
      }
    } catch (L) {
      if (Y.current !== F || he.current !== Q)
        return;
      ne({
        botId: l,
        sessionId: x,
        sessionTitle: T,
        loading: !1,
        error: L instanceof Error ? L.message : "读取会话记录失败。",
        messages: []
      });
    }
  }, Qi = async (l, x) => {
    if (!it) return;
    const F = Y.current, Q = he.current, T = await it(l, x);
    if (!(Y.current !== F || he.current !== Q)) {
      if (T && typeof T == "object" && "ok" in T) {
        T.ok && T.authorized && T.playbackUrl ? qs(
          l,
          {
            ...x,
            authorized: !0,
            playbackUrl: T.playbackUrl,
            mimeType: T.mimeType ?? x.mimeType,
            sizeBytes: T.sizeBytes ?? x.sizeBytes
          },
          Q
        ) : T.ok || is(l, x, Q);
        return;
      }
      if (Pa && rt) {
        const L = await rt({
          mediaPathOrUri: x.sourceUriOrPath,
          displayName: x.displayName,
          caption: x.caption,
          kind: x.kind,
          projectFilePath: Q ?? void 0
        }).catch(() => null);
        if (Y.current !== F || he.current !== Q)
          return;
        L?.ok && L.authorized && L.playbackUrl ? qs(
          l,
          {
            ...x,
            authorized: !0,
            playbackUrl: L.playbackUrl,
            mimeType: L.mimeType ?? x.mimeType,
            sizeBytes: L.sizeBytes ?? x.sizeBytes
          },
          Q
        ) : L && !L.ok && is(l, x, Q);
      }
    }
  }, qo = async (l, x, F) => {
    const Q = Y.current, T = he.current, L = fs(T, l, x), De = `${L}\0${F}`, we = At.current.get(L) ?? 0;
    if (It.current.has(De) || we >= 1) {
      is(l, x, T);
      return;
    }
    It.current.add(De), At.current.set(L, we + 1);
    const Te = Un ?? (rt ? async (_e, ct) => await rt({
      mediaPathOrUri: ct.sourceUriOrPath,
      displayName: ct.displayName,
      caption: ct.caption,
      kind: ct.kind,
      projectFilePath: T ?? void 0
    }) : void 0);
    if (!Te) {
      is(l, x, T);
      return;
    }
    try {
      const _e = await Te(l, x);
      if (Y.current !== Q || he.current !== T)
        return;
      if (_e && _e.ok && _e.authorized && _e.playbackUrl && _e.playbackUrl !== F) {
        Ji(l, x, T), Pa && qs(
          l,
          {
            ...x,
            authorized: !0,
            playbackUrl: _e.playbackUrl,
            mimeType: _e.mimeType ?? x.mimeType,
            sizeBytes: _e.sizeBytes ?? x.sizeBytes
          },
          T
        );
        return;
      }
    } catch {
      if (Y.current !== Q || he.current !== T)
        return;
    }
    is(l, x, T);
  }, Ko = (l) => {
    const x = `@${l.displayName} `;
    W((F) => F.trimStart().startsWith(`@${l.displayName}`) ? F : `${x}${F}`), tn((F) => [l.botId, ...F.filter((Q) => Q !== l.botId)]), j.current?.focus();
  }, Pa = !!(m && Ts && Z && Z.botId === m && Z.sessionId === Ts), Zn = d.useMemo(() => m ? Pa && Z ? Z.messages : M.filter(
    (l) => l.senderType === "bot" && l.senderId === m
  ) : M, [m, M, Pa, Z]), er = (l) => {
    const x = l.content;
    let F = x.length;
    for (let Q = 0; Q < x.length; Q += Math.max(1, x.length >> 5))
      F = Math.imul(F ^ x.charCodeAt(Q), 16777619);
    return `${l.messageId}:${x.length}:${F}:${x.slice(-24)}:${l.turnTrace?.activitySteps?.length ?? 0}:${l.turnTrace?.state ?? ""}:${l.turnTrace?.intermediateMedia?.length ?? 0}`;
  }, Gs = Zn[Zn.length - 1], Go = Zn.filter((l) => l !== Gs && l.turnTrace?.state === "working").map(er).join("|"), Xo = Gs ? `${Zn.length}:${er(Gs)}:${Go}` : "empty", tr = `${m ?? "all"}:${Ts ?? ""}`;
  d.useEffect(() => {
    !nn.current && sa.current && (ia.current = sa.current.scrollTop);
  }, [tr]), d.useEffect(() => {
    nn.current && oe();
  }, [Xo, tr, oe]);
  const rs = ss.mcpServers[0], Xs = G?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), os = Na === "orca_linked_group" ? `${as} 位真实 Bot 已连接 · ${Wo} 位工作中 · 默认负责人：${oa}` : `本地协作模式 · 默认负责人：${oa}（连接 Orca 后可切换真实团队）`, Jo = new Set(A), cs = [...E].reverse().find((l) => !Jo.has(l.auditId)), Yo = i.length > 0 || r.length > 0, nr = m !== null || M.length > 0 || Nn.length > 0 || !!(Je && Je.length > 0) || !!(cs && et), _s = h.projectCostCapUsd <= 0 || h.runCostCapUsd <= 0, ls = _s ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${ae.toFixed(2)}/$${wd(
    h.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: ks,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Na,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: xa,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${as > 0 && U ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": as > 0 && U ? "green" : "muted",
                    title: P ? `${P} · ${os}` : os,
                    "aria-label": P ? `${P} · ${os}` : os
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": P ? !0 : void 0, title: P ?? Xs, children: P ? `Orca Group · ${P}` : Xs }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": An,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${oa}）`,
                    onClick: () => {
                      const l = !An;
                      Ca(), Ue(l);
                    },
                    children: [
                      Na === "local_builtin_studio" ? "内置预览 · " : "",
                      ke.length,
                      " 人"
                    ]
                  }
                ),
                Nn.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      Nn.length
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
                      Ca(), vn(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Wn ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Wn,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !Wn;
                      Ca(), Tt(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              An && /* @__PURE__ */ t.jsxs(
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
                        oa,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: Na === "orca_linked_group" ? `${as} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    ke.map((l) => {
                      const x = l.botId === ra?.botId, F = U && l.origin === "orca_real_bot" && ur(l) && !l.paused, Q = Ms.get(l.botId), T = Q?.state === "waiting" ? "dot-warn" : Q?.state === "offline" ? "dot-muted" : F ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": F ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${T}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", title: l.displayName, children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { className: "ovs-member-popover-status-chip", children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : Q ? bi[Q.state] : F ? "在线" : "待命"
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
                                  Pn?.(l.botId), Ue(!1);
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
                          vn(!1), lt?.();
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
                          vn(!1), Rn?.();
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
                          vn(!1), $a?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    jn && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          vn(!1), jn(ra?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    rs && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${rs.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: rs.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Wn && /* @__PURE__ */ t.jsxs(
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
                          Tt(!1), wt(), Yt((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          ls,
                          "）"
                        ]
                      }
                    ),
                    Ln && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Tt(!1), Ln();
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
        Jn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: ke.map(({ botId: l, displayName: x }) => {
          const F = Ms.get(l), Q = F ? `${x} · ${bi[F.state]}` : "", T = m === l;
          return F && /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `ovs-team-live-item ${T ? "ovs-team-live-item-active" : ""}`,
              "data-testid": `team-live-pill-${l}`,
              "data-state": F.state,
              "data-active-chat-id": F.activeChatId,
              "aria-pressed": T,
              title: `${Q}${F.activeSummary ? ` — ${F.activeSummary}` : ""}`,
              onClick: () => {
                T ? Gi() : Xi(l);
              },
              children: [
                /* @__PURE__ */ t.jsxs("span", { className: "ovs-team-live-head", title: Q, children: [
                  /* @__PURE__ */ t.jsx("strong", { className: "ovs-team-live-label", children: x }),
                  " ",
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-team-live-status", children: `· ${bi[F.state]}` })
                ] }),
                F.activeSummary && /* @__PURE__ */ t.jsx("small", { className: "ovs-team-live-summary", children: F.activeSummary })
              ]
            },
            l
          );
        }) }),
        ke.length > 0 && (Na === "orca_linked_group" || M.length > 0 || Jn.length > 0) && /* @__PURE__ */ t.jsx(
          dd,
          {
            visibleMembers: ke,
            totalMessageCount: M.length,
            botMessageCountById: Zo,
            liveByBot: Ms,
            selectedBotId: m,
            sessionsForSelectedBot: Vo,
            loadingSessions: In,
            activeInspectSessionId: Ts,
            activeInspectSessionTitle: Z?.sessionTitle,
            onSelectAll: Gi,
            onSelectBot: Xi,
            onOpenBotSessions: (l) => {
              wn?.(l), ha?.(l);
            },
            onSelectInspectSession: (l, x) => {
              Ks(l, x);
            },
            onQuickMentionBot: Ko
          }
        ),
        Ui,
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
            ref: sa,
            onScroll: ({ currentTarget: l }) => {
              const x = l.scrollHeight - l.scrollTop - l.clientHeight, F = ia.current;
              if (Fa.current && (Fa.current = !1, !(x > 4 && l.scrollTop < F - 2))) {
                ia.current = l.scrollTop;
                return;
              }
              x > 4 && (l.scrollTop < F - 2 || x > 24) ? nn.current && (nn.current = !1, ya(!1)) : (x <= 2 || l.scrollTop > F + 2 && x <= 24) && (nn.current || (nn.current = !0, ya(!0))), (Math.abs(l.scrollTop - F) > 2 || x <= 2) && (ia.current = l.scrollTop);
            },
            onClick: Ca,
            children: [
              P && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${P}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${P}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              R && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: R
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
              p && !Nn.some(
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
              !nr && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Ui,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: Cd.map((l) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      nn.current = !0, ya(!0), Ke ? Ke({ content: l }) : Qn(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              Pa && Z?.loading && /* @__PURE__ */ t.jsx("div", { className: "aio-hub-banner aio-hub-banner-info", "data-testid": "inspected-session-loading", children: "正在读取该会话历史记录…" }),
              Pa && Z?.error && /* @__PURE__ */ t.jsx("div", { className: "aio-guardrail-alert", role: "alert", "data-testid": "inspected-session-error", children: Z.error }),
              m && !Z?.loading && !Z?.error && Zn.length === 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-single-bot-empty-hint", "data-testid": "single-bot-empty-hint", children: [
                "暂无「",
                js.get(m) ?? m,
                "」在当前筛选范围的对话记录；可切换上方「当前会话」查看其历史/协作会话，或点击「发消息给 ",
                js.get(m) ?? m,
                "」。"
              ] }),
              (() => {
                const l = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Map();
                for (const T of Zn)
                  T.senderType === "bot" && x.set(T.senderId, T.messageId);
                const F = /* @__PURE__ */ new Map();
                for (const T of Zn) {
                  const L = T.turnTrace, De = L?.activitySteps?.length ? L.activitySteps : L ? Wr(L) : [], we = /* @__PURE__ */ new Map();
                  for (const Te of De)
                    if (Te.kind === "need_me" && Te.needMeSnapshot) {
                      const _e = Ha(Te.needMeSnapshot);
                      we.set(_e, Te.needMeSnapshot), l.add(_e);
                    }
                  for (const Te of L?.needMeSnapshots ?? []) {
                    const _e = Ha(Te);
                    we.set(_e, Te), l.add(_e);
                  }
                  if (T.senderType === "bot" && x.get(T.senderId) === T.messageId) {
                    for (const Te of Hn)
                      if (Te.botId && Te.botId === T.senderId) {
                        const _e = Ha(Te);
                        !l.has(_e) && !we.has(_e) && (we.set(_e, Te), l.add(_e));
                      }
                  }
                  we.size > 0 && F.set(T.messageId, [...we.values()]);
                }
                const Q = [];
                for (const T of Hn) {
                  const L = Ha(T);
                  l.has(L) || (l.add(L), Q.push(T));
                }
                return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                  Zn.map((T) => {
                    const L = T.turnTrace, De = L?.actionExecution, we = w?.[T.messageId], Te = !!ga[T.messageId], _e = !!va[T.messageId], ct = L?.state === "working", qe = L?.activitySteps?.length ? L.activitySteps : L ? Wr(L) : [], xt = [...qe].reverse().find((ie) => ie.kind === "tool" && ie.state === "running"), an = [...qe].reverse().find((ie) => ie.kind === "assistant_note"), Vn = ct && L.agentStatusDetail === "waiting_approval", ds = ct ? void 0 : $o(L?.startedAtMs, L?.completedAtMs), Js = Vn ? "等待确认中" : xt ? `正在执行：${xt.label}` : "思考中", Ia = T.orcaChatId ?? L?.orcaChatId, za = T.readOnlySideChat && T.senderType === "bot" ? L?.orcaChatTitle ?? (Ia ? Ki.get(Ia) : void 0) ?? Ms.get(T.senderId)?.activeSummary ?? "侧聊协同" : void 0, La = !ct || T.content !== an?.label && T.content !== an?.detail && !(L.orcaChatId && qe.length && T.content.startsWith("已发送给「")), $s = qe.filter(
                      (ie) => ie.kind === "assistant_note" && (ct || !La || ie.label.trim() !== T.content.trim())
                    ), Qo = !ct && L?.state !== "interrupted" && $s.length > 0 && ($s.length > 1 || $s.some(
                      (ie) => ie.state === "info" || !!ie.timestampIso || !!ie.mediaItems?.length || /[#*\n`![|]/.test(ie.label)
                    )), us = qe.filter((ie) => ie.kind === "thinking"), ar = yd(L, qe), sr = (ie, Fe) => {
                      const Me = vd(ie, ar, Ut);
                      if (!Me) return;
                      const Wt = Fe || Me.displayName, rr = xd(Me.kind);
                      if (Yi(T.messageId, Me))
                        return /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-unavailable",
                            "data-testid": "chat-md-resolved-media-chip",
                            "data-media-status": "unavailable",
                            title: Me.sourceUriOrPath,
                            children: [
                              rr,
                              " ",
                              Wt,
                              " · 资源已移动或清理"
                            ]
                          }
                        );
                      const or = Me.authorized && Me.playbackUrl ? zi(Me.playbackUrl) : void 0;
                      return or ? /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-authorized",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "authorized",
                          title: Fe || Me.caption || Me.displayName,
                          onClick: () => Fn({
                            src: or,
                            alt: Fe || Me.caption || Me.displayName,
                            media: Me
                          }),
                          children: [
                            rr,
                            " ",
                            Wt
                          ]
                        }
                      ) : /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-pending",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "pending",
                          title: Me.sourceUriOrPath,
                          onClick: () => void Qi(T.messageId, Me),
                          children: [
                            "🔒 ",
                            Wt,
                            " · 待授权预览"
                          ]
                        }
                      );
                    }, ir = F.get(T.messageId) ?? [];
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${T.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${T.messageId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ t.jsx("strong", { children: T.senderName }),
                            za && /* @__PURE__ */ t.jsxs(
                              "span",
                              {
                                className: "ovs-peer-session-badge",
                                "data-testid": `peer-session-badge-${T.messageId}`,
                                title: za,
                                children: [
                                  "协作会话 · ",
                                  za
                                ]
                              }
                            ),
                            L && /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${L.state}`,
                                "data-testid": `turn-state-pill-${T.messageId}`,
                                children: Sd[L.state]
                              }
                            )
                          ] }),
                          ct && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${T.messageId}`, title: L.thinkingSummary, children: [
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Js,
                              qe.length > 0 && ` · ${qe.length} 步`,
                              L?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(fd, { startedAtMs: L.startedAtMs })
                            ] }),
                            at && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${T.messageId}`,
                                onClick: () => at(T.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          qe.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !ct && /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${T.messageId}`,
                                "aria-expanded": Te,
                                onClick: () => Ho(T.messageId),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: Te ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsx("span", { children: Nd(qe, ds) })
                                ]
                              }
                            ),
                            (ct || Te) && /* @__PURE__ */ t.jsx(bd, { messageId: T.messageId, steps: qe, live: ct })
                          ] }),
                          Qo && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${T.messageId}`,
                              children: $s.map((ie, Fe) => /* @__PURE__ */ t.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${T.messageId}-${Fe}`,
                                  children: /* @__PURE__ */ t.jsx(
                                    $i,
                                    {
                                      text: ie.label,
                                      onImageClick: (Me, Wt) => Fn({ src: Me, alt: Wt }),
                                      resolveLocalImage: sr
                                    }
                                  )
                                },
                                ie.stepId
                              ))
                            }
                          ),
                          ir.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${T.messageId}`,
                              children: ir.map((ie) => {
                                const Fe = Ha(ie);
                                return /* @__PURE__ */ t.jsx(
                                  zr,
                                  {
                                    locale: n,
                                    snapshot: ie,
                                    errorMessage: ft?.[Fe] ?? null,
                                    onResolve: Xt
                                  },
                                  Fe
                                );
                              })
                            }
                          ),
                          La && (T.senderType === "bot" && (L?.state === "done" || !L) ? kc(T.content).map((ie, Fe) => {
                            if (ie.kind === "treatment") {
                              const Me = (Wt) => {
                                Ke ? Ke({ content: Wt }) : Qn(Wt);
                              };
                              return /* @__PURE__ */ t.jsx(
                                ld,
                                {
                                  data: ie.data,
                                  onStartShoot: (Wt) => Me(`按视觉方案「${Wt.title}」立即按此开拍执行`),
                                  onSwitchLook: (Wt) => Me(`保留「${Wt.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${T.messageId}_t_${Fe}`
                              );
                            }
                            return ie.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                              cd,
                              {
                                data: ie.data,
                                defaultScopeTag: ye,
                                onLoadContactSheetPreview: cn,
                                onSubmitTasteCorrection: Ee,
                                onDirectExport: Ra,
                                onLocalizedClipRedo: ht
                              },
                              `${T.messageId}_r_${Fe}`
                            ) : /* @__PURE__ */ t.jsx(
                              $i,
                              {
                                text: ie.text,
                                onImageClick: (Me, Wt) => Fn({ src: Me, alt: Wt }),
                                resolveLocalImage: sr
                              },
                              `${T.messageId}_m_${Fe}`
                            );
                          }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: T.content })),
                          /* @__PURE__ */ t.jsx(
                            kd,
                            {
                              messageId: T.messageId,
                              items: ar,
                              isUnavailable: Yi,
                              onOpenLightbox: (ie, Fe, Me) => Fn({ src: ie, alt: Fe, media: Me }),
                              onAuthorizeMedia: it ? Qi : void 0,
                              onAddToTimeline: tt,
                              onMediaError: (ie, Fe, Me) => void qo(ie, Fe, Me)
                            }
                          ),
                          De && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ t.jsx("span", { children: De.summaryZh }),
                            De.status === "applied" && _n?.(De.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Gn?.(T.messageId), children: "撤销" }),
                            De.pendingActions?.some((ie) => ie.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => He?.(T.messageId), children: "采纳到时间轴" }),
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
                                    checked: !!Qa[T.messageId],
                                    onChange: (ie) => {
                                      const Fe = ie.currentTarget.checked;
                                      zs((Me) => ({ ...Me, [T.messageId]: Fe }));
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
                                  disabled: !Bn,
                                  onClick: () => Bn?.(T.messageId, !!Qa[T.messageId]),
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
                                  Fe.preventDefault(), Xn?.(T.messageId, ie.requestId, new FormData(Fe.currentTarget).has("directory"));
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
                            De.pendingActions?.map((ie, Fe) => ie.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              ie.prompt
                            ] }, Fe))
                          ] }),
                          T.senderType === "system" && T.content === mc && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: lt,
                              children: "导入已有团队"
                            }
                          ),
                          (T.orcaChatId ?? L?.orcaChatId) && (Vn || L?.state === "blocked" && nt?.(T.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            Vn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${T.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: Qt[T.messageId] ?? "",
                                    onChange: (ie) => {
                                      const Fe = ie.target.value;
                                      bt((Me) => ({ ...Me, [T.messageId]: Fe }));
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
                                      const ie = T.orcaChatId ?? L?.orcaChatId ?? "", Fe = (Qt[T.messageId] ?? "").trim() || "同意继续";
                                      Mn && ie ? Mn({
                                        kind: "chat_waiting_reply",
                                        environmentId: L?.orcaChatEnvironment ?? V,
                                        sessionId: ie,
                                        replyText: Fe
                                      }) : Ke && Ke({ content: Fe }), bt((Me) => ({ ...Me, [T.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            L?.state === "blocked" && nt?.(T.messageId) && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => qt?.(T.messageId),
                                children: "重试获取回复"
                              }
                            )
                          ] }),
                          we && /* @__PURE__ */ t.jsxs("div", { role: "error" in we ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                            "error" in we ? `未能投递至执行引擎：${we.error}` : `已投递 · 回执：${we.messageId}`,
                            "error" in we && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                              /* @__PURE__ */ t.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "recovery-retry-btn",
                                  onClick: () => {
                                    Rt ? Rt(T, { kind: "retry", labelZh: "一键重试投递" }) : Kt?.(T);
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
                                    Rt ? Rt(T, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Kt?.(T);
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
                                    Rt ? Rt(T, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (wt(), Ge(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          T.attachments && T.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: T.attachments.map((ie) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            ie.displayName
                          ] }, ie.attachmentId)) }),
                          (L?.thinkingSummary || us.length > 0) && !ct && /* @__PURE__ */ t.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${T.messageId}`,
                                "aria-expanded": _e,
                                onClick: () => Ya((ie) => ({
                                  ...ie,
                                  [T.messageId]: !ie[T.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: _e ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${T.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        us.length > 0 ? `（${us.length} 段）` : ""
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
                                "data-testid": `turn-thinking-drawer-${T.messageId}`,
                                children: us.length > 0 ? us.map((ie) => /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: qa(ie.label) ?? ie.label }, ie.stepId)) : /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: qa(L?.thinkingSummary) ?? L?.thinkingSummary })
                              }
                            )
                          ] }),
                          L?.artifactLinks && L.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${T.messageId}`,
                              children: L.artifactLinks.map((ie) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                                ie.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                ie.labelZh
                              ] }, ie.artifactId))
                            }
                          ),
                          L && !L.orcaChatId && (L.state === "working" || L.state === "thinking" || L.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${T.messageId}`,
                              onClick: () => at?.(T.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      T.messageId
                    );
                  }),
                  Q.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: Q.map((T) => {
                    const L = Ha(T);
                    return /* @__PURE__ */ t.jsx(
                      zr,
                      {
                        locale: n,
                        snapshot: T,
                        errorMessage: ft?.[L] ?? null,
                        onResolve: Xt
                      },
                      L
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
                      const F = l.chosenChannel === "local_motion_graphic_ae";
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
                                className: F ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: F ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((Q) => Fs(Q)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              Nn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: Nn.map((l) => {
                const x = l.conflictId ? C.find(
                  (Q) => Q.conflictId === l.conflictId
                ) ?? null : null, F = (l.planId && N?.planId === l.planId, N);
                return /* @__PURE__ */ t.jsx(
                  sd,
                  {
                    locale: n,
                    card: l,
                    activePlan: F,
                    conflictSession: x,
                    autoApprovePolicy: I,
                    conflictAuditLog: E,
                    rolledBackAuditIds: A,
                    activeCompareCandidateId: c,
                    errorMessage: l.providerBudgetRequest ? Ps ?? p : null,
                    actionPending: !!(ta?.has(l.decisionId) || Da.has(l.decisionId)),
                    onSelectOption: (Q, T, L) => Ls(Q, T, L),
                    onFreeformReply: (Q, T) => ut?.(Q, T),
                    onToggleSplitComparePatch: st,
                    onToggleAutoApprovePolicy: mt,
                    onRollbackConflictAudit: et
                  },
                  l.decisionId
                );
              }) }),
              cs && et && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      cs.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      cs.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => et(cs.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              nr && Yo && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((l) => {
                    const x = Id(l.authorBotId), F = o === l.patchId;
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
                                onClick: () => Ja(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => Ht(l.patchId),
                                children: F ? "退出对比" : "分屏对比"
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
                        borderLeftColor: Ta["director-bot"].colorHex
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
                              children: Ta["director-bot"].displayNameZh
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
                            onClick: () => zn(l.clipId, l.takeId),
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
            ref: Hs,
            className: `ovs-composer-dock${ue ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: zo,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Oe(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Oe(!1);
            },
            onDrop: Po,
            children: [
              !Us && Zn.length > 0 && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "ovs-chat-jump-to-latest",
                  "data-testid": "chat-jump-to-latest-btn",
                  onClick: () => {
                    nn.current = !0, ya(!0), oe();
                  },
                  children: n === "zh-CN" ? "↓ 回到最新" : "↓ Latest"
                }
              ),
              /* @__PURE__ */ t.jsx(
                Nc,
                {
                  open: Jt,
                  locale: n,
                  permissionMode: g,
                  budgetGuard: h,
                  projectSpentUsd: ae,
                  costLedger: f,
                  vaultRecords: v,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: fn,
                  onUpdateBudgetCap: pa,
                  onOpenModelSettings: Ln
                }
              ),
              /* @__PURE__ */ t.jsx(
                Cc,
                {
                  open: Ye,
                  locale: n,
                  onPickAttachment: () => {
                    wt(), Ze ? Zs(Ze) : q.current?.click();
                  },
                  onTriggerMention: () => {
                    const l = j.current;
                    if (wt(), !l) return;
                    l.focus();
                    const { selectionStart: x, selectionEnd: F } = l, Q = pt.slice(0, x), T = Q + (Q && !/[\s\p{P}]$/u.test(Q) ? " @" : "@"), L = T + pt.slice(F);
                    Bt.current = T.length, W(L), Ws(L, T.length);
                  },
                  onTriggerSlash: () => {
                    wt(), $e(!0);
                  },
                  onTriggerSkills: () => {
                    wt(), Xe(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Sc,
                {
                  open: $t,
                  locale: n,
                  members: ke,
                  defaultResponderBotId: ra?.botId ?? null,
                  mentionOnly: Kn,
                  onSelectResponder: (l) => {
                    mn?.(!1), Pn?.(l), xn(!1);
                  },
                  onSelectMentionOnly: () => {
                    mn?.(!0), xn(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Ic,
                {
                  open: Ie,
                  locale: n,
                  orcaConnected: U,
                  loadingEngines: ce,
                  loadingModels: se,
                  engines: X,
                  models: re,
                  selectedAgentId: Vs?.agentId ?? null,
                  selectedModelId: Sa?.modelId ?? null,
                  selectedEffort: H,
                  hasActiveSession: !!(yt || M.some((l) => l.orcaChatId || l.turnTrace?.orcaChatId)),
                  onSelectEngine: (l) => me?.(l),
                  onSelectModel: (l, x) => {
                    Se?.(l, x), Ge(!1);
                  },
                  onSelectEffort: (l) => {
                    Be?.(l), Ge(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                wc,
                {
                  open: ve,
                  locale: n,
                  memberName: js.get(Vt ?? ra?.botId ?? "") ?? oa,
                  members: ke,
                  selectedMemberId: Vt ?? ra?.botId ?? null,
                  onSelectMember: (l) => {
                    wn?.(l), ha?.(l);
                  },
                  environments: $,
                  activeEnvironmentId: V,
                  sessions: Vt && Le ? Le[Vt] ?? [] : xe,
                  activeSessionId: yt,
                  loading: In,
                  onClose: () => be(!1),
                  onSelectEnvironment: _,
                  onSelectSession: (l) => {
                    Mt?.(l), be(!1);
                  },
                  onInspectSession: qn ? (l) => {
                    const x = Vt ?? ra?.botId ?? null;
                    be(!1), x && (D(x), Ks(x, l));
                  } : void 0,
                  onCreateNewSession: () => {
                    _a?.(), be(!1);
                  },
                  onRenameSession: (l, x) => fa?.(l, x)
                }
              ),
              !Ze && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: q,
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
              ns && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Ns], ["BOTS", Cs]].map(([l, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: l }),
                    x.map((F, Q) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${F.botId}`,
                        "data-testid": `mention-option-${F.botId}`,
                        "aria-selected": Oa[Math.max(Ft, 0)]?.botId === F.botId,
                        onMouseDown: (T) => T.preventDefault(),
                        onClick: () => Vi(F),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${Q % 3}`, children: F.botId === "everyone" ? "👥" : F.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: F.displayName }),
                          F.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      F.botId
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
                  children: ss.slashCommands.map((l) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        W(`${l.command} `), $e(!1);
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
                const l = ss.installedSkills.filter(
                  (F) => F.category !== "director" && !mr(F.skillId)
                ), x = ss.installedSkills.filter(
                  (F) => F.category === "director" || mr(F.skillId)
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
                            l.map((F) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${F.skillId}`,
                                onClick: () => {
                                  W(F.triggerPromptZh), Dn(null), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: F.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: F.descriptionZh })
                                ]
                              },
                              F.skillId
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
                            x.map((F) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${F.skillId}`,
                                onClick: () => {
                                  W(F.triggerPromptZh), Dn(F.skillId), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: F.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: F.descriptionZh })
                                ]
                              },
                              F.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                yn && (() => {
                  const l = ss.installedSkills.find(
                    (x) => x.skillId === yn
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
                              l?.labelZh ?? yn
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Dn(null),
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
                                (x) => x.filter(
                                  (F) => F.attachmentId !== l.attachmentId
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
                    ref: j,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${oa}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: pt,
                    "aria-autocomplete": "list",
                    "aria-controls": ns ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ns && Ft >= 0 ? `mention-option-${Oa[Ft]?.botId}` : void 0,
                    onChange: (l) => {
                      Bo(l.target.value, l.target.selectionStart), Oo(l.target);
                    },
                    onSelect: (l) => {
                      const x = l.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Ws(x.value, x.selectionStart) : Dt(void 0);
                    },
                    onKeyDown: Lo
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
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${$t ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": $t,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const l = !$t;
                              wt(), xn(l);
                            },
                            children: n === "zh-CN" ? `回复：${Kn ? "仅 @" : oa} ▾` : `Replies: ${Kn ? "Mentions" : oa} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${_s ? "ovs-composer-budget-local" : ""} ${Jt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": _s ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${ls}` : `Guardrail & budget: ${ls}`,
                            "aria-expanded": Jt,
                            title: _s ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${h.runCostCapUsd.toFixed(2)} · 工程 ${ls}）`,
                            onClick: () => {
                              const l = !Jt;
                              wt(), Yt(l);
                            },
                            children: [
                              "🛡 ",
                              ls
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ie ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !ws,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ie,
                            title: qi,
                            onClick: () => {
                              if (!ws) return;
                              const l = !Ie;
                              wt(), Ge(l);
                            },
                            children: [
                              qi,
                              ws ? " ▾" : ""
                            ]
                          }
                        ),
                        Ba ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Ba.turnTrace?.workerLinks?.length || !Ba.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => at?.(Ba.messageId),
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
                              onClick: () => Ss("queue"),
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
                              onClick: () => Ss("steer_now"),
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
                          wt(), l && rn?.(), be(l);
                        },
                        children: [
                          "🖥 ",
                          Uo.label,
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
                          wt(), l && rn?.(), be(l);
                        },
                        children: [
                          "👥 ",
                          P || J || Xs,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Is ? Is.title : os,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${rs?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Is ? Is.title : rs?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
            onClick: () => Fn(null),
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
                            tt(vt.media), Fn(null);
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
                          onClick: () => Fn(null),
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
}), Ro = [400, 1200, 2500], As = Ro.length;
function Md(e) {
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
function jd(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const Li = 0.25, Hi = 4, gi = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Kr = [0.5, 1, 1.5, 2, 3], Td = 960, _d = 540, Eo = 480, Ao = 270, Gr = Eo, Xr = Ao, Do = 4;
function $d(e) {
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
function Rd(e, n) {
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
            if (!$d(a)) return !1;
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
function Ed(e, n, s = Do) {
  const a = [], i = n + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !da(r)))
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
function Ad(e, n, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, o = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!r || !o) return !1;
  const c = Math.min(s / r, a / o), p = r * c, g = o * c, h = (s - p) / 2, f = (a - g) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, h, f, p, g), !0;
}
function Dd({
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
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: xs(e && n ? i : s) });
}
function Jr(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(Li, Math.min(Hi, e));
  return Math.round(n * 100) / 100;
}
function Yr(e, n) {
  if (n === "in")
    return gi.find((a) => a > e + 1e-4) ?? Hi;
  for (let s = gi.length - 1; s >= 0; s -= 1) {
    const a = gi[s];
    if (a < e - 1e-4)
      return a;
  }
  return Li;
}
function Fd(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Od(e, n) {
  const s = Ds(e.rate), a = Ds(n);
  return s.num === a.num && s.den === a.den ? e.value : uo(e, n, "nearest").value;
}
function Qr(e, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Od(n, a));
  return lo(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function Bd(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function eo(e, n) {
  const s = Math.max(0, ge(n)), a = e.tracks.filter(
    (c) => c.kind === "video" && da(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !i || c.solo), o = [];
  for (const c of r) {
    const p = c.clips.find((g) => {
      if (!g.enabled || Bd(g)) return !1;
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
function Pd(e, n, s) {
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
function Fo(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function to(e, n) {
  const s = Math.max(0, ge(n)), a = e.filter(
    (c) => c.kind === "audio" && da(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !c.muted && (!i || c.solo)), o = [];
  for (const c of r) {
    const p = typeof c.volumeDb == "number" ? c.volumeDb : typeof c.metadata?.volumeDb == "number" ? c.metadata.volumeDb : void 0, g = Fo(p), h = Math.max(0, Math.min(1, g));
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
function Ga(e) {
  const n = e.tracks.filter(
    (a) => a.kind === "video" && da(a)
  );
  return n.some((a) => a.solo) ? n.filter((a) => a.solo) : n;
}
function no(e, n, s) {
  const a = Math.max(0, ge(s));
  let i = null;
  for (const b of Ga(e)) {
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
      const C = Math.max(0.02, Math.min(0.98, S / N)), I = hr(b.presetId);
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
      const C = Math.max(0.02, Math.min(0.98, (a - S) / N)), I = hr(b.presetId);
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
function ao(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = Oc.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Bc(a.data), r = Pc.safeParse({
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
function so(e, n, s, a) {
  const i = Math.max(0, ge(s));
  let r = null, o = null;
  for (const g of Ga(e)) {
    for (const h of g.clips) {
      if (!h.enabled) continue;
      const f = ge(h.timelineStart), v = Math.max(0.04, ge(h.sourceRange.duration)), b = f + v;
      if (i >= f - 1e-4 && i <= b + 1e-4) {
        const N = ao(h);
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
  const c = ao(n);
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
function io(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = bc.safeParse(s.templateId);
  if (!a.success) return null;
  const i = zc(a.data), r = gc.safeParse({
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
function ro(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ga(e))
    for (const c of o.clips) {
      if (!c.enabled || !c.mathExplainer) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = fr(c.mathExplainer.templateId);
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
  const r = fr(n.mathExplainer.templateId);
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
function oo(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ga(e))
    for (const c of o.clips) {
      if (!c.enabled || !c.motion3D) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = gr(c.motion3D.presetId);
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
  const r = gr(n.motion3D.presetId);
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
function co(e, n, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of Ga(e))
    for (const c of o.clips) {
      if (!c.enabled) continue;
      const p = ge(c.timelineStart), g = Math.max(0.04, ge(c.sourceRange.duration));
      if (i >= p - 1e-4 && i <= p + g + 1e-4) {
        const h = io(c);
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
  const r = io(n);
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
const iu = d.memo(function({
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
  comparePatch: P,
  isExpanded: U = !1,
  onToggleExpand: z,
  onImportMedia: ee,
  onOpenProject: M,
  onGenerateFirstShot: y,
  onTogglePlay: R,
  onUndo: w,
  onRedo: J,
  onToggleCursorsHidden: $,
  onToggleSplitCompare: V,
  onChangeSplitPosition: _,
  onOpenEditingRoom: X,
  viralityReport: ce = null,
  viralityOverlayOpen: re,
  onToggleViralityOverlay: se
}) {
  const de = Ga(a), pe = new Set(de.map((u) => u.id)), H = i?.enabled && !a.tracks.some(
    (u) => (!da(u) || u.kind === "video" && !pe.has(u.id)) && u.clips.some((j) => j.id === i.id)
  ) ? i : null, [me, Se] = d.useState("16:9"), [Be, xe] = d.useState(!1), [Le, Vt] = d.useState("fit"), [yt, In] = d.useState(1), [rn, wn] = d.useState({
    x: 0,
    y: 0
  }), [ha, qn] = d.useState(!1), [Mt, _a] = d.useState({ width: 0, height: 0 }), fa = d.useRef(null), Kn = d.useRef(null), mn = d.useRef(null), hn = d.useRef(null), Mn = d.useRef(null), Rt = d.useRef(null), jn = d.useRef(null), on = d.useRef(null), Tn = d.useRef(null), nt = d.useRef(null), qt = d.useRef(null), [_n, Gn] = d.useState(!1), [He, Xn] = d.useState(!1), [Bn, Jn] = d.useState({ status: "idle" }), [Yn, Xa] = d.useState(0), [$n, Pn] = d.useState(0), [$a, lt] = d.useState({}), [Rn, Kt] = d.useState({}), [Ze, kt] = d.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Ke = d.useRef(null), at = d.useRef(0), Pe = d.useMemo(() => {
    const u = Object.entries($a);
    if (u.length === 0) return c;
    const j = { ...c ?? {} };
    for (const [q, ae] of u) {
      const oe = c?.[q];
      oe && oe !== ae.baseUrl || (ae.url ? j[q] = ae.url : delete j[q]);
    }
    return j;
  }, [c, $a]), zt = d.useRef({
    key: "",
    time: N
  }), Qn = d.useCallback((u) => () => {
  }, []), Ja = d.useCallback(() => {
    const u = C ? C() : N;
    if (!I) {
      const We = `paused:${u.value}:${u.rate}`;
      return zt.current.key !== We && (zt.current = { key: We, time: u }), zt.current.time;
    }
    const j = Math.max(0, ge(u)), q = eo(a, u).map((We) => `${We.track.id}:${We.clip.id}`).join(","), ae = to(a.tracks, u).map((We) => `${We.track.id}:${We.clip.id}`).join(","), oe = Qr(a.tracks, u, a.settings.fps).map((We) => We.id).join(","), Re = no(a, H, u), Ne = !!(so(a, H, u, !0) || oo(a, H, u, !0) || ro(a, H, u, !0) || co(a, H, u, !0)), ke = Re || Ne ? `dyn:${u.value}:${u.rate}` : `play:${q}|${ae}|${oe}|${Math.floor(j)}`;
    return zt.current.key !== ke && (zt.current = { key: ke, time: u }), zt.current.time;
  }, [C, N, I, a, H]), ze = d.useSyncExternalStore(
    S ?? Qn,
    Ja,
    () => N
  ), Lt = d.useRef(ze);
  Lt.current = C ? C() : N;
  const Ht = d.useRef(null), [zn, fn] = d.useState(!1), [pa, dt] = d.useState(null), ut = d.useRef(!1), st = d.useRef(null), mt = d.useRef(void 0), et = `${a.id}\0${v ?? ""}\0${a.activeTimelineId ?? ""}`, Je = d.useRef(et), [Ln, Et] = d.useState(0), Nt = d.useRef(I);
  Nt.current = I;
  const ye = d.useRef(() => {
  }), cn = d.useRef(() => {
  }), Ee = d.useRef(!0), Ra = d.useRef(!0);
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
    const u = fa.current;
    if (!u) return;
    (() => {
      const ae = u.getBoundingClientRect();
      if (ae.width > 0 && ae.height > 0) {
        const oe = Math.floor(ae.width), Re = Math.floor(ae.height);
        _a(
          (Ne) => Ne.width === oe && Ne.height === Re ? Ne : { width: oe, height: Re }
        );
      }
    })();
    let q = null;
    return typeof ResizeObserver < "u" && (q = new ResizeObserver((ae) => {
      const oe = ae[0];
      if (!oe) return;
      const Re = Math.floor(oe.contentRect.width), Ne = Math.floor(oe.contentRect.height);
      Re > 0 && Ne > 0 && _a(
        (ke) => ke.width === Re && ke.height === Ne ? ke : { width: Re, height: Ne }
      );
    }), q.observe(u)), () => {
      q?.disconnect();
    };
  }, []);
  const jt = d.useMemo(() => {
    if (Mt.width <= 0 || Mt.height <= 0) return null;
    const u = Fd(me), j = Math.max(1, Mt.width - 4), q = Math.max(1, Mt.height - 4), ae = Math.max(1, Math.floor(Math.min(j, q * u))), oe = Math.max(1, Math.floor(ae / u));
    return { width: ae, height: oe };
  }, [Mt.width, Mt.height, me]), pn = Le === "fit" ? 1 : yt, ln = Le === "custom" && yt > 1, bn = d.useMemo(() => {
    if (!ln) return { maxX: 0, maxY: 0 };
    const u = jt?.width ?? Gr, j = jt?.height ?? Xr, q = Mt.width > 0 ? Mt.width : u, ae = Mt.height > 0 ? Mt.height : j;
    return {
      maxX: Math.max(0, Math.round((u * yt - q) / 2)),
      maxY: Math.max(0, Math.round((j * yt - ae) / 2))
    };
  }, [ln, jt, Mt.width, Mt.height, yt]), ea = d.useCallback(
    (u, j) => ({
      x: Math.max(-bn.maxX, Math.min(bn.maxX, Math.round(u))),
      y: Math.max(-bn.maxY, Math.min(bn.maxY, Math.round(j)))
    }),
    [bn.maxX, bn.maxY]
  ), gn = d.useMemo(
    () => ln ? ea(rn.x, rn.y) : { x: 0, y: 0 },
    [ln, ea, rn.x, rn.y]
  ), En = d.useCallback(() => {
    Vt("fit"), In(1), wn({ x: 0, y: 0 });
  }, []), ta = d.useCallback((u) => {
    const j = Jr(u);
    Vt("custom"), In(j), j <= 1 && wn({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const u = fa.current;
    if (!u) return;
    const j = (q) => {
      if (!(q.ctrlKey || q.metaKey)) return;
      q.preventDefault();
      const ae = q.deltaY < 0 ? 1.2 : 1 / 1.2;
      Vt("custom"), In((oe) => {
        const Re = Jr(oe * ae);
        return Re <= 1 && wn({ x: 0, y: 0 }), Re;
      });
    };
    return u.addEventListener("wheel", j, { passive: !1 }), () => {
      u.removeEventListener("wheel", j);
    };
  }, []), d.useEffect(() => () => {
    Tn.current?.(), Tn.current = null;
  }, []);
  const Gt = d.useMemo(() => Os(b), [b]), Hn = d.useMemo(
    () => Qr(
      a.tracks,
      ze,
      a.settings.fps
    ),
    [a.tracks, ze, a.settings.fps]
  ), ft = d.useMemo(
    () => no(a, H, ze),
    [a, H, ze]
  ), Xt = Math.max(2, Hn.reduce((u, j) => u + j.text.split(/\r?\n/).length, 0)), it = ge(ze), tt = (u) => u ? a.tracks.filter(da).flatMap((j) => j.clips).find((j) => j.id === u && j.enabled) : void 0, Ct = d.useMemo(
    () => eo(a, ze),
    [a, ze]
  ), ba = Ct[0]?.clip, rt = d.useMemo(
    () => r && !I ? [] : Ct.slice(1),
    [r, I, Ct]
  ), Un = d.useMemo(
    () => r && !I ? [] : to(a.tracks, ze),
    [r, I, a.tracks, ze]
  ), Ea = d.useMemo(
    () => He ? Un.map((u) => ({ ...u, elementVolume: 0 })) : Un,
    [Un, He]
  ), pt = $l(
    Ea,
    I,
    Pe,
    p,
    v,
    h,
    et
  ), W = r && !I ? H : ba, St = d.useMemo(
    () => W ? a.tracks.find((u) => u.clips.some((j) => j.id === W.id)) : void 0,
    [a.tracks, W]
  ), vn = d.useMemo(
    () => a.tracks.some((u) => u.kind === "audio" && da(u) && u.solo),
    [a.tracks]
  ), Wn = St ? typeof St.volumeDb == "number" ? St.volumeDb : typeof St.metadata?.volumeDb == "number" ? St.metadata.volumeDb : void 0 : void 0, Tt = Math.max(0, Math.min(1, Fo(Wn))), An = He || !St || St.muted || !da(St) || vn && !St.solo || Tt <= 0, Ue = !!W, Jt = !!(W && !fc(W) && rt.length === 0), Yt = ft?.blendOptions, Ye = W && (W.id === Yt?.fromSeed || W.id === Yt?.toSeed) ? Yt : void 0, _t = Ye ? tt(W?.id === Ye.fromSeed ? Ye.toSeed : Ye.fromSeed) : void 0, $t = d.useMemo(
    () => a.nodeGraphs.find((u) => u.id === W?.nodeGraphId) ?? o,
    [a.nodeGraphs, W?.nodeGraphId, o]
  ), xn = W?.metadata?.storyboard === !0, Ie = !!(!G && !Ye && Rd($t, Gt) && (!W || !xn && W.mediaRef.kind !== "missing")), Ge = !G;
  Ee.current = Ie, Ra.current = Ge;
  const ve = Ie ? Td : Eo, be = Ie ? _d : Ao, m = W?.mediaRef.uri, D = m ? Pe?.[m] : void 0, O = d.useRef(Ze);
  O.current = Ze;
  const B = d.useCallback(() => {
    Ke.current !== null && (clearTimeout(Ke.current), Ke.current = null), at.current += 1;
  }, []);
  d.useEffect(() => () => {
    B();
  }, [B]), d.useEffect(() => {
    B(), ut.current = !1, Ht.current = null, fn(!1), dt(null), lt({}), Kt({}), kt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const u of [
      mn.current,
      hn.current,
      Mn.current,
      Rt.current
    ]) {
      const j = u?.getContext("2d");
      u && j && j.clearRect(0, 0, u.width, u.height);
    }
    je.syncLookaheadPins([]);
  }, [et, B]);
  const Z = d.useCallback(
    (u) => {
      O.current = u, kt(u);
    },
    []
  ), ne = d.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), Y = d.useRef(null);
  d.useEffect(() => {
    B(), Y.current = null, dt(null), Z({ clipId: W?.id ?? "", uri: m ?? "", phase: "idle", attempt: 0 }), ne.current = {
      clipId: W?.id ?? "",
      uri: m ?? "",
      url: m ? c?.[m] : void 0
    };
  }, [W?.id, m, B, Z]), d.useEffect(() => {
    const u = W?.id ?? "", j = m ?? "", q = j ? c?.[j] : void 0, ae = ne.current;
    if (ae.clipId !== u || ae.uri !== j) {
      ne.current = { clipId: u, uri: j, url: q };
      return;
    }
    if (q && q !== ae.url) {
      ne.current = { clipId: u, uri: j, url: q }, j && (Kt((Ne) => {
        if (!Ne[j]) return Ne;
        const ke = { ...Ne };
        return delete ke[j], ke;
      }), lt((Ne) => {
        if (!(j in Ne)) return Ne;
        const ke = { ...Ne };
        return delete ke[j], ke;
      }));
      const oe = Y.current;
      if (!!(oe && oe.clipId === u && oe.uri === j && oe.gen === at.current && (oe.resolvedUrl === void 0 || oe.resolvedUrl === q))) {
        oe?.resolvedUrl === q && (Y.current = null);
        return;
      }
      B(), Y.current = null, dt(null), Z({ clipId: u, uri: j, phase: "idle", attempt: 0 });
    }
  }, [W?.id, m, c, B, Z]), mt.current !== W?.id && (mt.current && W?.id && W.mediaRef.kind !== "missing" && !xn ? st.current = {
    clipId: W.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : st.current = null, mt.current = W?.id), (!W || W.mediaRef.kind === "missing" || pa === W.id) && (ut.current = !1);
  const he = d.useCallback(
    async (u, j = !0) => {
      if (h)
        return await h(u, { forceRefresh: j });
      if (g)
        return await g(u, { forceRefresh: j });
      if (p)
        try {
          const q = await p(u);
          return q ? { uri: u, playbackUrl: q } : { uri: u, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (q) {
          const ae = (q instanceof Error ? q.message : String(q ?? "")).toUpperCase(), oe = ae.includes("UNAUTHORIZED") || ae.includes("SANDBOX_VIOLATION") || ae.includes("INVALID_FILE_PATH") ? "unauthorized" : ae.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: u, playbackUrl: null, cause: oe, message: q instanceof Error ? q.message : String(q) };
        }
      return { uri: u, playbackUrl: null, cause: "unknown" };
    },
    [h, g, p]
  ), Ae = d.useCallback(
    (u, j, q, ae = "decode_failed") => {
      if (q >= As) {
        Y.current = null, Z({
          clipId: u.id,
          uri: j,
          phase: "failed",
          attempt: As,
          cause: ae
        });
        return;
      }
      B();
      const oe = at.current, Re = q + 1;
      Z({
        clipId: u.id,
        uri: j,
        phase: "retrying",
        attempt: Re,
        cause: ae
      });
      const Ne = Ro[q];
      Ke.current = setTimeout(() => {
        Ke.current = null, at.current === oe && (Y.current = { clipId: u.id, uri: j, gen: oe }, he(j, !0).then((ke) => {
          if (at.current === oe) {
            if (ke.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(ke.playbackUrl)) {
              Y.current?.gen === oe && (Y.current.resolvedUrl = ke.playbackUrl), h || lt((We) => ({
                ...We,
                [j]: { url: ke.playbackUrl, baseUrl: c?.[j] }
              })), dt(null), Pn((We) => We + 1);
              return;
            }
            if (Y.current = null, ke.cause === "transcoding") {
              Kt((We) => ({ ...We, [j]: !0 })), Z({
                clipId: u.id,
                uri: j,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (ke.cause === "unauthorized") {
              Z({
                clipId: u.id,
                uri: j,
                phase: "failed",
                attempt: Re,
                cause: "unauthorized"
              });
              return;
            }
            Ae(u, j, Re, ke.cause ?? ae);
          }
        }));
      }, Ne);
    },
    [B, he, h, c, Z]
  ), te = d.useCallback(
    (u) => {
      fn(u), u && (B(), Y.current = null, dt(null), Z({ clipId: W?.id ?? "", uri: m ?? "", phase: "idle", attempt: 0 }), m && Kt((j) => {
        if (!j[m]) return j;
        const q = { ...j };
        return delete q[m], q;
      }));
    },
    [B, W?.id, m, Z]
  ), Ce = d.useCallback(() => {
    Nt.current || ((Ee.current || Ra.current) && ye.current(), Ee.current || cn.current());
  }, []), It = d.useCallback(
    (u) => {
      if (!W?.id) return;
      const j = u?.uri ?? W.mediaRef.uri, q = u?.url ?? D;
      if (q && je.evictByUrl(q), dt(W.id), W.mediaRef.kind === "missing") return;
      if (!!!(h || g || p)) {
        Z({ clipId: W.id, uri: j, phase: "idle", attempt: 0 });
        return;
      }
      if (!h && j && lt((Ne) => ({
        ...Ne,
        [j]: { url: null, baseUrl: c?.[j] }
      })), u?.cause === "unauthorized") {
        B(), Y.current = null, Z({
          clipId: W.id,
          uri: j,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const oe = O.current;
      if (oe.clipId === W.id && oe.uri === j && oe.phase === "retrying" && Ke.current !== null)
        return;
      Y.current = null;
      const Re = oe.clipId === W.id && oe.uri === j ? oe.attempt : 0;
      Ae(W, j, Re, u?.cause ?? "decode_failed");
    },
    [
      W,
      D,
      h,
      g,
      p,
      c,
      B,
      Ae,
      Z
    ]
  ), At = d.useCallback(() => {
    if (!W || W.mediaRef.kind === "missing") return;
    const u = W.mediaRef.uri;
    B(), Y.current = null;
    const j = at.current;
    D && je.evictByUrl(D), dt(null), Z({ clipId: W.id, uri: u, phase: "retrying", attempt: 0 }), h || lt((q) => ({
      ...q,
      [u]: { url: null, baseUrl: c?.[u] }
    })), he(u, !0).then((q) => {
      at.current === j && (q.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(q.playbackUrl) ? (h || lt((ae) => ({
        ...ae,
        [u]: { url: q.playbackUrl, baseUrl: c?.[u] }
      })), dt(null), Z({ clipId: W.id, uri: u, phase: "idle", attempt: 0 }), Pn((ae) => ae + 1)) : q.cause === "transcoding" ? (Kt((ae) => ({ ...ae, [u]: !0 })), Z({ clipId: W.id, uri: u, phase: "idle", attempt: 0 })) : (dt(W.id), Z({
        clipId: W.id,
        uri: u,
        phase: "failed",
        attempt: As,
        cause: q.cause ?? "missing_file"
      })));
    });
  }, [
    W,
    D,
    B,
    h,
    c,
    he,
    Z
  ]), Ut = d.useCallback(() => {
    ht.current.getImageDataCallCount += 1;
  }, []), Qt = Or(
    W,
    W ? it - ge(W.timelineStart) : 0,
    I,
    An,
    ve,
    be,
    Pe,
    p,
    v,
    Jt,
    {
      volume: Tt,
      onAudioStatus: Jn,
      retrySignal: Yn,
      mediaReloadSignal: $n,
      suppressAutoResolve: !!(W?.id && Ze.clipId === W.id && Ze.phase !== "idle"),
      zeroCopy: Ie,
      liveHandleRef: Ht,
      onReadyChange: te,
      onFrameAvailable: Ce,
      onError: It,
      onGetImageDataCall: Ut
    }
  ), bt = pt.status === "error" ? pt : Bn.status === "error" ? Bn : pt.status === "blocked" ? pt : Bn.status === "blocked" ? Bn : { status: "idle" }, ot = d.useCallback(() => {
    pt.retryAudioPlayback(), Xa((u) => u + 1);
  }, [pt.retryAudioPlayback]), fe = d.useCallback(() => {
    Et((u) => u + 1);
  }, []), le = Tl(
    Ge ? rt : [],
    I,
    Pe,
    p,
    v,
    Ge,
    fe,
    Ce,
    h,
    et
  ), Qe = _l(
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
  ), ue = ft?.transition.durationSec ?? 0, Oe = _t ? ge(_t.sourceRange.duration) : 0, Ve = (_t?.id === Ye?.fromSeed ? Oe - ue : 0) + ue * (Ye?.progress ?? 0), $e = Or(
    _t?.id !== W?.id ? _t : null,
    Ve,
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
    ...W && !Ie ? { [W.id]: Qt ?? ki(W, ve, be) } : {},
    ..._t && !Ie ? { [_t.id]: $e ?? ki(_t, ve, be) } : {}
  }), [W, Qt, _t, $e, Ie, ve, be]), Xe = Ie ? !!(W && pa !== W.id && (zn || ut.current)) : !!(ho(W?.id, gt, Ye) || xn), yn = Ie ? Xe ? "true" : void 0 : Qt ? "true" : void 0;
  d.useEffect(() => {
    const u = Ie && !!Ht.current?.ready;
    I && Ue && !Xe && !u && W?.mediaRef.kind !== "missing" && (ht.current.notReadyFlashCount += 1);
  }, [I, Ue, Xe, Ie, W?.mediaRef.kind]);
  const Dn = !!(m && (f?.[m] === "pending" || Rn[m]) && !Xe), en = !!(W && Ze.clipId === W.id && Ze.phase === "retrying"), Dt = d.useMemo(() => {
    if (!W || W.mediaRef.kind === "missing" || Ze.clipId !== W.id || Ze.phase !== "failed") return null;
    const u = Ze.cause ?? "decode_failed", j = Md(u), q = jd(W.mediaRef.uri);
    return {
      clipId: W.id,
      clipName: W.name,
      fileName: q,
      uri: W.mediaRef.uri,
      cause: u,
      causeLabelZh: j,
      messageZh: `素材「${W.name}」(${q}) 加载失败：${j}`
    };
  }, [W, Ze]);
  d.useEffect(() => {
    const u = /* @__PURE__ */ new Set();
    if (Pe) {
      const j = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((q) => q.tracks)
      ];
      for (const q of j)
        for (const ae of q.clips) {
          const oe = Pe[ae.mediaRef.uri];
          oe && u.add(oe);
          for (const Re of ae.takes) {
            const Ne = Pe[Re.mediaRef.uri];
            Ne && u.add(Ne);
          }
        }
    }
    je.pruneUnusedUrls(u);
  }, [a.tracks, a.timelines, Pe]);
  const Ft = d.useCallback(
    (u) => {
      if (!Pe) return;
      const j = Ed(a.tracks, u, Do), q = [];
      for (const ae of j) {
        const oe = Pe[ae.uri];
        !oe || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(oe) || q.push({
          pinId: ae.pinId,
          url: oe,
          kind: ae.kind,
          seekTimeSec: ae.sourceStartSec
        });
      }
      je.syncLookaheadPins(q);
    },
    [a.tracks, Pe]
  );
  d.useEffect(() => {
    Ft(it);
  }, [Ft, it]);
  const Ot = d.useMemo(
    () => so(
      a,
      H,
      ze,
      I
    ),
    [a, H, ze, I]
  ), kn = d.useMemo(
    () => oo(a, H, ze, I),
    [a, H, ze, I]
  ), tn = d.useMemo(
    () => ro(
      a,
      H,
      ze,
      I
    ),
    [a, H, ze, I]
  ), Bt = d.useMemo(
    () => co(
      a,
      H,
      ze,
      I
    ),
    [a, H, ze, I]
  ), ga = d.useMemo(() => {
    if (!G || !o)
      return null;
    const u = P ?? {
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
      const j = pc(a, {
        ...u,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: j.nodeGraphs.find((ae) => ae.id === o.id) ?? j.nodeGraphs[0] ?? o,
        luts: Os(j.luts),
        label: u.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Gt,
        label: u.summaryZh ?? "Bot 新方案"
      };
    }
  }, [G, o, P, a, Gt]);
  d.useEffect(() => {
    if (Ie) {
      Gn(!1), jn.current?.dispose(), on.current?.dispose(), jn.current = null, on.current = null;
      return;
    }
    let u = !1;
    Gn(!1);
    const j = xr(), q = xr();
    return jn.current = j, on.current = q, Promise.all([
      j.initialize(mn.current),
      q.initialize(Rt.current)
    ]).then(() => {
      u || Gn(!0);
    }), () => {
      u = !0, j.dispose(), q.dispose(), jn.current = null, on.current = null;
    };
  }, [Ie]);
  const na = d.useCallback(() => {
    if (typeof window > "u") return;
    const u = je.getStats(), j = {
      zeroCopyDrawCount: ht.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: ht.current.rgbaFallbackDrawCount,
      getImageDataCallCount: ht.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: ht.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: ht.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...ht.current.cutTransitionLatenciesMs],
      poolHits: u.hits,
      poolMisses: u.misses,
      videoPoolSize: u.videoPoolSize,
      audioPoolSize: u.audioPoolSize,
      canvasWidth: ve,
      canvasHeight: be,
      zeroCopyActive: Ie
    };
    window.__OVS_PREVIEW_PERF__ = j;
  }, [ve, be, Ie]), va = d.useCallback(() => {
    if (Ie && W) {
      const u = mn.current, j = Ht.current;
      if (u && j && j.ready && (j.kind === "image" || j.element.readyState >= 2 && !j.element.seeking)) {
        const ae = u.getContext("2d");
        if (ae && Ad(ae, j.element, ve, be, Jt) && (ut.current = !0, ht.current.zeroCopyDrawCount += 1, st.current && st.current.clipId === W.id)) {
          const oe = typeof performance < "u" ? performance.now() : Date.now();
          ht.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, oe - st.current.startMs).toFixed(2))
          ), st.current = null;
        }
      }
    } else if (!W) {
      ut.current = !1;
      const u = mn.current, j = u?.getContext("2d");
      u && j && j.clearRect(0, 0, u.width, u.height);
      const q = Ht.current;
      if (q?.kind === "video")
        try {
          q.element.pause();
        } catch {
        }
    }
    if (Ge) {
      const u = hn.current;
      if (u) {
        const j = u.getContext("2d");
        if (j) {
          j.clearRect(0, 0, ve, be);
          const q = le.current;
          if (q.length > 0) {
            let ae = !1;
            for (const oe of q) {
              if (!(oe.ready && (oe.kind === "image" || oe.element.readyState >= 2 && !oe.element.seeking))) continue;
              const Ne = oe.kind === "video" ? oe.element.videoWidth : oe.element.naturalWidth, ke = oe.kind === "video" ? oe.element.videoHeight : oe.element.naturalHeight;
              if (!Ne || !ke) continue;
              const We = Math.min(ve / Ne, be / ke), un = Ne * We, Cn = ke * We;
              j.drawImage(
                oe.element,
                (ve - un) / 2,
                (be - Cn) / 2,
                un,
                Cn
              ), ae = !0;
            }
            ae && (ht.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    na();
  }, [
    Ie,
    Ge,
    W,
    ve,
    be,
    Jt,
    na
  ]);
  ye.current = va, d.useEffect(() => {
    if (!Ue) {
      ut.current = !1;
      for (const u of [
        mn.current,
        hn.current,
        Mn.current,
        Rt.current
      ]) {
        const j = u?.getContext("2d");
        u && j && j.clearRect(0, 0, u.width, u.height);
      }
    }
  }, [Ue]), d.useEffect(() => {
    if (!Ie && !Ge) {
      na();
      return;
    }
    va();
  }, [
    Ie,
    Ge,
    zn,
    Ln,
    rt,
    W?.id,
    ze,
    va,
    na
  ]), d.useEffect(() => {
    if (!I || !Ie && !Ge) return;
    let u = !1, j = 0, q = 0;
    const ae = (oe) => {
      u || (va(), oe - q >= 250 && (q = oe, Ft(ge(Lt.current))), j = requestAnimationFrame(ae));
    };
    return j = requestAnimationFrame(ae), () => {
      u = !0, cancelAnimationFrame(j);
    };
  }, [I, Ie, Ge, va, Ft]);
  const Ya = d.useCallback(() => {
    Ie || !_n || !$t || !Xe || !vr($t)?.ok || (yr({
      graph: $t,
      luts: Gt,
      activeClip: W ?? null,
      width: ve,
      height: be,
      renderer: jn.current ?? void 0,
      transitionBlend: Ye,
      decodedFrames: gt
    }), ht.current.rgbaFallbackDrawCount += 1, G && ga && Rt.current && (on.current?.attachFallbackCanvas(Rt.current), vr(ga.graph)?.ok && yr({
      graph: ga.graph,
      luts: ga.luts,
      activeClip: W ?? null,
      width: ve,
      height: be,
      renderer: on.current ?? void 0,
      transitionBlend: Ye,
      decodedFrames: gt
    })), na());
  }, [
    Ie,
    _n,
    Xe,
    $t,
    Gt,
    W,
    gt,
    ze,
    ve,
    be,
    G,
    ga,
    Ye,
    na
  ]);
  cn.current = Ya, d.useEffect(() => {
    Ya();
  }, [Ya]), d.useEffect(() => {
    if (Ge) return;
    const u = hn.current;
    if (!u) return;
    const j = u.getContext("2d");
    if (!j) return;
    if (rt.length === 0) {
      j.clearRect(0, 0, ve, be);
      return;
    }
    const q = rt.map((Re) => Qe[Re.clip.id]), ae = Pd(ve, be, q);
    if (j.clearRect(0, 0, ve, be), !ae) return;
    const oe = typeof j.createImageData == "function" ? j.createImageData(ve, be) : new ImageData(ve, be);
    oe.data.set(ae.data), j.putImageData(oe, 0, 0);
  }, [Ge, rt, Qe, ve, be]), d.useEffect(() => {
    const u = Mn.current;
    if (!u) return;
    const j = u.getContext("2d");
    if (!j) return;
    if (tn) {
      const ae = Ec({
        scene: tn.scene,
        timeSec: tn.localTimeSec,
        width: ve,
        height: be
      });
      Rs(j, ae);
      return;
    }
    if (kn) {
      const ae = Ac({
        scene: kn.scene,
        timeSec: kn.localTimeSec,
        width: ve,
        height: be
      });
      Rs(j, ae);
      return;
    }
    if (Bt) {
      const ae = Dc({
        templateId: Bt.templateId,
        timeSec: Bt.localTimeSec,
        params: Bt.params,
        width: ve,
        height: be
      });
      Rs(j, ae);
      return;
    }
    if (!Ot) {
      j.clearRect(0, 0, ve, be);
      return;
    }
    const q = Fc({
      templateId: Ot.templateId,
      timeSec: Ot.localTimeSec,
      params: Ot.params,
      width: ve,
      height: be
    });
    Rs(j, q);
  }, [tn, kn, Bt, Ot, ve, be]);
  const vt = (u) => {
    const j = Kn.current;
    if (!j) return;
    const q = j.getBoundingClientRect();
    if (q.width <= 0) return;
    const ae = Math.round(
      Math.max(0, Math.min(100, (u - q.left) / q.width * 100))
    );
    _(ae);
  }, Fn = (u) => {
    if (u.stopPropagation(), u.preventDefault(), qt.current = u.pointerId, xe(!0), typeof u.currentTarget.setPointerCapture == "function")
      try {
        u.currentTarget.setPointerCapture(u.pointerId);
      } catch {
      }
    vt(u.clientX);
  }, ys = (u) => {
    Be && (qt.current !== null && typeof u.pointerId == "number" && u.pointerId !== qt.current || (u.stopPropagation(), vt(u.clientX)));
  }, Aa = (u) => {
    if (Be && !(qt.current !== null && typeof u.pointerId == "number" && u.pointerId !== qt.current) && (u.stopPropagation(), qt.current = null, xe(!1), typeof u.currentTarget.releasePointerCapture == "function"))
      try {
        u.currentTarget.releasePointerCapture(u.pointerId);
      } catch {
      }
  }, Ps = (u) => {
    if (!ln || typeof u.button == "number" && u.button !== 0 || u.target instanceof Element && u.target.closest('[data-testid="split-compare-divider"]'))
      return;
    u.preventDefault(), Tn.current?.(), Tn.current = null;
    const j = u.currentTarget, q = u.pointerId;
    if (nt.current = q, typeof j.setPointerCapture == "function")
      try {
        j.setPointerCapture(q);
      } catch {
      }
    const ae = u.clientX, oe = u.clientY, Re = gn.x, Ne = gn.y, ke = (Cn) => {
      const ka = Cn;
      if (nt.current !== null && typeof ka.pointerId == "number" && ka.pointerId !== nt.current || !Number.isFinite(ka.clientX) || !Number.isFinite(ka.clientY))
        return;
      const Ns = ka.clientX - ae, Cs = ka.clientY - oe;
      wn(ea(Re + Ns, Ne + Cs));
    }, We = () => {
      if (nt.current = null, typeof window < "u" && (window.removeEventListener("pointermove", ke), window.removeEventListener("pointerup", un), window.removeEventListener("pointercancel", un), window.removeEventListener("blur", un)), typeof j.releasePointerCapture == "function")
        try {
          j.releasePointerCapture(q);
        } catch {
        }
    }, un = (Cn) => {
      Cn.type !== "blur" && nt.current !== null && typeof Cn.pointerId == "number" && Cn.pointerId !== nt.current || (Tn.current = null, We(), qn(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", ke), window.addEventListener("pointerup", un), window.addEventListener("pointercancel", un), window.addEventListener("blur", un)), Tn.current = We, qn(!0);
  }, dn = Math.max(0, Math.min(100, k)), Qa = fo(a).length, zs = Le === "custom" && Kr.some((u) => Math.abs(u - yt) < 1e-4), Pt = Le === "fit" ? "fit" : String(yt), [Da, aa] = d.useState(!1), [es, ts] = d.useState(!1), Nn = re ?? es, Ls = I === !0 && !Da && !Nn, ks = () => {
    se ? se() : ts((u) => !u);
  }, xa = a.tracks.filter((u) => u.kind === "video"), sa = xa.some((u) => u.clips.length > 0) && xa.every((u) => ua(u)), nn = (u) => {
    const j = ge(u.timelineStart), q = ge(u.sourceRange.duration);
    return it >= j && it < j + q;
  }, Us = xa.some(
    (u) => ua(u) && u.clips.some(nn)
  ), ya = xa.some(
    (u) => !ua(u) && u.clips.some((j) => !j.enabled && nn(j))
  ), ia = !Ue && (sa || Us || ya), Fa = {
    ...jt ? {
      width: `${jt.width}px`,
      height: `${jt.height}px`
    } : {},
    ...Le === "custom" ? {
      transform: `translate3d(${gn.x}px, ${gn.y}px, 0) scale(${pn})`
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
                  disabled: Le === "custom" && yt <= Li,
                  onClick: () => ta(Yr(pn, "out")),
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
                  onChange: (u) => {
                    const j = u.target.value;
                    j === "fit" ? En() : ta(Number(j));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    Le === "custom" && !zs && /* @__PURE__ */ t.jsxs("option", { value: String(yt), children: [
                      Math.round(yt * 100),
                      "%"
                    ] }),
                    Kr.map((u) => /* @__PURE__ */ t.jsxs("option", { value: String(u), children: [
                      Math.round(u * 100),
                      "%"
                    ] }, u))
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
                  disabled: Le === "custom" && yt >= Hi,
                  onClick: () => ta(Yr(pn, "in")),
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
                  onClick: En,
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
                onClick: V,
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
                onClick: $,
                children: K ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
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
                onClick: () => z?.(),
                children: U ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Qa && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => ee?.(),
            children: [
              "含未绑定占位分镜 (",
              Qa,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              ref: fa,
              className: `aio-viewport-stage-box ${ln ? "aio-viewport-pannable" : ""} ${ha ? "aio-viewport-panning" : ""} ${Ls ? "aio-viewport-stage-playing-clean" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-layer-mask-pill aio-virality-pill ${Nn ? "aio-layer-mask-pill-active" : ""}`,
                    "data-testid": "preview-virality-overlay-toggle",
                    "aria-pressed": Nn,
                    style: { position: "absolute", top: 10, right: 10, zIndex: 7 },
                    onPointerDown: (u) => u.stopPropagation(),
                    onDoubleClick: (u) => u.stopPropagation(),
                    onClick: (u) => {
                      u.stopPropagation(), ks();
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
                    "data-all-video-hidden": sa ? "true" : "false",
                    "data-preview-zoom-mode": Le,
                    "data-preview-zoom-scale": pn.toFixed(2),
                    "data-preview-pan-x": String(gn.x),
                    "data-preview-pan-y": String(gn.y),
                    style: Fa,
                    onDragOver: (u) => {
                      !Ue && ee && u.dataTransfer.types.includes("Files") && u.preventDefault();
                    },
                    onDrop: (u) => {
                      !Ue && ee && u.dataTransfer.files.length && (u.preventDefault(), ee(Array.from(u.dataTransfer.files)));
                    },
                    onPointerDown: Ps,
                    onDoubleClick: (u) => {
                      u.target instanceof Element && u.target.closest('[data-testid="split-compare-divider"]') || En();
                    },
                    children: [
                      !Ue && !ia && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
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
                      Ue && !Xe && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: W?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : Dn ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                        "素材未就绪或待解码 · ",
                        /* @__PURE__ */ t.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                      ] }) : en ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: mn,
                          width: ve,
                          height: be,
                          className: "aio-preview-canvas",
                          "data-testid": "compositor-preview-canvas",
                          "data-storyboard": W?.metadata?.storyboard === !0 ? W.name : void 0,
                          "data-decoded-media": yn,
                          "data-active-transition-preset": ft?.transition.presetId ?? "",
                          hidden: !Xe,
                          "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                        },
                        Ie ? "zero-copy-2d" : "rgba-compositor"
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: hn,
                          width: ve,
                          height: be,
                          className: "aio-preview-video-overlay-canvas",
                          "data-testid": "preview-video-overlay-canvas",
                          "data-overlay-count": rt.length,
                          "data-overlay-clip-ids": rt.map((u) => u.clip.id).join(","),
                          hidden: !Ue || rt.length === 0,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: Mn,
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
                      Ue && !ft && tn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-math-explainer-badge",
                          children: n === "zh-CN" ? `公式动效 · ${tn.titleZh}` : `Math Motion · ${tn.titleEn}`
                        }
                      ),
                      Ue && !ft && !tn && kn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-3d-badge",
                          children: n === "zh-CN" ? `3D · ${kn.titleZh}` : `3D · ${kn.titleEn}`
                        }
                      ),
                      Ue && !ft && !tn && !kn && Bt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-programmatic-badge",
                          children: n === "zh-CN" ? `编程动效 · ${Bt.titleZh}` : `Motion Canvas · ${Bt.titleEn}`
                        }
                      ),
                      Ue && !ft && !tn && !kn && !Bt && Ot && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-motion-badge",
                          children: n === "zh-CN" ? `动效 · ${Ot.nameZh}` : `Motion · ${Ot.nameEn}`
                        }
                      ),
                      (Ue || ia) && Hn.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-subtitle-overlay",
                          "data-testid": "preview-subtitle-overlay",
                          "aria-live": "polite",
                          children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Xt > 2 ? {
                            WebkitLineClamp: Xt,
                            fontSize: `${10.5 / Xt}cqh`
                          } : void 0, children: Hn.map((u, j) => /* @__PURE__ */ t.jsxs(
                            "span",
                            {
                              className: "aio-preview-subtitle-line",
                              style: { whiteSpace: "pre-line", color: u.style && /^#[0-9a-f]{6}$/i.test(u.style.color) ? u.style.color : void 0 },
                              "data-testid": `preview-subtitle-cue-${u.id}`,
                              children: [
                                j > 0 && /* @__PURE__ */ t.jsx("br", {}),
                                u.text
                              ]
                            },
                            u.id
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
                                className: `aio-layer-mask-pill ${Da ? "aio-layer-mask-pill-active" : ""}`,
                                "data-testid": "preview-layer-mask-toggle",
                                "aria-pressed": Da,
                                onPointerDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onClick: (u) => {
                                  u.stopPropagation(), aa((j) => !j);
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
                                onPointerDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onClick: (u) => {
                                  u.stopPropagation(), X?.();
                                },
                                children: n === "zh-CN" ? "局部改片" : "Editing Room"
                              }
                            )
                          ]
                        }
                      ),
                      Da && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-layer-mask-overlay",
                          "data-testid": "preview-layer-mask-overlay",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ t.jsx("span", { className: "aio-layer-mask-badge", children: n === "zh-CN" ? `图层/遮罩叠层 · ${(a.assetReferences ?? []).filter((u) => u.metadata?.layerRole || u.metadata?.maskJsonPath).length} 项` : `Layers/Mask · ${(a.assetReferences ?? []).filter((u) => u.metadata?.layerRole || u.metadata?.maskJsonPath).length}` })
                        }
                      ),
                      Nn && /* @__PURE__ */ t.jsxs(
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
                                style: { clipPath: `inset(0 0 0 ${dn}%)` },
                                children: /* @__PURE__ */ t.jsx(
                                  "canvas",
                                  {
                                    ref: Rt,
                                    width: Gr,
                                    height: Xr,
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
                                onMouseDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onPointerDown: Fn,
                                onPointerMove: ys,
                                onPointerUp: Aa,
                                onPointerCancel: Aa,
                                onKeyDown: (u) => {
                                  u.key === "ArrowLeft" ? (u.preventDefault(), _(Math.max(0, dn - 5))) : u.key === "ArrowRight" && (u.preventDefault(), _(Math.min(100, dn + 5)));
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
                value: dn,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (u) => _(Number(u.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              dn,
              "%）"
            ] })
          ] })
        ] }),
        en && !Dt && /* @__PURE__ */ t.jsx(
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
              As,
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
                onClick: R,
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
                onClick: () => Xn((u) => !u),
                children: He ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              Dd,
              {
                subscribePlayhead: S,
                getPlayhead: C,
                fallbackPlayhead: ze
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((u) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${me === u ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${u}`,
              onClick: () => Se(u),
              children: u
            },
            u
          )) })
        ] })
      ]
    }
  );
}), zd = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function ru({ project: e, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: c, openSettings: p, focusPrompt: g }) {
  const [h, f] = d.useState(!1), [v, b] = d.useState([]), [N, S] = d.useState(""), C = d.useRef(null);
  d.useEffect(() => {
    g && C.current?.focus();
  }, [g]);
  const [I, E] = d.useState(5), [A, K] = d.useState("480p"), [G, k] = d.useState("16:9"), [P, U] = d.useState(!1), [z, ee] = d.useState({}), [M, y] = d.useState(), [R, w] = d.useState(!1), [J, $] = d.useState(), V = e.modelPoolConfig ?? vc, _ = d.useMemo(() => xc(V.customFalEndpoints).filter((H) => H.modality === "video" && V.enabledModelIds.includes(H.modelId)), [V]), X = n?.id ?? "new-shot", ce = d.useMemo(() => {
    const H = v.filter((Se) => _.some((Be) => Be.modelId === Se)), me = (Se) => z[Se]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: X,
      prompt: N.trim(),
      endpointIds: (H.length ? H : _.slice(0, 1).map((Se) => Se.modelId)).slice(0, h ? 3 : 1),
      dispatchMode: h ? "multi_model" : "single",
      durationSec: I,
      resolution: A,
      aspectRatio: G,
      audio: P,
      startImageUrl: z.startImageUrl?.trim() || void 0,
      endImageUrl: z.endImageUrl?.trim() || void 0,
      videoUrl: z.videoUrl?.trim() || void 0,
      referenceImageUrls: me("referenceImageUrls"),
      referenceVideoUrls: me("referenceVideoUrls"),
      referenceAudioUrls: me("referenceAudioUrls")
    };
  }, [N, _, v, h, X, e.id, I, A, G, P, z]);
  d.useEffect(() => {
    if (!s || !a || !i || !ce.prompt || !ce.endpointIds.length || !ce.durationSec || ce.durationSec < 2 || ce.durationSec > 45) return;
    let H = !0;
    const me = setTimeout(() => {
      i(ce).then((Se) => {
        H && y({ request: ce, quote: Se });
      }).catch(() => {
        H && y({ request: ce, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      H = !1, clearTimeout(me);
    };
  }, [s, a, i, ce, e.costLedger, e.budgetGuard]);
  const re = M?.request === ce ? M.quote : void 0, se = re?.ok ? re.reservedCostUsd : re?.estimatedCostUsd, de = e.tracks.filter((H) => H.kind === "take-candidates").flatMap((H) => H.clips.flatMap((me) => me.takes.filter((Se) => Se.mediaRef.metadata?.gatewayProviderId === "fal").map((Se) => ({ carrier: me, take: Se })))), pe = async () => {
    if (!(R || !re?.ok)) {
      w(!0), $(void 0);
      try {
        $(await r({ ...ce, confirmedMaxCostUsd: re.reservedCostUsd }));
      } catch {
        $({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        w(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: C, value: N, maxLength: 4e3, disabled: R, onChange: (H) => S(H.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: R, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: h, onChange: (H) => f(H.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: h,
            value: h ? [...ce.endpointIds] : ce.endpointIds[0] ?? "",
            onChange: (H) => b(Array.from(H.target.selectedOptions, (me) => me.value).slice(0, 3)),
            children: [
              !_.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              _.map((H) => /* @__PURE__ */ t.jsx("option", { value: H.modelId, children: H.displayName }, H.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (H) => E(Number(H.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: A, onChange: (H) => K(pr.parse(H.target.value)), children: pr.options.map((H) => /* @__PURE__ */ t.jsx("option", { children: H }, H)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: G, onChange: (H) => k(br.parse(H.target.value)), children: br.options.map((H) => /* @__PURE__ */ t.jsx("option", { children: H }, H)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: P, onChange: (H) => U(H.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        zd.map(([H, me]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          me,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: z[H] ?? "",
              placeholder: H.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (Se) => ee({ ...z, [H]: Se.target.value })
            }
          )
        ] }, H))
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
    (R || J) && /* @__PURE__ */ t.jsx("p", { role: "status", children: R ? "正在生成并下载候选镜头…" : J?.messageZh }),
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
  tu as A,
  Yd as B,
  ru as F,
  Bl as G,
  nu as M,
  sd as N,
  iu as P,
  qd as S,
  ld as V,
  Kd as a,
  ti as b,
  Ll as c,
  Jd as d,
  Lc as e,
  zl as f,
  Os as g,
  Gd as h,
  kr as i,
  ri as j,
  Qd as k,
  je as l,
  Xd as m,
  xo as n,
  su as o,
  Zd as p,
  eu as q,
  yr as r,
  au as s,
  Wc as t,
  Vd as u,
  Mi as v,
  cd as w,
  no as x,
  ao as y
};
