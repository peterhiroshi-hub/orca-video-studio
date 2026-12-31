/* Bundled offline from IcestoneTech/video-studio-core@e19bf72ab9d2cb752d2f48e8dd1665ee86830299 (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { X as rs, z as ye, x as ri, Y as zs, o as zo, u as Lo, createRationalTime as yn, B as Yr, v as Is, getProjectTimelines as oi, getActiveTimelineId as ci, Z as ya, _ as Ho, $ as Uo, createTimeRange as Ji, a0 as Ss, a1 as Yi, a2 as Qi, a3 as Wo, AESTHETIC_DIMENSION_KEYS as Zo, AESTHETIC_DIMENSION_SPECS as Vo, a4 as Ko, a5 as er, a6 as qo, BROADCAST_MENTION_ALIASES as Go, a7 as Xo, a8 as Jo, a9 as Yo, isBuiltinDirectorSkillId as tr, aa as Qo, y as on, ab as ec, ac as tc, ad as nc, D as nr, getMathExplainerTemplate as ar, e as ac, d as sc, ae as ic, af as rc, H as sr, i as ir } from "./core-schema.js";
import { A as oc, s as cc, C as lc, a as dc, b as uc, c as mc, M as hc } from "./workbench-modals.js";
import { c as pc, a as fc, e as Qr, N as bc, r as Ls, C as gc, b as Hs, W as vc, p as xc, d as yc, f as ks, g as kc, h as Nc, i as Cc, j as rr, k as Ic, l as Sc, m as wc, n as Mc } from "./ovs-engines.js";
const jc = pc();
function ws(e) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...jc])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function or(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Qr(e) };
  } catch (n) {
    return n instanceof bc ? {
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
function cr() {
  return new vc();
}
function Ed(e) {
  return xc(e);
}
function eo(e, n, s) {
  const a = e ? n?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? n?.[s.fromSeed] : a, r = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function li(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = fc(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(n, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const c = n * 0.075, h = n - 2 * c, g = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(c, 0, h, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${g * 0.036}px monospace`, r.fillText(`STORYBOARD · ${rs(e.timelineStart)} · ${ye(e.sourceRange.duration).toFixed(2)}s`, c, s * 0.14, h), r.fillStyle = "#f1ede7", r.font = `600 ${g * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const v = u.length - 1, b = u[v] + p;
    if (r.measureText(b).width <= h) u[v] = b;
    else if (v === 0 && u[v] && r.measureText(p).width <= h) u.push(p.trimStart());
    else {
      let N = u[v].trimEnd();
      for (; N.includes(" ") && r.measureText(N + "…").width > h; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const I = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), (C) => C.segment);
      for (; I.length && r.measureText(I.join("") + "…").width > h; ) I.pop();
      u[v] = I.join("") + "…";
      break;
    }
  }
  return u.forEach((p, v) => r.fillText(p, c, s * (0.25 + v * 0.092), h)), r.fillStyle = "#c3bbb1", r.font = `${g * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", c, s * (0.26 + u.length * 0.092), h), r.restore(), { width: n, height: s, data: r.getImageData(0, 0, n, s).data };
}
function lr(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = eo(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : li(e.activeClip, n, s);
  if (r) {
    const h = { graph: e.graph, sourceFrame: r, luts: ws(e.luts) };
    return e.renderer?.renderFrame(h) ?? Ls(h, e.capability);
  }
  if (!i)
    return {
      frame: Hs(n, s, [10, 14, 24, 255]),
      plan: Qr(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? gc,
      renderTimeMs: 0
    };
  const { source: o } = i, c = ws(e.luts);
  if (a) {
    const h = i.from && !a.fadeFromBlack ? i.from : Hs(n, s, [10, 14, 24, 255]), g = i.to && !a.fadeToBlack ? i.to : Hs(n, s, [10, 14, 24, 255]), u = e.graph.nodes.find((v) => v.kind === "output"), p = u ? e.graph.edges.find((v) => v.toNodeId === u.id) : void 0;
    if (u && p) {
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
            position: { x: u.position.x - 120, y: u.position.y },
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
            toNodeId: u.id,
            toPort: p.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: v,
        sourceFrame: h,
        secondarySources: { secondary: g },
        luts: c
      }) : Ls(
        {
          graph: v,
          sourceFrame: h,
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
  }) : Ls(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: c
    },
    e.capability
  );
}
function to(e) {
  return ri(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Ad(e, n) {
  const [s, a] = d.useState();
  d.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let c = !0;
    const h = ri(e.tracks).all, g = /* @__PURE__ */ new Set();
    return Promise.all(h.map(async (u) => {
      if (u.mediaRef.kind === "missing") g.add(u.id);
      else try {
        await n(u.mediaRef.uri);
      } catch {
        g.add(u.id);
      }
    })).then(() => {
      c && a({ project: e, ids: g });
    }), () => {
      c = !1;
    };
  }, [e, n]);
  const { video: i, all: r } = ri(e.tracks), o = n && s?.project === e ? r.filter((c) => s.ids.has(c.id)) : to(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !i.length,
    missing: o,
    draftLabel: o.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Dd = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let yi = null;
function ki(e, n = {}) {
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
function Tc(e, n, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (p, v) => p + v.clips.length,
    0
  ), c = e.tracks.reduce((p, v) => p + v.clips.length, 0);
  if (n === "otio") {
    const p = dr(e, "otio", s);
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
    const p = dr(e, "fcpxml", s);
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
  const h = ki(e, s.localRender), g = s.alphaMode ?? "none", u = s.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: h.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: u,
        alphaMode: g,
        localRender: h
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
      { label: "Codec", value: h.videoCodec },
      { label: "Container", value: h.container },
      { label: "Alpha", value: g }
    ]
  };
}
function Us(e, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : yi;
  if (!a)
    return Tc(e, n, s);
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
  const h = c !== void 0 && Object.keys(c).length > 0, g = a.planFfmpegRender(e, r, {
    outputDir: o,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...h ? { commercialMotionOverlayMap: c } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), u = [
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
    content: u.join(`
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
async function Fd(e, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Us(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : yi, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : ki(e, s.localRender), r = s.outputDir ?? ".work/renders", c = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Us(e, n, {
      ...s,
      overlayAssets: c
    });
  }
  return Us(e, n, s);
}
function dr(e, n, s = {}) {
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return zs.parse({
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
    return zs.parse({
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
  const r = s.provider !== void 0 ? s.provider : yi, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : ki(e, s.localRender);
  return zs.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const Aa = 0.25, Da = 8, Ws = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function _c(e, n) {
  const s = Is(e), a = Is(n);
  return s.num === a.num && s.den === a.den;
}
function di(e, n) {
  return _c(e.rate, n) ? { value: e.value, rate: n } : Yr(e, n, "nearest");
}
function Od(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const s = n.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function sa(e, n) {
  return di(e.sourceRange.duration, n).value;
}
function Rc(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const c = o.timelineStart.value + sa(o, s);
      c > i && (i = c);
    }
  return Math.max(a, i);
}
function ur(e, n) {
  if (n === "in")
    return Ws.find((a) => a > e + 1e-6) ?? Da;
  for (let s = Ws.length - 1; s >= 0; s--) {
    const a = Ws[s];
    if (a < e - 1e-6)
      return a;
  }
  return Aa;
}
function $c(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = di(i.time, n);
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
        const r = di(i.sourceRange.duration, n);
        for (const o of i.beatMarkers) {
          if (o.time.value < 0 || zo(o.time, r) > 0) continue;
          const c = Lo(i.timelineStart, o.time, n);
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
function Ec(e, n, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, c = Math.max(1, Math.round(r * o)), h = [4, 5, 3, 2].find(
    (v) => c >= v && c % v === 0
  ), g = h ?? (c >= 4 ? 4 : Math.max(1, c)), u = [];
  let p = -1;
  for (let v = 0; v <= a; v += c) {
    v !== p && (u.push({
      frame: v,
      pct: Math.min(100, v / i * 100),
      label: rs(yn(v, n)),
      isMajor: !0
    }), p = v);
    for (let b = 1; b < g; b += 1) {
      const N = h ? v + c / h * b : v + Math.round(c * b / g);
      N <= p || N >= v + c || N > a || (u.push({
        frame: N,
        pct: Math.min(100, N / i * 100),
        label: "",
        isMajor: !1
      }), p = N);
    }
  }
  return u;
}
function Ac(e, n = 48) {
  let s = 2166136261;
  for (let r = 0; r < e.length; r++)
    s ^= e.charCodeAt(r), s = Math.imul(s, 16777619);
  const a = [], i = Math.max(8, n);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const o = (s >>> 0) % 1e3 / 1e3, c = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), h = 0.2 + (0.45 * o + 0.3 * c);
    a.push(Number(Math.min(0.95, Math.max(0.18, h)).toFixed(3)));
  }
  return a;
}
const Dc = 550, Fc = 320, Zs = 1800, mr = 8e3, ui = 40, Vs = 864e5, Ns = 9e4, hr = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], Oa = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Ks = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Ni(e) {
  let n = 2166136261;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Oc(e) {
  const n = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(n), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(n, s);
  if (a) return n;
  if (i) return s;
}
function no(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function ao(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function qs(e, n) {
  if (ao(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : hr[Ni(e) % hr.length];
}
function Gs(e) {
  return ao(e) ? ya[e].colorHex : Oa[Ni(e) % Oa.length];
}
const pr = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function so(e) {
  let n = e.trim().toLowerCase();
  for (; pr.test(n); )
    n = n.replace(pr, "");
  return n;
}
const mi = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Bc = {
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
}, Pc = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), zc = /* @__PURE__ */ new Set([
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
]), hi = [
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
], Lc = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Hc = /(https?:\/\/)[^/@\s]+@/gi, Uc = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, Xs = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function Wc(e) {
  Xs.lastIndex = 0;
  let n;
  const s = [];
  for (; (n = Xs.exec(e)) !== null; ) {
    const r = n.index;
    let o = r + n[0].length;
    if (o < e.length) {
      const c = e[o];
      if (c === '"' || c === "'")
        for (o += 1; o < e.length; ) {
          const h = e[o];
          if (h === "\r" || h === `
`) break;
          if (h === "\\") {
            o += o + 1 < e.length && e[o + 1] !== "\r" && e[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, h === c) break;
        }
      else
        for (; o < e.length; ) {
          const h = e[o];
          if (/[\s,;}\]"']/.test(h)) break;
          o += 1;
        }
    }
    s.push({ start: r, end: o }), Xs.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function pi(e) {
  return Wc(
    e.replace(Hc, "$1[redacted]@").replace(Lc, "[redacted]")
  ).replace(Uc, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function io(e, n, s = 0) {
  for (const a of hi) {
    const i = e[a];
    if (typeof i == "string") {
      const r = pi(i);
      r && (n[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (n[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && io(
        i,
        n,
        s + 1
      );
    }
}
function fi(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (io(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const h of hi) {
      if (i[h] === void 0) continue;
      JSON.stringify({ ...o, [h]: i[h] }).length <= 200 && (o[h] = i[h]);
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
        return fi(i);
    } catch {
    }
  const s = {}, a = mi.exec(n);
  a && (s.targetAnchor = a[1]);
  for (const i of hi) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(n);
    if (o && o[2]) {
      const c = pi(o[2]);
      c && (s[i] = c);
    }
  }
  return Object.keys(s).length > 0 ? fi(s) : n.startsWith("{") || n.startsWith("[") ? "" : pi(n).slice(0, 200);
}
function Zc(e) {
  if (!e) return null;
  const n = mi.exec(e);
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
  if (r && mi.test(r))
    return r;
  const o = i("cueId");
  if (o) return `clip:${o}`;
  const c = i("clipId");
  if (c) return `clip:${c}`;
  const h = i("trackCode");
  if (h && /^[VAST][1-9]\d*$/i.test(h))
    return `track:${h.toUpperCase()}`;
  const g = i("trackId");
  if (g) {
    const v = /^trk_?([VAST][1-9]\d*)$/i.exec(g);
    if (v) return `track:${v[1].toUpperCase()}`;
    if (/sub|caption/i.test(g)) return "track:S1";
    if (/audio|bgm|sfx/i.test(g)) return "track:A1";
    if (/take|candidate/i.test(g)) return "track:T1";
    if (/video|main/i.test(g)) return "track:V1";
  }
  const u = i("zone");
  return u === "preview" || u === "split_compare" || u === "pro_inspector" || u === "timeline_tabs" ? `zone:${u}` : i("timelineId") ? "zone:timeline_tabs" : null;
}
function fr(e, n) {
  if (!e) return null;
  const s = so(e);
  if (!s || zc.has(s))
    return null;
  const a = Zc(n), i = Bc[s];
  if (i)
    return a ?? i;
  if (!Pc.has(s))
    return null;
  if (a) return a;
  const r = (n ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function Rn(e, n = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function br(e, n, s) {
  const a = s ? so(s) : void 0, i = {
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
    return Rn(o, 16);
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
function Vc(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((r, o) => no(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of n)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = Ni(r.botId) % Oa.length;
    let c = r.colorHex;
    for (let h = 0; h < Oa.length; h++) {
      const g = Oa[(o + h) % Oa.length];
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
function Kc(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function qc(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Kc(s.botId)}`
  });
}
function ss(e) {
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
      (r, o) => no(e[r].botId, e[o].botId)
    );
    let i = !1;
    for (let r = 0; r < a.length; r++) {
      const o = e[a[r]].relativeOffset;
      if (!o) {
        i = !0;
        break;
      }
      for (let c = r + 1; c < a.length; c++) {
        const h = e[a[c]].relativeOffset;
        if (!h || Math.abs(o.x - h.x) < 0.16 && Math.abs(o.y - h.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, o) => {
      const c = Ks[o % Ks.length], h = Math.floor(o / Ks.length), g = Math.min(0.92, Math.max(0.08, c.x + h * 0.04)), u = Math.min(0.88, Math.max(0.12, c.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(g.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return qc(Vc(s));
}
const Gc = {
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
function Ms(e, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function Xc(e, n, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Ms(360 + n * 110 + r * 80, 555 + o * 24, s, a);
  const c = Gc[e] ?? { x: 480 + n * 90, y: 260 };
  return Ms(c.x + (r - 0.5) * 90, c.y + (o - 0.5) * 40, s, a);
}
function Jc(e, n, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = n.targetAnchor.replace(/"/g, '\\"'), o = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (o) {
      const c = e.getBoundingClientRect(), h = o.getBoundingClientRect();
      if (h.width > 0 && h.height > 0) {
        const g = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5;
        let p = h.left - c.left + h.width * g, v = h.top - c.top + h.height * u;
        const b = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (b) {
          const N = b.getBoundingClientRect();
          if (N.width > 0 && N.height > 0) {
            const I = N.left - c.left + 12, C = Math.max(
              I,
              N.right - c.left - 36
            );
            p = Math.max(I, Math.min(C, p));
            const S = N.top - c.top + 8, D = Math.max(
              S,
              N.bottom - c.top - 24
            );
            v = Math.max(S, Math.min(D, v));
          }
        }
        return Ms(p, v, a, i);
      }
    }
  }
  return Xc(
    n.targetAnchor,
    s,
    a,
    i,
    n.relativeOffset
  );
}
function ro(e, n) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - s <= a;
}
function Yc(e, n, s) {
  const a = ss(
    e.filter((u) => ro(u, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, c = Math.max(24, r - 320), h = Math.max(24, o - 88), g = [];
  for (let u = 0; u < a.length; u++) {
    const p = a[u];
    let { x: v, y: b } = Jc(n, p, u, r, o);
    for (let N = 0; N < 6 && g.some(
      (S) => Math.abs(S.point.x - v) < 156 && Math.abs(S.point.y - b) < 42
    ); N++) {
      const C = v + 164;
      C <= c ? v = C : (v = Math.max(12, v - 164), b = Math.min(h, Math.max(12, b + (N % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: p, point: Ms(v, b, r, o) });
  }
  return g;
}
function Bd(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return ss(s);
  if (s.length === 0) return ss(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return ss(Array.from(i.values()));
}
function gr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    n[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${n[a.kind]}`);
  }
  return s;
}
const Qc = [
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
], el = [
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
function vr(e, n, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(n?.[a]))
      return !0;
  return !1;
}
function Pd(e, n) {
  const s = [], a = {};
  let i = 0;
  const r = oi(e), o = oi(n), c = new Map(r.map((y) => [y.id, y])), h = new Map(o.map((y) => [y.id, y])), g = ci(e), u = ci(n), p = g !== u;
  let v = !1;
  for (const y of o) {
    const A = c.get(y.id);
    A ? A.name !== y.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Rn(y.name, 8)}`
    }) : (y.id === u && (v = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${Rn(y.name, 8)}`
    }));
  }
  for (const y of r)
    h.has(y.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Rn(y.name, 8)}`
    });
  if (p && !v) {
    const y = h.get(u);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Rn(y?.name ?? u, 8)}`
    });
  }
  const b = p ? c.get(u) : void 0, N = p ? b?.tracks ?? [] : e.tracks, I = e.nodeGraphs, C = new Map(
    N.map((y) => [y.id, y])
  ), S = /* @__PURE__ */ new Map();
  for (const y of N)
    for (const A of y.clips)
      S.set(A.id, A);
  const D = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Set();
  for (const y of n.tracks)
    for (const A of y.clips) {
      D.set(A.id, A);
      for (const M of A.subtitleCues)
        F.add(M.id);
    }
  const V = gr(n.tracks), K = gr(N), k = new Map(
    I.map((y) => [y.id, y])
  ), B = new Map(
    n.nodeGraphs.map((y) => [y.id, y])
  );
  for (const y of n.tracks) {
    const A = C.get(y.id), M = V.get(y.id) ?? "V1", X = `track:${M}`;
    !A && y.clips.length === 0 && (a[y.id] = i++, s.push({
      targetId: y.id,
      maskTargetId: y.id,
      targetAnchor: X,
      role: y.kind === "audio" ? "audio-beat-bot" : y.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${M}`
    }));
    for (const E of y.clips) {
      const U = S.get(E.id);
      if (y.kind === "subtitle") {
        const Ne = new Map(
          (U?.subtitleCues ?? []).map((xe) => [xe.id, xe])
        );
        for (const xe of E.subtitleCues) {
          const Ae = Ne.get(xe.id);
          !U || !Ae ? (a[xe.id] = i++, s.push({
            targetId: xe.id,
            maskTargetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (xe.text !== Ae.text || JSON.stringify(xe.range) !== JSON.stringify(Ae.range)) && s.push({
            targetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "modify",
            actionBubbleZh: "更新字幕"
          });
        }
        if (U)
          for (const xe of U.subtitleCues)
            F.has(xe.id) || s.push({
              targetId: `deleted:${xe.id}`,
              targetAnchor: X,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Rn(xe.text, 8)}`
            });
        continue;
      }
      if (!U) {
        a[E.id] = i++;
        const Ne = Rn(E.name, 10);
        y.kind === "audio" ? s.push({
          targetId: E.id,
          maskTargetId: E.id,
          targetAnchor: `clip:${E.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Ne}`
        }) : y.kind === "take-candidates" ? s.push({
          targetId: E.id,
          maskTargetId: E.id,
          targetAnchor: `clip:${E.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Ne}`
        }) : s.push({
          targetId: E.id,
          maskTargetId: E.id,
          targetAnchor: `clip:${E.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Ne}`
        });
        continue;
      }
      const T = Rn(E.name, 10), q = JSON.stringify(E.mediaRef) !== JSON.stringify(U.mediaRef) || E.activeTakeId !== U.activeTakeId || JSON.stringify(E.takes) !== JSON.stringify(U.takes), le = JSON.stringify(E.transitionIn) !== JSON.stringify(U.transitionIn) || JSON.stringify(E.transitionOut) !== JSON.stringify(U.transitionOut), oe = JSON.stringify(E.motion3D) !== JSON.stringify(U.motion3D) || JSON.stringify(E.metadata?.commercialMotion) !== JSON.stringify(U.metadata?.commercialMotion) || JSON.stringify(E.metadata?.programmaticMotion) !== JSON.stringify(U.metadata?.programmaticMotion), se = vr(
        U.metadata,
        E.metadata,
        Qc
      ) || JSON.stringify(E.beatMarkers) !== JSON.stringify(U.beatMarkers), ie = (Ne) => Ne ? Ne.nodes.filter(
        (xe) => xe.kind !== "color_grade" && xe.kind !== "lut_3d"
      ) : null, fe = E.nodeGraphId !== U.nodeGraphId || JSON.stringify(
        U.nodeGraphId ? ie(k.get(U.nodeGraphId)) : null
      ) !== JSON.stringify(
        E.nodeGraphId ? ie(B.get(E.nodeGraphId)) : null
      ), G = JSON.stringify(E.postprocessing) !== JSON.stringify(U.postprocessing) || JSON.stringify(E.mathExplainer) !== JSON.stringify(U.mathExplainer) || vr(
        U.metadata,
        E.metadata,
        el
      ) || fe, be = E.name !== U.name, Re = JSON.stringify(E.timelineStart) !== JSON.stringify(U.timelineStart) || JSON.stringify(E.sourceRange) !== JSON.stringify(U.sourceRange) || E.enabled !== U.enabled || JSON.stringify(E.markers) !== JSON.stringify(U.markers);
      if (q || le || oe || se || G || be || Re) {
        let Ne = y.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `调整 ${T}`;
        q ? (Ne = y.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `替换镜头 ${T}`) : le ? (Ne = "edit-export-bot", xe = "添加转场动效") : oe ? (Ne = "edit-export-bot", xe = "应用动效参数") : se ? (Ne = "audio-beat-bot", xe = `调整音频 ${T}`) : G ? (Ne = "visual-grade-bot", xe = `调整效果 ${T}`) : be && (Ne = "director-bot", xe = `重命名 ${T}`), s.push({
          targetId: E.id,
          targetAnchor: `clip:${E.id}`,
          role: Ne,
          kind: "modify",
          actionBubbleZh: xe
        });
      }
    }
  }
  for (const y of N) {
    if (y.kind === "subtitle") continue;
    const A = V.get(y.id) ?? K.get(y.id) ?? "V1";
    for (const M of y.clips)
      D.has(M.id) || s.push({
        targetId: `deleted:${M.id}`,
        targetAnchor: `track:${A}`,
        role: y.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Rn(M.name, 10)}`
      });
  }
  const H = /* @__PURE__ */ new Map();
  for (const y of I)
    for (const A of y.nodes)
      (A.kind === "color_grade" || A.kind === "lut_3d") && H.set(`${y.id}:${A.id}`, A.params);
  let P = !1, J = JSON.stringify(e.luts) !== JSON.stringify(n.luts), w = J ? "应用 LUT 调色" : "更新调色";
  for (const y of n.nodeGraphs)
    for (const A of y.nodes) {
      if (A.kind !== "color_grade" && A.kind !== "lut_3d") continue;
      const M = H.get(`${y.id}:${A.id}`);
      if (JSON.stringify(M) !== JSON.stringify(A.params)) {
        if (P = !0, A.kind === "lut_3d")
          J = !0, w = "应用 LUT 调色";
        else if (A.kind === "color_grade") {
          const X = Number(A.params.temperature ?? 0), E = Number(M?.temperature ?? 0);
          X > E ? w = "应用暖色调" : X < E ? w = "应用冷色调" : J || (w = "调整调色参数");
        }
      }
    }
  return (P || J) && s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    kind: "zone",
    actionBubbleZh: w
  }), n.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    kind: "zone",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: a };
}
function es(e, n, s, a) {
  const i = a?.find((h) => h.botId === e)?.displayName, r = s?.trim(), c = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return c && c !== e ? c : ya[n].displayNameZh;
}
function xr(e) {
  const n = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return n ? `✓ 已落轨 ${Rn(n, 12)}` : "✓ 已落轨";
}
function yr(e, n = ui) {
  if (e.length <= n) return e;
  const s = n - 1, a = e.slice(0, s), i = e.slice(s), r = i[i.length - 1], o = [];
  for (const c of i)
    c.maskTargetIds ? o.push(...c.maskTargetIds) : c.maskTargetId && o.push(c.maskTargetId);
  return a.push({
    ...r,
    ...o.length > 0 ? { maskTargetIds: o } : {}
  }), a;
}
class zd {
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
    const i = fi(
      n.argsPreview ?? n.detail
    ), r = i || n.label, o = fr(n.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const c = this.discoveredBots.find((p) => p.botId === a), h = c ? `${c.role ?? ""} ${c.displayName}` : void 0, g = qs(a, h), u = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: n.displayName,
      role: g,
      targetAnchor: o,
      actionBubbleZh: br(
        n.label ?? i,
        g,
        n.toolName
      ),
      timestampMs: n.timestampMs ?? u
    }), this.recompute(u, s);
  }
  startChoreography(n, s, a = !0) {
    if (this.disposed || n.steps.length === 0) return;
    if (this.isReducedMotion() || this.paused) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const i = Date.now(), r = this.annotateStepsWithActor(n.steps, s);
    if (this.activeChoreo) {
      const u = this.activeChoreo;
      s?.bots?.length && (u.actor = {
        ...u.actor ?? {},
        bots: s.bots
      });
      const p = u.phase === "dwelling", v = u.steps.length, b = [...u.steps];
      let N = Object.keys(u.enteringTargets).length;
      for (const I of r) {
        const S = (I.maskTargetIds ?? (I.maskTargetId ? [I.maskTargetId] : [])).filter(
          (F) => !u.revealedSet.has(F) && u.activeTargetId !== F
        );
        if (!(b.slice(u.stepIndex).some(
          (F) => F.targetId === I.targetId && F.kind === I.kind && F.actionBubbleZh === I.actionBubbleZh
        ) && S.length === 0)) {
          for (const F of S)
            u.pendingSet.add(F), u.enteringTargets[F] === void 0 && (u.enteringTargets[F] = N++);
          b.push({
            ...I,
            maskTargetId: S[0],
            maskTargetIds: S.length > 0 ? S : void 0
          });
        }
      }
      if (b.length === v)
        return;
      if (b.length > ui) {
        const I = b.slice(0, u.stepIndex + 1), C = yr(
          b.slice(u.stepIndex + 1),
          Math.max(1, ui - I.length)
        );
        u.steps = [...I, ...C];
      } else
        u.steps = b;
      p && v < u.steps.length && (u.phase = "stepping", u.dwellStartedAtMs = void 0, u.stepIndex = v, this.activateCurrentStep(u), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = yr([...r]), c = { ...n.enteringTargets }, h = /* @__PURE__ */ new Set();
    for (const u of o) {
      const p = u.maskTargetIds ?? (u.maskTargetId ? [u.maskTargetId] : []);
      for (const v of p)
        h.add(v);
    }
    const g = {
      steps: o,
      enteringTargets: c,
      pendingSet: h,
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
          actorDisplayName: es(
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
          actorDisplayName: c.displayName ?? es(c.botId, o.role, void 0, r)
        };
      const h = r.find(
        (g) => g.origin === "orca_real_bot" && qs(g.botId, `${g.role ?? ""} ${g.displayName}`) === o.role
      );
      return h ? {
        ...o,
        actorBotId: h.botId,
        actorDisplayName: h.displayName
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
      const g = Math.max(120, mr - i);
      return Math.min(Zs, g);
    }
    const r = Math.max(1, a - n.stepIndex), o = Math.max(
      r * 40,
      mr - Zs - i
    ), c = Math.floor(o / r), h = a > 8 ? Fc : Dc;
    return Math.max(40, Math.min(h, c));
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
      const h = a.get(o);
      if (h && h.state !== "working") continue;
      const g = c.turnTrace?.state;
      if (g !== "working" && g !== "thinking") continue;
      const u = c.turnTrace?.activitySteps ?? [], p = c.turnTrace?.toolCalls ?? [], v = [...u].reverse().find((B) => B.kind === "tool" && B.state === "running"), b = [...p].reverse().find((B) => B.status === "running");
      if (!v && !b) continue;
      const N = v?.toolName ?? b?.toolName, I = v?.detail ?? b?.argsPreview ?? v?.label ?? b?.outputSummary, C = fr(N, I);
      if (!C) continue;
      const S = Oc(c);
      if (S === void 0) continue;
      const D = Math.min(S, n);
      if (!h && n - D > Ns) continue;
      const F = i.get(o), V = F ? `${F.role ?? ""} ${F.displayName}` : void 0, K = qs(o, V), k = h?.state === "working";
      r.set(o, {
        botId: o,
        role: K,
        displayNameZh: es(
          o,
          K,
          c.senderName,
          this.discoveredBots
        ),
        colorHex: Gs(o),
        status: "working",
        targetAnchor: C,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: br(
          v?.label ?? I,
          K,
          N
        ),
        updatedAtIso: k ? new Date(n).toISOString() : new Date(D).toISOString(),
        ttlMs: k ? Vs : Ns
      });
    }
    for (const [o, c] of this.liveToolEvents.entries()) {
      const h = a.get(o);
      h && h.state !== "working" || n - c.timestampMs > Ns || r.set(o, {
        botId: o,
        role: c.role,
        displayNameZh: es(
          o,
          c.role,
          c.displayName,
          this.discoveredBots
        ),
        colorHex: Gs(o),
        status: "working",
        targetAnchor: c.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: c.actionBubbleZh,
        updatedAtIso: new Date(Math.min(c.timestampMs, n)).toISOString(),
        ttlMs: h?.state === "working" ? Vs : Ns
      });
    }
    return Array.from(r.values());
  }
  buildChoreographyCursors(n) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = s.phase === "dwelling", r = new Date(
      i ? s.dwellStartedAtMs ?? n : n
    ).toISOString(), o = s.actor?.botId, c = s.actor?.bots ?? this.discoveredBots, h = s.steps[0].role, g = /* @__PURE__ */ new Map();
    for (let v = 0; v <= s.stepIndex; v++) {
      const b = s.steps[v], N = !!o && o !== "bot" && (b.role === h || s.steps.length === 1), I = b.actorBotId ?? (N ? o : b.role);
      g.set(I, b);
    }
    const u = a.actorBotId ?? (o && o !== "bot" && (a.role === h || s.steps.length === 1) ? o : a.role), p = [];
    for (const [v, b] of g.entries()) {
      const N = es(
        v,
        b.role,
        b.actorDisplayName ?? (v === o ? s.actor?.displayName : void 0),
        c
      ), I = v === u, C = i && I || i ? xr(b.actionBubbleZh) : b.actionBubbleZh;
      p.push({
        botId: v,
        role: b.role,
        displayNameZh: N,
        colorHex: Gs(v),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: I && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: C,
        updatedAtIso: r,
        ttlMs: i ? Zs : Vs
      });
    }
    return p;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const v of a) r.set(v.botId, v);
    for (const v of i) r.set(v.botId, v);
    const o = ss(Array.from(r.values())), c = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, h = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], g = this.activeChoreo ? this.activeChoreo.activeTargetId : null, u = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], p = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(c) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(h) || this.cachedActiveTargetId !== g || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(u);
    this.cachedPresence = o, this.cachedEnteringTargets = c, this.cachedPendingTargetIds = h, this.cachedActiveTargetId = g, this.cachedRevealedTargetIds = u, s && p && this.onChange();
  }
}
const oo = "ovs.workbench.layout.v1", co = 356, ga = 304, tl = 580, lo = 312, va = 240, nl = 540, uo = 260, Js = 168, al = 52, is = 8, mo = 42, sl = 360, il = 260, rl = 300, ho = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Kt(e, n, s) {
  const a = Math.max(n, s), i = Math.round(e);
  return Math.max(n, Math.min(a, i));
}
function po(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function ol(e, n, s) {
  const a = (n ? is : 0) + (s ? is : 0), o = (n ? ga : 0) + (s ? va : mo) + a, c = Math.min(
    sl,
    Math.max(il, e - o)
  );
  return e < 480 ? Math.min(c, Math.max(180, Math.floor(e * 0.45))) : c;
}
function Ys(e, n, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, o = a?.leftHubActive ?? !0, c = a?.rightDrawerOpen ?? !0, h = (o ? is : 0) + (c ? is : 0), g = ol(
    i,
    o,
    c
  ), u = Math.max(
    180,
    Math.min(tl, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(nl, Math.floor(i * 0.4))
  );
  let v, b, N, I, C, S;
  if (o && c) {
    const H = Math.max(
      0,
      Math.floor(i - h - g)
    ), P = Math.min(ga, u), J = Math.min(va, p);
    v = Kt(s.leftHubWidth, P, u), b = Kt(
      s.rightDrawerWidth,
      J,
      p
    );
    let w = v + b - H;
    if (w > 0) {
      const M = Math.max(0, b - J), X = Math.min(w, M);
      b -= X, w -= X;
    }
    if (w > 0) {
      const M = Math.max(0, v - P), X = Math.min(w, M);
      v -= X, w -= X;
    }
    if (w > 0) {
      const M = Math.min(w, Math.max(0, b - 160));
      b -= M, w -= M;
    }
    if (w > 0) {
      const M = Math.min(w, Math.max(0, v - 180));
      v -= M, w -= M;
    }
    if (w > 0) {
      const M = Math.min(w, b);
      b -= M, w -= M, v = Math.max(0, v - w);
    }
    const y = Math.max(
      0,
      Math.floor(i - b - h - g)
    ), A = Math.max(
      0,
      Math.floor(i - v - h - g)
    );
    I = Math.max(v, Math.min(u, y)), N = Math.min(ga, I), S = Math.max(b, Math.min(p, A)), C = Math.min(va, S);
  } else if (o) {
    const H = Math.max(
      0,
      Math.floor(
        i - mo - h - g
      )
    );
    I = Math.max(
      Math.min(ga, H),
      Math.min(u, H)
    ), N = Math.min(ga, I), v = Kt(s.leftHubWidth, N, I), S = p, C = Math.min(va, S), b = Kt(s.rightDrawerWidth, C, S);
  } else if (c) {
    const H = Math.max(
      0,
      Math.floor(i - h - g)
    );
    S = Math.max(
      Math.min(va, H),
      Math.min(p, H)
    ), C = Math.min(va, S), b = Kt(s.rightDrawerWidth, C, S), I = u, N = Math.min(ga, I), v = Kt(s.leftHubWidth, N, I);
  } else
    I = u, N = Math.min(ga, I), v = Kt(s.leftHubWidth, N, I), S = p, C = Math.min(va, S), b = Kt(s.rightDrawerWidth, C, S);
  const D = al + is, F = Math.max(
    0,
    Math.floor(r - D - Js)
  ), V = Math.min(
    rl,
    F
  ), K = Math.max(
    Js,
    Math.floor(r - D - V)
  ), k = Math.min(Js, K), B = Kt(
    s.timelineHeight,
    k,
    K
  );
  return {
    leftHubWidth: v,
    rightDrawerWidth: b,
    timelineHeight: B,
    bounds: {
      leftMin: N,
      leftMax: I,
      rightMin: C,
      rightMax: S,
      timelineMin: k,
      timelineMax: K
    }
  };
}
function cl() {
  const e = {
    leftHubWidth: co,
    rightDrawerWidth: lo,
    timelineHeight: uo,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(oo);
    if (!n) return e;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, c = po(a.trackDensity) ? a.trackDensity : e.trackDensity;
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
function ll(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        oo,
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
function kr() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Ld(e, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [i, r] = d.useState(
    () => cl()
  ), [o, c] = d.useState(() => kr()), [h, g] = d.useState("none"), [u, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const X = () => {
      const T = e.current?.getBoundingClientRect(), q = kr(), le = T && Number.isFinite(T.width) && T.width > 0 ? Math.round(T.width) : q.width, oe = T && Number.isFinite(T.height) && T.height > 0 ? Math.round(T.height) : q.height;
      c(
        (se) => se.width === le && se.height === oe ? se : { width: le, height: oe }
      );
    };
    X(), window.addEventListener("resize", X);
    let E = null;
    return typeof ResizeObserver < "u" && e.current && (E = new ResizeObserver((U) => {
      const T = U[0];
      if (!T) return;
      const { width: q, height: le } = T.contentRect;
      if (q > 0 && le > 0) {
        const oe = Math.round(q), se = Math.round(le);
        c(
          (ie) => ie.width === oe && ie.height === se ? ie : { width: oe, height: se }
        );
      }
    }), E.observe(e.current)), () => {
      window.removeEventListener("resize", X), E?.disconnect();
    };
  }, [e]);
  const v = d.useMemo(
    () => Ys(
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: I, timelineHeight: C } = v, S = i.trackDensity, D = ho[S], F = d.useCallback(
    (X) => {
      r((E) => {
        const U = X(E);
        return ll(U), U;
      });
    },
    []
  ), V = d.useCallback(
    (X) => {
      Number.isFinite(X) && F((E) => {
        const U = Ys(
          o.width,
          o.height,
          {
            leftHubWidth: E.leftHubWidth,
            rightDrawerWidth: E.rightDrawerWidth,
            timelineHeight: E.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), T = Kt(
          X,
          U.bounds.leftMin,
          U.bounds.leftMax
        ), q = s && a && E.rightDrawerWidth > U.rightDrawerWidth ? U.rightDrawerWidth : E.rightDrawerWidth;
        return E.leftHubWidth === T && E.rightDrawerWidth === q ? E : { ...E, leftHubWidth: T, rightDrawerWidth: q };
      });
    },
    [o.width, o.height, s, a, F]
  ), K = d.useCallback(() => {
    V(co);
  }, [V]), k = d.useCallback(
    (X) => {
      Number.isFinite(X) && F((E) => {
        const U = Ys(
          o.width,
          o.height,
          {
            leftHubWidth: E.leftHubWidth,
            rightDrawerWidth: E.rightDrawerWidth,
            timelineHeight: E.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), T = Kt(
          X,
          U.bounds.rightMin,
          U.bounds.rightMax
        ), q = s && a && E.leftHubWidth > U.leftHubWidth ? U.leftHubWidth : E.leftHubWidth;
        return E.rightDrawerWidth === T && E.leftHubWidth === q ? E : { ...E, leftHubWidth: q, rightDrawerWidth: T };
      });
    },
    [o.width, o.height, s, a, F]
  ), B = d.useCallback(() => {
    k(lo);
  }, [k]), H = d.useCallback(
    (X) => {
      if (!Number.isFinite(X)) return;
      const E = Kt(
        X,
        b.timelineMin,
        b.timelineMax
      );
      F(
        (U) => U.timelineHeight === E ? U : { ...U, timelineHeight: E }
      );
    },
    [b.timelineMin, b.timelineMax, F]
  ), P = d.useCallback(() => {
    const X = Kt(
      uo,
      b.timelineMin,
      b.timelineMax
    );
    F((E) => ({ ...E, timelineHeight: X }));
  }, [b.timelineMin, b.timelineMax, F]), J = d.useCallback(
    (X) => {
      po(X) && F(
        (E) => E.trackDensity === X ? E : { ...E, trackDensity: X }
      );
    },
    [F]
  ), w = d.useCallback(() => {
    g((X) => X === "preview" ? "none" : "preview");
  }, []), y = d.useCallback(() => {
    g((X) => X === "timeline" ? "none" : "timeline");
  }, []), A = d.useCallback(() => {
    g("none");
  }, []), M = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${I}px`,
      "--aio-timeline-height": `${C}px`,
      "--aio-track-row-height": `${D}px`
    }),
    [N, I, C, D]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: I,
    timelineHeight: C,
    trackDensity: S,
    trackRowHeight: D,
    bounds: b,
    expandedZone: h,
    isResizing: u,
    layoutStyle: M,
    setLeftHubWidth: V,
    resetLeftHubWidth: K,
    setRightDrawerWidth: k,
    resetRightDrawerWidth: B,
    setTimelineHeight: H,
    resetTimelineHeight: P,
    setTrackDensity: J,
    toggleExpandPreview: w,
    toggleExpandTimeline: y,
    restoreExpandedZone: A,
    setIsResizing: p
  };
}
const Nr = 8, Cr = 10, js = "data-ovs-preview-media-host";
function dl() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${js}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(js, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function xa(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = dl();
  i && e.parentElement !== i && i.appendChild(e);
}
function ul(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(js) === "true" && n.childElementCount === 0 && n.remove());
}
function bi(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function aa(e) {
  bi(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  ul(e);
}
function Ir(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class ml {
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), aa(i.element), !0) : !1;
  }
  acquire(n, s, a, i) {
    const r = this.entries.find((p) => p.ownerId === n);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((p) => p.id !== r.id), aa(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, xa(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(n);
    const o = this.entries.filter((p) => p.ownerId === null && p.kind === a && p.url === s).sort((p, v) => v.lastUsedSeq - p.lastUsedSeq);
    for (const p of o)
      p.element.error !== null && (this.entries = this.entries.filter((v) => v.id !== p.id), aa(p.element));
    const c = this.entries.filter((p) => p.ownerId === null && p.kind === a && p.url === s).sort((p, v) => v.lastUsedSeq - p.lastUsedSeq)[0];
    if (c)
      return this.poolHits += 1, c.ownerId = n, c.lastUsedSeq = ++this.seqCounter, bi(c.element), c.element.playbackRate = 1, xa(c.element, a, i?.clipId, i?.role), { entry: c, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const h = a === "video" ? Nr : Cr;
    for (; this.countKind(a) >= h && this.evictOne(a, !0); )
      ;
    const g = document.createElement(a);
    g.crossOrigin = "anonymous", g.preload = "auto", g.playbackRate = 1, a === "video" && (g.playsInline = !0), xa(g, a, i?.clipId, i?.role);
    const u = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: g,
      ownerId: n,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(u), g.src = s, { entry: u, hit: !1, reusedSameOwner: !1 };
  }
  release(n) {
    const s = this.entries.find((a) => a.ownerId === n);
    if (s) {
      bi(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, xa(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(n, s, a, i) {
    const r = this.entries.find((u) => u.kind === a && u.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((u) => u.id !== r.id), aa(r.element);
      else {
        if (r.pinnedBy.add(n), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const u = Ir(r.element, i);
          Math.abs(r.element.currentTime - u) > 0.05 && (r.element.currentTime = u);
        }
        return;
      }
    const o = a === "video" ? Nr : Cr;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const c = document.createElement(a);
    c.crossOrigin = "anonymous", c.preload = "auto", c.muted = !0, c.playbackRate = 1, a === "video" && (c.playsInline = !0), xa(c, a, void 0, "lookahead");
    const h = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: c,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([n]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(h);
    const g = () => {
      if (h.ownerId === null && c.readyState >= 1) {
        const u = Ir(c, i);
        Math.abs(c.currentTime - u) > 2e-3 && (c.currentTime = u);
      }
    };
    c.onloadedmetadata = g, c.src = s, c.readyState >= 1 && g();
  }
  syncLookaheadPins(n) {
    const s = new Set(n.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const i of a.pinnedBy)
        s.has(i) || a.pinnedBy.delete(i);
      a.ownerId === null && xa(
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
      i.url === n ? (aa(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(n) {
    const s = this.entries.findIndex((i) => i.ownerId === n);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (aa(a.element), !0) : !1;
  }
  pruneUnusedUrls(n) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !n.has(a.url) ? aa(a.element) : s.push(a);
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
      aa(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${js}="true"]`).forEach((n) => n.remove());
  }
}
const Me = new ml();
function Ci(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const ia = /^ovs-media:\/\/local\/[a-f0-9]+$/, fo = [400, 1200, 2500], hl = fo.length;
function pl(e) {
  if (typeof e == "string")
    return ia.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const n = e, s = typeof n.playbackUrl == "string" && ia.test(n.playbackUrl) ? n.playbackUrl : null, a = typeof n.cause == "string" ? n.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function Ii(e, n, s, a) {
  const i = d.useRef(/* @__PURE__ */ new Map()), r = d.useRef(!0), o = d.useRef(a), [c, h] = d.useState({}), g = d.useRef({ invalidateFn: e, resolveFn: n });
  g.current = { invalidateFn: e, resolveFn: n };
  const u = d.useCallback(() => {
    for (const C of i.current.values())
      C.timer !== null && (clearTimeout(C.timer), C.timer = null), C.gen += 1, C.inFlight = !1;
    i.current.clear();
  }, []);
  d.useEffect(() => (r.current = !0, () => {
    r.current = !1, u();
  }), [u]), d.useEffect(() => {
    o.current !== a && (o.current = a, u(), h({}), s({}));
  }, [a, u, s]);
  const p = d.useCallback(
    (C) => {
      const S = /* @__PURE__ */ new Set();
      for (const D of C) {
        if (!D.uri) continue;
        const F = `${D.clipId}\0${D.uri}`;
        S.add(F);
        let V = i.current.get(F);
        V || (V = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(F, V)), D.url && ia.test(D.url) && (V.lastNonEmptyUrl !== void 0 && V.lastNonEmptyUrl !== D.url ? V.autoRetryResolvedUrl === D.url ? (V.autoRetryResolvedUrl = void 0, V.lastNonEmptyUrl = D.url) : (V.timer !== null && (clearTimeout(V.timer), V.timer = null), V.gen += 1, V.attempt = 0, V.inFlight = !1, V.exhausted = !1, V.autoRetryResolvedUrl = void 0, V.lastNonEmptyUrl = D.url) : V.lastNonEmptyUrl === void 0 && (V.lastNonEmptyUrl = D.url));
      }
      for (const [D, F] of i.current.entries())
        S.has(D) || (F.timer !== null && (clearTimeout(F.timer), F.timer = null), F.gen += 1, F.inFlight = !1, i.current.delete(D));
    },
    []
  ), v = d.useCallback((C, S) => {
    if (!S) return !1;
    const D = i.current.get(`${C}\0${S}`);
    return D ? D.timer !== null || D.inFlight || D.exhausted : !1;
  }, []), b = d.useCallback((C, S) => {
    if (!S) return;
    const D = i.current.get(`${C}\0${S}`);
    D && (D.timer !== null && (clearTimeout(D.timer), D.timer = null), D.attempt = 0, D.inFlight = !1, D.exhausted = !1, D.autoRetryResolvedUrl = void 0);
  }, []), N = d.useCallback((C, S) => {
    if (!S) return;
    const D = i.current.get(`${C}\0${S}`);
    D && (D.timer !== null && (clearTimeout(D.timer), D.timer = null), D.gen += 1, D.attempt = 0, D.inFlight = !1, D.exhausted = !1, D.autoRetryResolvedUrl = void 0);
  }, []), I = d.useCallback(
    (C, S, D, F, V) => {
      if (!S) {
        V?.();
        return;
      }
      const K = `${C}\0${S}`;
      let k = i.current.get(K);
      if (k || (k = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(K, k)), k.timer !== null || k.inFlight) return;
      if (k.exhausted || k.attempt >= hl) {
        k.exhausted = !0, V?.();
        return;
      }
      const { invalidateFn: B, resolveFn: H } = g.current;
      if (!B && !H) {
        k.exhausted = !0, V?.();
        return;
      }
      const P = fo[k.attempt];
      k.attempt += 1;
      const J = k.gen;
      k.timer = setTimeout(() => {
        if (k.timer = null, !r.current || k.gen !== J) return;
        const { invalidateFn: w, resolveFn: y } = g.current, A = w ? w(S, { forceRefresh: !0 }) : y ? y(S) : null;
        if (!A) {
          k.exhausted = !0, V?.();
          return;
        }
        k.inFlight = !0, A.then(
          (M) => {
            if (!r.current || k.gen !== J) return;
            k.inFlight = !1;
            const X = pl(M);
            if (X.playbackUrl) {
              k.autoRetryResolvedUrl = X.playbackUrl, (!F || !w) && s(
                (E) => E[D] === X.playbackUrl ? E : { ...E, [D]: X.playbackUrl }
              ), h((E) => ({ ...E, [C]: (E[C] ?? 0) + 1 }));
              return;
            }
            if (X.cause === "unauthorized") {
              k.exhausted = !0, V?.();
              return;
            }
            X.cause !== "transcoding" && I(C, S, D, F, V);
          },
          () => {
            !r.current || k.gen !== J || (k.inFlight = !1, I(C, S, D, F, V));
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
    scheduleRetry: I
  };
}
function Si(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function fl(e) {
  const n = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return n.includes("UNAUTHORIZED") || n.includes("SANDBOX_VIOLATION") || n.includes("INVALID_FILE_PATH") || n.includes("EACCES") || n.includes("EPERM") ? "unauthorized" : n.includes("ENOENT") || n.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function Sr(e) {
  const n = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function bo(e, n, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && n?.({ status: "playing" });
      },
      (a) => {
        s && n?.(Sr(a));
      }
    );
  } catch (a) {
    s && n?.(Sr(a));
  }
}
function wi(e, n) {
  return e ? ye(e.sourceRange.startTime) + Math.min(Math.max(0, ye(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function wr(e, n, s, a, i, r, o, c, h, g = !1, u) {
  const p = `decoded_${d.useId()}`, v = Ci(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", N = v ? o?.[v] : void 0, [I, C] = d.useState(), S = N ?? (I?.uri === v && I?.projectFilePath === h ? I?.url : void 0), [D, F] = d.useState(), V = d.useRef(null), K = wi(e, n), k = u?.volume ?? 1, B = u?.onAudioStatus, H = u?.retrySignal ?? 0, P = u?.mediaReloadSignal ?? 0, J = u?.suppressAutoResolve === !0, w = u?.zeroCopy === !0, y = d.useRef({
    sourceTime: K,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: B,
    onReadyChange: u?.onReadyChange,
    onFrameAvailable: u?.onFrameAvailable,
    onError: u?.onError,
    onGetImageDataCall: u?.onGetImageDataCall,
    liveHandleRef: u?.liveHandleRef,
    clipId: e?.id
  });
  return y.current = {
    sourceTime: K,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: B,
    onReadyChange: u?.onReadyChange,
    onFrameAvailable: u?.onFrameAvailable,
    onError: u?.onError,
    onGetImageDataCall: u?.onGetImageDataCall,
    liveHandleRef: u?.liveHandleRef,
    clipId: e?.id
  }, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []), d.useEffect(() => {
    if (!v || N || !c || J) return;
    let A = !0;
    return c(v).then((M) => {
      if (A) {
        if (!M || !ia.test(M)) {
          C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
            uri: v,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        C({ uri: v, url: M, projectFilePath: h });
      }
    }).catch((M) => {
      A && (C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
        uri: v,
        kind: b ? "image" : "video",
        cause: fl(M),
        message: M instanceof Error ? M.message : String(M)
      }));
    }), () => {
      A = !1;
    };
  }, [v, N, c, h, J, b]), d.useEffect(() => {
    if (!S || !ia.test(S)) {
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
      if (se.crossOrigin = "anonymous", w) {
        let G = !1;
        const be = () => {
          G || se.naturalWidth > 0 && se.naturalHeight > 0 && (G = !0, y.current.liveHandleRef && (y.current.liveHandleRef.current = {
            clipId: y.current.clipId,
            url: S,
            kind: "image",
            element: se,
            ready: !0
          }), y.current.onReadyChange?.(!0), y.current.onFrameAvailable?.());
        };
        return y.current.liveHandleRef && (y.current.liveHandleRef.current = {
          clipId: y.current.clipId,
          url: S,
          kind: "image",
          element: se,
          ready: !1
        }), se.onload = be, se.onerror = () => {
          C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({ uri: v, url: S, kind: "image", cause: "decode_failed" });
        }, y.current.onReadyChange?.(!1), se.src = S, se.complete && se.naturalWidth > 0 && be(), () => {
          se.onload = null, se.onerror = null, se.removeAttribute("src"), y.current.liveHandleRef?.current?.element === se && (y.current.liveHandleRef.current = null);
        };
      }
      const ie = document.createElement("canvas");
      ie.width = i, ie.height = r;
      const fe = ie.getContext("2d", { willReadFrequently: !0 });
      return fe ? (se.onload = () => {
        const G = se.naturalWidth, be = se.naturalHeight;
        if (!G || !be) return;
        const Re = Math.min(i / G, r / be);
        g ? fe.clearRect(0, 0, i, r) : (fe.fillStyle = "#000", fe.fillRect(0, 0, i, r)), fe.drawImage(se, (i - G * Re) / 2, (r - be * Re) / 2, G * Re, be * Re), y.current.onGetImageDataCall?.(), F({ url: S, frame: fe.getImageData(0, 0, i, r) });
      }, se.onerror = () => {
        C(void 0), y.current.onError?.({ uri: v, url: S, kind: "image", cause: "decode_failed" });
      }, se.src = S, () => {
        se.onload = null, se.onerror = null, se.removeAttribute("src");
      }) : void 0;
    }
    const { entry: A } = Me.acquire(p, S, "video", {
      clipId: y.current.clipId,
      role: g ? "overlay" : "primary"
    }), M = A.element;
    if (V.current = M, w) {
      let se = !1;
      const ie = (G = !1) => {
        const be = M.readyState >= 2 && !M.seeking;
        y.current.liveHandleRef && (y.current.liveHandleRef.current = {
          clipId: y.current.clipId,
          url: S,
          kind: "video",
          element: M,
          ready: be
        }), be && !se && (se = !0, y.current.onReadyChange?.(!0)), G && be && y.current.onFrameAvailable?.();
      }, fe = () => {
        ie(!0), y.current.playing && M.paused && Ot(M, y.current);
      };
      return M.onloadedmetadata = () => {
        Ot(M, y.current, !0), ie(!1);
      }, M.onloadeddata = fe, M.oncanplay = fe, M.onseeked = () => ie(!0), M.onerror = () => {
        se = !1, Me.evictByUrl(S), C(void 0), y.current.liveHandleRef?.current?.element === M && (y.current.liveHandleRef.current = null), y.current.onReadyChange?.(!1), y.current.onError?.({ uri: v, url: S, kind: "video", cause: "decode_failed" });
      }, Ot(M, y.current, !0), ie(!1), se || y.current.onReadyChange?.(!1), () => {
        V.current = null, y.current.liveHandleRef?.current?.element === M && (y.current.liveHandleRef.current = null), Me.release(p), y.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const X = document.createElement("canvas");
    X.width = i, X.height = r;
    const E = X.getContext("2d", { willReadFrequently: !0 });
    if (!E) {
      Me.release(p);
      return;
    }
    const U = (se, ie, fe) => {
      if (!ie || !fe) return;
      const G = Math.min(i / ie, r / fe);
      g ? E.clearRect(0, 0, i, r) : (E.fillStyle = "#000", E.fillRect(0, 0, i, r)), E.drawImage(se, (i - ie * G) / 2, (r - fe * G) / 2, ie * G, fe * G), y.current.onGetImageDataCall?.(), F({ url: S, frame: E.getImageData(0, 0, i, r) });
    };
    let T;
    const q = () => {
      !M.seeking && M.readyState >= 2 && (U(M, M.videoWidth, M.videoHeight), y.current.onFrameAvailable?.());
    }, le = () => {
      V.current === M && (q(), T = M.requestVideoFrameCallback(le));
    }, oe = () => {
      y.current.playing && M.paused && Ot(M, y.current);
    };
    return M.onloadedmetadata = () => Ot(M, y.current, !0), M.onloadeddata = () => {
      q(), oe();
    }, M.oncanplay = () => {
      q(), oe();
    }, M.onseeked = q, M.onerror = () => {
      Me.evictByUrl(S), C(void 0), y.current.onError?.({ uri: v, url: S, kind: "video", cause: "decode_failed" });
    }, M.requestVideoFrameCallback ? T = M.requestVideoFrameCallback(le) : M.ontimeupdate = q, Ot(M, y.current, !0), M.readyState >= 2 && q(), () => {
      V.current = null, T !== void 0 && M.cancelVideoFrameCallback(T), Me.release(p), y.current.onAudioStatus?.({ status: "idle" });
    };
  }, [p, S, b, i, r, g, w, P]), d.useEffect(() => {
    V.current && (e?.id && xa(V.current, "video", e.id, g ? "overlay" : "primary"), w && y.current.liveHandleRef?.current?.element === V.current && (y.current.liveHandleRef.current = {
      ...y.current.liveHandleRef.current,
      clipId: e?.id,
      ready: V.current.readyState >= 2
    }), Ot(V.current, y.current));
  }, [S, e?.id, K, s, a, k, H, g, w]), w ? void 0 : D?.url === S ? D?.frame : void 0;
}
function bl(e, n, s, a, i, r = !0, o, c, h, g) {
  const u = d.useId(), [p, v] = d.useState({}), b = Ii(
    h,
    a,
    v,
    g ?? i ?? ""
  ), N = d.useRef([]), I = d.useRef(/* @__PURE__ */ new Map()), C = d.useRef({ playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: h });
  C.current = { playing: n, onAnyReady: o, onFrameAvailable: c, onInvalidatePlaybackUrl: h }, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const S = r ? e.map((k) => {
    const B = Ci(k.clip) ? k.clip.mediaRef.uri : Si(k.clip, s), H = `${i ?? ""}::${B ?? ""}`, P = B ? s?.[B] ?? p[H] : void 0, J = wi(k.clip, k.sourceOffset), w = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: B, cacheKey: H, url: P, sourceTime: J, reloadNonce: w };
  }) : [], D = S.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(S);
  }, [D, b.syncSpecs]);
  const F = S.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !F) return;
    let k = !0;
    for (const B of S) {
      if (!B.uri || B.url || b.isRetryingOrExhausted(B.clipId, B.uri)) continue;
      const { uri: H, cacheKey: P } = B;
      a(H).then((J) => {
        !k || !J || v((w) => w[P] === J ? w : { ...w, [P]: J });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [a, F]);
  const V = S.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|"), K = () => {
    const k = [];
    for (const B of S) {
      const H = I.current.get(B.clip.id);
      H && k.push({
        clipId: B.clip.id,
        url: H.url,
        kind: H.kind,
        element: H.element,
        ready: H.ready
      });
    }
    N.current = k;
  };
  return d.useEffect(() => {
    const k = I.current, B = /* @__PURE__ */ new Set();
    for (const H of S) {
      if (!H.url || !ia.test(H.url)) continue;
      B.add(H.clip.id);
      const P = k.get(H.clip.id);
      if (P && P.url === H.url && P.reloadNonce === H.reloadNonce) {
        P.sync(H.sourceTime, C.current.playing);
        continue;
      }
      P && (P.cleanup(), k.delete(H.clip.id));
      const { url: J, clip: w, uri: y, cacheKey: A, reloadNonce: M } = H, X = w.mediaRef.kind === "image", E = `overlay_zc_${u}_${w.id}`;
      if (X) {
        const U = new Image();
        U.crossOrigin = "anonymous";
        const T = {
          ownerId: E,
          url: J,
          reloadNonce: M,
          kind: "image",
          element: U,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            U.onload = null, U.onerror = null, U.removeAttribute("src");
          }
        };
        U.onload = () => {
          U.naturalWidth > 0 && U.naturalHeight > 0 && (b.markSuccess(w.id, y), T.ready = !0, K(), C.current.onAnyReady?.());
        }, U.onerror = () => {
          T.ready = !1, b.scheduleRetry(w.id, y, A, !!(y && s?.[y]));
        }, k.set(w.id, T), U.src = J, U.complete && U.naturalWidth > 0 && (b.markSuccess(w.id, y), T.ready = !0, C.current.onAnyReady?.());
      } else {
        const { entry: U } = Me.acquire(E, J, "video", {
          clipId: w.id,
          role: "overlay"
        }), T = U.element;
        let q = { sourceTime: H.sourceTime, playing: C.current.playing, muted: !0 };
        const le = {
          ownerId: E,
          url: J,
          reloadNonce: M,
          kind: "video",
          element: T,
          ready: T.readyState >= 2,
          sync: (ie, fe) => {
            q = { sourceTime: ie, playing: fe, muted: !0 }, Ot(T, q);
          },
          cleanup: () => {
            Me.release(E);
          }
        }, oe = (ie = !1) => {
          const fe = T.readyState >= 2 && !T.seeking, G = le.ready;
          le.ready = fe, fe && (b.markSuccess(w.id, y), K(), G || C.current.onAnyReady?.(), ie && C.current.onFrameAvailable?.()), q.playing && T.paused && Ot(T, q);
        }, se = () => oe(!0);
        T.onloadedmetadata = () => {
          Ot(T, q, !0), oe(!1);
        }, T.onloadeddata = se, T.oncanplay = se, T.onseeked = se, T.onerror = () => {
          le.ready = !1, Me.evictByUrl(J), b.scheduleRetry(w.id, y, A, !!(y && s?.[y]));
        }, k.set(w.id, le), Ot(T, q, !0);
      }
    }
    for (const [H, P] of k.entries())
      B.has(H) || (P.cleanup(), k.delete(H));
    K();
  }, [V, r]), d.useEffect(() => {
    for (const k of S)
      I.current.get(k.clip.id)?.sync(k.sourceTime, n);
    K();
  }, [n, e, V]), d.useEffect(() => () => {
    for (const k of I.current.values())
      k.cleanup();
    I.current.clear(), N.current = [];
  }, []), N;
}
function gl(e, n, s, a, i, r, o, c, h, g) {
  const u = d.useId(), [p, v] = d.useState({}), b = Ii(
    h,
    r,
    v,
    g ?? o ?? ""
  ), [N, I] = d.useState({}), C = d.useRef(/* @__PURE__ */ new Map()), S = d.useRef({ playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: h });
  S.current = { playing: n, width: s, height: a, onGetImageDataCall: c, onInvalidatePlaybackUrl: h }, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const D = e.map((k) => {
    const B = Ci(k.clip) ? k.clip.mediaRef.uri : Si(k.clip, i), H = `${o ?? ""}::${B ?? ""}`, P = B ? i?.[B] ?? p[H] : void 0, J = wi(k.clip, k.sourceOffset), w = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: B, cacheKey: H, url: P, sourceTime: J, reloadNonce: w };
  }), F = D.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(D);
  }, [F, b.syncSpecs]);
  const V = D.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!r || !V) return;
    let k = !0;
    for (const B of D) {
      if (!B.uri || B.url || b.isRetryingOrExhausted(B.clipId, B.uri)) continue;
      const { uri: H, cacheKey: P } = B;
      r(H).then((J) => {
        !k || !J || v((w) => w[P] === J ? w : { ...w, [P]: J });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [r, V]);
  const K = D.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|");
  return d.useEffect(() => {
    const k = C.current, B = /* @__PURE__ */ new Set();
    for (const H of D) {
      if (!H.url || !ia.test(H.url)) continue;
      B.add(H.clip.id);
      const P = k.get(H.clip.id);
      if (P && P.url === H.url && P.reloadNonce === H.reloadNonce) {
        P.sync(H.sourceTime, S.current.playing);
        continue;
      }
      P && (P.cleanup(), k.delete(H.clip.id));
      const { url: J, clip: w, uri: y, cacheKey: A, reloadNonce: M } = H, X = w.mediaRef.kind === "image", E = document.createElement("canvas");
      E.width = s, E.height = a;
      const U = E.getContext("2d", { willReadFrequently: !0 });
      if (!U) continue;
      const T = (q, le, oe) => {
        if (!le || !oe) return;
        const se = Math.min(s / le, a / oe);
        U.clearRect(0, 0, s, a), U.drawImage(q, (s - le * se) / 2, (a - oe * se) / 2, le * se, oe * se), S.current.onGetImageDataCall?.();
        const ie = U.getImageData(0, 0, s, a);
        I((fe) => ({ ...fe, [w.id]: ie }));
      };
      if (X) {
        const q = new Image();
        q.crossOrigin = "anonymous", q.onload = () => {
          b.markSuccess(w.id, y), T(q, q.naturalWidth, q.naturalHeight);
        }, q.onerror = () => {
          b.scheduleRetry(w.id, y, A, !!(y && i?.[y]));
        }, q.src = J, k.set(w.id, {
          url: J,
          reloadNonce: M,
          sync: () => {
          },
          cleanup: () => {
            q.onload = null, q.onerror = null, q.removeAttribute("src");
          }
        });
      } else {
        const q = `overlay_rgba_${u}_${w.id}`, { entry: le } = Me.acquire(q, J, "video", {
          clipId: w.id,
          role: "overlay"
        }), oe = le.element;
        let se = { sourceTime: H.sourceTime, playing: S.current.playing, muted: !0 }, ie;
        const fe = () => {
          !oe.seeking && oe.readyState >= 2 && (b.markSuccess(w.id, y), T(oe, oe.videoWidth, oe.videoHeight));
        }, G = () => {
          k.has(w.id) && (fe(), ie = oe.requestVideoFrameCallback(G));
        };
        oe.onloadedmetadata = () => Ot(oe, se, !0), oe.onloadeddata = fe, oe.oncanplay = fe, oe.onseeked = fe, oe.onerror = () => {
          Me.evictByUrl(J), b.scheduleRetry(w.id, y, A, !!(y && i?.[y]));
        }, oe.requestVideoFrameCallback ? ie = oe.requestVideoFrameCallback(G) : oe.ontimeupdate = fe, Ot(oe, se, !0), oe.readyState >= 2 && fe(), k.set(w.id, {
          url: J,
          reloadNonce: M,
          sync: (be, Re) => {
            se = { sourceTime: be, playing: Re, muted: !0 }, Ot(oe, se);
          },
          cleanup: () => {
            ie !== void 0 && oe.cancelVideoFrameCallback(ie), Me.release(q);
          }
        });
      }
    }
    for (const [H, P] of k.entries())
      B.has(H) || (P.cleanup(), k.delete(H), I((J) => {
        if (!(H in J)) return J;
        const w = { ...J };
        return delete w[H], w;
      }));
  }, [K, s, a]), d.useEffect(() => {
    for (const k of D)
      C.current.get(k.clip.id)?.sync(k.sourceTime, n);
  }, [n, e, K]), d.useEffect(() => () => {
    for (const k of C.current.values())
      k.cleanup();
    C.current.clear();
  }, []), N;
}
function vl(e, n, s, a, i, r, o) {
  const c = d.useId(), [h, g] = d.useState({}), u = Ii(
    r,
    a,
    g,
    o ?? i ?? ""
  ), [p, v] = d.useState({}), b = d.useRef(/* @__PURE__ */ new Map()), N = d.useRef({ clips: [], playing: n }), I = d.useRef(r);
  I.current = r, d.useEffect(() => (Me.retainConsumer(), () => {
    Me.releaseConsumer();
  }), []);
  const C = e.map((w) => {
    const y = Si(w.clip, s), A = `${i ?? ""}::${y ?? ""}`, M = y ? s?.[y] ?? h[A] : void 0, X = u.reloadNonces[w.clip.id] ?? 0;
    return {
      clipId: w.clip.id,
      uri: y,
      cacheKey: A,
      url: M,
      reloadNonce: X,
      sourceTimeSec: w.sourceTimeSec,
      elementVolume: w.elementVolume
    };
  });
  N.current = { clips: C, playing: n };
  const S = C.map((w) => `${w.clipId}:${w.uri ?? ""}:${w.url ?? ""}`).join("|");
  d.useEffect(() => {
    u.syncSpecs(C);
  }, [S, u.syncSpecs]);
  const D = d.useCallback((w, y) => {
    v((A) => {
      const M = A[w];
      return M?.status === y.status && M?.message === y.message ? A : { ...A, [w]: y };
    });
  }, []), F = C.filter((w) => w.uri && !w.url && !u.isRetryingOrExhausted(w.clipId, w.uri)).map((w) => w.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !F) return;
    let w = !0;
    for (const y of C) {
      if (!y.uri || y.url || u.isRetryingOrExhausted(y.clipId, y.uri)) continue;
      const { uri: A, cacheKey: M } = y;
      a(A).then((X) => {
        !w || !X || g((E) => E[M] === X ? E : { ...E, [M]: X });
      }).catch(() => {
      });
    }
    return () => {
      w = !1;
    };
  }, [a, F]);
  const V = C.map((w) => `${w.clipId}:${w.url ?? ""}:${w.reloadNonce}`).join("|"), K = C.map((w) => `${w.clipId}:${w.sourceTimeSec.toFixed(3)}:${w.elementVolume.toFixed(4)}`).join("|");
  d.useEffect(() => {
    const w = b.current, y = /* @__PURE__ */ new Set();
    for (const A of N.current.clips) {
      if (!A.url || !ia.test(A.url)) continue;
      y.add(A.clipId);
      let M = w.get(A.clipId);
      if (M && (M.url !== A.url || M.reloadNonce !== A.reloadNonce) && (Me.release(M.ownerId), w.delete(A.clipId), M = void 0), !M) {
        const X = `audio_${c}_${A.clipId}`, { entry: E } = Me.acquire(X, A.url, "audio", {
          clipId: A.clipId
        }), U = E.element, T = A.clipId, q = (fe) => {
          const G = N.current.clips.find((be) => be.clipId === T);
          G && Qs(
            U,
            G.sourceTimeSec,
            G.elementVolume,
            N.current.playing,
            fe,
            (be) => D(T, be)
          );
        }, le = A.url, oe = A.uri, se = A.cacheKey, ie = () => {
          u.markSuccess(T, oe), N.current.playing && U.paused ? q(!1) : N.current.playing || D(T, { status: "idle" });
        };
        U.onloadedmetadata = () => q(!0), U.onloadeddata = ie, U.oncanplay = ie, U.onerror = () => {
          Me.evictByUrl(le), D(T, { status: "error", message: "音频加载失败，请检查素材文件" }), u.scheduleRetry(T, oe, se, !!(oe && s?.[oe]), () => {
            D(T, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, q(!0), M = { url: A.url, reloadNonce: A.reloadNonce, ownerId: X, element: U }, w.set(A.clipId, M);
      }
    }
    for (const [A, M] of w.entries())
      y.has(A) || (Me.release(M.ownerId), w.delete(A));
    v((A) => {
      let M = !1;
      const X = {};
      for (const E of y)
        A[E] && (X[E] = A[E]);
      for (const E of Object.keys(A))
        y.has(E) || (M = !0);
      return M ? X : A;
    });
  }, [V, c, D]), d.useEffect(() => {
    for (const w of N.current.clips) {
      const y = b.current.get(w.clipId);
      y && Qs(
        y.element,
        w.sourceTimeSec,
        w.elementVolume,
        n,
        !1,
        (A) => D(w.clipId, A)
      );
    }
  }, [V, n, K, D]), d.useEffect(() => () => {
    for (const w of b.current.values())
      Me.release(w.ownerId);
    b.current.clear();
  }, []);
  const k = d.useCallback(() => {
    for (const [w, y] of b.current.entries()) {
      const A = N.current.clips.find((M) => M.clipId === w);
      A && (u.resetForManualRetry(w, A.uri), A.uri && y.element.error && (Me.evictByUrl(y.url), I.current?.(A.uri, { forceRefresh: !0 })), Qs(
        y.element,
        A.sourceTimeSec,
        A.elementVolume,
        N.current.playing,
        !1,
        (M) => D(w, M)
      ));
    }
  }, [D, u.resetForManualRetry]), B = Object.values(p), H = B.find((w) => w.status === "error");
  if (H) return { ...H, retryAudioPlayback: k };
  const P = B.find((w) => w.status === "blocked");
  return P ? { ...P, retryAudioPlayback: k } : {
    status: n && B.some((w) => w.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function Qs(e, n, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, h = Math.min(Math.max(0, n), c);
    Number.isFinite(h) && (!a || i || !e.seeking) && Math.abs(e.currentTime - h) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = h);
  }
  a && e.paused ? bo(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function Ot(e, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const c = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, h = Math.min(Math.max(0, n), c);
  Number.isFinite(h) && (!s || o || !e.seeking) && Math.abs(e.currentTime - h) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = h), s && e.paused ? bo(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const xl = 16;
function Hd({
  testId: e,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: o = !1,
  stepPx: c = xl,
  title: h,
  onResizeStart: g,
  onResize: u,
  onResizeEnd: p,
  onReset: v
}) {
  const [b, N] = d.useState(!1), I = d.useRef(null), C = d.useRef(null), S = d.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  });
  S.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  };
  const D = d.useCallback(() => {
    const K = I.current;
    if (K) {
      if (I.current = null, C.current = null, K.cleanup(), K.captureElement && typeof K.captureElement.releasePointerCapture == "function")
        try {
          K.captureElement.releasePointerCapture(K.pointerId);
        } catch {
        }
      N(!1), S.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    D();
  }, [D]);
  const F = (K) => {
    if (typeof K.button == "number" && K.button !== 0) return;
    K.preventDefault(), K.stopPropagation(), D();
    const k = K.currentTarget, B = K.pointerId;
    if (C.current = B, typeof k.setPointerCapture == "function")
      try {
        k.setPointerCapture(B);
      } catch {
      }
    const H = n === "vertical" ? K.clientX : K.clientY, P = a, J = (y) => {
      const A = y;
      if (C.current !== null && typeof A.pointerId == "number" && A.pointerId !== C.current)
        return;
      const M = S.current, X = M.orientation === "vertical" ? A.clientX : A.clientY;
      if (!Number.isFinite(X)) return;
      const E = X - H, U = M.reverseDelta ? -E : E, T = Math.max(
        M.min,
        Math.min(Math.max(M.min, M.max), Math.round(P + U))
      );
      M.onResize(T);
    }, w = (y) => {
      y.type !== "blur" && C.current !== null && typeof y.pointerId == "number" && y.pointerId !== C.current || D();
    };
    typeof window < "u" && (window.addEventListener("pointermove", J), window.addEventListener("pointerup", w), window.addEventListener("pointercancel", w), window.addEventListener("blur", w)), I.current = {
      startPos: H,
      startValue: P,
      pointerId: K.pointerId,
      captureElement: k,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", J), window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), window.removeEventListener("blur", w));
      }
    }, N(!0), g?.();
  }, V = (K) => {
    let k = 0;
    if (n === "vertical" ? K.key === "ArrowRight" ? k = 1 : K.key === "ArrowLeft" && (k = -1) : K.key === "ArrowDown" ? k = 1 : K.key === "ArrowUp" && (k = -1), k === 0) return;
    K.preventDefault();
    const B = (o ? -k : k) * c, H = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + B))
    );
    u(H);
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
      title: h ?? s,
      "data-testid": e,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: F,
      onKeyDown: V,
      onDoubleClick: (K) => {
        K.preventDefault(), K.stopPropagation(), v();
      }
    }
  );
}
function yl(e, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function kl(e, n, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const o = s?.liveSyncPhase;
  return o === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : o === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Nl(e, n) {
  const s = n?.status ?? "not_connected", a = n?.repoFullName, i = a ? a.split("/")[1] || a : void 0, r = n?.branch || "main", o = n?.pendingChangeSummary?.length ?? 0, c = n?.behindCount ?? 0, h = n?.aheadCount ?? 0, g = !!n?.diverged;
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
        label: o > 0 ? `${i} · ${o} 待同步` : g ? e === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : h > 0 ? e === "zh-CN" ? `${i} · ${h} 待上传` : `${i} · ${h} Ahead` : `${i} · 待同步`,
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
function Cl() {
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
function Il() {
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
function Sl() {
  return /* @__PURE__ */ t.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const Ud = d.memo(function({
  projectName: n,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: r = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: h,
  orcaHostProbe: g,
  activeBotCount: u,
  pendingProposalCount: p,
  pendingNeedsMeCount: v = 0,
  githubBinding: b,
  orcaPopoverOpen: N,
  githubPopoverOpen: I,
  systemPopoverOpen: C,
  projectMenuOpen: S = !1,
  onRenameProject: D,
  onToggleProjectMenu: F,
  onToggleOrcaPopover: V,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: k,
  onTogglePluginProposals: B,
  onOpenExportModal: H,
  onToggleLocale: P,
  onToggleSystemPopover: J
}) {
  const [w, y] = d.useState(!1), [A, M] = d.useState(n), X = () => {
    y(!1);
    const le = A.trim();
    le && le !== n ? D(le) : M(n);
  }, E = yl(g, h), U = kl(
    s,
    g,
    h,
    u,
    p,
    v
  ), T = Nl(s, b), q = p + v;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "data-testid": "topbar-brand-logo", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx(Cl, {}) }),
          w ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: A,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (le) => M(le.target.value),
              onBlur: X,
              onKeyDown: (le) => {
                le.key === "Enter" && X(), le.key === "Escape" && (M(n), y(!1));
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
                M(n), y(!0);
              },
              children: /* @__PURE__ */ t.jsx("span", { className: "aio-title-text", children: n })
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn aio-open-project-btn ${S ? "aio-pill-btn-open" : ""}`,
              "data-testid": "topbar-open-project-menu-btn",
              "aria-expanded": S,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开已有项目或新建工程 (Cmd+O)" : "Open or switch project (Cmd+O)",
              onClick: F,
              children: [
                /* @__PURE__ */ t.jsx(Il, {}),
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${E}`, "aria-hidden": "true" }),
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
              children: /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${q})` : `Proposals / Needs Me (${q})` })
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
              onClick: H,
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
              onClick: J,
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
              onClick: V,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${E}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: U })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: T.title,
              onClick: K,
              children: [
                /* @__PURE__ */ t.jsx(Sl, {}),
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${T.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: T.label })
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
              onClick: H,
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
              onClick: J,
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
function wl(e, n) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(n));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function Ml(e, n) {
  const s = wl(e, n);
  return `${Math.round(e / s)}:${Math.round(n / s)}`;
}
function jl(e) {
  let n = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = ye(a.timelineStart) + ye(a.sourceRange.duration);
      i > n && (n = i);
    }
  return n;
}
const Tl = d.memo(function({
  locale: n,
  project: s,
  importingProject: a = !1,
  onSwitchTimeline: i,
  onCreateTimeline: r,
  onDuplicateTimeline: o,
  onRenameTimeline: c,
  onDeleteTimeline: h,
  onImportProjectAsTimeline: g,
  onMultiAspectReframe: u,
  reframingTimeline: p = !1,
  onScoreTimelineSfx: v,
  scoringTimelineSfx: b = !1
}) {
  const N = oi(s), I = ci(s), [C, S] = d.useState(null), [D, F] = d.useState(""), V = d.useRef(!1), K = (P) => {
    c && (V.current = !1, S(P.id), F(P.name));
  }, k = (P) => {
    if (V.current) return;
    V.current = !0;
    const J = D.trim();
    S(null), J && J !== P.name && c && c(P.id, J);
  }, B = () => {
    V.current || (V.current = !0, S(null));
  }, H = N.length > 1 && !!h;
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
          const J = P.id === I, w = C === P.id, y = jl(P), A = Ml(P.settings.width, P.settings.height);
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": J,
              tabIndex: 0,
              className: `aio-tl-tab ${J ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${P.id}`,
              onClick: () => {
                w || i?.(P.id);
              },
              onKeyDown: (M) => {
                !w && (M.key === "Enter" || M.key === " ") && (M.preventDefault(), i?.(P.id));
              },
              onDoubleClick: (M) => {
                M.stopPropagation(), K(P);
              },
              children: [
                w ? /* @__PURE__ */ t.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${P.id}`,
                    value: D,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (M) => M.stopPropagation(),
                    onChange: (M) => F(M.target.value),
                    onBlur: () => k(P),
                    onKeyDown: (M) => {
                      M.key === "Enter" ? (M.preventDefault(), k(P)) : M.key === "Escape" && (M.preventDefault(), M.stopPropagation(), B());
                    }
                  }
                ) : /* @__PURE__ */ t.jsx("span", { className: "aio-tl-tab-name", title: `${P.name} (${A}, ${P.settings.fps}fps)`, children: P.name }),
                /* @__PURE__ */ t.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  A,
                  " · ",
                  y.toFixed(1),
                  "s"
                ] }),
                c && !w && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${P.id}`,
                    title: n === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": n === "zh-CN" ? `重命名 ${P.name}` : `Rename ${P.name}`,
                    onClick: (M) => {
                      M.stopPropagation(), K(P);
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
                    onClick: (M) => {
                      M.stopPropagation(), o(P.id);
                    },
                    children: "⧉"
                  }
                ),
                H && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${P.id}`,
                    title: n === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": n === "zh-CN" ? `删除 ${P.name}` : `Delete ${P.name}`,
                    onClick: (M) => {
                      M.stopPropagation(), h?.(P.id);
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
              onClick: () => o(I),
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
          u && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-multi-reframe-btn",
              disabled: p,
              onClick: u,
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
function Wd({
  presence: e,
  containerRef: n,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: i,
  activeTargetId: r
}) {
  const [o, c] = d.useState(
    () => a ?? Date.now()
  ), [h, g] = d.useState(0), u = a ?? o, p = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (a !== void 0 || s || e.length === 0) return;
    c(Date.now());
    const b = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(b);
  }, [a, s, e]), d.useEffect(() => {
    if (typeof window > "u" || s) return;
    const b = () => g((I) => I + 1);
    window.addEventListener("resize", b);
    const N = typeof requestAnimationFrame == "function" ? requestAnimationFrame(b) : null;
    return () => {
      window.removeEventListener("resize", b), N !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(N);
    };
  }, [e, s]);
  const v = d.useMemo(
    () => s ? [] : Yc(e, n?.current, u),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, u, n, h, s]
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
        const I = b.actionBubbleZh.startsWith("✓"), C = !p && !I, S = `${b.botId}:${b.targetAnchor}:${r ?? ""}:${b.actionBubbleZh}`;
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
                S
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
const _l = 8, ts = 0.05, ei = 184;
function Mr(e) {
  let n = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (h) => {
    n && e.onMove(h);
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
      } catch (h) {
        e.onCommitError?.(h);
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
function Rl() {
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
function $l(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function El(e, n) {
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
function Al(e) {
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
function Dl(e, n) {
  const s = Math.max(1, sa(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const o = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function Fl(e, n) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, n)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function jr(e) {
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
const Ol = (e) => () => {
};
function Mi(e, n, s) {
  const a = d.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return d.useSyncExternalStore(
    n ?? Ol,
    a,
    () => e
  );
}
const Bl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: o
}) {
  const c = Mi(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: rs(c)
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
        onChange: (h) => o(yn(Number(h.target.value), r))
      }
    )
  ] });
}), Pl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const o = Mi(n, s, a), c = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return d.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${c}%` },
      title: rs(o)
    }
  );
}), zl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Mi(n, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${o}%` },
      "aria-hidden": "true"
    }
  );
}), Zd = d.memo(function({
  onImportMedia: n,
  importingMedia: s,
  locale: a,
  project: i,
  tracks: r,
  playhead: o,
  subscribePlayhead: c,
  getPlayhead: h,
  selectedClipId: g,
  botPresence: u,
  botActions: p,
  choreoEnteringTargets: v,
  choreoPendingTargetIds: b,
  choreoActiveTargetId: N = null,
  choreoRevealedTargetIds: I,
  isPlaying: C = !1,
  isHumanTimelineDragging: S = !1,
  cursorsHidden: D = !1,
  onFlushBotChoreography: F,
  canUndo: V = !1,
  canRedo: K = !1,
  lastTimelineError: k = null,
  nowMs: B,
  onSelectClip: H,
  onScrubPlayhead: P,
  onSplitAtPlayhead: J,
  onSplitClipAtFrame: w,
  onMoveClip: y,
  onTrimClip: A,
  onRippleDeleteClip: M,
  onCloseTrackGaps: X,
  onSnapCutsToBeats: E,
  onToggleTrackSolo: U,
  onToggleTrackMute: T,
  onToggleTrackLock: q,
  onAddVideoTrack: le,
  onAddAudioTrack: oe,
  onInsertMediaClip: se,
  onUpsertSubtitleCue: ie,
  onUndo: fe,
  onRedo: G,
  onBeginTimelineTransaction: be,
  onEndTimelineTransaction: Re,
  trackDensity: Ne,
  onChangeTrackDensity: xe,
  isExpanded: Ae = !1,
  onToggleExpand: qt,
  onSwitchTimeline: kn,
  onCreateTimeline: $n,
  onDuplicateTimeline: ka,
  onRenameTimeline: Un,
  onDeleteTimeline: rt,
  onImportProjectAsTimeline: Wn,
  importingTimelineProject: ra = !1,
  onCutDeadAir: oa,
  cuttingDeadAir: En = !1,
  onMultiAspectReframe: Nn,
  reframingTimeline: Zn = !1,
  onScoreTimelineSfx: Cn,
  scoringTimelineSfx: In = !1
}) {
  const [Ke, Mt] = d.useState("select"), [gt, cn] = d.useState(!0), [tt, An] = d.useState(1), [Bt, za] = d.useState("standard"), ln = Ne ?? Bt, Na = d.useCallback(
    (m) => {
      xe ? xe(m) : za(m);
    },
    [xe]
  ), dn = d.useCallback((m) => {
    if (!Number.isFinite(m)) return 1;
    const R = Math.max(Aa, Math.min(Da, m)), $ = Math.round(R / ts) * ts, O = Math.max(Aa, Math.min(Da, $));
    return Number(O.toFixed(2));
  }, []), [Sn, La] = d.useState(!1), [Gt, un] = d.useState(null), [jt, Xt] = d.useState(
    null
  ), [Xe, Ye] = d.useState(null), [Jt, Qe] = d.useState(null), [Pt, Le] = d.useState(null), [Tt, ca] = d.useState(
    () => B ?? Date.now()
  ), Nt = d.useRef(null), je = d.useRef(null), Dn = d.useRef(null), _t = d.useCallback(
    () => h ? h() : o,
    [h, o]
  ), la = d.useRef({ zoom: 1, displayTotalFrames: 1 }), wn = d.useRef(null), zt = d.useRef(null), Je = d.useRef(null);
  Je.current = Xe;
  const nt = d.useRef(null);
  nt.current = Jt;
  const ot = d.useRef(
    Rl()
  ), ht = d.useRef(null), Lt = d.useRef(null), Ca = B ?? Tt;
  d.useEffect(() => {
    if (B !== void 0 || u.length === 0) return;
    ca(Date.now());
    const m = setInterval(() => {
      ca(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [B, u]), d.useEffect(() => () => {
    ht.current?.dispose(), ht.current = null, wn.current && clearTimeout(wn.current), zt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(zt.current);
  }, []);
  const ct = d.useCallback((m) => {
    Le(m), wn.current && clearTimeout(wn.current), wn.current = setTimeout(() => {
      Le(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!k) {
      Lt.current = null;
      return;
    }
    k !== Lt.current && (Lt.current = k, ct(k));
  }, [k, ct]);
  const ge = i.settings.fps, Rt = Rc(i, 15), ke = tt < 1 ? Math.max(Rt, Math.round(Rt / tt)) : Rt, mn = d.useMemo(
    () => r.reduce((m, R) => m + R.clips.length, 0),
    [r]
  ) === 0, Fn = d.useMemo(
    () => El(r, a),
    [r, a]
  ), lt = d.useMemo(() => $c(i), [i]), hn = d.useMemo(
    () => lt.filter((m) => m.isDownbeat).map((m) => m.frame),
    [lt]
  ), Vn = d.useMemo(
    () => Ho(i),
    [i]
  ), Yt = d.useMemo(
    () => Ec(ke, ge, tt),
    [ke, ge, tt]
  );
  la.current = { zoom: tt, displayTotalFrames: ke };
  const Ht = d.useCallback(
    (m, R) => {
      const $ = m.getBoundingClientRect(), O = Nt.current?.getBoundingClientRect() ?? null, Y = m.scrollLeft, ne = m.clientWidth > 0 ? m.clientWidth : $.width, Q = O && O.width > 0 ? Math.max(0, O.left - $.left + Y) : ei, he = O && O.width > 0 ? O.width : m.scrollWidth > Q ? m.scrollWidth - Q : ne > Q ? Math.max(
        1,
        (R > 1 ? ne * R : ne) - Q
      ) : 0, ee = m.scrollWidth > ne ? m.scrollWidth - ne : R > 1 && ne > 0 ? Math.max(0, Math.round(ne * R) - ne) : 0;
      return {
        scrollRect: $,
        rulerRect: O,
        oldScrollLeft: Y,
        viewportWidth: ne,
        gutterWidth: Q,
        trackWidth: he,
        maxScrollLeft: ee
      };
    },
    []
  ), Kn = d.useCallback(
    (m) => {
      const R = je.current;
      if (!R) return;
      const $ = la.current, O = Ht(R, $.zoom);
      if (O.trackWidth <= 0) return;
      let Y;
      if (typeof m == "number" && Number.isFinite(m))
        Y = m;
      else {
        const ee = Math.min(
          100,
          Math.max(0, _t().value / Math.max(1, $.displayTotalFrames) * 100)
        ), ue = O.scrollRect.left + O.gutterWidth - O.oldScrollLeft + ee / 100 * O.trackWidth, Ie = O.scrollRect.left + O.gutterWidth, Ee = O.scrollRect.left + O.viewportWidth;
        ue >= Ie && ue <= Ee ? Y = ue : Y = Ie + Math.max(0, Ee - Ie) / 2;
      }
      const ne = Y - O.scrollRect.left - O.gutterWidth, he = (O.oldScrollLeft + ne) / O.trackWidth * Math.max(1, $.displayTotalFrames);
      Dn.current = {
        anchorFrame: he,
        anchorViewportOffset: ne,
        gutterWidth: O.gutterWidth
      };
    },
    [Ht, _t]
  ), $t = d.useCallback(
    (m, R) => {
      Dn.current || Kn(R), An(($) => {
        const O = typeof m == "function" ? m($) : m;
        return dn(O);
      });
    },
    [Kn, dn]
  );
  d.useLayoutEffect(() => {
    const m = Dn.current;
    if (!m) return;
    Dn.current = null;
    const R = je.current;
    if (!R) return;
    const $ = Ht(R, tt);
    if ($.trackWidth <= 0) return;
    const Y = m.anchorFrame / Math.max(1, ke) * $.trackWidth - m.anchorViewportOffset, ne = Math.max(
      0,
      Math.min($.maxScrollLeft, Math.round(Y))
    );
    R.scrollLeft = ne;
  }, [tt, ke, Ht]), d.useEffect(() => {
    const m = je.current;
    if (!m) return;
    const R = ($) => {
      if (!($.ctrlKey || $.metaKey)) return;
      $.preventDefault();
      const O = $.deltaY < 0, Y = O ? 1.2 : 1 / 1.2;
      $t((ne) => {
        let Q = dn(ne * Y);
        return O && Q <= ne && ne < Da ? Q = dn(ne + ts) : !O && Q >= ne && ne > Aa && (Q = dn(ne - ts)), Q;
      }, $.clientX);
    };
    return m.addEventListener("wheel", R, { passive: !1 }), () => {
      m.removeEventListener("wheel", R);
    };
  }, [dn, $t]);
  const On = d.useCallback(
    (m) => {
      const R = m && m > 0 ? m : Nt.current?.getBoundingClientRect().width || 960, $ = Math.max(1, ke / Math.max(1, ge));
      return Math.max(10, R / $);
    },
    [ke, ge]
  ), Bn = d.useCallback(
    (m) => {
      const R = [];
      for (const $ of r)
        for (const O of $.clips) {
          if (m && O.id === m) continue;
          const Y = O.timelineStart.value, ne = Y + sa(O, ge);
          R.push(Y, ne);
        }
      return R;
    },
    [r, ge]
  ), Et = d.useCallback(
    (m, R) => Uo({
      rawFrame: m,
      snappingEnabled: gt,
      snapTolerancePx: _l,
      zoomPxPerSec: On(R?.laneWidthPx),
      fps: ge,
      playheadFrame: R?.excludePlayhead ? -1 : _t().value,
      clipEdgeFrames: Bn(R?.excludeClipId),
      downbeatFrames: hn
    }),
    [
      gt,
      On,
      ge,
      _t,
      Bn,
      hn
    ]
  ), Qt = d.useCallback(
    (m) => m ? r.find((R) => R.clips.some(($) => $.id === m)) ?? null : null,
    [r]
  ), ze = d.useCallback(
    (m) => {
      if (!m || !m.locked) return !1;
      const $ = Fn.get(m.id)?.shortLabel ?? m.name;
      return ct(
        a === "zh-CN" ? `「${$}」轨道已锁定，请先解锁后再编辑` : `Track "${$}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Fn, ct, a]
  ), Mn = d.useCallback(() => {
    if (!g) return;
    const m = Qt(g);
    ze(m) || J(g);
  }, [g, Qt, ze, J]), jn = d.useCallback(() => {
    if (!g || !M) return;
    const m = Qt(g);
    ze(m) || (M(g), ct(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    g,
    M,
    Qt,
    ze,
    ct,
    a
  ]), Sa = d.useCallback(() => {
    const m = Qt(g), R = m && m.kind === "video" ? m : r.find(($) => $.kind === "video") ?? r[0];
    R && (ze(R) || X(R.id));
  }, [g, Qt, r, ze, X]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const m = (R) => {
      if ($l(R.target)) return;
      const $ = R.key.toLowerCase();
      if ((R.metaKey || R.ctrlKey) && $ === "b") {
        R.preventDefault(), Mn();
        return;
      }
      if (!(R.metaKey || R.ctrlKey || R.altKey)) {
        if (R.shiftKey && $ === "z") {
          R.preventDefault(), An(1);
          return;
        }
        if ($ === "a" || $ === "v") {
          R.preventDefault(), Mt("select"), un(null);
          return;
        }
        if ($ === "b") {
          R.preventDefault(), Mt("blade");
          return;
        }
        if ($ === "n") {
          R.preventDefault(), cn((O) => !O);
          return;
        }
        (R.key === "Delete" || R.key === "Backspace") && g && M && (R.preventDefault(), jn());
      }
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [
    Mn,
    jn,
    g,
    M
  ]);
  const pn = d.useCallback(
    (m, R) => {
      const $ = Math.max(1, R.width), O = Math.min(1, Math.max(0, (m - R.left) / $)), Y = Math.min(Rt, Math.round(O * ke)), ne = Et(Y, {
        excludePlayhead: !0,
        laneWidthPx: $
      });
      Xt(ne.guideFrame), P(yn(ne.frame, ge));
    },
    [Rt, ke, Et, P, ge]
  ), da = (m) => {
    if (m.button !== 0) return;
    const R = Nt.current;
    if (!R) return;
    m.preventDefault(), ht.current?.dispose(), ht.current = null;
    let $ = null;
    const O = () => {
      zt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(zt.current), zt.current = null), $ = null;
    }, Y = () => {
      zt.current = null, !($ === null || !Nt.current) && (pn($, Nt.current.getBoundingClientRect()), $ = null);
    }, ne = Mr({
      windowTarget: window,
      captureTarget: m.currentTarget,
      onBeginTransaction: be,
      onEndTransaction: () => {
        ht.current = null, Re?.();
      },
      onMove: (Q) => {
        $ = Q.clientX, typeof requestAnimationFrame == "function" ? zt.current === null && (zt.current = requestAnimationFrame(Y)) : Y();
      },
      onCommit: () => {
        const Q = $;
        O(), Q !== null && Nt.current && pn(Q, Nt.current.getBoundingClientRect()), Xt(null);
      },
      onAbort: () => {
        O(), Xt(null);
      },
      onCommitError: (Q) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", Q);
      }
    });
    ht.current = ne;
    try {
      const Q = R.getBoundingClientRect();
      pn(m.clientX, Q);
    } catch (Q) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", Q), ne.dispose();
    }
  }, Ze = (m, R, $, O) => {
    if (m.button !== 0 || Ke === "blade" && R === "move" || (m.stopPropagation(), ze($))) return;
    ht.current?.dispose(), ht.current = null;
    const ne = m.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), Q = Math.max(1, ne?.width ?? 960), he = O.timelineStart.value, ee = Math.max(1, sa(O, ge)), ue = he + ee, Ie = Math.max(0, O.sourceRange.startTime.value), Ee = Dl(O, ge);
    let He = 0, At;
    if ($.kind === "video" || $.kind === "subtitle")
      for (const pe of $.clips) {
        if (pe.id === O.id) continue;
        const de = pe.timelineStart.value, me = de + sa(pe, ge);
        me <= he && me > He && (He = me), de >= ue && (At === void 0 || de < At) && (At = de);
      }
    H(O.id);
    const nn = {
      kind: R,
      clipId: O.id,
      sourceTrackId: $.id,
      sourceTrackKind: $.kind,
      startClientX: m.clientX,
      origStartFrame: he,
      origDurationFrames: ee,
      origSourceInFrame: Ie,
      mediaDurationFrames: Ee,
      minNeighborStartFrame: He,
      maxNeighborEndFrame: At,
      laneWidthPx: Q,
      currentStartFrame: he,
      currentDurationFrames: ee,
      targetTrackId: $.id,
      targetTrackKind: $.kind,
      deltaFrames: 0
    };
    Ye(nn), Je.current = nn;
    const xt = (pe) => {
      const de = Je.current;
      if (!de) return;
      const me = pe.clientX - de.startClientX, Ge = Math.round(me / de.laneWidthPx * ke);
      if (de.kind === "move") {
        const Fe = Math.max(0, de.origStartFrame + Ge), Ue = Et(Fe, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        });
        Xt(Ue.guideFrame);
        let pt = de.targetTrackId, It = de.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Xn = document.elementsFromPoint(
            pe.clientX,
            pe.clientY
          );
          for (const Ln of Xn) {
            const ua = Ln.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ua) {
              const an = r.find((sn) => sn.id === ua);
              an && (pt = an.id, It = an.kind);
              break;
            }
          }
        }
        const zn = {
          ...de,
          currentStartFrame: Ue.frame,
          targetTrackId: pt,
          targetTrackKind: It,
          deltaFrames: Ue.frame - de.origStartFrame
        };
        Je.current = zn, Ye(zn);
      } else if (de.kind === "trim-in") {
        const Fe = de.origStartFrame + Ge, Ue = Et(Fe, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        }), pt = Qi({
          edge: "in",
          currentStartFrame: de.origStartFrame,
          currentEndFrame: de.origStartFrame + de.origDurationFrames,
          currentSourceInFrame: de.origSourceInFrame,
          currentSourceOutFrame: de.origSourceInFrame + de.origDurationFrames,
          mediaDurationFrames: de.mediaDurationFrames,
          requestedFrame: Ue.frame,
          fps: ge,
          minStartFrame: de.minNeighborStartFrame
        });
        Xt(Ue.snapped ? pt.clampedFrame : null);
        const It = {
          ...de,
          currentStartFrame: pt.nextStartFrame,
          currentDurationFrames: pt.nextEndFrame - pt.nextStartFrame,
          deltaFrames: pt.nextStartFrame - de.origStartFrame
        };
        Je.current = It, Ye(It);
      } else {
        const Fe = de.origStartFrame + de.origDurationFrames, Ue = Fe + Ge, pt = Et(Ue, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        }), It = Qi({
          edge: "out",
          currentStartFrame: de.origStartFrame,
          currentEndFrame: Fe,
          currentSourceInFrame: de.origSourceInFrame,
          currentSourceOutFrame: de.origSourceInFrame + de.origDurationFrames,
          mediaDurationFrames: de.mediaDurationFrames,
          requestedFrame: pt.frame,
          fps: ge,
          maxEndFrame: de.maxNeighborEndFrame
        });
        Xt(pt.snapped ? It.clampedFrame : null);
        const zn = {
          ...de,
          currentDurationFrames: It.nextEndFrame - It.nextStartFrame,
          deltaFrames: It.nextEndFrame - Fe
        };
        Je.current = zn, Ye(zn);
      }
    }, at = Mr({
      windowTarget: window,
      captureTarget: m.currentTarget,
      onBeginTransaction: be,
      onEndTransaction: () => {
        ht.current = null, Re?.();
      },
      onMove: xt,
      onAbort: () => {
        Je.current = null, Ye(null), Xt(null);
      },
      onCommit: () => {
        const pe = Je.current;
        if (Je.current = null, Ye(null), Xt(null), !!pe)
          if (pe.kind === "move") {
            const de = r.find(
              (me) => me.id === pe.targetTrackId
            );
            de && de.kind !== pe.sourceTrackKind ? ct(
              a === "zh-CN" ? `「${jr(pe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${pe.sourceTrackKind} clip onto ${de.kind} track`
            ) : de && de.locked ? ze(de) : y && (pe.currentStartFrame !== pe.origStartFrame || pe.targetTrackId !== pe.sourceTrackId) && y(
              pe.clipId,
              pe.targetTrackId,
              yn(pe.currentStartFrame, ge)
            );
          } else pe.kind === "trim-in" && A ? pe.deltaFrames !== 0 && A(
            pe.clipId,
            "in",
            yn(pe.deltaFrames, ge)
          ) : pe.kind === "trim-out" && A && pe.deltaFrames !== 0 && A(
            pe.clipId,
            "out",
            yn(pe.deltaFrames, ge)
          );
      },
      onCommitError: (pe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", pe), ct(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ht.current = at;
  }, qn = (m, R) => {
    const $ = R.timelineStart.value, O = Math.max(1, sa(R, ge)), Y = $ + O, Q = m.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let he;
    if (Q && Q.width > 0) {
      const Ie = Math.min(
        1,
        Math.max(0, (m.clientX - Q.left) / Q.width)
      );
      he = Math.round(Ie * ke);
    } else
      he = Math.round($ + O / 2);
    const ee = Et(he, {
      excludeClipId: R.id,
      laneWidthPx: Q?.width
    }), ue = Yi(ge);
    return O >= ue * 2 ? Math.min(Y - ue, Math.max($ + ue, ee.frame)) : Math.min(Y - 1, Math.max($ + 1, ee.frame));
  }, Tn = (m, R, $) => {
    if (Ke === "blade") {
      if (m.stopPropagation(), ze(R)) return;
      const O = $.timelineStart.value, Y = Math.max(1, sa($, ge)), ne = O + Y, Q = Yi(ge), he = Gt && Gt.clipId === $.id ? Gt.frame : qn(m, $);
      if (Y < Q * 2 || he - O < Q || ne - he < Q) {
        ct(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${Q} 帧` : `Cannot split: both resulting segments must be at least ${Q} frames`
        ), un(null);
        return;
      }
      w ? w($.id, he) : (P(yn(he, ge)), J($.id)), un(null);
      return;
    }
    H($.id);
  }, fn = (m, R, $) => {
    if (!se) return;
    const O = m.kind === "audio" ? "audio" : "video", Y = R ? r.find((Q) => Q.id === R) : (() => {
      const Q = r.filter((ee) => ee.kind === O);
      return Q.find((ee) => !ee.locked) ?? Q[0];
    })();
    if (!Y) return;
    if (Y.kind !== O) {
      ct(
        a === "zh-CN" ? `「${m.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${jr(Y.kind)}」轨道` : `Incompatible track kind for ${m.label}`
      );
      return;
    }
    if (ze(Y)) return;
    se(Y.id, {
      mediaAssetId: m.mediaAssetId,
      label: m.label,
      kind: m.kind,
      atFrame: $ ?? _t().value,
      durationFrames: Math.min(m.durationFrames, Math.round(ge * 4)),
      mode: "insert"
    });
    const ne = Fn.get(Y.id);
    ct(
      a === "zh-CN" ? `已将素材插入到 ${ne?.shortLabel ?? Y.name}` : `Inserted media onto ${ne?.shortLabel ?? Y.name}`
    );
  }, W = (m, R) => {
    m.preventDefault();
    const $ = m.dataTransfer?.getData("application/x-ovs-media");
    if ($)
      try {
        const O = JSON.parse($), Y = m.currentTarget.getBoundingClientRect(), ne = Y.width > 0 ? Math.min(1, Math.max(0, (m.clientX - Y.left) / Y.width)) : 0, Q = Math.round(ne * ke);
        fn(O, R.id, Q);
      } catch {
      }
  }, qe = d.useCallback(() => {
    const m = nt.current;
    if (!m || !ie) {
      nt.current = null, Qe(null);
      return;
    }
    const R = m.text.trim();
    if (!R) {
      nt.current = null, Qe(null);
      return;
    }
    const $ = Math.max(0, Math.round(m.startFrame)), O = Math.max($ + 1, Math.round(m.endFrame));
    nt.current = null, Qe(null), ie(m.trackId, m.clipId, {
      id: m.cueId,
      range: Ji(
        yn($, ge),
        yn(O - $, ge)
      ),
      text: R
    });
  }, [ie, ge]), vt = d.useCallback(() => {
    nt.current = null, Qe(null);
  }, []), Pn = (m) => {
    if (ze(m) || !ie) return;
    const R = m.clips[0];
    if (!R) return;
    const $ = Math.max(0, _t().value), O = Math.max(12, Math.round(ge * 2)), Y = `cue_custom_${Date.now().toString(36).slice(-5)}`, ne = {
      id: Y,
      range: Ji(
        yn($, ge),
        yn(O, ge)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    ie(m.id, R.id, ne), ot.current.open();
    const Q = {
      trackId: m.id,
      clipId: R.id,
      cueId: Y,
      text: ne.text,
      startFrame: $,
      endFrame: $ + O
    };
    nt.current = Q, Qe(Q);
  }, Ut = u.filter(
    (m) => ro(m, Ca)
  ), bn = d.useMemo(
    () => new Set(b ?? []),
    [b]
  ), De = d.useMemo(
    () => new Set(I ?? []),
    [I]
  ), en = (m, R) => {
    if (D)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const $ = bn.has(m), O = N === m, Y = De.has(m);
    return $ && !O && !Y ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : O ? {
      choreoState: "active",
      choreoClass: R ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : Y ? {
      choreoState: "revealed",
      choreoClass: "ovs-choreo-revealed",
      isMaskedPending: !1
    } : R ? {
      choreoState: void 0,
      choreoClass: "ovs-choreo-enter",
      isMaskedPending: !1
    } : {
      choreoState: void 0,
      choreoClass: "",
      isMaskedPending: !1
    };
  }, tn = N ? N.startsWith("clip:") || N.startsWith("track:") || N.startsWith("zone:") ? N : `clip:${N}` : Ut.find((m) => m.targetAnchor.startsWith("clip:"))?.targetAnchor;
  d.useEffect(() => {
    if (D || C || S || Xe !== null)
      return;
    const m = je.current;
    if (!m || !tn || !tn.startsWith("clip:")) return;
    const R = tn.replace(/"/g, '\\"'), $ = m.querySelector(
      `[data-ovs-target="${R}"]`
    );
    if (!$) return;
    const O = m.getBoundingClientRect(), Y = $.getBoundingClientRect();
    if (O.width <= 0 || Y.width <= 0) return;
    const ne = O.left + ei + 12, Q = O.right - 12;
    if (Y.left >= ne && Y.right <= Q)
      return;
    const he = Math.max(
      80,
      O.width - ei
    ), ee = Y.left < ne ? Y.left - ne - he * 0.2 : Y.right - Q + he * 0.2, ue = Math.max(0, m.scrollLeft + ee);
    if (typeof m.scrollTo == "function") {
      const Ie = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      m.scrollTo({
        left: ue,
        behavior: Ie ? "auto" : "smooth"
      });
    } else
      m.scrollLeft = ue;
  }, [
    tn,
    D,
    C,
    S,
    Xe
  ]);
  const et = p.slice(-3).reverse(), dt = et.length > 0 ? et.map((m) => ({
    id: m.id,
    name: ya[m.role].displayNameZh,
    color: ya[m.role].colorHex,
    text: m.summaryZh
  })) : Ut.map((m) => ({
    id: m.botId,
    name: m.displayNameZh,
    color: m.colorHex,
    text: m.actionBubbleZh
  })), Ct = (m) => Ut.find((R) => R.targetAnchor === m) ?? null, Gn = (m) => {
    const R = Ac(m.id, 36), $ = R.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${$} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: R.map((O, Y) => {
          const ne = Math.max(2, O * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: Y * 4 + 0.5,
              y: (14 - ne) / 2,
              width: 2.5,
              height: ne,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Y
          );
        })
      }
    );
  }, Ce = d.useCallback(() => {
    (bn.size > 0 || N !== null || De.size > 0 || Object.keys(v ?? {}).length > 0) && F?.();
  }, [
    bn,
    N,
    De,
    v,
    F
  ]);
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${Ke === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": Ke,
      "data-snapping-enabled": gt ? "true" : "false",
      "data-track-density": ln,
      onPointerDownCapture: Ce,
      onMouseDownCapture: Ce,
      style: {
        "--aio-track-row-height": `${ho[ln]}px`
      },
      children: [
        /* @__PURE__ */ t.jsx(
          Tl,
          {
            locale: a,
            project: i,
            importingProject: ra,
            onSwitchTimeline: kn,
            onCreateTimeline: $n,
            onDuplicateTimeline: ka,
            onRenameTimeline: Un,
            onDeleteTimeline: rt,
            onImportProjectAsTimeline: Wn,
            onMultiAspectReframe: Nn,
            reframingTimeline: Zn,
            onScoreTimelineSfx: Cn,
            scoringTimelineSfx: In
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: dt.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : dt.map((m) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Pt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Pt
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
                  className: `aio-tool-btn ${Ke === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": Ke === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    Mt("select"), un(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${Ke === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": Ke === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => Mt("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${gt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": gt,
                title: "磁吸对齐开关 (N)",
                onClick: () => cn((m) => !m),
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
                disabled: mn || !g,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Mn,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: mn || !g || !M,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: jn,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: mn,
                onClick: Sa,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: mn,
                onClick: E,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-cut-dead-air-btn",
                disabled: !!En || !oa || !r.some(
                  (m) => (m.kind === "audio" || m.kind === "video") && m.clips.some(
                    (R) => R.enabled && R.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(R.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => oa?.(),
                children: En ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !V || !fe,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => fe?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !K || !G,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => G?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Sn ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Sn,
                onClick: () => La((m) => !m),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ t.jsx(
              Bl,
              {
                fallbackPlayhead: o,
                subscribePlayhead: c,
                getPlayhead: h,
                totalFrames: Rt,
                fps: ge,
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
                ].map((m) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${ln === m.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${m.id}`,
                    "aria-pressed": ln === m.id,
                    title: `${a === "zh-CN" ? m.zh : m.en} (${m.px}px)`,
                    onClick: () => Na(m.id),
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
                  disabled: tt <= Aa,
                  onClick: () => $t((m) => ur(m, "out")),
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
                  min: Aa,
                  max: Da,
                  step: ts,
                  value: tt,
                  onChange: (m) => $t(Number(m.target.value))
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
                  disabled: tt >= Da,
                  onClick: () => $t((m) => ur(m, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(tt * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => An(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ae ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": Ae,
                title: Ae ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => qt?.(),
                children: Ae ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Sn && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: Vn.map((m) => {
            const R = Ss(m.label), $ = (m.durationFrames / Math.max(1, ge)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (O) => {
                  O.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(m)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: R }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    $,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${m.mediaAssetId}`,
                      onClick: () => fn(m),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              m.mediaAssetId
            );
          }) })
        ] }),
        mn && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: je, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: tt > 1 ? `${Math.round(tt * 100)}%` : "100%" },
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
                      disabled: !le,
                      onClick: () => le?.(),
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
                      disabled: !oe,
                      onClick: () => oe?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Nt,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Rt,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: da,
                    children: [
                      Yt.map((m) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${m.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${m.pct}%` },
                          children: m.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: m.label })
                        },
                        m.frame
                      )),
                      jt !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, jt / Math.max(1, ke) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        Pl,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: c,
                          getPlayhead: h,
                          displayTotalFrames: ke,
                          rulerRef: Nt
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((m) => {
                const R = Fn.get(m.id), $ = R?.anchor ?? `track:${m.id}`, O = R?.shortLabel ?? m.name, Y = Ct($), ne = Xe !== null && Xe.kind === "move" && Xe.targetTrackId === m.id && Xe.sourceTrackId !== m.id, Q = v?.[m.id], he = en(
                  m.id,
                  Q !== void 0
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${m.locked ? "aio-track-locked" : ""} ${ne ? "aio-track-drop-target" : ""} ${he.choreoClass}`,
                    "data-testid": `track-row-${m.id}`,
                    "data-track-id": m.id,
                    "data-track-kind": m.kind,
                    "data-track-locked": m.locked ? "true" : "false",
                    "data-ovs-target": $,
                    "data-choreo-state": he.choreoState,
                    "data-ovs-choreo-entering": Q !== void 0 ? "true" : void 0,
                    style: Y || Q !== void 0 || he.isMaskedPending ? {
                      ...he.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...Y ? {
                        boxShadow: `inset 0 0 0 1.5px ${Y.colorHex}`,
                        background: `${Y.colorHex}12`
                      } : {},
                      ...Q !== void 0 ? { "--stagger-index": Q } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: O }),
                          Y && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${$}`,
                              style: { background: Y.colorHex },
                              children: Y.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          m.kind === "subtitle" && ie && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Pn(m),
                              children: "+字幕"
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
                              onClick: () => U?.(m.id),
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
                              onClick: () => T(m.id),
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
                              onClick: () => q(m.id),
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
                          onDragOver: (ee) => ee.preventDefault(),
                          onDrop: (ee) => W(ee, m),
                          onMouseLeave: () => {
                            Gt?.trackId === m.id && un(null);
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
                            lt.filter((ee) => ee.isDownbeat).map((ee) => {
                              const ue = Math.min(
                                100,
                                ee.frame / Math.max(1, ke) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ue}%` },
                                  "aria-hidden": "true"
                                },
                                `${m.id}-${ee.id}`
                              );
                            }),
                            jt !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, jt / Math.max(1, ke) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Gt && Gt.trackId === m.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Gt.frame / Math.max(1, ke) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              zl,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: c,
                                getPlayhead: h,
                                displayTotalFrames: ke
                              }
                            ),
                            m.kind === "subtitle" ? m.clips.flatMap(
                              (ee) => ee.subtitleCues.map((ue) => {
                                const Ie = ue.range.startTime.value, Ee = Math.max(1, ue.range.duration.value), He = Ie / Math.max(1, ke) * 100, At = Math.max(
                                  8,
                                  Ee / Math.max(1, ke) * 100
                                ), nn = Jt !== null && Jt.cueId === ue.id, xt = v?.[ue.id], at = `clip:${ue.id}`, pe = Ct(at), de = en(
                                  ue.id,
                                  xt !== void 0
                                );
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${nn ? "aio-subtitle-editing" : ""} ${de.choreoClass}`,
                                    "data-testid": `subtitle-cue-${ue.id}`,
                                    "data-ovs-target": at,
                                    "data-choreo-state": de.choreoState,
                                    "data-ovs-choreo-entering": xt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${He}%`,
                                      width: `${At}%`,
                                      opacity: de.isMaskedPending ? 0 : m.muted ? 0.45 : 1,
                                      ...de.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...pe ? {
                                        borderColor: pe.colorHex,
                                        boxShadow: `0 0 0 1.5px ${pe.colorHex}`
                                      } : {},
                                      ...xt !== void 0 ? { "--stagger-index": xt } : {}
                                    },
                                    onClick: () => H(ee.id),
                                    onDoubleClick: (me) => {
                                      if (me.stopPropagation(), ze(m)) return;
                                      ot.current.open();
                                      const Ge = {
                                        trackId: m.id,
                                        clipId: ee.id,
                                        cueId: ue.id,
                                        text: ue.text,
                                        startFrame: Ie,
                                        endFrame: Ie + Ee
                                      };
                                      nt.current = Ge, Qe(Ge);
                                    },
                                    children: nn ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (me) => me.stopPropagation(),
                                        onPointerDown: (me) => me.stopPropagation(),
                                        onBlur: (me) => {
                                          const Ge = me.relatedTarget, Fe = !!(Ge && me.currentTarget.contains(Ge));
                                          ot.current.handleBlur(
                                            Fe,
                                            qe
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
                                              value: Jt.text,
                                              onChange: (me) => {
                                                const Ge = me.target.value;
                                                Qe((Fe) => {
                                                  const Ue = Fe ? { ...Fe, text: Ge } : null;
                                                  return nt.current = Ue, Ue;
                                                });
                                              },
                                              onKeyDown: (me) => {
                                                (me.key === "Enter" || me.key === "Escape") && (me.preventDefault(), ot.current.handleKeyDown(
                                                  me.key,
                                                  qe,
                                                  vt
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
                                              value: Jt.startFrame,
                                              onChange: (me) => {
                                                const Ge = Number(me.target.value);
                                                Qe((Fe) => {
                                                  const Ue = Fe ? { ...Fe, startFrame: Ge } : null;
                                                  return nt.current = Ue, Ue;
                                                });
                                              },
                                              onKeyDown: (me) => {
                                                (me.key === "Enter" || me.key === "Escape") && (me.preventDefault(), ot.current.handleKeyDown(
                                                  me.key,
                                                  qe,
                                                  vt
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
                                              value: Jt.endFrame,
                                              onChange: (me) => {
                                                const Ge = Number(me.target.value);
                                                Qe((Fe) => {
                                                  const Ue = Fe ? { ...Fe, endFrame: Ge } : null;
                                                  return nt.current = Ue, Ue;
                                                });
                                              },
                                              onKeyDown: (me) => {
                                                (me.key === "Enter" || me.key === "Escape") && (me.preventDefault(), ot.current.handleKeyDown(
                                                  me.key,
                                                  qe,
                                                  vt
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
                                                ot.current.handleExplicitSave(
                                                  qe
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
                                        children: ue.text
                                      }
                                    )
                                  },
                                  ue.id
                                );
                              })
                            ) : m.clips.map((ee) => {
                              const ue = Xe?.clipId === ee.id, Ie = ue ? Xe.currentStartFrame : ee.timelineStart.value, Ee = ue ? Xe.currentDurationFrames : Math.max(1, sa(ee, ge)), He = Ie / Math.max(1, ke) * 100, At = Math.max(
                                4,
                                Ee / Math.max(1, ke) * 100
                              ), nn = ee.id === g, xt = `clip:${ee.id}`, at = Ct(xt), pe = v?.[ee.id], de = en(
                                ee.id,
                                pe !== void 0
                              );
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": nn,
                                  "data-testid": `timeline-clip-${ee.id}`,
                                  "data-clip-start-frame": Ie,
                                  "data-clip-duration-frames": Ee,
                                  "data-ovs-target": xt,
                                  "data-choreo-state": de.choreoState,
                                  "data-ovs-choreo-entering": pe !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Al(m.kind)} ${nn ? "clip-selected" : ""} ${ue ? "clip-dragging" : ""} ${de.choreoClass}`,
                                  style: {
                                    left: `${He}%`,
                                    width: `${At}%`,
                                    opacity: de.isMaskedPending ? 0 : m.muted ? 0.45 : 1,
                                    ...de.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...at ? {
                                      borderColor: at.colorHex,
                                      boxShadow: `0 0 0 1.5px ${at.colorHex}`
                                    } : {},
                                    ...pe !== void 0 ? { "--stagger-index": pe } : {}
                                  },
                                  onPointerDown: (me) => Ze(me, "move", m, ee),
                                  onMouseMove: (me) => {
                                    if (Ke !== "blade" || m.locked) return;
                                    const Ge = qn(me, ee);
                                    un({
                                      trackId: m.id,
                                      clipId: ee.id,
                                      frame: Ge
                                    });
                                  },
                                  onClick: (me) => Tn(me, m, ee),
                                  onKeyDown: (me) => {
                                    (me.key === "Enter" || me.key === " ") && (me.preventDefault(), H(ee.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${ee.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (me) => Ze(me, "trim-in", m, ee)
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
                                      at && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${ee.id}`,
                                          style: { background: at.colorHex },
                                          children: at.displayNameZh
                                        }
                                      )
                                    ] }),
                                    m.kind === "audio" && Gn(ee),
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
                                    ue && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Fl(Xe.deltaFrames, ge)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${ee.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (me) => Ze(me, "trim-out", m, ee)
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
                  m.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}), Ll = [0.5, 1, 1.5];
function Hl({
  locale: e,
  request: n,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = e === "zh-CN", r = n.recommendedCeilingUsd || 0.5, o = Number.isFinite(s) && s > 0 ? s : r, [c, h] = d.useState(() => o.toFixed(2)), [g, u] = d.useState(!1);
  return d.useEffect(() => {
    g || h(o.toFixed(2));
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
                onFocus: () => u(!0),
                onChange: (p) => {
                  const v = p.target.value;
                  h(v);
                  const b = Number.parseFloat(v);
                  Number.isFinite(b) && b > 0 && a(b);
                },
                onBlur: () => {
                  u(!1);
                  const p = Number.parseFloat(c);
                  if (Number.isFinite(p) && p > 0) {
                    const v = Math.min(1e3, Math.max(0.01, p));
                    a(v), h(v.toFixed(2));
                  } else
                    h(o.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Ll.map((p) => {
            const v = Math.abs(o - p) < 1e-3, b = Math.abs(p - r) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${v ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${p.toFixed(2)}`,
                onClick: () => {
                  u(!1), h(p.toFixed(2)), a(p);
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
const Ul = {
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
function Wl(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Zl({
  locale: e,
  card: n,
  activePlan: s,
  conflictSession: a,
  autoApprovePolicy: i,
  conflictAuditLog: r,
  rolledBackAuditIds: o = [],
  activeCompareCandidateId: c,
  errorMessage: h,
  actionPending: g = !1,
  onSelectOption: u,
  onFreeformReply: p,
  onToggleSplitComparePatch: v,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: N
}) {
  const [I, C] = d.useState(""), [S, D] = d.useState({}), [F, V] = d.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), K = d.useRef(!0), k = d.useRef(!1), [B, H] = d.useState(!1);
  d.useEffect(() => (K.current = !0, () => {
    K.current = !1;
  }), []);
  const P = Ul[n.triggerKind], J = i ?? Wo, w = [...n.options].sort((T, q) => T.recommended && !q.recommended ? -1 : !T.recommended && q.recommended ? 1 : 0), y = s ? Math.round(
    s.steps.reduce((T, q) => {
      const le = S[q.stepId], oe = le?.enabledByUser ?? q.enabledByUser, se = !!le?.downgradeToLocal;
      return !oe || se || q.routeTier !== "external_paid_hero" ? T : T + q.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, A = (T) => {
    T.preventDefault();
    const q = I.trim();
    q && (p(n, q), C(""));
  }, M = a?.candidates[0] ?? null, X = Ss(n.pausedNodeId), E = new Set(o), U = (r ?? []).filter(
    (T) => !E.has(T.auditId)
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
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${X}` : `Paused: ${X}` })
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
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((T) => {
                const q = S[T.stepId], le = q?.enabledByUser ?? T.enabledByUser, oe = !!q?.downgradeToLocal, se = Wl(T, oe);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${le ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${T.stepId}`,
                    "data-route-tier": oe ? "local_zero_cost" : T.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: le,
                            onChange: (ie) => D((fe) => ({
                              ...fe,
                              [T.stepId]: {
                                ...fe[T.stepId],
                                enabledByUser: ie.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: T.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${se.cls}`, children: se.label }),
                        T.routeTier === "external_paid_hero" && !oe && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${T.stepId}`,
                            onClick: () => D((ie) => ({
                              ...ie,
                              [T.stepId]: {
                                ...ie[T.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  T.stepId
                );
              }) })
            ]
          }
        ),
        n.providerBudgetRequest && /* @__PURE__ */ t.jsx(
          Hl,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: F,
            onChangeCeilingUsd: V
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
                /* @__PURE__ */ t.jsx("ul", { children: a.failingQcItemsZh.map((T) => /* @__PURE__ */ t.jsx("li", { children: T }, T)) })
              ] }),
              M && a.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    M.score.weightedTotal,
                    " 分"
                  ] }),
                  v && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${c === M.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => v(
                        M.candidateId,
                        M.patchPayload
                      ),
                      children: c === M.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: M.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: M.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: M.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: M.score.narrativeIntegrityScore
                  }
                ].map((T) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: T.label }),
                    /* @__PURE__ */ t.jsx("span", { children: T.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${T.val}%` }
                    }
                  ) })
                ] }, T.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((T, q) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${T.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      q + 1,
                      " ",
                      T.origin === "hybrid_merged" ? "融合最优" : T.authorBotIds.map((le) => Ss(le)).join(" + "),
                      " · ",
                      T.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      T.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                T.candidateId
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
                        checked: J.mode === "authorized_bot_auto",
                        onChange: (T) => b(T.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      J.mode === "authorized_bot_auto" ? `开启 · >=${J.minOutcomeScore}分且领先+${J.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              U.length > 0 && N && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: U.slice(-2).map((T, q) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  q + 1,
                  " · ",
                  T.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${T.auditId}`,
                    onClick: () => N(T.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, T.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        h && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: h
          }
        ),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: w.map((T) => {
          const q = n.providerBudgetRequest, oe = !!q && T.actionType === "approve_plan" ? q?.pricingUnknown ? `允许并预留 $${F.toFixed(2)} 上限${T.recommended ? "（推荐）" : ""}` : Math.abs(F - (q?.recommendedCeilingUsd ?? 0)) < 1e-3 ? T.labelZh : `确认生成（上限 $${F.toFixed(2)}）${T.recommended ? "（推荐）" : ""}` : T.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${T.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${T.optionId}`,
              "data-action-type": T.actionType,
              disabled: !!(g || B),
              "aria-busy": !!(g || B),
              onClick: () => {
                if (g || k.current) return;
                const se = n.providerBudgetRequest && T.actionType === "approve_plan" ? {
                  ...T,
                  payload: {
                    ...T.payload,
                    maxBudgetCeilingUsd: F
                  }
                } : T;
                k.current = !0;
                const ie = u(
                  n,
                  se,
                  S
                );
                ie && typeof ie.then == "function" ? (H(!0), ie.finally(() => {
                  k.current = !1, K.current && H(!1);
                }).catch(() => {
                })) : k.current = !1;
              },
              children: oe
            },
            T.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: A, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: I,
              onChange: (T) => C(T.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Vl(e) {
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
const ti = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function Tr({
  locale: e,
  snapshot: n,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = d.useState([]), [c, h] = d.useState(""), [g, u] = d.useState(!1), p = n.snapshotId ?? n.itemId ?? n.gateId ?? n.approvalId ?? n.sessionId ?? "native", v = s || g;
  if (n.status === "resolved") {
    const I = Vl(n.resolvedAtIso), C = n.selectedSummary || "已确认";
    return /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${p}`,
        "data-needme-source": n.source,
        children: [
          /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: ti[n.source] }),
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
                I ? ` · ${I}` : ""
              ]
            }
          )
        ]
      }
    );
  }
  const b = async (I, C) => {
    const S = I.trim();
    if (!(!S || v || !i)) {
      u(!0);
      try {
        await i(n, S, C);
      } finally {
        u(!1);
      }
    }
  }, N = [...n.options ?? []].sort((I, C) => I.recommended && !C.recommended ? -1 : !I.recommended && C.recommended ? 1 : 0);
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${p}`,
      "data-needme-source": n.source,
      "aria-label": ti[n.source],
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: ti[n.source] }),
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
          N.map((I) => {
            const C = r.includes(I.optionId);
            return /* @__PURE__ */ t.jsxs("label", { className: "needs-me-multi-option-row", children: [
              /* @__PURE__ */ t.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: C,
                  disabled: v,
                  "data-testid": `native-needs-me-checkbox-${I.optionId}`,
                  onChange: (S) => {
                    const D = S.target.checked;
                    o(
                      (F) => D ? [...F, I.optionId] : F.filter((V) => V !== I.optionId)
                    );
                  }
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { children: [
                /* @__PURE__ */ t.jsx("strong", { children: I.label }),
                I.recommended ? "（推荐）" : "",
                I.detail ? /* @__PURE__ */ t.jsxs("small", { children: [
                  " — ",
                  I.detail
                ] }) : null
              ] })
            ] }, I.optionId);
          }),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": `native-needs-me-multi-submit-${p}`,
              disabled: v || r.length === 0,
              onClick: () => {
                const I = N.filter((C) => r.includes(C.optionId)).map((C) => C.label);
                I.length > 0 && b(I.join(" + "), I);
              },
              children: e === "zh-CN" ? `确认已选（${r.length} 项）` : `Confirm (${r.length})`
            }
          )
        ] }) : N.length > 0 ? /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: N.map((I) => /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${I.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `native-needs-me-option-${I.optionId}`,
            disabled: v,
            title: I.detail,
            onClick: () => void b(I.label, [I.label]),
            children: [
              I.label,
              I.recommended ? "（推荐）" : ""
            ]
          },
          I.optionId
        )) }) : null,
        /* @__PURE__ */ t.jsxs(
          "form",
          {
            className: "needs-me-reply-form",
            onSubmit: (I) => {
              I.preventDefault();
              const C = c.trim();
              C && (h(""), b(C));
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
                  onChange: (I) => h(I.target.value)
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
function Kl(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function ji(e) {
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
function Pa(e, n = 0, s) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), i = new Int32Array(e.length), r = [];
  for (let p = 0; p < e.length; p++)
    e[p] === "\\" && /[\\`*_[\]()]/.test(e[p + 1] ?? "") ? a[++p] = 1 : e[p] === "(" ? r.push(p) : e[p] === ")" && r.length && (i[r.pop()] = p);
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), h = new Int32Array(e.length + 1);
  for (let p = e.length - 1; p >= 0; p--)
    o[p] = e[p] === "`" ? p : o[p + 1], c[p] = !a[p] && e[p] === "*" ? p : c[p + 1], h[p] = !a[p] && e[p] === "]" ? p : h[p + 1];
  const g = [];
  let u = 0;
  for (let p = 0; p < e.length; p++) {
    let v, b;
    if (a[p + 1])
      b = p + 1, v = e[b];
    else if (e[p] === "`" && o[p + 1] > p + 1)
      b = o[p + 1], v = /* @__PURE__ */ t.jsx("code", { children: e.slice(p + 1, b) }, p);
    else if (e[p] === "!" && e[p + 1] === "[") {
      const N = h[p + 2];
      if (N <= p + 1 || e[N + 1] !== "(" || (b = i[N + 1], b <= N + 2)) continue;
      const I = e.slice(p + 2, N).trim();
      let C = e.slice(N + 2, b).trim();
      if (C.startsWith("<") && C.includes(">"))
        C = C.slice(1, C.indexOf(">")).trim();
      else {
        const D = /\s+["']/.exec(C);
        D && (C = C.slice(0, D.index).trim());
      }
      const S = ji(C);
      if (S)
        v = /* @__PURE__ */ t.jsx(
          "img",
          {
            className: "ovs-chat-md-image",
            src: S,
            alt: I,
            loading: "lazy",
            onClick: s?.onImageClick ? () => s.onImageClick(S, I) : void 0
          },
          p
        );
      else {
        const D = s?.resolveLocalImage?.(C, I);
        v = D !== void 0 ? /* @__PURE__ */ t.jsx(d.Fragment, { children: D }, p) : /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-md-blocked-img", children: I || "未授权媒体" }, p);
      }
    } else if (e[p] === "[") {
      const N = h[p + 1];
      if (N <= p + 1 || e[N + 1] !== "(" || (b = i[N + 1], b <= N + 2)) continue;
      const I = Kl(e.slice(N + 2, b)), C = Pa(e.slice(p + 1, N), n + 1, s);
      v = I ? /* @__PURE__ */ t.jsx("a", { href: I, target: "_blank", rel: "noopener noreferrer", children: C }, p) : /* @__PURE__ */ t.jsx(d.Fragment, { children: C }, p);
    } else if (e[p] === "*") {
      const N = e[p + 1] === "*", I = p + (N ? 2 : 1), C = c[I] ?? 0;
      if (C <= I || N && e[C + 1] !== "*") continue;
      const S = Pa(e.slice(I, C), n + 1, s);
      b = C + (N ? 1 : 0), v = N ? /* @__PURE__ */ t.jsx("strong", { children: S }, p) : /* @__PURE__ */ t.jsx("em", { children: S }, p);
    } else continue;
    g.push(e.slice(u, p), v), u = b + 1, p = b;
  }
  return g.push(e.slice(u)), g;
}
const go = /^\s*```/, vo = /^\s*(#{1,6})\s+(.+)$/, gi = /^\s*([-*]|(\d+)\.)\s+(.+)$/, as = /^\s*>\s?/, _r = (e) => go.test(e) || vo.test(e) || gi.test(e) || as.test(e);
function vi(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function ql(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = vi(e), a = vi(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Rr = (e, n) => Pa(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, n);
function $r(e, n) {
  return e.map((s, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Pa(s, 0, n)
  ] }, a));
}
function xi({
  text: e,
  onImageClick: n,
  resolveLocalImage: s,
  className: a
}) {
  const i = n || s ? { onImageClick: n, resolveLocalImage: s } : void 0, r = e.split(/\r\n?|\n/), o = [];
  let c = 0;
  for (; c < r.length; ) {
    const h = c, g = r[c++];
    if (!g.trim()) continue;
    const u = g.match(vo), p = g.match(gi), v = ql(g, r[c]);
    if (go.test(g)) {
      const b = [];
      for (; c < r.length && !/^\s*```\s*$/.test(r[c]); ) b.push(r[c++]);
      c < r.length && c++, o.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: b.join(`
`) }) }, h));
    } else if (u) {
      const b = u[1].length === 1 ? "h1" : u[1].length === 2 ? "h2" : "h3";
      o.push(/* @__PURE__ */ t.jsx(b, { children: Pa(u[2], 0, i) }, h));
    } else if (p) {
      const b = p[2] !== void 0, N = [p[3]];
      for (; ; ) {
        const C = r[c]?.match(gi);
        if (!C || b !== (C[2] !== void 0)) break;
        N.push(C[3]), c++;
      }
      const I = b ? "ol" : "ul";
      o.push(/* @__PURE__ */ t.jsx(I, { start: b ? Number(p[2]) : void 0, children: N.map((C, S) => /* @__PURE__ */ t.jsx("li", { children: Pa(C, 0, i) }, S)) }, h));
    } else if (as.test(g)) {
      const b = [g.replace(as, "")];
      for (; c < r.length && as.test(r[c]); ) b.push(r[c++].replace(as, ""));
      o.push(/* @__PURE__ */ t.jsx("blockquote", { children: $r(b, i) }, h));
    } else if (v) {
      c++;
      const b = [];
      for (; c < r.length && r[c].trim() && !_r(r[c]); )
        b.push(vi(r[c++]));
      o.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((N, I) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[I] }, children: Rr(N, i) }, I)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: b.map((N, I) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((C, S) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[S] }, children: Rr(N[S] ?? "", i) }, S)) }, I)) })
      ] }) }, h));
    } else {
      const b = [g];
      for (; c < r.length && r[c].trim() && !_r(r[c]); ) b.push(r[c++]);
      o.push(/* @__PURE__ */ t.jsx("p", { children: $r(b, i) }, h));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${a ? ` ${a}` : ""}`, children: o });
}
function Gl({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i,
  onLocalizedClipRedo: r
}) {
  const { report: o } = e, [c, h] = d.useState(!1), [g, u] = d.useState(!1), [p, v] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [b, N] = d.useState(!1), [I, C] = d.useState(null), S = p ?? e.contactSheetPreviewDataUrl, D = async () => {
    const k = !c;
    if (h(k), C(null), k && !S && s && (e.videoPath || e.contactSheetPngPath)) {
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
  }, F = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", V = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", K = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${F}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: V })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Zo.map((k) => {
          const B = Vo[k], H = o.dimensions[k];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${H.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: B.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  H.earnedPoints,
                  "/",
                  H.maxPoints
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
              onClick: () => void D(),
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
              onClick: () => u((k) => !k),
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
              I && /* @__PURE__ */ t.jsx("div", { className: "ovs-taste-error", role: "alert", children: I }),
              S ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: S,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !b && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: K ? `已生成本地 1920x1080 接触表（${K}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ t.jsx(
          oc,
          {
            open: g,
            report: o,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => u(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function Xl({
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
function Jl({
  visibleMembers: e,
  totalMessageCount: n,
  botMessageCountById: s,
  liveByBot: a,
  selectedBotId: i,
  sessionsForSelectedBot: r,
  loadingSessions: o = !1,
  activeInspectSessionId: c,
  activeInspectSessionTitle: h,
  onSelectAll: g,
  onSelectBot: u,
  onOpenBotSessions: p,
  onSelectInspectSession: v,
  onQuickMentionBot: b
}) {
  const [N, I] = d.useState(!1), C = i ? e.find((F) => F.botId === i) ?? null : null, S = c ? r.find((F) => F.sessionId === c) ?? null : null, D = c ? S?.title || h || c : "当前项目合并流";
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
                I(!1), g();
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
          e.map((F) => {
            const V = i === F.botId, K = a.get(F.botId), k = s.get(F.botId) ?? 0, B = K?.state === "working" ? "dot-working" : K?.state === "waiting" ? "dot-warn" : K?.state === "offline" || F.paused ? "dot-muted" : "dot-ok";
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": V,
                className: `ovs-filter-pill ${V ? "ovs-filter-pill-active" : ""}`,
                "data-testid": `bots-filter-member-${F.botId}`,
                title: `${F.displayName} (${k})`,
                onClick: () => {
                  I(!1), V ? g() : u(F.botId);
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${B}`, "aria-hidden": "true" }),
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-filter-name", children: F.displayName }),
                  /* @__PURE__ */ t.jsxs("span", { className: "ovs-filter-count", children: [
                    "(",
                    k,
                    ")"
                  ] })
                ]
              },
              F.botId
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
                  const F = !N;
                  I(F), F && p?.(C.botId);
                },
                children: [
                  /* @__PURE__ */ t.jsxs("span", { className: "ovs-inline-session-label", children: [
                    "当前会话: ",
                    D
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
                        I(!1), v(C.botId, null);
                      },
                      children: [
                        /* @__PURE__ */ t.jsx("span", { children: "当前项目合并流" }),
                        /* @__PURE__ */ t.jsx("small", { children: "默认" })
                      ]
                    }
                  ),
                  o && r.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "ovs-inline-session-empty", children: "正在读取会话列表…" }) : r.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "ovs-inline-session-empty", children: "暂无其他会话" }) : r.map((F) => {
                    const V = c === F.sessionId;
                    return /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        "aria-selected": V,
                        className: `ovs-inline-session-option ${V ? "ovs-inline-session-option-active" : ""}`,
                        "data-testid": `inline-session-option-${F.sessionId}`,
                        onClick: () => {
                          I(!1), v(C.botId, F.sessionId);
                        },
                        children: [
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-inline-session-opt-title", children: F.title }),
                          /* @__PURE__ */ t.jsxs("span", { className: "ovs-inline-session-opt-badges", children: [
                            F.isHome && /* @__PURE__ */ t.jsx("small", { children: "Home" }),
                            !F.isHome && !F.isGroupReadonlyProxy && /* @__PURE__ */ t.jsx("small", { children: "协作" }),
                            F.isGroupReadonlyProxy && /* @__PURE__ */ t.jsx("small", { children: "群只读" }),
                            F.state === "closed" && /* @__PURE__ */ t.jsx("small", { children: "历史" }),
                            F.modelId && /* @__PURE__ */ t.jsx("small", { children: F.modelId })
                          ] })
                        ]
                      },
                      F.sessionId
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
                  I(!1), g();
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
const Yl = /(https?:\/\/)[^/@\s]+@/gi, Ql = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, ni = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, ed = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function Ba(e) {
  if (!e) return;
  let n = e.replace(Yl, "$1[redacted]@").replace(Ql, "[redacted]");
  ni.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = ni.exec(n)) !== null; ) {
    const r = s.index;
    let o = r + s[0].length;
    if (o < n.length) {
      const c = n[o];
      if (c === '"' || c === "'")
        for (o += 1; o < n.length; ) {
          const h = n[o];
          if (h === "\r" || h === `
`) break;
          if (h === "\\") {
            o += o + 1 < n.length && n[o + 1] !== "\r" && n[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, h === c) break;
        }
      else
        for (; o < n.length && !/[\s,;}\]"']/.test(n[o]); ) o += 1;
    }
    a.push({ start: r, end: o }), ni.lastIndex = o;
  }
  if (a.length > 0) {
    const r = [];
    let o = 0;
    for (const c of a)
      c.start > o && r.push(n.slice(o, c.start)), r.push("[redacted]"), o = c.end;
    o < n.length && r.push(n.slice(o)), n = r.join("");
  }
  return n.replace(ed, "[path]").replace(/\0/g, "").trim() || void 0;
}
function Ea(e) {
  return e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`;
}
function Er(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function xo(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
const td = d.memo(function({
  startedAtMs: n
}) {
  const [s, a] = d.useState(Date.now);
  d.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [n]);
  const i = xo(n, Math.max(s, n));
  return i !== void 0 ? /* @__PURE__ */ t.jsx(t.Fragment, { children: ` · ${i}s` }) : null;
});
function nd(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? null : e < 1e3 ? `${Math.round(e)}ms` : `${(e / 1e3).toFixed(1)}s`;
}
function ad({ messageId: e, steps: n, live: s }) {
  const a = d.useRef(null);
  return d.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ t.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((i) => {
    const r = nd(i.durationMs), o = Ba(i.argsPreview), c = Ba(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), h = (o && o !== "[path]" ? o : c) || o, g = Ba(i.outputPreview);
    return /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ t.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ t.jsx(xi, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ t.jsxs("span", { children: [
          Ba(i.label) ?? i.label,
          " ",
          i.toolName && i.toolName !== i.label && /* @__PURE__ */ t.jsx("code", { children: i.toolName }),
          r && /* @__PURE__ */ t.jsxs("small", { className: "ovs-tool-call-duration", children: [
            " · ",
            r
          ] })
        ] }),
        h && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-args", "data-testid": `tool-step-args-${i.stepId}`, children: h }),
        g && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-output", "data-testid": `tool-step-output-${i.stepId}`, children: g })
      ] })
    ] }, i.stepId);
  }) });
}
function Fa(e) {
  const n = e.trim().replace(/\/+/g, "/");
  return n.startsWith("/private/tmp/") || n.startsWith("/private/var/") ? n.slice(8) : n;
}
function ai(e) {
  return e.trim().replace(/^(?:\.\/)+/, "").replace(/\/+/g, "/");
}
function sd(e) {
  if (!e) return null;
  const n = Fa(e), s = n.lastIndexOf("/");
  return s > 0 ? n.slice(0, s) : null;
}
function Ar(e) {
  const n = e.trim();
  return !!(!n || /[\u0000-\u001f\u007f]/.test(e) || n.includes("\\") || /^(?:file|javascript|vbscript|data):/i.test(n) || n.split("/").includes(".."));
}
function Dr(e, n, s) {
  const a = n.find(
    (o) => o.sourceUriOrPath === e || o.playbackUrl === e
  );
  if (a) return a;
  const i = Fa(e), r = n.find(
    (o) => Fa(o.sourceUriOrPath) === i
  );
  if (r) return r;
  if (!e.startsWith("/") && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)) {
    const o = ai(e);
    if (!o || o.split("/").includes("..")) return;
    if (s) {
      const c = Fa(`${s}/${o}`);
      return n.find(
        (h) => Fa(h.sourceUriOrPath) === c || ai(h.sourceUriOrPath) === o
      );
    }
    return n.find(
      (c) => ai(c.sourceUriOrPath) === o || c.sourceUriOrPath.startsWith("/") && Fa(c.sourceUriOrPath).endsWith(`/${o}`)
    );
  }
}
function id(e, n, s) {
  const a = e.trim();
  if (Ar(a)) return;
  let i = a;
  if (a.includes("%")) {
    try {
      i = decodeURIComponent(a);
    } catch {
      i = a;
    }
    if (Ar(i)) return;
  }
  const r = Dr(a, n, s);
  if (r) return r;
  const o = i.trim();
  if (o !== a)
    return Dr(o, n, s);
}
function ns(e, n, s) {
  return `${e ?? ""}\0${n}\0${s.mediaId}\0${s.sourceUriOrPath}`;
}
function Fr(e, n) {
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
function rd(e) {
  return e === "video" ? "🎞️" : e === "audio" ? "🎵" : e === "image" ? "🖼️" : "📄";
}
function od(e, n) {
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
function cd({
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
        const h = c.caption && c.caption.trim() && c.caption.trim() !== c.displayName.trim() ? c.caption.trim() : null;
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
                      h && /* @__PURE__ */ t.jsx("small", { children: h }),
                      /* @__PURE__ */ t.jsx("small", { children: "预览资源已移动或清理" })
                    ] })
                  ]
                }
              )
            },
            c.mediaId
          );
        const u = c.authorized && c.playbackUrl ? ji(c.playbackUrl) : void 0;
        return !c.authorized || !u ? /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-unauth",
            "data-testid": `intermediate-media-unauth-${c.mediaId}`,
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-meta", children: [
                /* @__PURE__ */ t.jsx("strong", { children: c.displayName }),
                h && /* @__PURE__ */ t.jsx("small", { children: h }),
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
                  src: u,
                  alt: c.caption || c.displayName,
                  className: "ovs-intermediate-media-thumb",
                  loading: "lazy",
                  onClick: () => a(u, c.caption || c.displayName, c),
                  onError: () => o?.(e, c, u)
                }
              ) : c.kind === "video" ? /* @__PURE__ */ t.jsx(
                "video",
                {
                  src: u,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-video",
                  onError: () => o?.(e, c, u)
                }
              ) : c.kind === "audio" ? /* @__PURE__ */ t.jsx(
                "audio",
                {
                  src: u,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-audio",
                  onError: () => o?.(e, c, u)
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
                      onClick: () => a(u, c.caption || c.displayName, c),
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
function ld(e, n) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, o]) => o > 1 ? `${r} ×${o}` : r).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const dd = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], si = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, ud = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function md(e) {
  return ya[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function hd(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const Vd = d.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: h,
  permissionMode: g = "ask_before_generating",
  budgetGuard: u = Jo,
  costLedger: p = [],
  vaultRecords: v = [],
  onRefreshProviderBalance: b,
  activeExecutionPlan: N = null,
  pendingNeedsMeCards: I = [],
  conflictSessions: C = [],
  autoApprovePolicy: S,
  conflictAuditLog: D = [],
  rolledBackAuditIds: F = [],
  initialCostLedgerOpen: V = !1,
  roomTitle: K = null,
  roomMode: k = "local_builtin_studio",
  orcaGroupTitle: B,
  orcaConnected: H = !1,
  discoveredBots: P,
  defaultResponderBotId: J = "director-bot",
  roomMessages: w = [],
  harnessManifest: y,
  continueInOrcaNote: A = null,
  orcaDispatchFeedback: M,
  projectName: X = "未命名工程",
  environments: E = [],
  activeEnvironmentId: U = "local",
  onSelectEnvironment: T,
  installedEngines: q = [],
  loadingEngines: le = !1,
  engineModels: oe = [],
  loadingModels: se = !1,
  selectedAgentId: ie = null,
  selectedModelId: fe = null,
  selectedEffort: G = null,
  onSelectEngine: be,
  onSelectModel: Re,
  onSelectEffort: Ne,
  memberSessions: xe = [],
  memberSessionsByBot: Ae,
  inspectedSessionBotId: qt = null,
  activeSessionId: kn = null,
  loadingSessions: $n = !1,
  onOpenSessionsPopover: ka,
  onSelectSessionMember: Un,
  onLoadMemberSessions: rt,
  onReadMemberSessionHistory: Wn,
  onSelectSession: ra,
  onCreateNewSession: oa,
  onRenameSession: En,
  mentionOnlyMode: Nn = !1,
  onToggleMentionOnlyMode: Zn,
  onSteerNowMessage: Cn,
  onResolveRuntimeApproval: In,
  onRecoverFailedMessage: Ke,
  onOpenRoleSoulEditor: Mt,
  queuedFollowUps: gt = [],
  nativeFollowUp: cn = !1,
  canRetryOrcaReply: tt,
  onRetryOrcaReply: An,
  canUndoChatActions: Bt,
  onUndoChatActions: za,
  onAdoptChatActions: ln,
  onConfirmChatMedia: Na,
  onConfirmAllChatMedia: dn,
  teamLiveStatus: Sn = [],
  initialTeamMenuOpen: La = !1,
  initialMoreMenuOpen: Gt = !1,
  initialMembersPopoverOpen: un = !1,
  onSetDefaultResponderBotId: jt,
  onOpenManageBotsDrawer: Xt,
  onOpenImportOrcaGroupWizard: Xe,
  onOpenCreateTeamTemplateWizard: Ye,
  onRetryOrcaDispatch: Jt,
  onPickAttachments: Qe,
  onDropAttachments: Pt,
  onSendRoomMessage: Le,
  onInterruptTurn: Tt,
  onQueueFollowUp: ca,
  onRunFourBotDemo: Nt,
  onSendInstruction: je,
  onAcceptPatch: Dn,
  onRetryPatch: _t,
  onRejectPatch: la,
  onToggleComparePatch: wn,
  onPromoteTakeProposal: zt,
  onChangePermissionMode: Je,
  onUpdateBudgetCap: nt,
  onSelectNeedsMeOption: ot,
  onFreeformNeedsMeReply: ht,
  onToggleSplitCompareCandidate: Lt,
  onToggleAutoApprovePolicy: Ca,
  onRollbackConflictAudit: ct,
  shotRoutingPreview: ge = null,
  onOpenModelSettings: Rt,
  virtualGroupRelayStatus: ke = null,
  onStopTeamCollaboration: Ia,
  defaultAestheticScopeTag: mn,
  onLoadContactSheetPreview: Fn,
  onSubmitTasteCorrection: lt,
  onDirectExportFromAesthetic: hn,
  onLocalizedClipRedo: Vn,
  hostAdapter: Yt,
  onProviderNeedsMeCard: Ht,
  onApproveUniversalProviderBudget: Kn,
  onRejectUniversalProviderBudget: $t,
  onUpsertNeedsMeCard: On,
  onDismissNeedsMeCard: Bn,
  disableProviderNeedsMeSubscription: Et = !1,
  pendingNeedsMeDecisionIds: Qt,
  onResumeApprovedProviderTurn: ze,
  nativeNeedMeSnapshots: Mn = [],
  nativeNeedMeErrors: jn,
  onResolveNativeNeedMe: Sa,
  onAuthorizeIntermediateMedia: pn,
  onAddIntermediateMediaToTimeline: da,
  projectFilePath: Ze = null,
  unavailableIntermediateMediaKeys: qn,
  onResolveIntermediateMedia: Tn,
  onRefreshBrokenMedia: fn
}) {
  const W = d.useRef(0);
  d.useEffect(() => {
    W.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = W.current);
  });
  const [qe, vt] = d.useState(""), [Pn, Ut] = d.useState(La), [bn, De] = d.useState(Gt), [en, tn] = d.useState(
    un
  ), [et, dt] = d.useState(V), [Ct, Gn] = d.useState(!1), [Ce, m] = d.useState(!1), [R, $] = d.useState(!1), [O, Y] = d.useState(!1), [ne, Q] = d.useState(null), [he, ee] = d.useState({}), [ue, Ie] = d.useState(null), Ee = d.useRef(0), He = d.useRef(Ze);
  He.current = Ze;
  const At = d.useRef(Ze), [nn, xt] = d.useState(() => /* @__PURE__ */ new Set()), at = d.useRef(/* @__PURE__ */ new Set()), pe = d.useRef(/* @__PURE__ */ new Map());
  d.useEffect(() => {
    At.current !== Ze && (At.current = Ze, Ee.current += 1, Ie(null), ee({}), xt((l) => l.size === 0 ? l : /* @__PURE__ */ new Set()), at.current.clear(), pe.current.clear());
  }, [Ze]);
  const de = d.useMemo(() => sd(Ze), [Ze]), [me, Ge] = d.useState({}), [Fe, Ue] = d.useState([]), [pt, It] = d.useState(null), [zn, Xn] = d.useState(!1), [Ln, yt] = d.useState(!1), [ua, an] = d.useState(!1), [sn, _n] = d.useState(null), [Dt, st] = d.useState(), [kt, Wt] = d.useState(-1), [gn, Jn] = d.useState([]), rn = d.useRef(), [ma, Ha] = d.useState({}), [os, Ts] = d.useState({}), [ft, vn] = d.useState(null);
  d.useEffect(() => {
    if (!ft) return;
    const l = (x) => {
      x.key === "Escape" && vn(null);
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [ft]);
  const [cs, xn] = d.useState([]), [ls, wa] = d.useState(null), [ds, Ma] = d.useState({}), St = d.useRef(/* @__PURE__ */ new Set()), [_s, Yn] = d.useState(() => /* @__PURE__ */ new Set()), Qn = d.useRef(On);
  Qn.current = On;
  const Ua = Et ? void 0 : Yt?.onProviderNeedsMeCard ?? Ht;
  d.useEffect(() => {
    if (!Ua) return;
    const l = Ua((x) => {
      if (Qn.current) {
        Qn.current(x);
        return;
      }
      xn((z) => {
        const te = z.findIndex((j) => j.decisionId === x.decisionId);
        return te >= 0 ? z.map((j, L) => L === te ? x : j) : [...z, x];
      });
    });
    return () => {
      l?.();
    };
  }, [Ua]);
  const ea = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of I)
      l.set(x.decisionId, x);
    for (const x of cs)
      l.has(x.decisionId) || l.set(x.decisionId, x);
    return Array.from(l.values());
  }, [I, cs]), Rs = async (l, x, z) => {
    if (St.current.has(l.decisionId))
      return;
    if (wa(null), ot) {
      St.current.add(l.decisionId), Yn(new Set(St.current));
      try {
        await ot(l, x, z);
      } finally {
        St.current.delete(l.decisionId), Yn(new Set(St.current));
      }
      return;
    }
    if (!l.providerBudgetRequest) return;
    const te = l.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const j = Yt?.rejectUniversalProviderBudget ?? $t;
      St.current.add(l.decisionId), Yn(new Set(St.current));
      try {
        j && await Promise.resolve(j({ decisionId: l.decisionId })).catch(
          () => {
          }
        );
      } finally {
        St.current.delete(l.decisionId), Yn(new Set(St.current)), xn(
          (L) => L.filter((Be) => Be.decisionId !== l.decisionId)
        ), Bn?.(l.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const j = Yt?.approveUniversalProviderBudget ?? Kn;
      if (!j) {
        wa(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const L = x.payload?.maxBudgetCeilingUsd, Be = typeof L == "number" && Number.isFinite(L) && L > 0 ? L : te.recommendedCeilingUsd;
      St.current.add(l.decisionId), Yn(new Set(St.current));
      try {
        const Se = await j({
          projectId: te.projectId,
          providerId: te.providerId,
          modelId: te.modelId,
          inputSha256: te.inputSha256,
          maxBudgetCeilingUsd: Be,
          decisionId: l.decisionId
        });
        if (!Se.ok) {
          wa(Se.messageZh);
          return;
        }
        xn((Te) => Te.filter((_e) => _e.decisionId !== l.decisionId)), Bn?.(l.decisionId), ze?.({
          card: l,
          approvalToken: Se.approvalToken,
          maxBudgetCeilingUsd: Se.maxBudgetCeilingUsd
        }), Le?.({
          content: `已批准 ${te.modelId} 单次预算上限 $${Se.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${Se.approvalToken} 继续执行。`
        });
      } catch (Se) {
        wa(
          Se instanceof Error ? Se.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        St.current.delete(l.decisionId), Yn(new Set(St.current));
      }
    }
  }, f = d.useRef(null), _ = d.useRef(null), Z = d.useRef(null), ae = d.useRef(null), ce = d.useRef(!0), Oe = d.useRef(0), ve = d.useRef(null), $e = d.useRef(null), We = Ko(p);
  d.useEffect(() => {
    const l = ae.current;
    l && ce.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [w]), d.useEffect(() => {
    const l = ae.current;
    if (!l || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      ce.current && (l.scrollTop = l.scrollHeight);
    });
    return x.observe(l), () => x.disconnect();
  }, []);
  const Zt = P?.filter((l) => l.origin === "orca_real_bot") ?? [], wt = k === "orca_linked_group" ? Zt.filter(er) : [], ut = wt.length > 0 ? wt : qo(J), us = Dt?.query ?? "", ms = wt.filter(({ displayName: l }) => l.toLowerCase().includes(us)), Ri = /* @__PURE__ */ new Set([...gn, ...[...w].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), $i = [
    ...Go.some((l) => l.includes(us)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Ri).flatMap((l) => ms.filter(({ botId: x }) => x === l))
  ], Ei = ms.filter(({ botId: l }) => !Ri.has(l)), ja = [...$i, ...Ei], Wa = !!(Dt && ja.length);
  d.useEffect(() => {
    if (rn.current === void 0 || !ve.current) return;
    const l = rn.current;
    rn.current = void 0, ve.current.focus(), ve.current.setSelectionRange(l, l);
  }, [qe]);
  const Za = wt.filter((l) => !l.paused).length, ha = wt.length > 0 ? "orca_linked_group" : "local_builtin_studio", Ai = ha === "local_builtin_studio" && Zt.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Zt.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Xe, children: "导入已有团队" })
  ] }), ta = ut.find((l) => l.botId === J) ?? ut[0] ?? null, Va = y ?? Xo({
    roomMode: ha,
    orcaConnected: H,
    linkedBotCount: Za
  }), Ta = [...w].reverse().find(
    (l) => !l.readOnlySideChat && l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), pa = () => {
    Ut(!1), De(!1), tn(!1);
  }, bt = () => {
    st(void 0), yt(!1), an(!1), dt(!1), Gn(!1), m(!1), $(!1), Y(!1);
  }, Di = Pn || bn || en || Wa || Ln || ua || et || Ct || Ce || R || O;
  d.useEffect(() => {
    if (!Di) return;
    const l = (z) => {
      z.key === "Escape" && (pa(), bt());
    }, x = (z) => {
      const te = z.target;
      if (te instanceof Node) {
        if (!f.current?.contains(te)) {
          pa(), bt();
          return;
        }
        _.current?.contains(te) || pa(), Z.current?.contains(te) || bt();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", x);
    };
  }, [Di]);
  const So = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, $s = (l, x) => {
    const z = l.slice(0, x), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(z), j = te?.[1]?.toLowerCase();
    if (j === void 0 || j.includes(" ") && !wt.some(({ displayName: Se }) => Se.toLowerCase().startsWith(j))) {
      st(void 0);
      return;
    }
    const L = x - (te?.[1]?.length ?? 0) - 1, Be = l[L - 1];
    if (Be && /[._%+@-]/.test(Be)) {
      st(void 0);
      return;
    }
    Dt?.start === L && Dt.end === x && Dt.query === j || (st({ start: L, end: x, query: j }), Wt(-1), an(!1), dt(!1));
  }, wo = (l, x) => {
    vt(l), l.startsWith("/") ? (yt(!0), st(void 0), an(!1), dt(!1)) : (yt(!1), $s(l, x));
  }, Es = async (l) => {
    It(null);
    try {
      const x = await l();
      Ue((z) => [...new Map(
        [...z, ...x].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (x) {
      It(x instanceof Error ? x.message : String(x));
    }
  }, Fi = (l) => Es(
    async () => l.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Qo(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Mo = (l) => {
    l.preventDefault(), Xn(!1);
    const x = Array.from(l.dataTransfer.files);
    x.length && (Pt ? Es(() => Pt(x)) : Fi(x));
  }, hs = (l = "idle") => {
    const x = qe.trim();
    if (!(!x && Fe.length === 0)) {
      if (l === "steer_now" && Cn) {
        Cn({
          content: x,
          ...Fe.length > 0 ? { attachments: Fe } : {},
          ...sn ? { selectedSkillId: sn } : {}
        }), vt(""), Ue([]), _n(null), bt(), ve.current && (ve.current.style.height = "auto");
        return;
      }
      if (l === "queue" && !cn && ca) {
        ca(x), vt(""), _n(null), ve.current && (ve.current.style.height = "auto");
        return;
      }
      Le ? Le({
        content: x,
        ...Fe.length > 0 ? { attachments: Fe } : {},
        ...sn ? { selectedSkillId: sn } : {}
      }) : je(x), vt(""), Ue([]), _n(null), bt(), ve.current && (ve.current.style.height = "auto");
    }
  }, jo = (l) => {
    l.preventDefault(), hs(Ta ? "queue" : "idle");
  }, To = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (Wa) {
        if (l.key === "Escape") {
          l.preventDefault(), st(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const x = ja.length, z = kt < 0 ? l.key === "ArrowDown" ? 0 : x - 1 : (kt + (l.key === "ArrowDown" ? 1 : -1) + x) % x;
          Wt(z), document.getElementById(`mention-option-${ja[z]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const x = ja[Math.max(kt, 0)];
          x && Oi(x);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), hs(Ta ? "queue" : "idle"));
    }
  }, Oi = (l) => {
    if (!Dt) return;
    const x = `@${l.displayName} `, z = qe.slice(Dt.end).replace(/^ +/, "");
    rn.current = Dt.start + x.length, vt(qe.slice(0, Dt.start) + x + z), l.botId !== "everyone" && Jn((te) => [l.botId, ...te.filter((j) => j !== l.botId)]), st(void 0);
  }, _o = (l) => {
    Ha((x) => ({
      ...x,
      [l]: !x[l]
    }));
  }, na = ta ? ta.displayName : "分镜导演", As = q.find((l) => l.agentId === ie) ?? q.find((l) => l.isDefault) ?? q[0] ?? null, fa = oe.find((l) => l.modelId === fe) ?? oe.find((l) => l.isDefault) ?? oe[0] ?? null, Ro = E.find((l) => l.id === U) ?? E[0] ?? { label: "本机" }, ps = xe.find((l) => l.sessionId === kn) ?? null, fs = H && q.length > 0, Bi = fs ? [
    As?.displayName ?? As?.agentId,
    fa?.label ?? fa?.modelId,
    fa && fa.effortsKnown !== !1 && fa.efforts.length > 0 ? G ?? fa.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", bs = new Map(Sn.map((l) => [l.botId, l])), $o = Sn.filter(({ state: l }) => l === "working").length, Eo = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of w)
      x.senderType === "bot" && l.set(x.senderId, (l.get(x.senderId) ?? 0) + 1);
    return l;
  }, [w]), gs = d.useMemo(
    () => new Map(ut.map((l) => [l.botId, l.displayName])),
    [ut]
  ), Pi = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of xe)
      x.title && l.set(x.sessionId, x.title);
    if (Ae)
      for (const x of Object.values(Ae))
        for (const z of x)
          z.title && l.set(z.sessionId, z.title);
    return l;
  }, [xe, Ae]), Ds = ne ? he[ne] ?? null : null, Ao = ne ? Ae?.[ne] ?? (qt === ne ? xe : []) : [], zi = () => {
    Ee.current += 1, Q(null), Ie(null);
  }, Li = (l) => {
    Ee.current += 1, Q(l), Un?.(l), rt?.(l);
    const x = he[l] ?? null;
    x ? (ue?.botId !== l || ue?.sessionId !== x) && Os(l, x) : Ie(null);
  }, Ka = (l, x, z = He.current) => {
    const te = ns(z, l, x);
    xt((j) => {
      if (j.has(te)) return j;
      const L = new Set(j);
      return L.add(te), L;
    });
  }, Hi = (l, x, z = He.current) => {
    const te = ns(z, l, x);
    xt((j) => {
      if (!j.has(te)) return j;
      const L = new Set(j);
      return L.delete(te), L;
    });
  }, Ui = (l, x) => !!(qn?.has(`${l}\0${x.sourceUriOrPath}`) || nn.has(ns(Ze, l, x))), Fs = (l, x, z = He.current) => {
    Hi(l, x, z);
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
    Ie((j) => j && {
      ...j,
      messages: j.messages.map(
        (L) => L.messageId === l ? Fr([L], te)[0] : L
      )
    });
  }, Os = async (l, x) => {
    const z = ++Ee.current, te = He.current;
    if (ee((L) => ({ ...L, [l]: x })), !x) {
      Ie(null);
      return;
    }
    if (!Wn) {
      Ie(null);
      return;
    }
    const j = Ae?.[l]?.find((L) => L.sessionId === x)?.title ?? Pi.get(x);
    Ie({
      botId: l,
      sessionId: x,
      sessionTitle: j,
      loading: !0,
      messages: []
    });
    try {
      const L = await Wn({
        memberId: l,
        sessionId: x,
        limit: 60
      });
      if (Ee.current !== z || He.current !== te)
        return;
      if (!L.ok) {
        Ie({
          botId: l,
          sessionId: x,
          sessionTitle: j,
          loading: !1,
          error: L.error ?? "读取会话记录失败。",
          messages: []
        });
        return;
      }
      const Be = gs.get(l), Se = L.messages.map(
        (Te) => Te.senderType === "bot" && Te.senderId === l && Be ? { ...Te, senderName: Be } : Te
      );
      if (Ie({
        botId: l,
        sessionId: x,
        sessionTitle: L.sessionTitle ?? j,
        loading: !1,
        messages: Se
      }), Tn) {
        const Te = /* @__PURE__ */ new Map();
        for (const _e of Se) {
          const it = [
            ..._e.turnTrace?.intermediateMedia ?? [],
            ..._e.turnTrace?.activitySteps?.flatMap((Ve) => Ve.mediaItems ?? []) ?? []
          ];
          for (const Ve of it)
            Ve.sourceUriOrPath.startsWith(("https:"+"//")) || Ve.sourceUriOrPath.startsWith(("http:"+"//")) || Ve.authorized && Ve.playbackUrl?.startsWith(("https:"+"//")) || Te.has(Ve.sourceUriOrPath) || Te.set(Ve.sourceUriOrPath, Ve);
        }
        if (Te.size > 0) {
          const _e = [...Te.entries()], it = await Promise.all(
            _e.map(async ([mt, Vt]) => {
              try {
                const Hn = await Tn({
                  mediaPathOrUri: mt,
                  displayName: Vt.displayName,
                  caption: Vt.caption,
                  kind: Vt.kind,
                  projectFilePath: te ?? void 0
                });
                return [mt, Hn];
              } catch {
                return [
                  mt,
                  {
                    ok: !1,
                    authorized: !1,
                    sourceUriOrPath: mt,
                    displayName: Vt.displayName,
                    kind: Vt.kind
                  }
                ];
              }
            })
          );
          if (Ee.current !== z || He.current !== te)
            return;
          const Ve = new Map(it);
          xt((mt) => {
            const Vt = new Set(mt);
            let Hn = !1;
            for (const Ya of Se) {
              const Ps = [
                ...Ya.turnTrace?.intermediateMedia ?? [],
                ...Ya.turnTrace?.activitySteps?.flatMap((ba) => ba.mediaItems ?? []) ?? []
              ];
              for (const ba of Ps) {
                const Ra = Ve.get(ba.sourceUriOrPath);
                if (!Ra) continue;
                const $a = ns(te, Ya.messageId, ba);
                Ra.ok ? Vt.delete($a) && (Hn = !0) : Vt.has($a) || (Vt.add($a), Hn = !0);
              }
            }
            return Hn ? Vt : mt;
          }), Ie((mt) => !mt || mt.botId !== l || mt.sessionId !== x || Ee.current !== z || He.current !== te ? mt : {
            ...mt,
            messages: Fr(mt.messages, Ve)
          });
        }
      }
    } catch (L) {
      if (Ee.current !== z || He.current !== te)
        return;
      Ie({
        botId: l,
        sessionId: x,
        sessionTitle: j,
        loading: !1,
        error: L instanceof Error ? L.message : "读取会话记录失败。",
        messages: []
      });
    }
  }, Wi = async (l, x) => {
    if (!pn) return;
    const z = Ee.current, te = He.current, j = await pn(l, x);
    if (!(Ee.current !== z || He.current !== te)) {
      if (j && typeof j == "object" && "ok" in j) {
        j.ok && j.authorized && j.playbackUrl ? Fs(
          l,
          {
            ...x,
            authorized: !0,
            playbackUrl: j.playbackUrl,
            mimeType: j.mimeType ?? x.mimeType,
            sizeBytes: j.sizeBytes ?? x.sizeBytes
          },
          te
        ) : j.ok || Ka(l, x, te);
        return;
      }
      if (_a && Tn) {
        const L = await Tn({
          mediaPathOrUri: x.sourceUriOrPath,
          displayName: x.displayName,
          caption: x.caption,
          kind: x.kind,
          projectFilePath: te ?? void 0
        }).catch(() => null);
        if (Ee.current !== z || He.current !== te)
          return;
        L?.ok && L.authorized && L.playbackUrl ? Fs(
          l,
          {
            ...x,
            authorized: !0,
            playbackUrl: L.playbackUrl,
            mimeType: L.mimeType ?? x.mimeType,
            sizeBytes: L.sizeBytes ?? x.sizeBytes
          },
          te
        ) : L && !L.ok && Ka(l, x, te);
      }
    }
  }, Do = async (l, x, z) => {
    const te = Ee.current, j = He.current, L = ns(j, l, x), Be = `${L}\0${z}`, Se = pe.current.get(L) ?? 0;
    if (at.current.has(Be) || Se >= 1) {
      Ka(l, x, j);
      return;
    }
    at.current.add(Be), pe.current.set(L, Se + 1);
    const Te = fn ?? (Tn ? async (_e, it) => await Tn({
      mediaPathOrUri: it.sourceUriOrPath,
      displayName: it.displayName,
      caption: it.caption,
      kind: it.kind,
      projectFilePath: j ?? void 0
    }) : void 0);
    if (!Te) {
      Ka(l, x, j);
      return;
    }
    try {
      const _e = await Te(l, x);
      if (Ee.current !== te || He.current !== j)
        return;
      if (_e && _e.ok && _e.authorized && _e.playbackUrl && _e.playbackUrl !== z) {
        Hi(l, x, j), _a && Fs(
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
      if (Ee.current !== te || He.current !== j)
        return;
    }
    Ka(l, x, j);
  }, Fo = (l) => {
    const x = `@${l.displayName} `;
    vt((z) => z.trimStart().startsWith(`@${l.displayName}`) ? z : `${x}${z}`), Jn((z) => [l.botId, ...z.filter((te) => te !== l.botId)]), ve.current?.focus();
  }, _a = !!(ne && Ds && ue && ue.botId === ne && ue.sessionId === Ds), vs = d.useMemo(() => ne ? _a && ue ? ue.messages : w.filter(
    (l) => l.senderType === "bot" && l.senderId === ne
  ) : w, [ne, w, _a, ue]), qa = Va.mcpServers[0], Bs = K?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ga = ha === "orca_linked_group" ? `${Za} 位真实 Bot 已连接 · ${$o} 位工作中 · 默认负责人：${na}` : `本地协作模式 · 默认负责人：${na}（连接 Orca 后可切换真实团队）`, Oo = new Set(F), Xa = [...D].reverse().find((l) => !Oo.has(l.auditId)), Bo = i.length > 0 || r.length > 0, Zi = ne !== null || w.length > 0 || ea.length > 0 || !!(ge && ge.length > 0) || !!(Xa && ct), xs = u.projectCostCapUsd <= 0 || u.runCostCapUsd <= 0, Ja = xs ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${We.toFixed(2)}/$${hd(
    u.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: f,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ha,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: _,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Za > 0 && H ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Za > 0 && H ? "green" : "muted",
                    title: B ? `${B} · ${Ga}` : Ga,
                    "aria-label": B ? `${B} · ${Ga}` : Ga
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": B ? !0 : void 0, title: B ?? Bs, children: B ? `Orca Group · ${B}` : Bs }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": en,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${na}）`,
                    onClick: () => {
                      const l = !en;
                      pa(), tn(l);
                    },
                    children: [
                      ha === "local_builtin_studio" ? "内置预览 · " : "",
                      ut.length,
                      " 人"
                    ]
                  }
                ),
                ea.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      ea.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Pn ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Pn,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !Pn;
                      pa(), Ut(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${bn ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": bn,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !bn;
                      pa(), De(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              en && /* @__PURE__ */ t.jsxs(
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
                        na,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: ha === "orca_linked_group" ? `${Za} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    ut.map((l) => {
                      const x = l.botId === ta?.botId, z = H && l.origin === "orca_real_bot" && er(l) && !l.paused, te = bs.get(l.botId), j = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : z ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(x),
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
                                l.paused ? "暂停" : te ? si[te.state] : z ? "在线" : "待命"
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
                                  jt?.(l.botId), tn(!1);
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
              Pn && /* @__PURE__ */ t.jsxs(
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
                          Ut(!1), Xe?.();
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
                          Ut(!1), Ye?.();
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
                          Ut(!1), Xt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Mt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          Ut(!1), Mt(ta?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    qa && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${qa.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: qa.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              bn && /* @__PURE__ */ t.jsxs(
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
                          De(!1), Nt("brand-15s-flagship");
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
                          De(!1), Nt("tech-unboxing-15s");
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
                          De(!1), Nt("mood-color-demo");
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
                          De(!1), bt(), dt((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          Ja,
                          "）"
                        ]
                      }
                    ),
                    Rt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          De(!1), Rt();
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
        Sn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: ut.map(({ botId: l, displayName: x }) => {
          const z = bs.get(l), te = z ? `${x} · ${si[z.state]}` : "", j = ne === l;
          return z && /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `ovs-team-live-item ${j ? "ovs-team-live-item-active" : ""}`,
              "data-testid": `team-live-pill-${l}`,
              "data-state": z.state,
              "data-active-chat-id": z.activeChatId,
              "aria-pressed": j,
              title: `${te}${z.activeSummary ? ` — ${z.activeSummary}` : ""}`,
              onClick: () => {
                j ? zi() : Li(l);
              },
              children: [
                /* @__PURE__ */ t.jsxs("span", { className: "ovs-team-live-head", title: te, children: [
                  /* @__PURE__ */ t.jsx("strong", { className: "ovs-team-live-label", children: x }),
                  " ",
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-team-live-status", children: `· ${si[z.state]}` })
                ] }),
                z.activeSummary && /* @__PURE__ */ t.jsx("small", { className: "ovs-team-live-summary", children: z.activeSummary })
              ]
            },
            l
          );
        }) }),
        ut.length > 0 && (ha === "orca_linked_group" || w.length > 0 || Sn.length > 0) && /* @__PURE__ */ t.jsx(
          Jl,
          {
            visibleMembers: ut,
            totalMessageCount: w.length,
            botMessageCountById: Eo,
            liveByBot: bs,
            selectedBotId: ne,
            sessionsForSelectedBot: Ao,
            loadingSessions: $n,
            activeInspectSessionId: Ds,
            activeInspectSessionTitle: ue?.sessionTitle,
            onSelectAll: zi,
            onSelectBot: Li,
            onOpenBotSessions: (l) => {
              Un?.(l), rt?.(l);
            },
            onSelectInspectSession: (l, x) => {
              Os(l, x);
            },
            onQuickMentionBot: Fo
          }
        ),
        Ai,
        ke && !ke.cancelled && (ke.activeRelays.length > 0 || ke.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                n === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, ke.hopCount)}/${ke.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, ke.hopCount)}/${ke.maxHops})`,
                ke.queuedTargets.length > 0 && (n === "zh-CN" ? ` · 排队 ${ke.queuedTargets.length} 项` : ` · ${ke.queuedTargets.length} queued`)
              ] }),
              Ia && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Ia,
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
            ref: ae,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? ce.current = !0 : l.scrollTop < Oe.current && (ce.current = !1), Oe.current = l.scrollTop;
            },
            onClick: pa,
            children: [
              B && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${B}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${B}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              A && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: A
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
              h && !ea.some(
                (l) => !!l.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: h
                }
              ),
              !Zi && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Ai,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: dd.map((l) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Le ? Le({ content: l }) : je(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              _a && ue?.loading && /* @__PURE__ */ t.jsx("div", { className: "aio-hub-banner aio-hub-banner-info", "data-testid": "inspected-session-loading", children: "正在读取该会话历史记录…" }),
              _a && ue?.error && /* @__PURE__ */ t.jsx("div", { className: "aio-guardrail-alert", role: "alert", "data-testid": "inspected-session-error", children: ue.error }),
              ne && !ue?.loading && !ue?.error && vs.length === 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-single-bot-empty-hint", "data-testid": "single-bot-empty-hint", children: [
                "暂无「",
                gs.get(ne) ?? ne,
                "」在当前筛选范围的对话记录；可切换上方「当前会话」查看其历史/协作会话，或点击「发消息给 ",
                gs.get(ne) ?? ne,
                "」。"
              ] }),
              (() => {
                const l = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Map();
                for (const j of vs)
                  j.senderType === "bot" && x.set(j.senderId, j.messageId);
                const z = /* @__PURE__ */ new Map();
                for (const j of vs) {
                  const L = j.turnTrace, Be = L?.activitySteps?.length ? L.activitySteps : L ? Er(L) : [], Se = /* @__PURE__ */ new Map();
                  for (const Te of Be)
                    if (Te.kind === "need_me" && Te.needMeSnapshot) {
                      const _e = Ea(Te.needMeSnapshot);
                      Se.set(_e, Te.needMeSnapshot), l.add(_e);
                    }
                  for (const Te of L?.needMeSnapshots ?? []) {
                    const _e = Ea(Te);
                    Se.set(_e, Te), l.add(_e);
                  }
                  if (j.senderType === "bot" && x.get(j.senderId) === j.messageId) {
                    for (const Te of Mn)
                      if (Te.botId && Te.botId === j.senderId) {
                        const _e = Ea(Te);
                        !l.has(_e) && !Se.has(_e) && (Se.set(_e, Te), l.add(_e));
                      }
                  }
                  Se.size > 0 && z.set(j.messageId, [...Se.values()]);
                }
                const te = [];
                for (const j of Mn) {
                  const L = Ea(j);
                  l.has(L) || (l.add(L), te.push(j));
                }
                return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                  vs.map((j) => {
                    const L = j.turnTrace, Be = L?.actionExecution, Se = M?.[j.messageId], Te = !!ma[j.messageId], _e = !!os[j.messageId], it = L?.state === "working", Ve = L?.activitySteps?.length ? L.activitySteps : L ? Er(L) : [], mt = [...Ve].reverse().find((re) => re.kind === "tool" && re.state === "running"), Vt = [...Ve].reverse().find((re) => re.kind === "assistant_note"), Hn = it && L.agentStatusDetail === "waiting_approval", Ya = it ? void 0 : xo(L?.startedAtMs, L?.completedAtMs), Ps = Hn ? "等待确认中" : mt ? `正在执行：${mt.label}` : "思考中", ba = j.orcaChatId ?? L?.orcaChatId, Ra = j.readOnlySideChat && j.senderType === "bot" ? L?.orcaChatTitle ?? (ba ? Pi.get(ba) : void 0) ?? bs.get(j.senderId)?.activeSummary ?? "侧聊协同" : void 0, $a = !it || j.content !== Vt?.label && j.content !== Vt?.detail && !(L.orcaChatId && Ve.length && j.content.startsWith("已发送给「")), ys = Ve.filter(
                      (re) => re.kind === "assistant_note" && (it || !$a || re.label.trim() !== j.content.trim())
                    ), Po = !it && ys.length > 0 && (ys.length > 1 || ys.some(
                      (re) => re.state === "info" || !!re.timestampIso || !!re.mediaItems?.length || /[#*\n`![|]/.test(re.label)
                    )), Qa = Ve.filter((re) => re.kind === "thinking"), Vi = od(L, Ve), Ki = (re, Pe) => {
                      const we = id(re, Vi, de);
                      if (!we) return;
                      const Ft = Pe || we.displayName, Gi = rd(we.kind);
                      if (Ui(j.messageId, we))
                        return /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-unavailable",
                            "data-testid": "chat-md-resolved-media-chip",
                            "data-media-status": "unavailable",
                            title: we.sourceUriOrPath,
                            children: [
                              Gi,
                              " ",
                              Ft,
                              " · 资源已移动或清理"
                            ]
                          }
                        );
                      const Xi = we.authorized && we.playbackUrl ? ji(we.playbackUrl) : void 0;
                      return Xi ? /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-authorized",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "authorized",
                          title: Pe || we.caption || we.displayName,
                          onClick: () => vn({
                            src: Xi,
                            alt: Pe || we.caption || we.displayName,
                            media: we
                          }),
                          children: [
                            Gi,
                            " ",
                            Ft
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
                          onClick: () => void Wi(j.messageId, we),
                          children: [
                            "🔒 ",
                            Ft,
                            " · 待授权预览"
                          ]
                        }
                      );
                    }, qi = z.get(j.messageId) ?? [];
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${j.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${j.messageId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ t.jsx("strong", { children: j.senderName }),
                            Ra && /* @__PURE__ */ t.jsxs(
                              "span",
                              {
                                className: "ovs-peer-session-badge",
                                "data-testid": `peer-session-badge-${j.messageId}`,
                                title: Ra,
                                children: [
                                  "协作会话 · ",
                                  Ra
                                ]
                              }
                            ),
                            L && /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${L.state}`,
                                "data-testid": `turn-state-pill-${j.messageId}`,
                                children: ud[L.state]
                              }
                            )
                          ] }),
                          it && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${j.messageId}`, title: L.thinkingSummary, children: [
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Ps,
                              Ve.length > 0 && ` · ${Ve.length} 步`,
                              L?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(td, { startedAtMs: L.startedAtMs })
                            ] }),
                            Tt && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${j.messageId}`,
                                onClick: () => Tt(j.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          Ve.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !it && /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${j.messageId}`,
                                "aria-expanded": Te,
                                onClick: () => _o(j.messageId),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: Te ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsx("span", { children: ld(Ve, Ya) })
                                ]
                              }
                            ),
                            (it || Te) && /* @__PURE__ */ t.jsx(ad, { messageId: j.messageId, steps: Ve, live: it })
                          ] }),
                          Po && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${j.messageId}`,
                              children: ys.map((re, Pe) => /* @__PURE__ */ t.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${j.messageId}-${Pe}`,
                                  children: /* @__PURE__ */ t.jsx(
                                    xi,
                                    {
                                      text: re.label,
                                      onImageClick: (we, Ft) => vn({ src: we, alt: Ft }),
                                      resolveLocalImage: Ki
                                    }
                                  )
                                },
                                re.stepId
                              ))
                            }
                          ),
                          qi.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${j.messageId}`,
                              children: qi.map((re) => {
                                const Pe = Ea(re);
                                return /* @__PURE__ */ t.jsx(
                                  Tr,
                                  {
                                    locale: n,
                                    snapshot: re,
                                    errorMessage: jn?.[Pe] ?? null,
                                    onResolve: Sa
                                  },
                                  Pe
                                );
                              })
                            }
                          ),
                          $a && (j.senderType === "bot" && (L?.state === "done" || !L) ? cc(j.content).map((re, Pe) => {
                            if (re.kind === "treatment") {
                              const we = (Ft) => {
                                Le ? Le({ content: Ft }) : je(Ft);
                              };
                              return /* @__PURE__ */ t.jsx(
                                Xl,
                                {
                                  data: re.data,
                                  onStartShoot: (Ft) => we(`按视觉方案「${Ft.title}」立即按此开拍执行`),
                                  onSwitchLook: (Ft) => we(`保留「${Ft.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${j.messageId}_t_${Pe}`
                              );
                            }
                            return re.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                              Gl,
                              {
                                data: re.data,
                                defaultScopeTag: mn,
                                onLoadContactSheetPreview: Fn,
                                onSubmitTasteCorrection: lt,
                                onDirectExport: hn,
                                onLocalizedClipRedo: Vn
                              },
                              `${j.messageId}_r_${Pe}`
                            ) : /* @__PURE__ */ t.jsx(
                              xi,
                              {
                                text: re.text,
                                onImageClick: (we, Ft) => vn({ src: we, alt: Ft }),
                                resolveLocalImage: Ki
                              },
                              `${j.messageId}_m_${Pe}`
                            );
                          }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: j.content })),
                          /* @__PURE__ */ t.jsx(
                            cd,
                            {
                              messageId: j.messageId,
                              items: Vi,
                              isUnavailable: Ui,
                              onOpenLightbox: (re, Pe, we) => vn({ src: re, alt: Pe, media: we }),
                              onAuthorizeMedia: pn ? Wi : void 0,
                              onAddToTimeline: da,
                              onMediaError: (re, Pe, we) => void Do(re, Pe, we)
                            }
                          ),
                          Be && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ t.jsx("span", { children: Be.summaryZh }),
                            Be.status === "applied" && Bt?.(Be.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => za?.(j.messageId), children: "撤销" }),
                            Be.pendingActions?.some((re) => re.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => ln?.(j.messageId), children: "采纳到时间轴" }),
                            Be.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              Be.skippedCount,
                              " 项：",
                              Be.warnings?.at(-1)
                            ] }),
                            Be.pendingMediaAuthorizations && Be.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!ds[j.messageId],
                                    onChange: (re) => {
                                      const Pe = re.currentTarget.checked;
                                      Ma((we) => ({ ...we, [j.messageId]: Pe }));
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
                                  disabled: !dn,
                                  onClick: () => dn?.(j.messageId, !!ds[j.messageId]),
                                  children: `全部上轨（共 ${Be.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            Be.pendingMediaAuthorizations?.map((re) => /* @__PURE__ */ t.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (Pe) => {
                                  Pe.preventDefault(), Na?.(j.messageId, re.requestId, new FormData(Pe.currentTarget).has("directory"));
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
                                  /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Na, children: "确认授权并导入时间轴" })
                                ]
                              },
                              re.requestId
                            )),
                            Be.pendingActions?.map((re, Pe) => re.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              re.prompt
                            ] }, Pe))
                          ] }),
                          j.senderType === "system" && j.content === Yo && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: Xe,
                              children: "导入已有团队"
                            }
                          ),
                          (j.orcaChatId ?? L?.orcaChatId) && (Hn || L?.state === "blocked" && tt?.(j.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            Hn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${j.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: me[j.messageId] ?? "",
                                    onChange: (re) => {
                                      const Pe = re.target.value;
                                      Ge((we) => ({ ...we, [j.messageId]: Pe }));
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
                                      const re = j.orcaChatId ?? L?.orcaChatId ?? "", Pe = (me[j.messageId] ?? "").trim() || "同意继续";
                                      In && re ? In({
                                        kind: "chat_waiting_reply",
                                        environmentId: L?.orcaChatEnvironment ?? U,
                                        sessionId: re,
                                        replyText: Pe
                                      }) : Le && Le({ content: Pe }), Ge((we) => ({ ...we, [j.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            L?.state === "blocked" && tt?.(j.messageId) && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => An?.(j.messageId),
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
                                    Ke ? Ke(j, { kind: "retry", labelZh: "一键重试投递" }) : Jt?.(j);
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
                                    Ke ? Ke(j, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Jt?.(j);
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
                                    Ke ? Ke(j, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (bt(), $(!0));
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
                          (L?.thinkingSummary || Qa.length > 0) && !it && /* @__PURE__ */ t.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${j.messageId}`,
                                "aria-expanded": _e,
                                onClick: () => Ts((re) => ({
                                  ...re,
                                  [j.messageId]: !re[j.messageId]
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
                                        Qa.length > 0 ? `（${Qa.length} 段）` : ""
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
                                children: Qa.length > 0 ? Qa.map((re) => /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Ba(re.label) ?? re.label }, re.stepId)) : /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Ba(L?.thinkingSummary) ?? L?.thinkingSummary })
                              }
                            )
                          ] }),
                          L?.artifactLinks && L.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${j.messageId}`,
                              children: L.artifactLinks.map((re) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                                re.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                re.labelZh
                              ] }, re.artifactId))
                            }
                          ),
                          L && !L.orcaChatId && (L.state === "working" || L.state === "thinking" || L.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${j.messageId}`,
                              onClick: () => Tt?.(j.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      j.messageId
                    );
                  }),
                  te.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: te.map((j) => {
                    const L = Ea(j);
                    return /* @__PURE__ */ t.jsx(
                      Tr,
                      {
                        locale: n,
                        snapshot: j,
                        errorMessage: jn?.[L] ?? null,
                        onResolve: Sa
                      },
                      L
                    );
                  }) })
                ] });
              })(),
              ge && ge.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ge.reduce((l, x) => l + x.estimatedCostUsd, 0).toFixed(2),
                        ge.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: ge.map((l, x) => {
                      const z = l.chosenChannel === "local_motion_graphic_ae";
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
                                className: z ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: z ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((te) => Ss(te)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              ea.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: ea.map((l) => {
                const x = l.conflictId ? C.find(
                  (te) => te.conflictId === l.conflictId
                ) ?? null : null, z = (l.planId && N?.planId === l.planId, N);
                return /* @__PURE__ */ t.jsx(
                  Zl,
                  {
                    locale: n,
                    card: l,
                    activePlan: z,
                    conflictSession: x,
                    autoApprovePolicy: S,
                    conflictAuditLog: D,
                    rolledBackAuditIds: F,
                    activeCompareCandidateId: c,
                    errorMessage: l.providerBudgetRequest ? ls ?? h : null,
                    actionPending: !!(Qt?.has(l.decisionId) || _s.has(l.decisionId)),
                    onSelectOption: (te, j, L) => Rs(te, j, L),
                    onFreeformReply: (te, j) => ht?.(te, j),
                    onToggleSplitComparePatch: Lt,
                    onToggleAutoApprovePolicy: Ca,
                    onRollbackConflictAudit: ct
                  },
                  l.decisionId
                );
              }) }),
              Xa && ct && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Xa.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Xa.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => ct(Xa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Zi && Bo && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((l) => {
                    const x = md(l.authorBotId), z = o === l.patchId;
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
                                onClick: () => Dn(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${z ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => wn(l.patchId),
                                children: z ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => _t(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => la(l.patchId),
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
                        borderLeftColor: ya["director-bot"].colorHex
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
                              children: ya["director-bot"].displayNameZh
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
                            onClick: () => zt(l.clipId, l.takeId),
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
            ref: Z,
            className: `ovs-composer-dock${zn ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: jo,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Xn(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Xn(!1);
            },
            onDrop: Mo,
            children: [
              /* @__PURE__ */ t.jsx(
                lc,
                {
                  open: et,
                  locale: n,
                  permissionMode: g,
                  budgetGuard: u,
                  projectSpentUsd: We,
                  costLedger: p,
                  vaultRecords: v,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: Je,
                  onUpdateBudgetCap: nt,
                  onOpenModelSettings: Rt
                }
              ),
              /* @__PURE__ */ t.jsx(
                dc,
                {
                  open: Ct,
                  locale: n,
                  onPickAttachment: () => {
                    bt(), Qe ? Es(Qe) : $e.current?.click();
                  },
                  onTriggerMention: () => {
                    const l = ve.current;
                    if (bt(), !l) return;
                    l.focus();
                    const { selectionStart: x, selectionEnd: z } = l, te = qe.slice(0, x), j = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), L = j + qe.slice(z);
                    rn.current = j.length, vt(L), $s(L, j.length);
                  },
                  onTriggerSlash: () => {
                    bt(), yt(!0);
                  },
                  onTriggerSkills: () => {
                    bt(), an(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                uc,
                {
                  open: Ce,
                  locale: n,
                  members: ut,
                  defaultResponderBotId: ta?.botId ?? null,
                  mentionOnly: Nn,
                  onSelectResponder: (l) => {
                    Zn?.(!1), jt?.(l), m(!1);
                  },
                  onSelectMentionOnly: () => {
                    Zn?.(!0), m(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                mc,
                {
                  open: R,
                  locale: n,
                  orcaConnected: H,
                  loadingEngines: le,
                  loadingModels: se,
                  engines: q,
                  models: oe,
                  selectedAgentId: As?.agentId ?? null,
                  selectedModelId: fa?.modelId ?? null,
                  selectedEffort: G,
                  hasActiveSession: !!(kn || w.some((l) => l.orcaChatId || l.turnTrace?.orcaChatId)),
                  onSelectEngine: (l) => be?.(l),
                  onSelectModel: (l, x) => {
                    Re?.(l, x), $(!1);
                  },
                  onSelectEffort: (l) => {
                    Ne?.(l), $(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                hc,
                {
                  open: O,
                  locale: n,
                  memberName: gs.get(qt ?? ta?.botId ?? "") ?? na,
                  members: ut,
                  selectedMemberId: qt ?? ta?.botId ?? null,
                  onSelectMember: (l) => {
                    Un?.(l), rt?.(l);
                  },
                  environments: E,
                  activeEnvironmentId: U,
                  sessions: qt && Ae ? Ae[qt] ?? [] : xe,
                  activeSessionId: kn,
                  loading: $n,
                  onClose: () => Y(!1),
                  onSelectEnvironment: T,
                  onSelectSession: (l) => {
                    ra?.(l), Y(!1);
                  },
                  onInspectSession: Wn ? (l) => {
                    const x = qt ?? ta?.botId ?? null;
                    Y(!1), x && (Q(x), Os(x, l));
                  } : void 0,
                  onCreateNewSession: () => {
                    oa?.(), Y(!1);
                  },
                  onRenameSession: (l, x) => En?.(l, x)
                }
              ),
              !Qe && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: $e,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Fi(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              pt && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                pt
              ] }),
              Wa && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", $i], ["BOTS", Ei]].map(([l, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: l }),
                    x.map((z, te) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${z.botId}`,
                        "data-testid": `mention-option-${z.botId}`,
                        "aria-selected": ja[Math.max(kt, 0)]?.botId === z.botId,
                        onMouseDown: (j) => j.preventDefault(),
                        onClick: () => Oi(z),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${te % 3}`, children: z.botId === "everyone" ? "👥" : z.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: z.displayName }),
                          z.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      z.botId
                    ))
                  ] }, l))
                }
              ),
              Ln && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Va.slashCommands.map((l) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        vt(`${l.command} `), yt(!1);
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
              ua && (() => {
                const l = Va.installedSkills.filter(
                  (z) => z.category !== "director" && !tr(z.skillId)
                ), x = Va.installedSkills.filter(
                  (z) => z.category === "director" || tr(z.skillId)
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
                                  vt(z.triggerPromptZh), _n(null), an(!1);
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
                      x.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            x.map((z) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${z.skillId}`,
                                onClick: () => {
                                  vt(z.triggerPromptZh), _n(z.skillId), an(!1);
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
                sn && (() => {
                  const l = Va.installedSkills.find(
                    (x) => x.skillId === sn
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
                              l?.labelZh ?? sn
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => _n(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                Fe.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Fe.map((l) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => Ue(
                                (x) => x.filter(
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
                gt.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      gt.length,
                      "）：",
                      gt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: ve,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${na}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: qe,
                    "aria-autocomplete": "list",
                    "aria-controls": Wa ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Wa && kt >= 0 ? `mention-option-${ja[kt]?.botId}` : void 0,
                    onChange: (l) => {
                      wo(l.target.value, l.target.selectionStart), So(l.target);
                    },
                    onSelect: (l) => {
                      const x = l.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? $s(x.value, x.selectionStart) : st(void 0);
                    },
                    onKeyDown: To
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
                            className: `ovs-composer-icon-btn ${Ct ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": Ct,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const l = !Ct;
                              bt(), Gn(l);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Ce ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Ce,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const l = !Ce;
                              bt(), m(l);
                            },
                            children: n === "zh-CN" ? `回复：${Nn ? "仅 @" : na} ▾` : `Replies: ${Nn ? "Mentions" : na} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${xs ? "ovs-composer-budget-local" : ""} ${et ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": xs ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${Ja}` : `Guardrail & budget: ${Ja}`,
                            "aria-expanded": et,
                            title: xs ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${u.runCostCapUsd.toFixed(2)} · 工程 ${Ja}）`,
                            onClick: () => {
                              const l = !et;
                              bt(), dt(l);
                            },
                            children: [
                              "🛡 ",
                              Ja
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${R ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !fs,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": R,
                            title: Bi,
                            onClick: () => {
                              if (!fs) return;
                              const l = !R;
                              bt(), $(l);
                            },
                            children: [
                              Bi,
                              fs ? " ▾" : ""
                            ]
                          }
                        ),
                        Ta ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Ta.turnTrace?.workerLinks?.length || !Ta.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Tt?.(Ta.messageId),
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
                              onClick: () => hs("queue"),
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
                              onClick: () => hs("steer_now"),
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
                        "aria-expanded": O,
                        onClick: () => {
                          const l = !O;
                          bt(), l && ka?.(), Y(l);
                        },
                        children: [
                          "🖥 ",
                          Ro.label,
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
                        "aria-expanded": O,
                        onClick: () => {
                          const l = !O;
                          bt(), l && ka?.(), Y(l);
                        },
                        children: [
                          "👥 ",
                          B || X || Bs,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: ps ? ps.title : Ga,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${qa?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ps ? ps.title : qa?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        ft && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": ft.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => vn(null),
            children: /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (l) => l.stopPropagation(),
                children: [
                  /* @__PURE__ */ t.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ t.jsx("strong", { children: ft.alt }),
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      ft.media && da && (ft.media.kind === "image" || ft.media.kind === "video" || ft.media.kind === "audio") && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            da(ft.media), vn(null);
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
                          onClick: () => vn(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "ovs-media-lightbox-body", children: ft.media?.kind === "video" ? /* @__PURE__ */ t.jsx(
                    "video",
                    {
                      src: ft.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": ft.alt
                    }
                  ) : /* @__PURE__ */ t.jsx("img", { src: ft.src, alt: ft.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), yo = [400, 1200, 2500], Cs = yo.length;
function pd(e) {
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
function fd(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const Ti = 0.25, _i = 4, ii = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Or = [0.5, 1, 1.5, 2, 3], bd = 960, gd = 540, ko = 480, No = 270, Br = ko, Pr = No, Co = 4;
function vd(e) {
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
function xd(e, n) {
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
            if (!vd(a)) return !1;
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
function yd(e, n, s = Co) {
  const a = [], i = n + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !on(r)))
      for (const o of r.clips) {
        if (!o.enabled || o.mediaRef.kind === "missing" || o.mediaRef.kind === "image" || o.metadata?.storyboard === !0)
          continue;
        const c = ye(o.timelineStart);
        c > n && c <= i && a.push({
          pinId: `${r.id}:${o.id}`,
          uri: o.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, ye(o.sourceRange.startTime)),
          timelineStartSec: c
        });
      }
  return a.sort((r, o) => r.timelineStartSec - o.timelineStartSec), a;
}
function kd(e, n, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, o = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!r || !o) return !1;
  const c = Math.min(s / r, a / o), h = r * c, g = o * c, u = (s - h) / 2, p = (a - g) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, u, p, h, g), !0;
}
function Nd({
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
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: rs(e && n ? i : s) });
}
function zr(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(Ti, Math.min(_i, e));
  return Math.round(n * 100) / 100;
}
function Lr(e, n) {
  if (n === "in")
    return ii.find((a) => a > e + 1e-4) ?? _i;
  for (let s = ii.length - 1; s >= 0; s -= 1) {
    const a = ii[s];
    if (a < e - 1e-4)
      return a;
  }
  return Ti;
}
function Cd(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Id(e, n) {
  const s = Is(e.rate), a = Is(n);
  return s.num === a.num && s.den === a.den ? e.value : Yr(e, n, "nearest").value;
}
function Hr(e, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Id(n, a));
  return nc(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function Sd(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Ur(e, n) {
  const s = Math.max(0, ye(n)), a = e.tracks.filter(
    (c) => c.kind === "video" && on(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !i || c.solo), o = [];
  for (const c of r) {
    const h = c.clips.find((g) => {
      if (!g.enabled || Sd(g)) return !1;
      const u = s - ye(g.timelineStart);
      return u >= 0 && u < ye(g.sourceRange.duration);
    });
    h && o.push({
      track: c,
      clip: h,
      sourceOffset: s - ye(h.timelineStart)
    });
  }
  return o;
}
function wd(e, n, s) {
  const a = s.filter((r) => !!(r && r.width === e && r.height === n));
  if (a.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const r of a) {
    const o = r.data;
    for (let c = 0; c < i.length; c += 4) {
      const h = o[c + 3] ?? 0;
      if (h === 0) continue;
      if (h === 255) {
        i[c] = o[c], i[c + 1] = o[c + 1], i[c + 2] = o[c + 2], i[c + 3] = 255;
        continue;
      }
      const g = h / 255, u = (i[c + 3] ?? 0) / 255, p = g + u * (1 - g);
      p <= 0 || (i[c] = Math.round((o[c] * g + i[c] * u * (1 - g)) / p), i[c + 1] = Math.round((o[c + 1] * g + i[c + 1] * u * (1 - g)) / p), i[c + 2] = Math.round((o[c + 2] * g + i[c + 2] * u * (1 - g)) / p), i[c + 3] = Math.round(p * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function Io(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Wr(e, n) {
  const s = Math.max(0, ye(n)), a = e.filter(
    (c) => c.kind === "audio" && on(c)
  ), i = a.some((c) => c.solo), r = a.filter((c) => !c.muted && (!i || c.solo)), o = [];
  for (const c of r) {
    const h = typeof c.volumeDb == "number" ? c.volumeDb : typeof c.metadata?.volumeDb == "number" ? c.metadata.volumeDb : void 0, g = Io(h), u = Math.max(0, Math.min(1, g));
    for (const p of c.clips) {
      if (!p.enabled || p.mediaRef.kind === "missing") continue;
      const v = ye(p.timelineStart), b = ye(p.sourceRange.duration), N = s - v;
      if (N < 0 || N >= b) continue;
      const I = ye(p.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, N));
      o.push({
        track: c,
        clip: p,
        sourceTimeSec: I,
        gain: g,
        elementVolume: u
      });
    }
  }
  return o;
}
function Zr(e, n, s) {
  const a = Math.max(0, ye(s));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !on(b))) {
      for (const N of b.clips) {
        if (!N.enabled) continue;
        const I = ye(N.timelineStart), C = I + Math.max(0.04, ye(N.sourceRange.duration));
        if (a >= I - 1e-4 && a <= C + 1e-4) {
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
  const r = ye(i.timelineStart), o = Math.max(0.04, ye(i.sourceRange.duration)), c = r + o;
  if (a < r - 1e-4 || a > c + 1e-4)
    return null;
  const h = e.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), g = h ? [...h.clips].sort(
    (b, N) => ye(b.timelineStart) - ye(N.timelineStart)
  ) : [], u = g.findIndex((b) => b.id === i.id), p = u > 0 ? g[u - 1] ?? null : null, v = u >= 0 && u < g.length - 1 ? g[u + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, N = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), I = a - r;
    if (I >= -1e-4 && I <= N + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, I / N)), S = nr(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: C,
        displayNameZh: S.displayNameZh,
        displayNameEn: S.displayNameEn,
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
    const b = i.transitionOut, N = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), I = c - N;
    if (a >= I - 1e-4 && a <= c + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, (a - I) / N)), S = nr(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: C,
        displayNameZh: S.displayNameZh,
        displayNameEn: S.displayNameEn,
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
function Vr(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = Ic.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Sc(a.data), r = wc.safeParse({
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
function Kr(e, n, s, a) {
  const i = Math.max(0, ye(s));
  let r = null, o = null;
  for (const g of e.tracks)
    if (!(g.kind !== "video" || !on(g))) {
      for (const u of g.clips) {
        if (!u.enabled) continue;
        const p = ye(u.timelineStart), v = Math.max(0.04, ye(u.sourceRange.duration)), b = p + v;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const N = Vr(u);
          if (N) {
            r = u, o = N;
            break;
          }
        }
      }
      if (r && o)
        break;
    }
  if (r && o) {
    const g = ye(r.timelineStart), u = Math.max(0, i - g), p = Math.min(o.params.durationSec, u);
    return {
      ...o,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: p
    };
  }
  if (a)
    return null;
  const c = Vr(n);
  if (!n || !c)
    return null;
  const h = Math.min(
    c.params.durationSec,
    Math.max(0.35, c.params.durationSec * 0.35)
  );
  return {
    ...c,
    clipId: n.id,
    mode: "audition",
    localTimeSec: h
  };
}
function qr(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = ac.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Mc(a.data), r = sc.safeParse({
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
function Gr(e, n, s, a) {
  const i = Math.max(0, ye(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !on(o)))
      for (const c of o.clips) {
        if (!c.enabled || !c.mathExplainer) continue;
        const h = ye(c.timelineStart), g = Math.max(0.04, ye(c.sourceRange.duration));
        if (i >= h - 1e-4 && i <= h + g + 1e-4) {
          const u = ar(c.mathExplainer.templateId);
          return {
            clipId: c.id,
            scene: c.mathExplainer,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              c.mathExplainer.durationSec,
              Math.max(0, i - h)
            )
          };
        }
      }
  if (a || !n?.mathExplainer) return null;
  const r = ar(n.mathExplainer.templateId);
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
function Xr(e, n, s, a) {
  const i = Math.max(0, ye(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !on(o)))
      for (const c of o.clips) {
        if (!c.enabled || !c.motion3D) continue;
        const h = ye(c.timelineStart), g = Math.max(0.04, ye(c.sourceRange.duration));
        if (i >= h - 1e-4 && i <= h + g + 1e-4) {
          const u = rr(c.motion3D.presetId);
          return {
            clipId: c.id,
            scene: c.motion3D,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(c.motion3D.durationSec, Math.max(0, i - h))
          };
        }
      }
  if (a || !n?.motion3D) return null;
  const r = rr(n.motion3D.presetId);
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
function Jr(e, n, s, a) {
  const i = Math.max(0, ye(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !on(o)))
      for (const c of o.clips) {
        if (!c.enabled) continue;
        const h = ye(c.timelineStart), g = Math.max(0.04, ye(c.sourceRange.duration));
        if (i >= h - 1e-4 && i <= h + g + 1e-4) {
          const u = qr(c);
          if (u)
            return {
              clipId: c.id,
              ...u,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(u.params.durationSec, Math.max(0, i - h))
            };
        }
      }
  if (a) return null;
  const r = qr(n);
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
const Kd = d.memo(function({
  locale: n,
  embedBotChat: s = !0,
  project: a,
  activeClip: i,
  auditioning: r = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: h,
  resolveMediaPlaybackUrlDetail: g,
  onInvalidatePlaybackUrl: u,
  previewProxyStatusByUri: p,
  projectFilePath: v,
  luts: b,
  playhead: N,
  subscribePlayhead: I,
  getPlayhead: C,
  isPlaying: S,
  canUndo: D,
  canRedo: F,
  cursorsHidden: V,
  splitCompareOpen: K,
  splitPositionPct: k,
  comparePatch: B,
  isExpanded: H = !1,
  onToggleExpand: P,
  onImportMedia: J,
  onOpenProject: w,
  onGenerateFirstShot: y,
  onTogglePlay: A,
  onUndo: M,
  onRedo: X,
  onToggleCursorsHidden: E,
  onToggleSplitCompare: U,
  onChangeSplitPosition: T,
  onOpenEditingRoom: q,
  viralityReport: le = null,
  viralityOverlayOpen: oe,
  onToggleViralityOverlay: se
}) {
  const ie = i?.enabled && !a.tracks.some((f) => !on(f) && f.clips.some((_) => _.id === i.id)) ? i : null, [fe, G] = d.useState("16:9"), [be, Re] = d.useState(!1), [Ne, xe] = d.useState("fit"), [Ae, qt] = d.useState(1), [kn, $n] = d.useState({
    x: 0,
    y: 0
  }), [ka, Un] = d.useState(!1), [rt, Wn] = d.useState({ width: 0, height: 0 }), ra = d.useRef(null), oa = d.useRef(null), En = d.useRef(null), Nn = d.useRef(null), Zn = d.useRef(null), Cn = d.useRef(null), In = d.useRef(null), Ke = d.useRef(null), Mt = d.useRef(null), gt = d.useRef(null), cn = d.useRef(null), [tt, An] = d.useState(!1), [Bt, za] = d.useState(!1), [ln, Na] = d.useState({ status: "idle" }), [dn, Sn] = d.useState(0), [La, Gt] = d.useState(0), [un, jt] = d.useState({}), [Xt, Xe] = d.useState({}), [Ye, Jt] = d.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Qe = d.useRef(null), Pt = d.useRef(0), Le = d.useMemo(() => {
    const f = Object.entries(un);
    if (f.length === 0) return c;
    const _ = { ...c ?? {} };
    for (const [Z, ae] of f) {
      const ce = c?.[Z];
      ce && ce !== ae.baseUrl || (ae.url ? _[Z] = ae.url : delete _[Z]);
    }
    return _;
  }, [c, un]), Tt = d.useRef({
    key: "",
    time: N
  }), ca = d.useCallback((f) => () => {
  }, []), Nt = d.useCallback(() => {
    const f = C ? C() : N;
    if (!S) {
      const We = `paused:${f.value}:${f.rate}`;
      return Tt.current.key !== We && (Tt.current = { key: We, time: f }), Tt.current.time;
    }
    const _ = Math.max(0, ye(f)), Z = Ur(a, f).map((We) => `${We.track.id}:${We.clip.id}`).join(","), ae = Wr(a.tracks, f).map((We) => `${We.track.id}:${We.clip.id}`).join(","), ce = Hr(a.tracks, f, a.settings.fps).map((We) => We.id).join(","), Oe = Zr(a, ie, f), ve = !!(Kr(a, ie, f, !0) || Xr(a, ie, f, !0) || Gr(a, ie, f, !0) || Jr(a, ie, f, !0)), $e = Oe || ve ? `dyn:${f.value}:${f.rate}` : `play:${Z}|${ae}|${ce}|${Math.floor(_)}`;
    return Tt.current.key !== $e && (Tt.current = { key: $e, time: f }), Tt.current.time;
  }, [C, N, S, a, ie]), je = d.useSyncExternalStore(
    I ?? ca,
    Nt,
    () => N
  ), Dn = d.useRef(je);
  Dn.current = C ? C() : N;
  const _t = d.useRef(null), [la, wn] = d.useState(!1), [zt, Je] = d.useState(null), nt = d.useRef(!1), ot = d.useRef(null), ht = d.useRef(void 0), Lt = `${a.id}\0${v ?? ""}\0${a.activeTimelineId ?? ""}`, Ca = d.useRef(Lt), [ct, ge] = d.useState(0), Rt = d.useRef(S);
  Rt.current = S;
  const ke = d.useRef(() => {
  }), Ia = d.useRef(() => {
  }), mn = d.useRef(!0), Fn = d.useRef(!0);
  Ca.current !== Lt && (Ca.current = Lt, nt.current = !1, _t.current = null, ot.current = null, ht.current = void 0, Tt.current = { key: "", time: N });
  const lt = d.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  d.useEffect(() => {
    const f = ra.current;
    if (!f) return;
    (() => {
      const ae = f.getBoundingClientRect();
      if (ae.width > 0 && ae.height > 0) {
        const ce = Math.floor(ae.width), Oe = Math.floor(ae.height);
        Wn(
          (ve) => ve.width === ce && ve.height === Oe ? ve : { width: ce, height: Oe }
        );
      }
    })();
    let Z = null;
    return typeof ResizeObserver < "u" && (Z = new ResizeObserver((ae) => {
      const ce = ae[0];
      if (!ce) return;
      const Oe = Math.floor(ce.contentRect.width), ve = Math.floor(ce.contentRect.height);
      Oe > 0 && ve > 0 && Wn(
        ($e) => $e.width === Oe && $e.height === ve ? $e : { width: Oe, height: ve }
      );
    }), Z.observe(f)), () => {
      Z?.disconnect();
    };
  }, []);
  const hn = d.useMemo(() => {
    if (rt.width <= 0 || rt.height <= 0) return null;
    const f = Cd(fe), _ = Math.max(1, rt.width - 4), Z = Math.max(1, rt.height - 4), ae = Math.max(1, Math.floor(Math.min(_, Z * f))), ce = Math.max(1, Math.floor(ae / f));
    return { width: ae, height: ce };
  }, [rt.width, rt.height, fe]), Vn = Ne === "fit" ? 1 : Ae, Yt = Ne === "custom" && Ae > 1, Ht = d.useMemo(() => {
    if (!Yt) return { maxX: 0, maxY: 0 };
    const f = hn?.width ?? Br, _ = hn?.height ?? Pr, Z = rt.width > 0 ? rt.width : f, ae = rt.height > 0 ? rt.height : _;
    return {
      maxX: Math.max(0, Math.round((f * Ae - Z) / 2)),
      maxY: Math.max(0, Math.round((_ * Ae - ae) / 2))
    };
  }, [Yt, hn, rt.width, rt.height, Ae]), Kn = d.useCallback(
    (f, _) => ({
      x: Math.max(-Ht.maxX, Math.min(Ht.maxX, Math.round(f))),
      y: Math.max(-Ht.maxY, Math.min(Ht.maxY, Math.round(_)))
    }),
    [Ht.maxX, Ht.maxY]
  ), $t = d.useMemo(
    () => Yt ? Kn(kn.x, kn.y) : { x: 0, y: 0 },
    [Yt, Kn, kn.x, kn.y]
  ), On = d.useCallback(() => {
    xe("fit"), qt(1), $n({ x: 0, y: 0 });
  }, []), Bn = d.useCallback((f) => {
    const _ = zr(f);
    xe("custom"), qt(_), _ <= 1 && $n({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const f = ra.current;
    if (!f) return;
    const _ = (Z) => {
      if (!(Z.ctrlKey || Z.metaKey)) return;
      Z.preventDefault();
      const ae = Z.deltaY < 0 ? 1.2 : 1 / 1.2;
      xe("custom"), qt((ce) => {
        const Oe = zr(ce * ae);
        return Oe <= 1 && $n({ x: 0, y: 0 }), Oe;
      });
    };
    return f.addEventListener("wheel", _, { passive: !1 }), () => {
      f.removeEventListener("wheel", _);
    };
  }, []), d.useEffect(() => () => {
    Mt.current?.(), Mt.current = null;
  }, []);
  const Et = d.useMemo(() => ws(b), [b]), Qt = d.useMemo(
    () => Hr(
      a.tracks,
      je,
      a.settings.fps
    ),
    [a.tracks, je, a.settings.fps]
  ), ze = d.useMemo(
    () => Zr(a, ie, je),
    [a, ie, je]
  ), Mn = Math.max(2, Qt.reduce((f, _) => f + _.text.split(/\r?\n/).length, 0)), jn = ye(je), Sa = (f) => f ? a.tracks.filter(on).flatMap((_) => _.clips).find((_) => _.id === f && _.enabled) : void 0, pn = d.useMemo(
    () => Ur(a, je),
    [a, je]
  ), da = pn[0]?.clip, Ze = d.useMemo(
    () => r && !S ? [] : pn.slice(1),
    [r, S, pn]
  ), qn = d.useMemo(
    () => r && !S ? [] : Wr(a.tracks, je),
    [r, S, a.tracks, je]
  ), Tn = d.useMemo(
    () => Bt ? qn.map((f) => ({ ...f, elementVolume: 0 })) : qn,
    [qn, Bt]
  ), fn = vl(
    Tn,
    S,
    Le,
    h,
    v,
    u,
    Lt
  ), W = r && !S ? ie : da, qe = d.useMemo(
    () => W ? a.tracks.find((f) => f.clips.some((_) => _.id === W.id)) : void 0,
    [a.tracks, W]
  ), vt = d.useMemo(
    () => a.tracks.some((f) => f.kind === "audio" && on(f) && f.solo),
    [a.tracks]
  ), Pn = qe ? typeof qe.volumeDb == "number" ? qe.volumeDb : typeof qe.metadata?.volumeDb == "number" ? qe.metadata.volumeDb : void 0 : void 0, Ut = Math.max(0, Math.min(1, Io(Pn))), bn = Bt || !qe || qe.muted || !on(qe) || vt && !qe.solo || Ut <= 0, De = !!W, en = !!(W && !ec(W) && Ze.length === 0), tn = ze?.blendOptions, et = W && (W.id === tn?.fromSeed || W.id === tn?.toSeed) ? tn : void 0, dt = et ? Sa(W?.id === et.fromSeed ? et.toSeed : et.fromSeed) : void 0, Ct = d.useMemo(
    () => a.nodeGraphs.find((f) => f.id === W?.nodeGraphId) ?? o,
    [a.nodeGraphs, W?.nodeGraphId, o]
  ), Gn = W?.metadata?.storyboard === !0, Ce = !!(!K && !et && xd(Ct, Et) && (!W || !Gn && W.mediaRef.kind !== "missing")), m = !K;
  mn.current = Ce, Fn.current = m;
  const R = Ce ? bd : ko, $ = Ce ? gd : No, O = W?.mediaRef.uri, Y = O ? Le?.[O] : void 0, ne = d.useRef(Ye);
  ne.current = Ye;
  const Q = d.useCallback(() => {
    Qe.current !== null && (clearTimeout(Qe.current), Qe.current = null), Pt.current += 1;
  }, []);
  d.useEffect(() => () => {
    Q();
  }, [Q]), d.useEffect(() => {
    Q(), nt.current = !1, _t.current = null, wn(!1), Je(null), jt({}), Xe({}), Jt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const f of [
      En.current,
      Nn.current,
      Zn.current,
      Cn.current
    ]) {
      const _ = f?.getContext("2d");
      f && _ && _.clearRect(0, 0, f.width, f.height);
    }
    Me.syncLookaheadPins([]);
  }, [Lt, Q]);
  const he = d.useCallback(
    (f) => {
      ne.current = f, Jt(f);
    },
    []
  ), ee = d.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), ue = d.useRef(null);
  d.useEffect(() => {
    Q(), ue.current = null, Je(null), he({ clipId: W?.id ?? "", uri: O ?? "", phase: "idle", attempt: 0 }), ee.current = {
      clipId: W?.id ?? "",
      uri: O ?? "",
      url: O ? c?.[O] : void 0
    };
  }, [W?.id, O, Q, he]), d.useEffect(() => {
    const f = W?.id ?? "", _ = O ?? "", Z = _ ? c?.[_] : void 0, ae = ee.current;
    if (ae.clipId !== f || ae.uri !== _) {
      ee.current = { clipId: f, uri: _, url: Z };
      return;
    }
    if (Z && Z !== ae.url) {
      ee.current = { clipId: f, uri: _, url: Z }, _ && (Xe((ve) => {
        if (!ve[_]) return ve;
        const $e = { ...ve };
        return delete $e[_], $e;
      }), jt((ve) => {
        if (!(_ in ve)) return ve;
        const $e = { ...ve };
        return delete $e[_], $e;
      }));
      const ce = ue.current;
      if (!!(ce && ce.clipId === f && ce.uri === _ && ce.gen === Pt.current && (ce.resolvedUrl === void 0 || ce.resolvedUrl === Z))) {
        ce?.resolvedUrl === Z && (ue.current = null);
        return;
      }
      Q(), ue.current = null, Je(null), he({ clipId: f, uri: _, phase: "idle", attempt: 0 });
    }
  }, [W?.id, O, c, Q, he]), ht.current !== W?.id && (ht.current && W?.id && W.mediaRef.kind !== "missing" && !Gn ? ot.current = {
    clipId: W.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : ot.current = null, ht.current = W?.id), (!W || W.mediaRef.kind === "missing" || zt === W.id) && (nt.current = !1);
  const Ie = d.useCallback(
    async (f, _ = !0) => {
      if (u)
        return await u(f, { forceRefresh: _ });
      if (g)
        return await g(f, { forceRefresh: _ });
      if (h)
        try {
          const Z = await h(f);
          return Z ? { uri: f, playbackUrl: Z } : { uri: f, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (Z) {
          const ae = (Z instanceof Error ? Z.message : String(Z ?? "")).toUpperCase(), ce = ae.includes("UNAUTHORIZED") || ae.includes("SANDBOX_VIOLATION") || ae.includes("INVALID_FILE_PATH") ? "unauthorized" : ae.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: f, playbackUrl: null, cause: ce, message: Z instanceof Error ? Z.message : String(Z) };
        }
      return { uri: f, playbackUrl: null, cause: "unknown" };
    },
    [u, g, h]
  ), Ee = d.useCallback(
    (f, _, Z, ae = "decode_failed") => {
      if (Z >= Cs) {
        ue.current = null, he({
          clipId: f.id,
          uri: _,
          phase: "failed",
          attempt: Cs,
          cause: ae
        });
        return;
      }
      Q();
      const ce = Pt.current, Oe = Z + 1;
      he({
        clipId: f.id,
        uri: _,
        phase: "retrying",
        attempt: Oe,
        cause: ae
      });
      const ve = yo[Z];
      Qe.current = setTimeout(() => {
        Qe.current = null, Pt.current === ce && (ue.current = { clipId: f.id, uri: _, gen: ce }, Ie(_, !0).then(($e) => {
          if (Pt.current === ce) {
            if ($e.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test($e.playbackUrl)) {
              ue.current?.gen === ce && (ue.current.resolvedUrl = $e.playbackUrl), u || jt((We) => ({
                ...We,
                [_]: { url: $e.playbackUrl, baseUrl: c?.[_] }
              })), Je(null), Gt((We) => We + 1);
              return;
            }
            if (ue.current = null, $e.cause === "transcoding") {
              Xe((We) => ({ ...We, [_]: !0 })), he({
                clipId: f.id,
                uri: _,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if ($e.cause === "unauthorized") {
              he({
                clipId: f.id,
                uri: _,
                phase: "failed",
                attempt: Oe,
                cause: "unauthorized"
              });
              return;
            }
            Ee(f, _, Oe, $e.cause ?? ae);
          }
        }));
      }, ve);
    },
    [Q, Ie, u, c, he]
  ), He = d.useCallback(
    (f) => {
      wn(f), f && (Q(), ue.current = null, Je(null), he({ clipId: W?.id ?? "", uri: O ?? "", phase: "idle", attempt: 0 }), O && Xe((_) => {
        if (!_[O]) return _;
        const Z = { ..._ };
        return delete Z[O], Z;
      }));
    },
    [Q, W?.id, O, he]
  ), At = d.useCallback(() => {
    Rt.current || ((mn.current || Fn.current) && ke.current(), mn.current || Ia.current());
  }, []), nn = d.useCallback(
    (f) => {
      if (!W?.id) return;
      const _ = f?.uri ?? W.mediaRef.uri, Z = f?.url ?? Y;
      if (Z && Me.evictByUrl(Z), Je(W.id), W.mediaRef.kind === "missing") return;
      if (!!!(u || g || h)) {
        he({ clipId: W.id, uri: _, phase: "idle", attempt: 0 });
        return;
      }
      if (!u && _ && jt((ve) => ({
        ...ve,
        [_]: { url: null, baseUrl: c?.[_] }
      })), f?.cause === "unauthorized") {
        Q(), ue.current = null, he({
          clipId: W.id,
          uri: _,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const ce = ne.current;
      if (ce.clipId === W.id && ce.uri === _ && ce.phase === "retrying" && Qe.current !== null)
        return;
      ue.current = null;
      const Oe = ce.clipId === W.id && ce.uri === _ ? ce.attempt : 0;
      Ee(W, _, Oe, f?.cause ?? "decode_failed");
    },
    [
      W,
      Y,
      u,
      g,
      h,
      c,
      Q,
      Ee,
      he
    ]
  ), xt = d.useCallback(() => {
    if (!W || W.mediaRef.kind === "missing") return;
    const f = W.mediaRef.uri;
    Q(), ue.current = null;
    const _ = Pt.current;
    Y && Me.evictByUrl(Y), Je(null), he({ clipId: W.id, uri: f, phase: "retrying", attempt: 0 }), u || jt((Z) => ({
      ...Z,
      [f]: { url: null, baseUrl: c?.[f] }
    })), Ie(f, !0).then((Z) => {
      Pt.current === _ && (Z.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(Z.playbackUrl) ? (u || jt((ae) => ({
        ...ae,
        [f]: { url: Z.playbackUrl, baseUrl: c?.[f] }
      })), Je(null), he({ clipId: W.id, uri: f, phase: "idle", attempt: 0 }), Gt((ae) => ae + 1)) : Z.cause === "transcoding" ? (Xe((ae) => ({ ...ae, [f]: !0 })), he({ clipId: W.id, uri: f, phase: "idle", attempt: 0 })) : (Je(W.id), he({
        clipId: W.id,
        uri: f,
        phase: "failed",
        attempt: Cs,
        cause: Z.cause ?? "missing_file"
      })));
    });
  }, [
    W,
    Y,
    Q,
    u,
    c,
    Ie,
    he
  ]), at = d.useCallback(() => {
    lt.current.getImageDataCallCount += 1;
  }, []), pe = wr(
    W,
    W ? jn - ye(W.timelineStart) : 0,
    S,
    bn,
    R,
    $,
    Le,
    h,
    v,
    en,
    {
      volume: Ut,
      onAudioStatus: Na,
      retrySignal: dn,
      mediaReloadSignal: La,
      suppressAutoResolve: !!(W?.id && Ye.clipId === W.id && Ye.phase !== "idle"),
      zeroCopy: Ce,
      liveHandleRef: _t,
      onReadyChange: He,
      onFrameAvailable: At,
      onError: nn,
      onGetImageDataCall: at
    }
  ), de = fn.status === "error" ? fn : ln.status === "error" ? ln : fn.status === "blocked" ? fn : ln.status === "blocked" ? ln : { status: "idle" }, me = d.useCallback(() => {
    fn.retryAudioPlayback(), Sn((f) => f + 1);
  }, [fn.retryAudioPlayback]), Ge = d.useCallback(() => {
    ge((f) => f + 1);
  }, []), Fe = bl(
    m ? Ze : [],
    S,
    Le,
    h,
    v,
    m,
    Ge,
    At,
    u,
    Lt
  ), Ue = gl(
    m ? [] : Ze,
    S,
    R,
    $,
    Le,
    h,
    v,
    at,
    u,
    Lt
  ), pt = ze?.transition.durationSec ?? 0, It = dt ? ye(dt.sourceRange.duration) : 0, zn = (dt?.id === et?.fromSeed ? It - pt : 0) + pt * (et?.progress ?? 0), Xn = wr(
    dt?.id !== W?.id ? dt : null,
    zn,
    !1,
    !0,
    R,
    $,
    Le,
    h,
    v,
    !1,
    {
      onGetImageDataCall: at
    }
  ), Ln = d.useMemo(() => ({
    ...W && !Ce ? { [W.id]: pe ?? li(W, R, $) } : {},
    ...dt && !Ce ? { [dt.id]: Xn ?? li(dt, R, $) } : {}
  }), [W, pe, dt, Xn, Ce, R, $]), yt = Ce ? !!(W && zt !== W.id && (la || nt.current)) : !!(eo(W?.id, Ln, et) || Gn), ua = Ce ? yt ? "true" : void 0 : pe ? "true" : void 0;
  d.useEffect(() => {
    const f = Ce && !!_t.current?.ready;
    S && De && !yt && !f && W?.mediaRef.kind !== "missing" && (lt.current.notReadyFlashCount += 1);
  }, [S, De, yt, Ce, W?.mediaRef.kind]);
  const an = !!(O && (p?.[O] === "pending" || Xt[O]) && !yt), sn = !!(W && Ye.clipId === W.id && Ye.phase === "retrying"), _n = d.useMemo(() => {
    if (!W || W.mediaRef.kind === "missing" || Ye.clipId !== W.id || Ye.phase !== "failed") return null;
    const f = Ye.cause ?? "decode_failed", _ = pd(f), Z = fd(W.mediaRef.uri);
    return {
      clipId: W.id,
      clipName: W.name,
      fileName: Z,
      uri: W.mediaRef.uri,
      cause: f,
      causeLabelZh: _,
      messageZh: `素材「${W.name}」(${Z}) 加载失败：${_}`
    };
  }, [W, Ye]);
  d.useEffect(() => {
    const f = /* @__PURE__ */ new Set();
    if (Le) {
      const _ = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((Z) => Z.tracks)
      ];
      for (const Z of _)
        for (const ae of Z.clips) {
          const ce = Le[ae.mediaRef.uri];
          ce && f.add(ce);
          for (const Oe of ae.takes) {
            const ve = Le[Oe.mediaRef.uri];
            ve && f.add(ve);
          }
        }
    }
    Me.pruneUnusedUrls(f);
  }, [a.tracks, a.timelines, Le]);
  const Dt = d.useCallback(
    (f) => {
      if (!Le) return;
      const _ = yd(a.tracks, f, Co), Z = [];
      for (const ae of _) {
        const ce = Le[ae.uri];
        !ce || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(ce) || Z.push({
          pinId: ae.pinId,
          url: ce,
          kind: ae.kind,
          seekTimeSec: ae.sourceStartSec
        });
      }
      Me.syncLookaheadPins(Z);
    },
    [a.tracks, Le]
  );
  d.useEffect(() => {
    Dt(jn);
  }, [Dt, jn]);
  const st = d.useMemo(
    () => Kr(
      a,
      ie,
      je,
      S
    ),
    [a, ie, je, S]
  ), kt = d.useMemo(
    () => Xr(a, ie, je, S),
    [a, ie, je, S]
  ), Wt = d.useMemo(
    () => Gr(
      a,
      ie,
      je,
      S
    ),
    [a, ie, je, S]
  ), gn = d.useMemo(
    () => Jr(
      a,
      ie,
      je,
      S
    ),
    [a, ie, je, S]
  ), Jn = d.useMemo(() => {
    if (!K || !o)
      return null;
    const f = B ?? {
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
      const _ = tc(a, {
        ...f,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: _.nodeGraphs.find((ae) => ae.id === o.id) ?? _.nodeGraphs[0] ?? o,
        luts: ws(_.luts),
        label: f.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Et,
        label: f.summaryZh ?? "Bot 新方案"
      };
    }
  }, [K, o, B, a, Et]);
  d.useEffect(() => {
    if (Ce) {
      An(!1), In.current?.dispose(), Ke.current?.dispose(), In.current = null, Ke.current = null;
      return;
    }
    let f = !1;
    An(!1);
    const _ = cr(), Z = cr();
    return In.current = _, Ke.current = Z, Promise.all([
      _.initialize(En.current),
      Z.initialize(Cn.current)
    ]).then(() => {
      f || An(!0);
    }), () => {
      f = !0, _.dispose(), Z.dispose(), In.current = null, Ke.current = null;
    };
  }, [Ce]);
  const rn = d.useCallback(() => {
    if (typeof window > "u") return;
    const f = Me.getStats(), _ = {
      zeroCopyDrawCount: lt.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: lt.current.rgbaFallbackDrawCount,
      getImageDataCallCount: lt.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: lt.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: lt.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...lt.current.cutTransitionLatenciesMs],
      poolHits: f.hits,
      poolMisses: f.misses,
      videoPoolSize: f.videoPoolSize,
      audioPoolSize: f.audioPoolSize,
      canvasWidth: R,
      canvasHeight: $,
      zeroCopyActive: Ce
    };
    window.__OVS_PREVIEW_PERF__ = _;
  }, [R, $, Ce]), ma = d.useCallback(() => {
    if (Ce && W) {
      const f = En.current, _ = _t.current;
      if (f && _ && _.ready && (_.kind === "image" || _.element.readyState >= 2 && !_.element.seeking)) {
        const ae = f.getContext("2d");
        if (ae && kd(ae, _.element, R, $, en) && (nt.current = !0, lt.current.zeroCopyDrawCount += 1, ot.current && ot.current.clipId === W.id)) {
          const ce = typeof performance < "u" ? performance.now() : Date.now();
          lt.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, ce - ot.current.startMs).toFixed(2))
          ), ot.current = null;
        }
      }
    }
    if (m) {
      const f = Nn.current;
      if (f) {
        const _ = f.getContext("2d");
        if (_) {
          _.clearRect(0, 0, R, $);
          const Z = Fe.current;
          if (Z.length > 0) {
            let ae = !1;
            for (const ce of Z) {
              if (!(ce.ready && (ce.kind === "image" || ce.element.readyState >= 2 && !ce.element.seeking))) continue;
              const ve = ce.kind === "video" ? ce.element.videoWidth : ce.element.naturalWidth, $e = ce.kind === "video" ? ce.element.videoHeight : ce.element.naturalHeight;
              if (!ve || !$e) continue;
              const We = Math.min(R / ve, $ / $e), Zt = ve * We, wt = $e * We;
              _.drawImage(
                ce.element,
                (R - Zt) / 2,
                ($ - wt) / 2,
                Zt,
                wt
              ), ae = !0;
            }
            ae && (lt.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    rn();
  }, [
    Ce,
    m,
    W,
    R,
    $,
    en,
    rn
  ]);
  ke.current = ma, d.useEffect(() => {
    if (!Ce && !m) {
      rn();
      return;
    }
    ma();
  }, [
    Ce,
    m,
    la,
    ct,
    Ze,
    W?.id,
    je,
    ma,
    rn
  ]), d.useEffect(() => {
    if (!S || !Ce && !m) return;
    let f = !1, _ = 0, Z = 0;
    const ae = (ce) => {
      f || (ma(), ce - Z >= 250 && (Z = ce, Dt(ye(Dn.current))), _ = requestAnimationFrame(ae));
    };
    return _ = requestAnimationFrame(ae), () => {
      f = !0, cancelAnimationFrame(_);
    };
  }, [S, Ce, m, ma, Dt]);
  const Ha = d.useCallback(() => {
    Ce || !tt || !Ct || !yt || !or(Ct)?.ok || (lr({
      graph: Ct,
      luts: Et,
      activeClip: W ?? null,
      width: R,
      height: $,
      renderer: In.current ?? void 0,
      transitionBlend: et,
      decodedFrames: Ln
    }), lt.current.rgbaFallbackDrawCount += 1, K && Jn && Cn.current && (Ke.current?.attachFallbackCanvas(Cn.current), or(Jn.graph)?.ok && lr({
      graph: Jn.graph,
      luts: Jn.luts,
      activeClip: W ?? null,
      width: R,
      height: $,
      renderer: Ke.current ?? void 0,
      transitionBlend: et,
      decodedFrames: Ln
    })), rn());
  }, [
    Ce,
    tt,
    yt,
    Ct,
    Et,
    W,
    Ln,
    je,
    R,
    $,
    K,
    Jn,
    et,
    rn
  ]);
  Ia.current = Ha, d.useEffect(() => {
    Ha();
  }, [Ha]), d.useEffect(() => {
    if (m) return;
    const f = Nn.current;
    if (!f) return;
    const _ = f.getContext("2d");
    if (!_) return;
    if (Ze.length === 0) {
      _.clearRect(0, 0, R, $);
      return;
    }
    const Z = Ze.map((Oe) => Ue[Oe.clip.id]), ae = wd(R, $, Z);
    if (_.clearRect(0, 0, R, $), !ae) return;
    const ce = typeof _.createImageData == "function" ? _.createImageData(R, $) : new ImageData(R, $);
    ce.data.set(ae.data), _.putImageData(ce, 0, 0);
  }, [m, Ze, Ue, R, $]), d.useEffect(() => {
    const f = Zn.current;
    if (!f) return;
    const _ = f.getContext("2d");
    if (!_) return;
    if (Wt) {
      const ae = yc({
        scene: Wt.scene,
        timeSec: Wt.localTimeSec,
        width: R,
        height: $
      });
      ks(_, ae);
      return;
    }
    if (kt) {
      const ae = kc({
        scene: kt.scene,
        timeSec: kt.localTimeSec,
        width: R,
        height: $
      });
      ks(_, ae);
      return;
    }
    if (gn) {
      const ae = Nc({
        templateId: gn.templateId,
        timeSec: gn.localTimeSec,
        params: gn.params,
        width: R,
        height: $
      });
      ks(_, ae);
      return;
    }
    if (!st) {
      _.clearRect(0, 0, R, $);
      return;
    }
    const Z = Cc({
      templateId: st.templateId,
      timeSec: st.localTimeSec,
      params: st.params,
      width: R,
      height: $
    });
    ks(_, Z);
  }, [Wt, kt, gn, st, R, $]);
  const os = (f) => {
    const _ = oa.current;
    if (!_) return;
    const Z = _.getBoundingClientRect();
    if (Z.width <= 0) return;
    const ae = Math.round(
      Math.max(0, Math.min(100, (f - Z.left) / Z.width * 100))
    );
    T(ae);
  }, Ts = (f) => {
    if (f.stopPropagation(), f.preventDefault(), cn.current = f.pointerId, Re(!0), typeof f.currentTarget.setPointerCapture == "function")
      try {
        f.currentTarget.setPointerCapture(f.pointerId);
      } catch {
      }
    os(f.clientX);
  }, ft = (f) => {
    be && (cn.current !== null && typeof f.pointerId == "number" && f.pointerId !== cn.current || (f.stopPropagation(), os(f.clientX)));
  }, vn = (f) => {
    if (be && !(cn.current !== null && typeof f.pointerId == "number" && f.pointerId !== cn.current) && (f.stopPropagation(), cn.current = null, Re(!1), typeof f.currentTarget.releasePointerCapture == "function"))
      try {
        f.currentTarget.releasePointerCapture(f.pointerId);
      } catch {
      }
  }, cs = (f) => {
    if (!Yt || typeof f.button == "number" && f.button !== 0 || f.target instanceof Element && f.target.closest('[data-testid="split-compare-divider"]'))
      return;
    f.preventDefault(), Mt.current?.(), Mt.current = null;
    const _ = f.currentTarget, Z = f.pointerId;
    if (gt.current = Z, typeof _.setPointerCapture == "function")
      try {
        _.setPointerCapture(Z);
      } catch {
      }
    const ae = f.clientX, ce = f.clientY, Oe = $t.x, ve = $t.y, $e = (wt) => {
      const ut = wt;
      if (gt.current !== null && typeof ut.pointerId == "number" && ut.pointerId !== gt.current || !Number.isFinite(ut.clientX) || !Number.isFinite(ut.clientY))
        return;
      const us = ut.clientX - ae, ms = ut.clientY - ce;
      $n(Kn(Oe + us, ve + ms));
    }, We = () => {
      if (gt.current = null, typeof window < "u" && (window.removeEventListener("pointermove", $e), window.removeEventListener("pointerup", Zt), window.removeEventListener("pointercancel", Zt), window.removeEventListener("blur", Zt)), typeof _.releasePointerCapture == "function")
        try {
          _.releasePointerCapture(Z);
        } catch {
        }
    }, Zt = (wt) => {
      wt.type !== "blur" && gt.current !== null && typeof wt.pointerId == "number" && wt.pointerId !== gt.current || (Mt.current = null, We(), Un(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", $e), window.addEventListener("pointerup", Zt), window.addEventListener("pointercancel", Zt), window.addEventListener("blur", Zt)), Mt.current = We, Un(!0);
  }, xn = Math.max(0, Math.min(100, k)), ls = to(a).length, wa = Ne === "custom" && Or.some((f) => Math.abs(f - Ae) < 1e-4), ds = Ne === "fit" ? "fit" : String(Ae), [Ma, St] = d.useState(!1), [_s, Yn] = d.useState(!1), Qn = oe ?? _s, Ua = S === !0 && !Ma && !Qn, ea = () => {
    se ? se() : Yn((f) => !f);
  }, Rs = {
    ...hn ? {
      width: `${hn.width}px`,
      height: `${hn.height}px`
    } : {},
    ...Ne === "custom" ? {
      transform: `translate3d(${$t.x}px, ${$t.y}px, 0) scale(${Vn})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: ie?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: Ne === "custom" && Ae <= Ti,
                  onClick: () => Bn(Lr(Vn, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": n === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: ds,
                  onChange: (f) => {
                    const _ = f.target.value;
                    _ === "fit" ? On() : Bn(Number(_));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    Ne === "custom" && !wa && /* @__PURE__ */ t.jsxs("option", { value: String(Ae), children: [
                      Math.round(Ae * 100),
                      "%"
                    ] }),
                    Or.map((f) => /* @__PURE__ */ t.jsxs("option", { value: String(f), children: [
                      Math.round(f * 100),
                      "%"
                    ] }, f))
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
                  disabled: Ne === "custom" && Ae >= _i,
                  onClick: () => Bn(Lr(Vn, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${Ne === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: n === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: On,
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": K,
                onClick: U,
                children: n === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !V,
                onClick: E,
                children: V ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${H ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": H,
                title: H ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => P?.(),
                children: H ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!ls && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => J?.(),
            children: [
              "含未绑定占位分镜 (",
              ls,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              ref: ra,
              className: `aio-viewport-stage-box ${Yt ? "aio-viewport-pannable" : ""} ${ka ? "aio-viewport-panning" : ""} ${Ua ? "aio-viewport-stage-playing-clean" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-layer-mask-pill aio-virality-pill ${Qn ? "aio-layer-mask-pill-active" : ""}`,
                    "data-testid": "preview-virality-overlay-toggle",
                    "aria-pressed": Qn,
                    style: { position: "absolute", top: 10, right: 10, zIndex: 7 },
                    onPointerDown: (f) => f.stopPropagation(),
                    onDoubleClick: (f) => f.stopPropagation(),
                    onClick: (f) => {
                      f.stopPropagation(), ea();
                    },
                    children: n === "zh-CN" ? "热力/安全区" : "Heatmap/Safe"
                  }
                ),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: oa,
                    className: `aio-viewport-frame aio-aspect-${fe.replace(":", "-")}`,
                    "data-testid": "preview-viewport-frame",
                    "data-preview-zoom-mode": Ne,
                    "data-preview-zoom-scale": Vn.toFixed(2),
                    "data-preview-pan-x": String($t.x),
                    "data-preview-pan-y": String($t.y),
                    style: Rs,
                    onDragOver: (f) => {
                      !De && J && f.dataTransfer.types.includes("Files") && f.preventDefault();
                    },
                    onDrop: (f) => {
                      !De && J && f.dataTransfer.files.length && (f.preventDefault(), J(Array.from(f.dataTransfer.files)));
                    },
                    onPointerDown: cs,
                    onDoubleClick: (f) => {
                      f.target instanceof Element && f.target.closest('[data-testid="split-compare-divider"]') || On();
                    },
                    children: [
                      !De && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                        /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary",
                              "data-testid": "blank-import-media",
                              disabled: !J,
                              onClick: () => J?.(),
                              children: "+ 导入本地素材"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: y, children: "AI 生成首镜" }),
                          w && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: w, children: "打开工程" })
                        ] }),
                        /* @__PURE__ */ t.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                      ] }),
                      De && !yt && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: W?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : an ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                        "素材未就绪或待解码 · ",
                        /* @__PURE__ */ t.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                      ] }) : sn ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: En,
                          width: R,
                          height: $,
                          className: "aio-preview-canvas",
                          "data-testid": "compositor-preview-canvas",
                          "data-storyboard": W?.metadata?.storyboard === !0 ? W.name : void 0,
                          "data-decoded-media": ua,
                          "data-active-transition-preset": ze?.transition.presetId ?? "",
                          hidden: !yt,
                          "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                        },
                        Ce ? "zero-copy-2d" : "rgba-compositor"
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: Nn,
                          width: R,
                          height: $,
                          className: "aio-preview-video-overlay-canvas",
                          "data-testid": "preview-video-overlay-canvas",
                          "data-overlay-count": Ze.length,
                          "data-overlay-clip-ids": Ze.map((f) => f.clip.id).join(","),
                          hidden: !De || Ze.length === 0,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: Zn,
                          width: R,
                          height: $,
                          className: "aio-preview-motion-canvas",
                          "data-testid": "preview-motion-overlay-canvas",
                          "data-motion-template": st?.templateId ?? "",
                          "data-motion-window-mode": st?.mode ?? "",
                          hidden: !De,
                          "aria-hidden": "true"
                        }
                      ),
                      De && ze && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill",
                          "data-testid": "preview-live-transition-badge",
                          children: n === "zh-CN" ? `转场 · ${ze.displayNameZh} ${Math.round(ze.progress * 100)}%` : `Transition · ${ze.displayNameEn} ${Math.round(ze.progress * 100)}%`
                        }
                      ),
                      De && !ze && Wt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-math-explainer-badge",
                          children: n === "zh-CN" ? `公式动效 · ${Wt.titleZh}` : `Math Motion · ${Wt.titleEn}`
                        }
                      ),
                      De && !ze && !Wt && kt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-3d-badge",
                          children: n === "zh-CN" ? `3D · ${kt.titleZh}` : `3D · ${kt.titleEn}`
                        }
                      ),
                      De && !ze && !Wt && !kt && gn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-programmatic-badge",
                          children: n === "zh-CN" ? `编程动效 · ${gn.titleZh}` : `Motion Canvas · ${gn.titleEn}`
                        }
                      ),
                      De && !ze && !Wt && !kt && !gn && st && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-motion-badge",
                          children: n === "zh-CN" ? `动效 · ${st.nameZh}` : `Motion · ${st.nameEn}`
                        }
                      ),
                      De && Qt.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-subtitle-overlay",
                          "data-testid": "preview-subtitle-overlay",
                          "aria-live": "polite",
                          children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Mn > 2 ? {
                            WebkitLineClamp: Mn,
                            fontSize: `${10.5 / Mn}cqh`
                          } : void 0, children: Qt.map((f, _) => /* @__PURE__ */ t.jsxs(
                            "span",
                            {
                              className: "aio-preview-subtitle-line",
                              style: { whiteSpace: "pre-line", color: f.style && /^#[0-9a-f]{6}$/i.test(f.style.color) ? f.style.color : void 0 },
                              "data-testid": `preview-subtitle-cue-${f.id}`,
                              children: [
                                _ > 0 && /* @__PURE__ */ t.jsx("br", {}),
                                f.text
                              ]
                            },
                            f.id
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
                                className: `aio-layer-mask-pill ${Ma ? "aio-layer-mask-pill-active" : ""}`,
                                "data-testid": "preview-layer-mask-toggle",
                                "aria-pressed": Ma,
                                onPointerDown: (f) => f.stopPropagation(),
                                onDoubleClick: (f) => f.stopPropagation(),
                                onClick: (f) => {
                                  f.stopPropagation(), St((_) => !_);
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
                                onPointerDown: (f) => f.stopPropagation(),
                                onDoubleClick: (f) => f.stopPropagation(),
                                onClick: (f) => {
                                  f.stopPropagation(), q?.();
                                },
                                children: n === "zh-CN" ? "局部改片" : "Editing Room"
                              }
                            )
                          ]
                        }
                      ),
                      Ma && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-layer-mask-overlay",
                          "data-testid": "preview-layer-mask-overlay",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ t.jsx("span", { className: "aio-layer-mask-badge", children: n === "zh-CN" ? `图层/遮罩叠层 · ${(a.assetReferences ?? []).filter((f) => f.metadata?.layerRole || f.metadata?.maskJsonPath).length} 项` : `Layers/Mask · ${(a.assetReferences ?? []).filter((f) => f.metadata?.layerRole || f.metadata?.maskJsonPath).length}` })
                        }
                      ),
                      Qn && /* @__PURE__ */ t.jsxs(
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
                                  background: le?.attentionHeatmap?.peakHotspots?.length ? `radial-gradient(circle at ${Math.round(le.attentionHeatmap.peakHotspots[0].xNorm * 100)}% ${Math.round(le.attentionHeatmap.peakHotspots[0].yNorm * 100)}%, rgba(239, 68, 68, 0.30), rgba(245, 158, 11, 0.18) 32%, rgba(56, 189, 248, 0.10) 64%, transparent 86%)` : "radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.24), rgba(56, 189, 248, 0.12) 45%, transparent 78%)"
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
                                children: le?.dualBrainGate ? `${le.dualBrainGate.releaseVerdict} · Hook ${le.hookScore ?? 0}` : n === "zh-CN" ? "底部文案/安全区" : "Safe-Zone Bottom"
                              }
                            )
                          ]
                        }
                      ),
                      De && K && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-split-compare-overlay",
                          "data-testid": "split-compare-overlay",
                          children: [
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-split-after-clip",
                                style: { clipPath: `inset(0 0 0 ${xn}%)` },
                                children: /* @__PURE__ */ t.jsx(
                                  "canvas",
                                  {
                                    ref: Cn,
                                    width: Br,
                                    height: Pr,
                                    className: "aio-preview-canvas aio-preview-canvas-after",
                                    "data-testid": "split-compare-after-canvas",
                                    hidden: !yt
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
                                "aria-valuenow": xn,
                                tabIndex: 0,
                                style: { left: `${xn}%` },
                                onMouseDown: (f) => f.stopPropagation(),
                                onDoubleClick: (f) => f.stopPropagation(),
                                onPointerDown: Ts,
                                onPointerMove: ft,
                                onPointerUp: vn,
                                onPointerCancel: vn,
                                onKeyDown: (f) => {
                                  f.key === "ArrowLeft" ? (f.preventDefault(), T(Math.max(0, xn - 5))) : f.key === "ArrowRight" && (f.preventDefault(), T(Math.min(100, xn + 5)));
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
          De && K && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: xn,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (f) => T(Number(f.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              xn,
              "%）"
            ] })
          ] })
        ] }),
        sn && !_n && /* @__PURE__ */ t.jsx(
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
              Math.max(1, Ye.attempt),
              "/",
              Cs,
              " 次）"
            ] })
          }
        ),
        _n && /* @__PURE__ */ t.jsxs(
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
              /* @__PURE__ */ t.jsx("span", { children: _n.messageZh }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: xt,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !Bt && (de.status === "blocked" || de.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: de.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: de.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: de.message ?? (de.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: me,
                  children: de.status === "blocked" ? "启用音频" : "重试音频"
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
                disabled: !D,
                title: "撤销 (Cmd+Z)",
                onClick: M,
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !F,
                title: "重做 (Cmd+Shift+Z)",
                onClick: X,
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
                onClick: A,
                children: S ? n === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : n === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Bt ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Bt,
                "aria-label": Bt ? n === "zh-CN" ? "取消静音" : "Unmute" : n === "zh-CN" ? "静音预览" : "Mute",
                title: Bt ? n === "zh-CN" ? "取消静音" : "Unmute preview" : n === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => za((f) => !f),
                children: Bt ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              Nd,
              {
                subscribePlayhead: I,
                getPlayhead: C,
                fallbackPlayhead: je
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((f) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${fe === f ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${f}`,
              onClick: () => G(f),
              children: f
            },
            f
          )) })
        ] })
      ]
    }
  );
}), Md = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function qd({ project: e, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: c, openSettings: h, focusPrompt: g }) {
  const [u, p] = d.useState(!1), [v, b] = d.useState([]), [N, I] = d.useState(""), C = d.useRef(null);
  d.useEffect(() => {
    g && C.current?.focus();
  }, [g]);
  const [S, D] = d.useState(5), [F, V] = d.useState("480p"), [K, k] = d.useState("16:9"), [B, H] = d.useState(!1), [P, J] = d.useState({}), [w, y] = d.useState(), [A, M] = d.useState(!1), [X, E] = d.useState(), U = e.modelPoolConfig ?? ic, T = d.useMemo(() => rc(U.customFalEndpoints).filter((G) => G.modality === "video" && U.enabledModelIds.includes(G.modelId)), [U]), q = n?.id ?? "new-shot", le = d.useMemo(() => {
    const G = v.filter((Re) => T.some((Ne) => Ne.modelId === Re)), be = (Re) => P[Re]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: q,
      prompt: N.trim(),
      endpointIds: (G.length ? G : T.slice(0, 1).map((Re) => Re.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: S,
      resolution: F,
      aspectRatio: K,
      audio: B,
      startImageUrl: P.startImageUrl?.trim() || void 0,
      endImageUrl: P.endImageUrl?.trim() || void 0,
      videoUrl: P.videoUrl?.trim() || void 0,
      referenceImageUrls: be("referenceImageUrls"),
      referenceVideoUrls: be("referenceVideoUrls"),
      referenceAudioUrls: be("referenceAudioUrls")
    };
  }, [N, T, v, u, q, e.id, S, F, K, B, P]);
  d.useEffect(() => {
    if (!s || !a || !i || !le.prompt || !le.endpointIds.length || !le.durationSec || le.durationSec < 2 || le.durationSec > 45) return;
    let G = !0;
    const be = setTimeout(() => {
      i(le).then((Re) => {
        G && y({ request: le, quote: Re });
      }).catch(() => {
        G && y({ request: le, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      G = !1, clearTimeout(be);
    };
  }, [s, a, i, le, e.costLedger, e.budgetGuard]);
  const oe = w?.request === le ? w.quote : void 0, se = oe?.ok ? oe.reservedCostUsd : oe?.estimatedCostUsd, ie = e.tracks.filter((G) => G.kind === "take-candidates").flatMap((G) => G.clips.flatMap((be) => be.takes.filter((Re) => Re.mediaRef.metadata?.gatewayProviderId === "fal").map((Re) => ({ carrier: be, take: Re })))), fe = async () => {
    if (!(A || !oe?.ok)) {
      M(!0), E(void 0);
      try {
        E(await r({ ...le, confirmedMaxCostUsd: oe.reservedCostUsd }));
      } catch {
        E({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        M(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: C, value: N, maxLength: 4e3, disabled: A, onChange: (G) => I(G.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: A, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: u, onChange: (G) => p(G.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: u,
            value: u ? [...le.endpointIds] : le.endpointIds[0] ?? "",
            onChange: (G) => b(Array.from(G.target.selectedOptions, (be) => be.value).slice(0, 3)),
            children: [
              !T.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              T.map((G) => /* @__PURE__ */ t.jsx("option", { value: G.modelId, children: G.displayName }, G.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: h, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: S, onChange: (G) => D(Number(G.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: F, onChange: (G) => V(sr.parse(G.target.value)), children: sr.options.map((G) => /* @__PURE__ */ t.jsx("option", { children: G }, G)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: K, onChange: (G) => k(ir.parse(G.target.value)), children: ir.options.map((G) => /* @__PURE__ */ t.jsx("option", { children: G }, G)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: B, onChange: (G) => H(G.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Md.map(([G, be]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          be,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: P[G] ?? "",
              placeholder: G.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (Re) => J({ ...P, [G]: Re.target.value })
            }
          )
        ] }, G))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        se !== void 0 && `预占 $${se.toFixed(2)} · `,
        oe?.ok ? "预算充足" : oe?.messageZh ?? "填写生成参数后显示预算与费用。",
        oe?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void fe(), disabled: !oe?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: h, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (A || X) && /* @__PURE__ */ t.jsx("p", { role: "status", children: A ? "正在生成并下载候选镜头…" : X?.messageZh }),
    X?.lanes?.filter((G) => !G.ok).map((G) => /* @__PURE__ */ t.jsxs("small", { children: [
      G.endpointId,
      "：",
      G.errorMessage ?? "生成失败"
    ] }, G.endpointId)),
    ie.map(({ carrier: G, take: be }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: be.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(G.id, be.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => o(be.id), children: "采用到主轨 V1" })
    ] }, be.id))
  ] });
}
export {
  Ud as A,
  zd as B,
  qd as F,
  Sl as G,
  Wd as M,
  Zl as N,
  Kd as P,
  Dd as S,
  Xl as V,
  Fd as a,
  Us as b,
  jl as c,
  Pd as d,
  jc as e,
  Ml as f,
  ws as g,
  Od as h,
  dr as i,
  qs as j,
  Ld as k,
  Me as l,
  Bd as m,
  ro as n,
  Vd as o,
  Ed as p,
  Hd as q,
  lr as r,
  Zd as s,
  Rc as t,
  Ad as u,
  fi as v,
  Gl as w,
  Zr as x,
  Vr as y
};
